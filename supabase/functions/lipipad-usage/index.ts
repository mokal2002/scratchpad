import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
const anonKey = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const adminEmail = (Deno.env.get("LIPIPAD_ADMIN_EMAIL") ?? "").trim().toLowerCase();
const analyticsSalt = Deno.env.get("LIPIPAD_ANALYTICS_SALT") ?? "";
const allowedOrigins = (Deno.env.get("LIPIPAD_ALLOWED_ORIGINS") ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const headersForOrigin = (origin: string | null) => {
  const localOrigin = origin && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  const allowedOrigin = origin && (allowedOrigins.includes(origin) || localOrigin) ? origin : "null";
  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
};

const jsonResponse = (origin: string | null, status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...headersForOrigin(origin), "Content-Type": "application/json" },
  });

const isUuid = (value: unknown): value is string =>
  typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);

Deno.serve(async (request) => {
  const origin = request.headers.get("origin");
  const corsHeaders = headersForOrigin(origin);
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (origin && corsHeaders["Access-Control-Allow-Origin"] === "null") {
    return jsonResponse(origin, 403, { error: "Origin is not allowed" });
  }
  if (request.method !== "POST") return jsonResponse(origin, 405, { error: "Method not allowed" });
  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    return jsonResponse(origin, 503, { error: "Usage service is not configured" });
  }

  let payload: { action?: string; session_id?: string };
  try {
    payload = await request.json();
  } catch {
    return jsonResponse(origin, 400, { error: "Invalid request body" });
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  if (payload.action === "guest_visit") {
    if (!isUuid(payload.session_id)) return jsonResponse(origin, 400, { error: "Invalid guest session" });
    if (analyticsSalt.length < 32) return jsonResponse(origin, 503, { error: "Guest analytics is not configured" });
    const clientIp = request.headers.get("cf-connecting-ip")
      ?? request.headers.get("x-real-ip");
    if (!clientIp) return jsonResponse(origin, 503, { error: "Guest analytics unavailable" });
    const hmacKey = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(analyticsSalt),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"],
    );
    const ipDigest = await crypto.subtle.sign("HMAC", hmacKey, new TextEncoder().encode(clientIp));
    const ipHash = Array.from(new Uint8Array(ipDigest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    const { data: allowed, error: limitError } = await adminClient.rpc("allow_guest_visit", { p_ip_hash: ipHash });
    if (limitError) return jsonResponse(origin, 500, { error: "Could not apply guest analytics limit" });
    if (allowed !== true) return jsonResponse(origin, 429, { error: "Guest analytics rate limit reached" });
    const { error } = await adminClient
      .from("guest_sessions")
      .upsert({ session_id: payload.session_id }, { onConflict: "session_id", ignoreDuplicates: true });
    if (error) return jsonResponse(origin, 500, { error: "Could not record guest session" });
    return jsonResponse(origin, 200, { ok: true });
  }

  const authorization = request.headers.get("authorization") ?? "";
  const tokenMatch = authorization.match(/^Bearer\s+(.+)$/i);
  if (!tokenMatch || !tokenMatch[1] || tokenMatch[1] === anonKey) {
    return jsonResponse(origin, 401, { error: "Sign in required" });
  }

  const userClient = createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${tokenMatch[1]}` } },
  });
  const { data: userResult, error: userError } = await userClient.auth.getUser(tokenMatch[1]);
  if (userError || !userResult.user) return jsonResponse(origin, 401, { error: "Invalid session" });
  const user = userResult.user;

  if (payload.action === "heartbeat") {
    const { data: existingActivity, error: existingError } = await adminClient
      .from("user_activity")
      .select("last_seen_at")
      .eq("user_id", user.id)
      .maybeSingle();
    if (existingError) return jsonResponse(origin, 500, { error: "Could not check activity" });
    const lastSeen = existingActivity?.last_seen_at ? Date.parse(existingActivity.last_seen_at) : 0;
    if (lastSeen && Date.now() - lastSeen < 30_000) return jsonResponse(origin, 200, { ok: true });
    const { error } = await adminClient.from("user_activity").upsert({
      user_id: user.id,
      last_seen_at: new Date().toISOString(),
    }, { onConflict: "user_id" });
    if (error) return jsonResponse(origin, 500, { error: "Could not record activity" });
    return jsonResponse(origin, 200, { ok: true });
  }

  if (payload.action === "is_admin") {
    const isAdmin = Boolean(
      adminEmail
      && user.email_confirmed_at
      && user.email?.toLowerCase() === adminEmail
    );
    return jsonResponse(origin, 200, { is_admin: isAdmin });
  }

  if (payload.action !== "admin_stats") return jsonResponse(origin, 400, { error: "Unknown action" });
  if (!adminEmail || !user.email_confirmed_at || user.email?.toLowerCase() !== adminEmail) {
    return jsonResponse(origin, 403, { error: "Admin access denied" });
  }

  try {
    let totalUsers = 0;
    let recentUsers: Array<{ email: string; created_at: string; last_sign_in_at: string | null; user_id: string }> = [];
    for (let page = 1; ; page++) {
      const { data, error } = await adminClient.auth.admin.listUsers({ page, perPage: 1000 });
      if (error) throw error;
      const users = data.users;
      totalUsers += users.length;
      recentUsers = recentUsers.concat(users.map((account) => ({
          user_id: account.id,
          email: account.email ?? "No email",
          created_at: account.created_at,
          last_sign_in_at: account.last_sign_in_at ?? null,
        })))
        .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
        .slice(0, 100);
      if (users.length < 1000) break;
    }

    const activeSince = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    const [activeResult, activeCountResult, guestResult] = await Promise.all([
      adminClient.from("user_activity").select("user_id").gte("last_seen_at", activeSince),
      adminClient.from("user_activity").select("user_id", { count: "exact", head: true }).gte("last_seen_at", activeSince),
      adminClient.from("guest_sessions").select("session_id", { count: "exact", head: true }),
    ]);
    if (activeResult.error) throw activeResult.error;
    if (activeCountResult.error) throw activeCountResult.error;
    if (guestResult.error) throw guestResult.error;
    const activeUserIds = new Set((activeResult.data ?? []).map((row) => row.user_id));
    const sortedUsers = recentUsers.map(({ user_id, ...account }) => ({
      ...account,
      active: activeUserIds.has(user_id),
    }));

    return jsonResponse(origin, 200, {
      total_users: totalUsers,
      active_users_5m: activeCountResult.count ?? activeUserIds.size,
      guest_sessions: guestResult.count ?? 0,
      recent_users: sortedUsers,
      generated_at: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Admin stats query failed", error);
    return jsonResponse(origin, 500, { error: "Could not load admin statistics" });
  }
});
