-- These RPCs are only called by trusted Edge Functions after they validate the user's
-- Supabase access token. They accept an explicit user id and are executable only by
-- service_role; browser roles cannot invoke them through PostgREST.

create or replace function public.accept_vantage_key_resume(p_user_id uuid)
returns boolean language plpgsql security definer set search_path to ''
as $function$
declare v_updated integer := 0;
begin
  if p_user_id is null then return false; end if;
  update public.access_keys as ak
     set resume_pending = false
    from public.account_memberships as am
   where am.user_id = p_user_id and am.access_key_id = ak.id
     and ak.resume_pending = true and ak.is_paused = false and ak.revoked_at is null;
  get diagnostics v_updated = row_count;
  return v_updated > 0;
end;
$function$;

create or replace function public.claim_ai_chat_rate_limit(p_user_id uuid)
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare
  v_window timestamptz := date_trunc('minute', statement_timestamp());
  v_count integer;
  v_retry_after integer;
begin
  if p_user_id is null then return jsonb_build_object('allowed', false, 'status', 'unauthorized'); end if;
  insert into public.ai_chat_rate_limits (user_id, window_started_at, request_count, updated_at)
  values (p_user_id, v_window, 1, statement_timestamp())
  on conflict (user_id) do update
    set window_started_at = excluded.window_started_at,
        request_count = case when public.ai_chat_rate_limits.window_started_at < excluded.window_started_at
          then 1 else public.ai_chat_rate_limits.request_count + 1 end,
        updated_at = statement_timestamp()
    where public.ai_chat_rate_limits.window_started_at < excluded.window_started_at
       or public.ai_chat_rate_limits.request_count < 20
  returning request_count into v_count;
  if v_count is null then
    v_retry_after := greatest(1, ceil(extract(epoch from ((v_window + interval '1 minute') - statement_timestamp())))::integer);
    return jsonb_build_object('allowed', false, 'status', 'rate_limited', 'limit', 20, 'retry_after_seconds', v_retry_after);
  end if;
  return jsonb_build_object('allowed', true, 'limit', 20, 'remaining', 20 - v_count,
    'retry_after_seconds', greatest(1, ceil(extract(epoch from ((v_window + interval '1 minute') - statement_timestamp())))::integer));
end;
$function$;

create or replace function public.claim_ai_request(p_user_id uuid, p_key text, p_action text, p_followup boolean)
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare
  v_request public.ai_request_idempotency%rowtype;
  v_active public.ai_request_idempotency%rowtype;
  v_existing boolean := false;
  v_user_minute_count integer := 0;
  v_site_minute_count integer := 0;
  v_site_day_count integer := 0;
  v_now timestamptz := clock_timestamp();
begin
  if p_user_id is null then return jsonb_build_object('status', 'unauthorized'); end if;
  if p_action not in ('analyze-video', 'analyze-frames') or p_key is null or p_key !~ '^[0-9a-fA-F-]{36}$' then
    return jsonb_build_object('status', 'invalid');
  end if;
  perform pg_advisory_xact_lock(hashtextextended('vantage:analysis:global', 0));
  perform pg_advisory_xact_lock(hashtextextended('vantage:analysis:user:' || p_user_id::text, 0));
  select * into v_request from public.ai_request_idempotency
   where user_id = p_user_id and idempotency_key = p_key for update;
  v_existing := found;
  if v_existing and v_request.action <> p_action then return jsonb_build_object('status', 'invalid'); end if;
  if p_followup then
    if not v_existing or p_action <> 'analyze-frames' or v_request.status <> 'completed'
       or coalesce((v_request.response->'analysis'->>'needsMoreFrames')::boolean, false) is not true then
      return jsonb_build_object('status', 'followup_not_allowed');
    end if;
    if v_request.followup_count >= 1 then return jsonb_build_object('status', 'followup_limit'); end if;
    update public.ai_request_idempotency set status = 'processing', response = null,
      locked_until = v_now + interval '20 minutes', followup_count = followup_count + 1, updated_at = v_now
     where user_id = p_user_id and idempotency_key = p_key;
    return jsonb_build_object('status', 'claimed');
  end if;
  if v_existing then
    if v_request.status = 'completed' then return jsonb_build_object('status', 'completed', 'response', v_request.response); end if;
    if v_request.locked_until > v_now then return jsonb_build_object('status', 'processing'); end if;
  end if;
  select * into v_active from public.ai_request_idempotency
   where user_id = p_user_id and status = 'processing' and locked_until > v_now and idempotency_key <> p_key
   order by created_at desc limit 1;
  if found then return jsonb_build_object('status', 'active',
    'retry_after_seconds', greatest(1, ceil(extract(epoch from (v_active.locked_until - v_now)))::integer)); end if;
  select count(*)::integer into v_user_minute_count from public.ai_request_idempotency
   where user_id = p_user_id and created_at > v_now - interval '1 minute' and action in ('analyze-video', 'analyze-frames');
  if v_user_minute_count >= 1 then return jsonb_build_object('status', 'user_minute_limit', 'retry_after_seconds', 60); end if;
  select count(*)::integer into v_site_minute_count from public.ai_request_idempotency
   where created_at > v_now - interval '1 minute' and action in ('analyze-video', 'analyze-frames');
  if v_site_minute_count >= 10 then return jsonb_build_object('status', 'site_minute_limit', 'retry_after_seconds', 60); end if;
  select count(*)::integer into v_site_day_count from public.ai_request_idempotency
   where created_at > v_now - interval '24 hours' and action in ('analyze-video', 'analyze-frames');
  if v_site_day_count >= 100 then return jsonb_build_object('status', 'site_daily_limit', 'retry_after_seconds', 86400); end if;
  if v_existing then
    update public.ai_request_idempotency set status = 'processing', response = null,
      locked_until = v_now + interval '20 minutes', created_at = v_now, updated_at = v_now
     where user_id = p_user_id and idempotency_key = p_key;
  else
    insert into public.ai_request_idempotency (user_id, idempotency_key, action, status, locked_until, created_at, updated_at)
    values (p_user_id, p_key, p_action, 'processing', v_now + interval '20 minutes', v_now, v_now);
  end if;
  return jsonb_build_object('status', 'claimed');
