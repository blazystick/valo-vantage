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
  device_hash text not null,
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
