# LIPIPAD

LIPIPAD is a multilingual writing pad with guest access and optional Supabase email/password accounts with cross-device notebook sync.

## Project layout

```text
index.html
assets/
	css/style.css
	js/app.js
config/
	supabase-config.js
supabase/
	config.toml
	schema.sql
	functions/lipipad-usage/index.ts
.github/
	workflows/deploy-pages.yml
```

## Deploy on GitHub Pages

The workflow at [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) builds a static artifact containing only `index.html`, `assets/`, and `config/`. It deploys on pushes to `main` and `lipipad-guest-admin-structure`, or when manually started from **Actions → Deploy LipiPad to GitHub Pages → Run workflow**.

1. Commit and push the workflow and current site files to one of those branches.
2. In GitHub, open **Settings → Pages** and set the source to **GitHub Actions**.
3. Check **Actions** for a successful deployment. This repository's expected project-site URL is `https://mokal2002.github.io/scratchpad/`.

The workflow does not publish the Supabase schema or Edge Function source as site files. The browser config contains only the public publishable key; never put service-role credentials in it.

## Guest access

Choose **Open as guest** on the welcome page to use the editor without creating an account. Guest notebooks are stored in that browser only. Sign in later to merge the local notes into the signed-in account.

## Set up accounts and sync

1. Create a Supabase project.
2. Enable Email sign-in and require email confirmation in **Authentication → Providers**. For GitHub Pages, set the Supabase site URL to `https://mokal2002.github.io/scratchpad/` and add that exact URL under allowed redirect URLs. Also add `http://localhost:8000/` for local testing. The admin allowlist requires a verified email.
3. Run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor. It creates the per-user notebook table and row-level security policies.
4. In Supabase **Project Settings → API**, copy the project URL and public anon/publishable key into [`config/supabase-config.js`](config/supabase-config.js):

```js
window.LIPIPAD_SUPABASE_CONFIG = {
	url: 'https://YOUR_PROJECT_ID.supabase.co',
	anonKey: 'YOUR_PUBLIC_ANON_OR_PUBLISHABLE_KEY'
};
```

The public anon/publishable key is intended for browser apps. Never put a Supabase service-role key in this project.

5. Run the app from an allowed `http://localhost` or HTTPS origin. Email confirmation and password-reset links need a configured redirect URL.

## Admin usage dashboard

The dashboard uses a Supabase Edge Function; admin credentials and the service-role key are never sent to the browser.

1. Install and log in with the Supabase CLI, then link it to this project.
2. Set the private admin allowlist to your verified account email, production origin, and a random analytics salt as Edge Function secrets. Use your own shell environment values rather than committing them:

```sh
read -r -p "Admin account email: " LIPIPAD_ADMIN_EMAIL
supabase secrets set LIPIPAD_ADMIN_EMAIL="$LIPIPAD_ADMIN_EMAIL" LIPIPAD_ALLOWED_ORIGINS="https://mokal2002.github.io" LIPIPAD_ANALYTICS_SALT="$(openssl rand -hex 32)"
```

For local development, the function also permits localhost origins. Add every additional production origin you use, including the scheme (`https://`), without a path.

3. Ensure the project has its generated `SUPABASE_SERVICE_ROLE_KEY` Edge Function secret. Supabase supplies this secret to Edge Functions; never copy it into a browser config file.
4. Deploy the analytics function:

```sh
supabase functions deploy lipipad-usage
```

The **Admin** button appears only after the Edge Function confirms the signed-in email is on the server-side allowlist. The function independently checks the user token and allowlist before returning account data.

The dashboard shows registered account count, up to 100 newest accounts with creation and last-sign-in times, signed-in accounts with a heartbeat in the last five minutes, and approximate guest browser sessions. Guest counts start after deployment and use a random session identifier stored in `sessionStorage`; requests are limited to 10 per network per hour. A salted HMAC of the platform-provided client IP is used only for that rate limit; the raw IP is not stored. Guest metrics remain approximate and should not be used for billing. Note text is never included in analytics.

## Data behavior

- Without Supabase configuration, notebooks continue to save locally on the device.
- After sign-in, local and cloud notebooks merge by ID. If the same notebook changed in both places, the newer `updatedAt` version wins.
- Notebook changes save locally first, then sync automatically after a short pause. Local editing continues if the network is unavailable.
- Signing out ends the Supabase session. The local browser cache remains on that device.
- Supabase handles password storage, email confirmation, and password reset. LIPIPAD never stores the password.
- The guest writing experience does not require the analytics function. Guest visit counts are sent only when Supabase is configured and the user opens the editor as a guest.
