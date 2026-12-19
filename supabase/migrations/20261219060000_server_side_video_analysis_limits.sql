-- Server-enforced VANTAGE video-analysis concurrency and usage limits.
-- Limits count accepted analysis attempts, not browser state:
-- 1 active request per account, 1 request/minute and 5/day per account,
-- plus 10 requests/minute and 100/day across the whole site.

create index if not exists ai_request_idempotency_user_created_at_idx
  on public.ai_request_idempotency (user_id, created_at desc);

create or replace function public.claim_ai_request(p_key text, p_action text)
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
  v_user_day_count integer := 0;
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

  -- Serialize claims globally and per user so simultaneous requests cannot
  -- race past the quota checks.
  perform pg_advisory_xact_lock(hashtextextended('vantage:analysis:global', 0));
  perform pg_advisory_xact_lock(hashtextextended('vantage:analysis:user:' || v_user_id::text, 0));

  select *
    into v_request
    from public.ai_request_idempotency
   where user_id = v_user_id
     and idempotency_key = p_key
   for update;
  v_existing := found;

  if v_existing then
    if v_request.action <> p_action then
      return jsonb_build_object('status', 'invalid');
    end if;
    if v_request.status = 'completed' then
      return jsonb_build_object('status', 'completed', 'response', v_request.response);
    end if;
    if v_request.locked_until > v_now then
      return jsonb_build_object('status', 'processing');
    end if;
  end if;

  -- A new key cannot bypass an existing in-flight analysis after refresh,
  -- opening another tab, or manually calling the Edge Function.
  select *
    into v_active
    from public.ai_request_idempotency
   where user_id = v_user_id
     and status = 'processing'
     and locked_until > v_now
     and idempotency_key <> p_key
   order by created_at desc
   limit 1;
  if found then
    return jsonb_build_object(
      'status', 'active',
      'retry_after_seconds', greatest(1, ceil(extract(epoch from (v_active.locked_until - v_now)))::integer)
    );
  end if;

  select count(*)::integer into v_user_minute_count
    from public.ai_request_idempotency
   where user_id = v_user_id
     and created_at > v_now - interval '1 minute';
  if v_user_minute_count >= 1 then
    return jsonb_build_object('status', 'user_minute_limit', 'retry_after_seconds', 60);
  end if;

  select count(*)::integer into v_user_day_count
    from public.ai_request_idempotency
   where user_id = v_user_id
     and created_at > v_now - interval '24 hours';
  if v_user_day_count >= 5 then
    return jsonb_build_object('status', 'user_daily_limit', 'retry_after_seconds', 86400);
  end if;

  select count(*)::integer into v_site_minute_count
    from public.ai_request_idempotency
   where created_at > v_now - interval '1 minute';
  if v_site_minute_count >= 10 then
    return jsonb_build_object('status', 'site_minute_limit', 'retry_after_seconds', 60);
  end if;

  select count(*)::integer into v_site_day_count
    from public.ai_request_idempotency
   where created_at > v_now - interval '24 hours';
  if v_site_day_count >= 100 then
    return jsonb_build_object('status', 'site_daily_limit', 'retry_after_seconds', 86400);
  end if;

  if v_existing then
    update public.ai_request_idempotency
       set status = 'processing',
           response = null,
           locked_until = v_now + interval '20 minutes',
           created_at = v_now,
           updated_at = v_now
     where user_id = v_user_id
       and idempotency_key = p_key;
  else
    insert into public.ai_request_idempotency
      (user_id, idempotency_key, action, status, locked_until, created_at, updated_at)
    values
      (v_user_id, p_key, p_action, 'processing', v_now + interval '20 minutes', v_now, v_now);
  end if;

  return jsonb_build_object('status', 'claimed');
end;
$$;

revoke all on function public.claim_ai_request(text, text) from public, anon;
grant execute on function public.claim_ai_request(text, text) to authenticated;

-- Keep the active lease alive long enough for full-frame preparation and Gemini work.
create or replace function public.complete_ai_request(p_key text, p_action text, p_response jsonb)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null
     or p_action not in ('analyze-video', 'analyze-frames')
     or p_key is null
     or p_key !~ '^[0-9a-fA-F-]{36}$' then
    return false;
  end if;

  update public.ai_request_idempotency
     set status = 'completed',
         response = p_response,
         locked_until = now(),
         updated_at = now()
   where user_id = auth.uid()
     and idempotency_key = p_key
     and action = p_action
     and status = 'processing';

  return found;
end;
$$;

revoke all on function public.complete_ai_request(text, text, jsonb) from public, anon;
grant execute on function public.complete_ai_request(text, text, jsonb) to authenticated;
