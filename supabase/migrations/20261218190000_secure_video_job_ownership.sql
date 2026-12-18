-- Prevent authenticated clients from attaching arbitrary Gemini file URIs to their own jobs.
-- video-analysis verifies the signed-in user and inserts the job with the service role.
drop policy if exists "Users can create their own video analysis jobs" on public.video_analysis_jobs;
revoke insert on table public.video_analysis_jobs from anon, authenticated;
grant insert on table public.video_analysis_jobs to service_role;
