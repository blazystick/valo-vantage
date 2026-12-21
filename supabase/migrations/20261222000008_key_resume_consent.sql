-- Require an explicit account-owner acknowledgement after an administrator resumes a paused KEY.
alter table public.access_keys
  add column if not exists resume_pending boolean not null default false;

create or replace function public.accept_vantage_key_resume()
returns boolean
language plpgsql
security definer
set search_path = pg_catalog
as $$
declare
  v_user_id uuid := auth.uid();
  v_updated integer := 0;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  update public.access_keys as ak
  set resume_pending = false
  from public.account_memberships as am
  where am.user_id = v_user_id
    and am.access_key_id = ak.id
    and ak.resume_pending = true
    and ak.is_paused = false
    and ak.revoked_at is null;

  get diagnostics v_updated = row_count;
  return v_updated > 0;
end;
$$;

revoke all on function public.accept_vantage_key_resume() from public;
grant execute on function public.accept_vantage_key_resume() to authenticated;
