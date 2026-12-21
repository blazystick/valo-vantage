-- Atomic KEY replacement and device reset.
-- Both operations invalidate all existing Auth sessions before allowing a new sign-in.
create or replace function public.replace_vantage_user_key_with_existing(
  p_user_id uuid,
  p_key_hash text,
  p_admin_id uuid
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  selected_key public.access_keys%rowtype;
  old_key_id uuid;
  now_at timestamptz := clock_timestamp();
  expires_at_value timestamptz;
begin
  if exists (select 1 from public.admin_users where user_id = p_user_id and role = 'admin') then
    raise exception 'Admin KEY cannot be replaced through user rotation';
  end if;

  select * into selected_key from public.access_keys where key_hash = p_key_hash for update;
  if not found
    or selected_key.redeemed_by is not null
    or selected_key.revoked_at is not null
    or coalesce(selected_key.is_paused, false)
    or (selected_key.expires_at is not null and selected_key.expires_at <= now_at)
    or selected_key.duration_seconds < 60
    or selected_key.duration_seconds > 315360000 then
    raise exception 'KEY is not available for replacement';
  end if;

  select access_key_id into old_key_id
  from public.account_memberships where user_id = p_user_id for update;

  expires_at_value := now_at + make_interval(secs => selected_key.duration_seconds::double precision);
  delete from auth.sessions where user_id = p_user_id;

  if old_key_id is not null and old_key_id <> selected_key.id then
    delete from public.access_keys where id = old_key_id;
  end if;

  update public.access_keys
  set redeemed_by = p_user_id, redeemed_at = now_at, starts_at = now_at, expires_at = expires_at_value
  where id = selected_key.id;

  if exists (select 1 from public.account_memberships where user_id = p_user_id) then
    update public.account_memberships
    set access_key_id = selected_key.id, starts_at = now_at, expires_at = expires_at_value,
        extended_by = p_admin_id, updated_at = now_at
    where user_id = p_user_id;
  else
    insert into public.account_memberships(user_id, access_key_id, starts_at, expires_at, extended_by, updated_at)
    values (p_user_id, selected_key.id, now_at, expires_at_value, p_admin_id, now_at);
  end if;

  insert into public.access_key_logs(access_key_id, actor_user_id, target_user_id, action, details)
  values (selected_key.id, p_admin_id, p_user_id, 'assigned',
    jsonb_build_object('replaced', true, 'duration_seconds', selected_key.duration_seconds));
  return selected_key.id;
end;
$$;

revoke all on function public.replace_vantage_user_key_with_existing(uuid, text, uuid) from public, anon, authenticated;
grant execute on function public.replace_vantage_user_key_with_existing(uuid, text, uuid) to service_role;

create or replace function public.reset_vantage_user_device(
  p_user_id uuid,
  p_admin_id uuid
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  now_at timestamptz := clock_timestamp();
begin
  if exists (select 1 from public.admin_users where user_id = p_user_id and role = 'admin') then
    raise exception 'Admin device cannot be reset here';
  end if;

  delete from auth.sessions where user_id = p_user_id;
  insert into public.account_device_sessions(user_id, device_hash, reset_by, reset_at, bound_at)
  values (p_user_id, null, p_admin_id, now_at, now_at)
  on conflict (user_id) do update
    set device_hash = null, reset_by = excluded.reset_by,
        reset_at = excluded.reset_at, bound_at = excluded.bound_at;

  insert into public.admin_audit_logs(admin_id, target_user_id, action, reason, details)
  values (p_admin_id, p_user_id, 'device_reset', 'Device reset and all sessions revoked',
    jsonb_build_object('sessions_revoked', true));
  return true;
end;
$$;

revoke all on function public.reset_vantage_user_device(uuid, uuid) from public, anon, authenticated;
grant execute on function public.reset_vantage_user_device(uuid, uuid) to service_role;
