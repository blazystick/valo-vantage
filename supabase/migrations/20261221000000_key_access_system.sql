-- VANTAGE KEY access system: additive only; existing Auth users and data are preserved.
create table if not exists public.access_keys (
  id uuid primary key default gen_random_uuid(),
  key_hash text not null unique,
  key_prefix text not null,
  key_suffix text not null,
  duration_seconds bigint not null check (duration_seconds > 0),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  redeemed_by uuid unique references auth.users(id) on delete set null,
  redeemed_at timestamptz,
  starts_at timestamptz,
  expires_at timestamptz,
  revoked_at timestamptz,
  note text,
  constraint access_keys_redemption_consistency check (
    (redeemed_by is null and redeemed_at is null and starts_at is null and expires_at is null)
    or
    (redeemed_by is not null and redeemed_at is not null and starts_at is not null and expires_at is not null)
  )
);

create table if not exists public.account_memberships (
  user_id uuid primary key references auth.users(id) on delete cascade,
  access_key_id uuid unique references public.access_keys(id) on delete set null,
  starts_at timestamptz not null,
  expires_at timestamptz not null,
  extended_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now(),
  constraint membership_valid_period check (expires_at > starts_at)
);

create table if not exists public.account_device_sessions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  device_hash text,
  bound_at timestamptz not null default now(),
  reset_by uuid references auth.users(id) on delete set null,
  reset_at timestamptz
);

alter table public.access_keys enable row level security;
alter table public.account_memberships enable row level security;
alter table public.account_device_sessions enable row level security;

revoke all on public.access_keys from anon, authenticated;
revoke all on public.account_memberships from anon, authenticated;
revoke all on public.account_device_sessions from anon, authenticated;

grant all on public.access_keys to service_role;
grant all on public.account_memberships to service_role;
grant all on public.account_device_sessions to service_role;

create index if not exists access_keys_status_created_idx
  on public.access_keys (created_at desc);
create index if not exists access_keys_redeemed_user_idx
  on public.access_keys (redeemed_by);
create index if not exists account_memberships_expiry_idx
  on public.account_memberships (expires_at);

-- Atomic, one-time KEY redemption. Only trusted Edge Functions may execute this.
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
   where key_hash = p_key_hash and redeemed_by is null and revoked_at is null
   for update;
  if not found then return jsonb_build_object('ok', false, 'code', 'KEY_INVALID'); end if;
  if exists (select 1 from public.account_memberships where user_id = p_user_id) then
    return jsonb_build_object('ok', false, 'code', 'ACCOUNT_ALREADY_HAS_MEMBERSHIP');
  end if;
  update public.access_keys
     set redeemed_by = p_user_id, redeemed_at = now_at,
         starts_at = now_at, expires_at = now_at + make_interval(secs => duration_seconds)
   where id = k.id;
  insert into public.account_memberships(user_id, access_key_id, starts_at, expires_at)
   values (p_user_id, k.id, now_at, now_at + make_interval(secs => k.duration_seconds));
  return jsonb_build_object('ok', true, 'expires_at', now_at + make_interval(secs => k.duration_seconds));
end;
$$;

revoke all on function public.redeem_vantage_access_key(text, uuid) from public, anon, authenticated;
grant execute on function public.redeem_vantage_access_key(text, uuid) to service_role;
