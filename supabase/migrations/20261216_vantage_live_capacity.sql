-- VANTAGE shared Gemini request meter. Run once in Supabase SQL Editor.
create table if not exists public.vantage_gemini_usage (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now()
);
create index if not exists vantage_gemini_usage_created_at_idx on public.vantage_gemini_usage (created_at desc);
alter table public.vantage_gemini_usage enable row level security;
revoke all on table public.vantage_gemini_usage from anon, authenticated;
grant all on table public.vantage_gemini_usage to service_role;
create or replace function public.vantage_capacity_status()
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_now timestamptz := now();
  v_day_start timestamptz := date_trunc('day', now() at time zone 'UTC') at time zone 'UTC';
  v_minute integer;
  v_day integer;
begin
  select count(*)::integer into v_minute from public.vantage_gemini_usage where created_at >= v_now - interval '1 minute';
  select count(*)::integer into v_day from public.vantage_gemini_usage where created_at >= v_day_start;
  return jsonb_build_object(
    'rpmUsed', v_minute, 'rpdUsed', v_day,
    'videosPerMinuteRemaining', greatest(0, floor((15 - v_minute)::numeric / 2)::integer),
    'videosTodayRemaining', greatest(0, floor((500 - v_day)::numeric / 2)::integer),
    'requestsPerMinuteLimit', 15, 'requestsPerDayLimit', 500, 'requestsPerVideoEstimate', 2
  );
end; $$;
create or replace function public.vantage_record_gemini_request()
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_now timestamptz := now();
  v_day_start timestamptz := date_trunc('day', now() at time zone 'UTC') at time zone 'UTC';
  v_minute integer;
  v_day integer;
begin
  perform pg_advisory_xact_lock(8200412);
  select count(*)::integer into v_minute from public.vantage_gemini_usage where created_at >= v_now - interval '1 minute';
  select count(*)::integer into v_day from public.vantage_gemini_usage where created_at >= v_day_start;
  if v_minute >= 15 or v_day >= 500 then return jsonb_build_object('allowed', false); end if;
  insert into public.vantage_gemini_usage default values;
  return jsonb_build_object('allowed', true);
end; $$;
revoke all on function public.vantage_capacity_status() from public;
grant execute on function public.vantage_capacity_status() to anon, authenticated;
revoke all on function public.vantage_record_gemini_request() from public, anon, authenticated;
grant execute on function public.vantage_record_gemini_request() to service_role;
