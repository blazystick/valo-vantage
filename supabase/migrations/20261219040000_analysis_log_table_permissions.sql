-- Ensure PostgREST can insert an analysis log and return its generated id.
-- Row ownership is still enforced by the existing INSERT RLS policy.
grant insert on table public.analysis_logs to authenticated;
grant select (id) on table public.analysis_logs to authenticated;
