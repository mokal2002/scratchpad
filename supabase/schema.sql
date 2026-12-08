create table if not exists public.user_notebooks (
  user_id uuid primary key references auth.users (id) on delete cascade,
  notebooks jsonb not null default '[]'::jsonb,
  active_id text,
  updated_at timestamptz not null default now()
);

alter table public.user_notebooks enable row level security;

grant select, insert, update, delete on public.user_notebooks to authenticated;

drop policy if exists "Users can read their own notebooks" on public.user_notebooks;
create policy "Users can read their own notebooks"
  on public.user_notebooks for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can create their own notebooks" on public.user_notebooks;
create policy "Users can create their own notebooks"
  on public.user_notebooks for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own notebooks" on public.user_notebooks;
create policy "Users can update their own notebooks"
  on public.user_notebooks for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own notebooks" on public.user_notebooks;
create policy "Users can delete their own notebooks"
  on public.user_notebooks for delete
  to authenticated
  using (auth.uid() = user_id);

create table if not exists public.user_activity (
  user_id uuid primary key references auth.users (id) on delete cascade,
  last_seen_at timestamptz not null default now()
);

create table if not exists public.guest_sessions (
  session_id uuid primary key,
  first_seen_at timestamptz not null default now()
);

create table if not exists public.guest_rate_limits (
  ip_hash text primary key check (length(ip_hash) = 64),
  window_started_at timestamptz not null default now(),
  request_count integer not null default 0
);

create or replace function public.allow_guest_visit(p_ip_hash text)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_count integer;
begin
  if p_ip_hash is null or length(p_ip_hash) <> 64 then
    return false;
  end if;

  insert into public.guest_rate_limits as rate_limit (ip_hash, window_started_at, request_count)
  values (p_ip_hash, now(), 1)
  on conflict (ip_hash) do update set
    window_started_at = case
      when rate_limit.window_started_at < now() - interval '1 hour' then now()
      else rate_limit.window_started_at
    end,
    request_count = case
      when rate_limit.window_started_at < now() - interval '1 hour' then 1
      else rate_limit.request_count + 1
    end
  returning request_count into current_count;

  return current_count <= 10;
end;
$$;

alter table public.user_activity enable row level security;
alter table public.guest_sessions enable row level security;
alter table public.guest_rate_limits enable row level security;

revoke all on public.user_activity from anon, authenticated;
revoke all on public.guest_sessions from anon, authenticated;
revoke all on public.guest_rate_limits from anon, authenticated;
revoke all on function public.allow_guest_visit(text) from public, anon, authenticated;
grant execute on function public.allow_guest_visit(text) to service_role;
