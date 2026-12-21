-- Store KEYs encrypted for admin-only recovery; hashes remain the lookup/authentication source.
alter table public.access_keys add column if not exists key_encrypted text;

drop function if exists public.replace_vantage_user_key(uuid, text, text, text, bigint, uuid, text);
create or replace function public.replace_vantage_user_key(
  p_user_id uuid,
  p_key_hash text,
  p_key_encrypted text,
  p_key_prefix text,
  p_key_suffix text,
  p_duration_seconds bigint,
  p_admin_id uuid,
  p_note text default null
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  now_at timestamptz := clock_timestamp();
  expires_at_value timestamptz;
  old_key_id uuid;
  new_key_id uuid;
begin
  if p_duration_seconds < 60 or p_duration_seconds > 315360000 then
    raise exception 'Invalid KEY duration';
  end if;
  if p_key_encrypted is null or length(p_key_encrypted) < 40 then
    raise exception 'Encrypted KEY is required';
  end if;
  if exists (select 1 from public.admin_users where user_id = p_user_id and role = 'admin') then
    raise exception 'Admin KEY cannot be replaced through user rotation';
  end if;

  select access_key_id into old_key_id
    from public.account_memberships where user_id = p_user_id for update;
  expires_at_value := now_at + make_interval(secs => p_duration_seconds::double precision);

  if old_key_id is not null then
    delete from public.access_keys where id = old_key_id;
  end if;

  insert into public.access_keys(
    key_hash, key_encrypted, key_prefix, key_suffix, duration_seconds, created_by, note,
    redeemed_by, redeemed_at, starts_at, expires_at
  ) values (
    p_key_hash, p_key_encrypted, p_key_prefix, p_key_suffix, p_duration_seconds, p_admin_id,
    left(coalesce(p_note, 'Admin KEY replacement'), 200),
    p_user_id, now_at, now_at, expires_at_value
  ) returning id into new_key_id;

  if exists (select 1 from public.account_memberships where user_id = p_user_id) then
    update public.account_memberships set
      access_key_id = new_key_id, starts_at = now_at, expires_at = expires_at_value,
      extended_by = p_admin_id, updated_at = now_at
    where user_id = p_user_id;
  else
    insert into public.account_memberships(user_id, access_key_id, starts_at, expires_at, extended_by, updated_at)
    values (p_user_id, new_key_id, now_at, expires_at_value, p_admin_id, now_at);
  end if;

  insert into public.access_key_logs(access_key_id, actor_user_id, target_user_id, action, details)
  values (new_key_id, p_admin_id, p_user_id, 'created', jsonb_build_object('replaced', true, 'duration_seconds', p_duration_seconds));
  insert into public.access_key_logs(access_key_id, actor_user_id, target_user_id, action, details)
  values (new_key_id, p_admin_id, p_user_id, 'assigned', jsonb_build_object('duration_seconds', p_duration_seconds));
  return new_key_id;
end;
$$;
revoke all on function public.replace_vantage_user_key(uuid, text, text, text, text, bigint, uuid, text) from public, anon, authenticated;
grant execute on function public.replace_vantage_user_key(uuid, text, text, text, text, bigint, uuid, text) to service_role;
