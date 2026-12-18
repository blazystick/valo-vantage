-- VANTAGE Smart Security: idempotency for paid AI video analysis requests.
create table if not exists public.ai_request_idempotency (
  user_id uuid not null references auth.users(id) on delete cascade,
  idempotency_key text not null,
  action text not null,
  status text not null default 'processing'
    check (status in ('processing', 'completed')),
  locked_until timestamptz not null default (now() + interval '4 minutes'),
  response jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, idempotency_key)
);

alter table public.ai_request_idempotency enable row level security;

create index if not exists ai_request_idempotency_created_at_idx
  on public.ai_request_idempotency (created_at);

create or replace function public.claim_ai_request(p_key text, p_action text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_request public.ai_request_idempotency%rowtype;
begin
  if v_user_id is null then
    return jsonb_build_object('status', 'unauthorized');
  end if;
  if p_action <> 'analyze-video'
     or p_key !~ '^[0-9a-fA-F-]{36}$' then
    return jsonb_build_object('status', 'invalid');
  end if;

  insert into public.ai_request_idempotency
    (user_id, idempotency_key, action, status, locked_until)
  values
    (v_user_id, p_key, p_action, 'processing', now() + interval '4 minutes')
  on conflict (user_id, idempotency_key) do nothing;

  select *
    into v_request
    from public.ai_request_idempotency
   where user_id = v_user_id
     and idempotency_key = p_key
   for update;

  if v_request.action <> p_action then
    return jsonb_build_object('status', 'invalid');
  end if;
  if v_request.status = 'completed' then
    return jsonb_build_object('status', 'completed', 'response', v_request.response);
  end if;
  if v_request.locked_until > now() then
    return jsonb_build_object('status', 'processing');
  end if;

  update public.ai_request_idempotency
     set status = 'processing',
         locked_until = now() + interval '4 minutes',
         updated_at = now()
   where user_id = v_user_id
     and idempotency_key = p_key;

  return jsonb_build_object('status', 'claimed');
end;
$$;

create or replace function public.complete_ai_request(p_key text, p_action text, p_response jsonb)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or p_action <> 'analyze-video' then
    return false;
  end if;

  update public.ai_request_idempotency
     set status = 'completed',
         response = p_response,
         locked_until = now(),
         updated_at = now()
   where user_id = auth.uid()
     and idempotency_key = p_key
     and action = p_action
     and status = 'processing';

  return found;
end;
$$;

revoke all on function public.claim_ai_request(text, text) from public, anon;
revoke all on function public.complete_ai_request(text, text, jsonb) from public, anon;
grant execute on function public.claim_ai_request(text, text) to authenticated;
grant execute on function public.complete_ai_request(text, text, jsonb) to authenticated;
