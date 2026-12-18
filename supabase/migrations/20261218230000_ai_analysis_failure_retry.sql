-- Release a failed video-analysis idempotency lock so the user can retry immediately.
create or replace function public.fail_ai_request(p_key text, p_action text, p_error jsonb default '{}'::jsonb)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or p_action <> 'analyze-video'
     or p_key !~ '^[0-9a-fA-F-]{36}$' then
    return false;
  end if;

  update public.ai_request_idempotency
     set locked_until = now(),
         updated_at = now()
   where user_id = auth.uid()
     and idempotency_key = p_key
     and action = p_action
     and status = 'processing';

  return found;
end;
$$;

revoke all on function public.fail_ai_request(text, text, jsonb) from public, anon;
grant execute on function public.fail_ai_request(text, text, jsonb) to authenticated;
