-- Permit a KEY-bound account to sign in again only when no Auth session is active.
-- A short-lived claim serializes simultaneous login attempts while the Auth session is created.
create table if not exists public.vantage_account_login_claims (
  user_id uuid primary key references auth.users(id) on delete cascade,
  claim_token uuid not null,
  claimed_until timestamptz not null,
  created_at timestamptz not null default now()
);

alter table public.vantage_account_login_claims enable row level security;
revoke all on public.vantage_account_login_claims from public, anon, authenticated;

create or replace function public.claim_vantage_account_login(
  p_user_id uuid,
  p_claim_token uuid
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text, 0));

  delete from public.vantage_account_login_claims
   where user_id = p_user_id
     and claimed_until <= now();

  if exists (
    select 1 from auth.sessions s where s.user_id = p_user_id
  ) then
    return false;
  end if;

  if exists (
    select 1 from public.vantage_account_login_claims c
     where c.user_id = p_user_id
       and c.claimed_until > now()
  ) then
    return false;
  end if;

  insert into public.vantage_account_login_claims(user_id, claim_token, claimed_until)
  values (p_user_id, p_claim_token, now() + interval '3 minutes')
  on conflict (user_id) do update
    set claim_token = excluded.claim_token,
        claimed_until = excluded.claimed_until,
        created_at = now();

  return true;
end;
$$;

create or replace function public.release_vantage_account_login(
  p_user_id uuid,
  p_claim_token uuid
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  removed_count integer := 0;
begin
  delete from public.vantage_account_login_claims
   where user_id = p_user_id
     and claim_token = p_claim_token;
  get diagnostics removed_count = row_count;
  return removed_count > 0;
end;
$$;

revoke all on function public.claim_vantage_account_login(uuid, uuid) from public, anon, authenticated;
revoke all on function public.release_vantage_account_login(uuid, uuid) from public, anon, authenticated;
grant execute on function public.claim_vantage_account_login(uuid, uuid) to service_role;
grant execute on function public.release_vantage_account_login(uuid, uuid) to service_role;