end;
$function$;

create or replace function public.claim_video_analysis_job(p_job_id uuid, p_user_id uuid)
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare v_job public.video_analysis_jobs%rowtype;
begin
  if p_user_id is null then return jsonb_build_object('status', 'unauthorized'); end if;
  select * into v_job from public.video_analysis_jobs where id = p_job_id and user_id = p_user_id for update;
  if not found then return jsonb_build_object('status', 'not_found'); end if;
  if v_job.status = 'completed' then return jsonb_build_object('status', 'completed', 'result', v_job.result); end if;
  if v_job.status = 'failed' then return jsonb_build_object('status', 'failed', 'error', coalesce(v_job.error_message, 'Analysis failed.')); end if;
  if v_job.status = 'processing' and v_job.locked_until > now() then return jsonb_build_object('status', 'processing'); end if;
  update public.video_analysis_jobs set status = 'processing', locked_until = now() + interval '3 minutes', error_message = null
   where id = p_job_id and user_id = p_user_id;
  return jsonb_build_object('status', 'claimed', 'id', v_job.id, 'gemini_file_name', v_job.gemini_file_name,
    'gemini_file_uri', v_job.gemini_file_uri, 'mime_type', v_job.mime_type);
end;
$function$;

create or replace function public.complete_ai_request(p_user_id uuid, p_key text, p_action text, p_response jsonb)
returns boolean language plpgsql security definer set search_path to ''
as $function$
begin
  if p_user_id is null or p_action not in ('analyze-video', 'analyze-frames') or p_key is null or p_key !~ '^[0-9a-fA-F-]{36}$' then return false; end if;
  update public.ai_request_idempotency set status = 'completed', response = p_response, locked_until = now(), updated_at = now()
   where user_id = p_user_id and idempotency_key = p_key and action = p_action and status = 'processing';
  return found;
end;
$function$;

create or replace function public.expire_stale_ai_request(p_user_id uuid, p_key text)
returns boolean language plpgsql security definer set search_path to ''
as $function$
begin
  if p_user_id is null or p_key is null or p_key !~ '^[0-9a-fA-F-]{36}$' then return false; end if;
  delete from public.ai_request_idempotency where user_id = p_user_id and idempotency_key = p_key
    and status = 'processing' and updated_at < now() - interval '30 minutes';
  return found;
end;
$function$;

create or replace function public.fail_ai_request(p_user_id uuid, p_key text, p_action text, p_error jsonb default '{}'::jsonb)
returns boolean language plpgsql security definer set search_path to ''
as $function$
begin
  if p_user_id is null or p_action not in ('analyze-video', 'analyze-frames') or p_key is null or p_key !~ '^[0-9a-fA-F-]{36}$' then return false; end if;
  update public.ai_request_idempotency set locked_until = now(), updated_at = now()
   where user_id = p_user_id and idempotency_key = p_key and action = p_action and status = 'processing';
  return found;
end;
$function$;

revoke all on function public.accept_vantage_key_resume() from public, anon, authenticated;
revoke all on function public.claim_ai_chat_rate_limit() from public, anon, authenticated;
revoke all on function public.claim_ai_request(text, text, boolean) from public, anon, authenticated;
revoke all on function public.claim_video_analysis_job(uuid) from public, anon, authenticated;
revoke all on function public.complete_ai_request(text, text, jsonb) from public, anon, authenticated;
revoke all on function public.expire_stale_ai_request(text) from public, anon, authenticated;
revoke all on function public.fail_ai_request(text, text, jsonb) from public, anon, authenticated;
revoke all on function public.accept_vantage_key_resume(uuid) from public, anon, authenticated;
revoke all on function public.claim_ai_chat_rate_limit(uuid) from public, anon, authenticated;
revoke all on function public.claim_ai_request(uuid, text, text, boolean) from public, anon, authenticated;
revoke all on function public.claim_video_analysis_job(uuid, uuid) from public, anon, authenticated;
revoke all on function public.complete_ai_request(uuid, text, text, jsonb) from public, anon, authenticated;
revoke all on function public.expire_stale_ai_request(uuid, text) from public, anon, authenticated;
revoke all on function public.fail_ai_request(uuid, text, text, jsonb) from public, anon, authenticated;
grant execute on function public.accept_vantage_key_resume(uuid) to service_role;
grant execute on function public.claim_ai_chat_rate_limit(uuid) to service_role;
grant execute on function public.claim_ai_request(uuid, text, text, boolean) to service_role;
grant execute on function public.claim_video_analysis_job(uuid, uuid) to service_role;
grant execute on function public.complete_ai_request(uuid, text, text, jsonb) to service_role;
grant execute on function public.expire_stale_ai_request(uuid, text) to service_role;
grant execute on function public.fail_ai_request(uuid, text, text, jsonb) to service_role;
drop function public.accept_vantage_key_resume();
drop function public.claim_ai_chat_rate_limit();
drop function public.claim_ai_request(text, text, boolean);
drop function public.claim_video_analysis_job(uuid);
drop function public.complete_ai_request(text, text, jsonb);
drop function public.expire_stale_ai_request(text);
drop function public.fail_ai_request(text, text, jsonb);
