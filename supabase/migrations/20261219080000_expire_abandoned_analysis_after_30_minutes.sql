-- Remove abandoned in-progress analysis idempotency rows after 30 minutes.
-- The client calls this only when its local resume record is also older than 30 minutes.
create or replace function public.expire_stale_ai_request(p_key text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null
     or p_key is null
     or p_key !~ '^[0-9a-fA-F-]{36}$' then
    return false;
  end if;

  delete from public.ai_request_idempotency
   where user_id = auth.uid()
     and idempotency_key = p_key
     and status = 'processing'
     and updated_at < now() - interval '30 minutes';

  return found;
end;
$$;

revoke all on function public.expire_stale_ai_request(text) from public, anon;
grant execute on function public.expire_stale_ai_request(text) to authenticated;
