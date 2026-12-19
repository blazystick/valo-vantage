-- Allow authenticated users to update only their own analysis log status.
-- This lets the frontend create a processing row and finalize that same row.
grant update (status, duration_seconds, error_message)
  on table public.analysis_logs to authenticated;

do $$
begin
  if not exists (
    select 1
      from pg_policies
     where schemaname = 'public'
       and tablename = 'analysis_logs'
       and policyname = 'Users can update own analysis logs'
  ) then
    create policy "Users can update own analysis logs"
      on public.analysis_logs
      for update
      to authenticated
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  end if;
end
$$;
