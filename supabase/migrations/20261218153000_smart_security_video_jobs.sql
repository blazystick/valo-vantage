-- VANTAGE Smart Security: atomic, idempotent video-analysis job claims.
-- Run this migration in the Supabase SQL Editor before deploying the matching Edge Function.

alter table public.video_analysis_jobs
  add column if not exists status text not null default 'pending',
  add column if not exists locked_until timestamptz,
  add column if not exists result jsonb,
  add column if not exists error_message text;

alter table public.video_analysis_jobs
  drop constraint if exists video_analysis_jobs_status_check;

alter table public.video_analysis_jobs
  add constraint video_analysis_jobs_status_check
  check (status in ('pending', 'processing', 'completed', 'failed'));

create index if not exists video_analysis_jobs_status_locked_until_idx
  on public.video_analysis_jobs (status, locked_until);

create or replace function public.claim_video_analysis_job(p_job_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_job public.video_analysis_jobs%rowtype;
begin
  if auth.uid() is null then
    return jsonb_build_object('status', 'unauthorized');
  end if;

  select *
    into v_job
    from public.video_analysis_jobs
   where id = p_job_id
     and user_id = auth.uid()
   for update;

  if not found then
    return jsonb_build_object('status', 'not_found');
  end if;

  if v_job.status = 'completed' then
    return jsonb_build_object('status', 'completed', 'result', v_job.result);
  end if;

  if v_job.status = 'failed' then
    return jsonb_build_object('status', 'failed', 'error', coalesce(v_job.error_message, 'Analysis failed.'));
  end if;

  if v_job.status = 'processing' and v_job.locked_until > now() then
    return jsonb_build_object('status', 'processing');
  end if;

  update public.video_analysis_jobs
     set status = 'processing',
         locked_until = now() + interval '3 minutes',
         error_message = null
   where id = p_job_id;

  return jsonb_build_object(
    'status', 'claimed',
    'id', v_job.id,
    'gemini_file_name', v_job.gemini_file_name,
    'gemini_file_uri', v_job.gemini_file_uri,
    'mime_type', v_job.mime_type
  );
end;
$$;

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
  if auth.uid() is null
     or p_status not in ('pending', 'completed', 'failed') then
    return false;
  end if;

  update public.video_analysis_jobs
     set status = p_status,
         result = case when p_status = 'completed' then p_result else result end,
         error_message = case when p_status = 'failed' then left(coalesce(p_error, 'Analysis failed.'), 500) else null end,
         locked_until = null
   where id = p_job_id
     and user_id = auth.uid()
     and status = 'processing';

  return found;
end;
$$;

revoke all on function public.claim_video_analysis_job(uuid) from public, anon;
revoke all on function public.finish_video_analysis_job(uuid, text, jsonb, text) from public, anon;
grant execute on function public.claim_video_analysis_job(uuid) to authenticated;
grant execute on function public.finish_video_analysis_job(uuid, text, jsonb, text) to authenticated;
