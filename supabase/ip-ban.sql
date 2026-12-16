-- VANTAGE IP-ban history. Run in Supabase SQL Editor.
-- IPs are stored only as keyed HMAC hashes, never as plaintext.

create table if not exists public.account_ip_history (
  user_id uuid not null references auth.users(id) on delete cascade,
  ip_hash text not null,
  first_seen_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  primary key (user_id, ip_hash)
);

create index if not exists account_ip_history_hash_idx
  on public.account_ip_history (ip_hash);

alter table public.account_ip_history enable row level security;
revoke all on public.account_ip_history from anon, authenticated;

create table if not exists public.ip_bans (
  ip_hash text not null,
  source_user_id uuid not null references auth.users(id) on delete cascade,
  banned_until timestamptz,
  reason text not null default '',
  created_at timestamptz not null default now(),
  primary key (ip_hash, source_user_id)
);

create index if not exists ip_bans_active_hash_idx
  on public.ip_bans (ip_hash, banned_until);

alter table public.ip_bans enable row level security;
revoke all on public.ip_bans from anon, authenticated;
