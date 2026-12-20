drop function if exists public.claim_ai_request(text, text);
create or replace function public.claim_ai_request(p_key text, p_action text, p_followup boolean)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_request public.ai_request_idempotency%rowtype;
  v_active public.ai_request_idempotency%rowtype;
  v_existing boolean := false;
  v_user_minute_count integer := 0;
  v_site_minute_count integer := 0;
  v_site_day_count integer := 0;
  v_now timestamptz := clock_timestamp();
begin
  if v_user_id is null then
    return jsonb_build_object('status', 'unauthorized');
  end if;
  if p_action not in ('analyze-video', 'analyze-frames')
     or p_key is null
     or p_key !~ '^[0-9a-fA-F-]{36}$' then
    return jsonb_build_object('status', 'invalid');
  end if;

  perform pg_advisory_xact_lock(hashtextextended('vantage:analysis:global', 0));
  perform pg_advisory_xact_lock(hashtextextended('vantage:analysis:user:' || v_user_id::text, 0));

  select * into v_request
    from public.ai_request_idempotency
   where user_id = v_user_id and idempotency_key = p_key
   for update;
  v_existing := found;

  if v_existing then
    if v_request.action <> p_action then
      return jsonb_build_object('status', 'invalid');
    end if;
    if v_request.status = 'completed' then
      if p_followup
         and p_action = 'analyze-frames'
         and coalesce((v_request.response->'analysis'->>'needsMoreFrames')::boolean, false) then
        update public.ai_request_idempotency
           set status = 'processing', response = null,
               locked_until = v_now + interval '20 minutes',
               updated_at = v_now
         where user_id = v_user_id and idempotency_key = p_key;
        return jsonb_build_object('status', 'claimed');
      end if;
      return jsonb_build_object('status', 'completed', 'response', v_request.response);
    end if;
    if v_request.locked_until > v_now then
      return jsonb_build_object('status', 'processing');
    end if;
  elsif p_followup then
    return jsonb_build_object('status', 'invalid');
  end if;

  select * into v_active
    from public.ai_request_idempotency
   where user_id = v_user_id
     and status = 'processing'
     and locked_until > v_now
     and idempotency_key <> p_key
   order by created_at desc
   limit 1;
  if found then
    return jsonb_build_object('status', 'active',
      'retry_after_seconds', greatest(1, ceil(extract(epoch from (v_active.locked_until - v_now)))::integer));
  end if;

  if not p_followup then
    select count(*)::integer into v_user_minute_count
      from public.ai_request_idempotency
     where user_id = v_user_id and created_at > v_now - interval '1 minute'
       and action in ('analyze-video', 'analyze-frames');
    if v_user_minute_count >= 1 then
      return jsonb_build_object('status', 'user_minute_limit', 'retry_after_seconds', 60);
    end if;

    select count(*)::integer into v_site_minute_count
      from public.ai_request_idempotency
     where created_at > v_now - interval '1 minute'
       and action in ('analyze-video', 'analyze-frames');
    if v_site_minute_count >= 10 then
      return jsonb_build_object('status', 'site_minute_limit', 'retry_after_seconds', 60);
    end if;

    select count(*)::integer into v_site_day_count
      from public.ai_request_idempotency
     where created_at > v_now - interval '24 hours'
       and action in ('analyze-video', 'analyze-frames');
    if v_site_day_count >= 100 then
      return jsonb_build_object('status', 'site_daily_limit', 'retry_after_seconds', 86400);
    end if;
  end if;

  if v_existing then
    update public.ai_request_idempotency
       set status = 'processing', response = null,
           locked_until = v_now + interval '20 minutes',
           created_at = v_now, updated_at = v_now
     where user_id = v_user_id and idempotency_key = p_key;
  else
    insert into public.ai_request_idempotency
      (user_id, idempotency_key, action, status, locked_until, created_at, updated_at)
    values
      (v_user_id, p_key, p_action, 'processing', v_now + interval '20 minutes', v_now, v_now);
  end if;
  return jsonb_build_object('status', 'claimed');
end;
$$;

revoke all on function public.claim_ai_request(text, text, boolean) from public, anon;
grant execute on function public.claim_ai_request(text, text, boolean) to authenticated;
