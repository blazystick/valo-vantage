alter table public.account_device_sessions
  add column if not exists device_public_key text;

create or replace function public.reset_vantage_user_device(p_user_id uuid, p_admin_id uuid)
returns boolean
language plpgsql
security definer
set search_path to ''
as $function$
declare
  now_at timestamptz := clock_timestamp();
begin
  if exists (select 1 from public.admin_users where user_id = p_user_id and role = 'admin') then
    raise exception 'Admin device cannot be reset here';
  end if;

  delete from auth.sessions where user_id = p_user_id;
  insert into public.account_device_sessions(user_id, device_hash, device_public_key, reset_by, reset_at, bound_at)
  values (p_user_id, null, null, p_admin_id, now_at, now_at)
  on conflict (user_id) do update
    set device_hash = null, device_public_key = null, reset_by = excluded.reset_by,
        reset_at = excluded.reset_at, bound_at = excluded.bound_at;

  insert into public.admin_audit_logs(admin_id, target_user_id, action, reason, details)
  values (p_admin_id, p_user_id, 'device_reset', 'Device reset and all sessions revoked',
    jsonb_build_object('sessions_revoked', true, 'cryptographic_device_binding_cleared', true));
  return true;
end;
$function$;

revoke all on function public.reset_vantage_user_device(uuid, uuid) from public, anon, authenticated;
grant execute on function public.reset_vantage_user_device(uuid, uuid) to service_role;
