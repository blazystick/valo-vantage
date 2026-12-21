-- Enforce explicit admin kicks on API requests, not just refresh-token renewal.
-- Auth access JWTs remain stateless until expiry; checking auth.sessions lets
-- trusted Edge Functions reject a token as soon as its session row is deleted.
create or replace function public.vantage_auth_session_is_active(
  p_session_id uuid,
  p_user_id uuid
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
      from auth.sessions s
     where s.id = p_session_id
       and s.user_id = p_user_id
  );
$$;

revoke all on function public.vantage_auth_session_is_active(uuid, uuid) from public, anon, authenticated;
grant execute on function public.vantage_auth_session_is_active(uuid, uuid) to service_role;
