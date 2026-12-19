-- Ensure signed-in users can create an analysis log for themselves.
-- The frontend records a processing row immediately, then updates that same row.
grant insert (
  user_id,
  file_name,
  file_size_bytes,
  video_duration_seconds,
  status,
  duration_seconds,
  error_message,
  details
) on table public.analysis_logs to authenticated;

do $$
begin
  if not exists (
    select 1
      from pg_policies
     where schemaname = 'public'
       and tablename = 'analysis_logs'
       and policyname = 'Users can insert own analysis logs'
  ) then
    create policy "Users can insert own analysis logs"
      on public.analysis_logs
      for insert
      to authenticated
      with check (auth.uid() = user_id);
  end if;
end
$$;
