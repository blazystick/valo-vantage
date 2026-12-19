-- VANTAGE security hardening: trusted server-side video result writes and auth throttling.
-- Existing users, analysis jobs and quota records are preserved.

create or replace function public.finish_video_analysis_job(
  p_job_id uuid,
  p_status text,
  p_result jsonb default null,
  p_error text default null
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- Only the video-analysis Edge Function's service-role request may finish a job.
  -- The Edge Function first validates the user JWT and claims a job owned by that user.
  if coalesce(auth.role(), '') <> 'service_role'
     or p_status not in ('pending', 'completed', 'failed') then
    return false;
  end if;

  update public.video_analysis_jobs
     set status = p_status,
         result = case when p_status = 'completed' then p_result else result end,
         error_message = case when p_status = 'failed' then left(coalesce(p_error, 'Analysis failed.'), 500) else null end,
         locked_until = null
   where id = p_job_id
     and status = 'processing';

  return found;
end;
$$;

revoke all on function public.finish_video_analysis_job(uuid, text, jsonb, text) from public, anon, authenticated;
grant execute on function public.finish_video_analysis_job(uuid, text, jsonb, text) to service_role;

-- Compact rolling counters keyed by HMAC hashes; no usernames or IP addresses are stored.
create table if not exists public.auth_attempt_rate_limits (
  key_hash text primary key check (key_hash ~ '^[0-9a-f]{64}$'),
  window_started_at timestamptz not null,
  request_count integer not null check (request_count >= 1),
  updated_at timestamptz not null default now()
);

alter table public.auth_attempt_rate_limits enable row level security;
revoke all on table public.auth_attempt_rate_limits from public, anon, authenticated;
grant all on table public.auth_attempt_rate_limits to service_role;

create index if not exists auth_attempt_rate_limits_window_idx
  on public.auth_attempt_rate_limits (window_started_at);

create or replace function public.claim_auth_rate_limit(
  p_key text,
  p_window_seconds integer,
  p_limit integer
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_now timestamptz := clock_timestamp();
  v_window_start timestamptz;
  v_count integer;
  v_retry integer;
begin
  if p_key is null or p_key !~ '^[0-9a-f]{64}$'
     or p_window_seconds is null or p_window_seconds < 30 or p_window_seconds > 86400
     or p_limit is null or p_limit < 1 or p_limit > 100 then
    return jsonb_build_object('allowed', false, 'status', 'invalid');
  end if;

  v_window_start := v_now - make_interval(secs => p_window_seconds);

  insert into public.auth_attempt_rate_limits (key_hash, window_started_at, request_count, updated_at)
  values (p_key, v_now, 1, v_now)
  on conflict (key_hash) do update
    set window_started_at = case
          when public.auth_attempt_rate_limits.window_started_at <= v_window_start then v_now
          else public.auth_attempt_rate_limits.window_started_at
        end,
        request_count = case
          when public.auth_attempt_rate_limits.window_started_at <= v_window_start then 1
          else public.auth_attempt_rate_limits.request_count + 1
        end,
        updated_at = v_now
    where public.auth_attempt_rate_limits.window_started_at <= v_window_start
       or public.auth_attempt_rate_limits.request_count < p_limit
  returning request_count into v_count;

  if v_count is null then
    select greatest(1, ceil(extract(epoch from
      (window_started_at + make_interval(secs => p_window_seconds) - v_now)))::integer)
      into v_retry
      from public.auth_attempt_rate_limits
     where key_hash = p_key;

    return jsonb_build_object(
      'allowed', false,
      'status', 'rate_limited',
      'limit', p_limit,
      'retry_after_seconds', coalesce(v_retry, p_window_seconds)
    );
  end if;

  -- Opportunistic cleanup keeps this small table bounded without a scheduled job.
  if mod(extract(epoch from v_now)::bigint, 100) = 0 then
    delete from public.auth_attempt_rate_limits
     where window_started_at < v_now - interval '2 days';
  end if;

  return jsonb_build_object(
    'allowed', true,
    'limit', p_limit,
    'remaining', greatest(0, p_limit - v_count)
  );
end;
$$;

revoke all on function public.claim_auth_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.claim_auth_rate_limit(text, integer, integer) to service_role;
