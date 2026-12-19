-- Analysis logs are written only by the authenticated Edge Function and read by the admin Edge Function.
alter table public.analysis_logs enable row level security;

revoke all on table public.analysis_logs from public, anon, authenticated;
grant all on table public.analysis_logs to service_role;

do $$
begin
  if to_regclass('public.analysis_logs_id_seq') is not null then
    execute 'revoke all on sequence public.analysis_logs_id_seq from public, anon, authenticated';
    execute 'grant usage, select on sequence public.analysis_logs_id_seq to service_role';
  end if;
end
$$;
