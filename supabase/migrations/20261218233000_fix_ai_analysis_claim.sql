-- Fix first-claim handling for idempotent video analysis requests.
-- The previous function inserted a new row with status=processing, then immediately
-- interpreted that same new row as an already-running request. That prevented
-- every fresh analysis from ever reaching Gemini.

create or replace function public.claim_ai_request(p_key text, p_action text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_request public.ai_request_idempotency%rowtype;
  v_inserted integer := 0;
begin
  if v_user_id is null then
    return jsonb_build_object('status', 'unauthorized');
  end if;
  if p_action <> 'analyze-video'
     or p_key is null
     or p_key !~ '^[0-9a-fA-F-]{36}$' then
    return jsonb_build_object('status', 'invalid');
  end if;

  insert into public.ai_request_idempotency
    (user_id, idempotency_key, action, status, locked_until)
  values
    (v_user_id, p_key, p_action, 'processing', now() + interval '4 minutes')
  on conflict (user_id, idempotency_key) do nothing;

  get diagnostics v_inserted = row_count;

  -- A row inserted by this call is now owned by this request.
  if v_inserted = 1 then
    return jsonb_build_object('status', 'claimed');
  end if;

  select *
    into v_request
    from public.ai_request_idempotency
   where user_id = v_user_id
     and idempotency_key = p_key
   for update;

  if not found or v_request.action <> p_action then
    return jsonb_build_object('status', 'invalid');
  end if;
  if v_request.status = 'completed' then
    return jsonb_build_object('status', 'completed', 'response', v_request.response);
  end if;
  if v_request.locked_until > now() then
    return jsonb_build_object('status', 'processing');
  end if;

  update public.ai_request_idempotency
     set status = 'processing',
         locked_until = now() + interval '4 minutes',
         updated_at = now()
   where user_id = v_user_id
     and idempotency_key = p_key;

  return jsonb_build_object('status', 'claimed');
end;
$$;

revoke all on function public.claim_ai_request(text, text) from public, anon;
grant execute on function public.claim_ai_request(text, text) to authenticated;
