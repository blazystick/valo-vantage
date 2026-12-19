alter table public.analysis_logs
  drop constraint if exists analysis_logs_status_check;
alter table public.analysis_logs
  add constraint analysis_logs_status_check
  check (status in ('processing', 'success', 'failed', 'declined'));
