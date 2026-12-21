-- Revoke refresh sessions for an account when an admin explicitly kicks it.
create or replace function public.kick_vantage_user_sessions(p_user_id uuid)
returns integer
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  removed_count integer := 0;
begin
  delete from auth.sessions where user_id = p_user_id;
  get diagnostics removed_count = row_count;
  return removed_count;
end;
$$;
revoke all on function public.kick_vantage_user_sessions(uuid) from public, anon, authenticated;
grant execute on function public.kick_vantage_user_sessions(uuid) to service_role;
