-- KEY lifecycle controls and per-key audit history. Existing accounts and KEYs are preserved.
alter table public.access_keys
  add column if not exists is_paused boolean not null default false,
  add column if not exists paused_at timestamptz,
  add column if not exists paused_by uuid references auth.users(id) on delete set null;

create table if not exists public.access_key_logs (
  id bigint generated always as identity primary key,
  access_key_id uuid not null references public.access_keys(id) on delete cascade,
  actor_user_id uuid references auth.users(id) on delete set null,
  target_user_id uuid,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.access_key_logs enable row level security;
revoke all on public.access_key_logs from anon, authenticated;
grant all on public.access_key_logs to service_role;
grant usage, select on sequence public.access_key_logs_id_seq to service_role;
create index if not exists access_key_logs_key_created_idx
  on public.access_key_logs(access_key_id, created_at desc);

create or replace function public.redeem_vantage_access_key(p_key_hash text, p_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  k public.access_keys%rowtype;
  now_at timestamptz := clock_timestamp();
begin
  select * into k from public.access_keys
   where key_hash = p_key_hash and redeemed_by is null and revoked_at is null and is_paused = false
   for update;
  if not found then return jsonb_build_object('ok', false, 'code', 'KEY_INVALID'); end if;
  if exists (select 1 from public.account_memberships where user_id = p_user_id) then
    return jsonb_build_object('ok', false, 'code', 'ACCOUNT_ALREADY_HAS_MEMBERSHIP');
  end if;
  update public.access_keys
     set redeemed_by = p_user_id, redeemed_at = now_at,
         starts_at = now_at, expires_at = now_at + make_interval(secs => duration_seconds::double precision)
   where id = k.id;
  insert into public.account_memberships(user_id, access_key_id, starts_at, expires_at)
   values (p_user_id, k.id, now_at, now_at + make_interval(secs => k.duration_seconds::double precision));
  insert into public.access_key_logs(access_key_id, target_user_id, action, details)
   values (k.id, p_user_id, 'redeemed', jsonb_build_object('duration_seconds', k.duration_seconds));
  return jsonb_build_object('ok', true, 'expires_at', now_at + make_interval(secs => k.duration_seconds::double precision));
end;
$$;
revoke all on function public.redeem_vantage_access_key(text, uuid) from public, anon, authenticated;
grant execute on function public.redeem_vantage_access_key(text, uuid) to service_role;
