-- Shared per-user chat rate limit for coach-chat and ai-coach chat.
-- One row per user keeps this table bounded instead of storing every request.
create table if not exists public.ai_chat_rate_limits (
  user_id uuid primary key references auth.users(id) on delete cascade,
  window_started_at timestamptz not null,
  request_count integer not null default 0 check (request_count between 1 and 20),
  updated_at timestamptz not null default statement_timestamp()
);

alter table public.ai_chat_rate_limits enable row level security;
revoke all on table public.ai_chat_rate_limits from anon, authenticated;
grant all on table public.ai_chat_rate_limits to service_role;

create or replace function public.claim_ai_chat_rate_limit()
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', statement_timestamp());
  v_count integer;
  v_retry_after integer;
begin
  if v_user_id is null then
    return jsonb_build_object('allowed', false, 'status', 'unauthorized');
  end if;

  insert into public.ai_chat_rate_limits (user_id, window_started_at, request_count, updated_at)
  values (v_user_id, v_window, 1, statement_timestamp())
  on conflict (user_id) do update
    set window_started_at = excluded.window_started_at,
        request_count = case
          when public.ai_chat_rate_limits.window_started_at < excluded.window_started_at then 1
          else public.ai_chat_rate_limits.request_count + 1
        end,
        updated_at = statement_timestamp()
    where public.ai_chat_rate_limits.window_started_at < excluded.window_started_at
       or public.ai_chat_rate_limits.request_count < 20
  returning request_count into v_count;

  if v_count is null then
    v_retry_after := greatest(
      1,
      ceil(extract(epoch from ((v_window + interval '1 minute') - statement_timestamp())))::integer
    );
    return jsonb_build_object(
      'allowed', false,
      'status', 'rate_limited',
      'limit', 20,
      'retry_after_seconds', v_retry_after
    );
  end if;

  return jsonb_build_object(
    'allowed', true,
    'limit', 20,
    'remaining', 20 - v_count,
    'retry_after_seconds', greatest(
      1,
      ceil(extract(epoch from ((v_window + interval '1 minute') - statement_timestamp())))::integer
    )
  );
end;
$$;

revoke all on function public.claim_ai_chat_rate_limit() from public, anon;
grant execute on function public.claim_ai_chat_rate_limit() to authenticated;

comment on function public.claim_ai_chat_rate_limit()
is 'Atomically enforces a shared limit of 20 chat requests per authenticated user per minute across VANTAGE chat Edge Functions.';
