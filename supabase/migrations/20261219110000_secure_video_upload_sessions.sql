-- Server-side ownership, sequencing and rate limits for Gemini resumable uploads.
create table if not exists public.video_upload_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  upload_url_hash text not null unique check (upload_url_hash ~ '^[0-9a-f]{64}$'),
  expected_size bigint not null check (expected_size > 0 and expected_size <= 2147483648),
  uploaded_bytes bigint not null default 0 check (uploaded_bytes >= 0 and uploaded_bytes <= expected_size),
  status text not null default 'uploading'
    check (status in ('uploading', 'uploaded', 'completed', 'expired')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '2 hours')
);

alter table public.video_upload_sessions enable row level security;
revoke all on table public.video_upload_sessions from public, anon, authenticated;
grant all on table public.video_upload_sessions to service_role;

create index if not exists video_upload_sessions_user_status_idx
  on public.video_upload_sessions (user_id, status, expires_at);
create index if not exists video_upload_sessions_created_at_idx
  on public.video_upload_sessions (created_at desc);

create or replace function public.register_video_upload_session(
  p_user_id uuid,
  p_upload_url_hash text,
  p_expected_size bigint
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_now timestamptz := clock_timestamp();
  v_active_count integer := 0;
  v_user_minute_count integer := 0;
  v_site_minute_count integer := 0;
  v_site_day_count integer := 0;
begin
  if p_user_id is null
     or p_upload_url_hash is null
     or p_upload_url_hash !~ '^[0-9a-f]{64}$'
     or p_expected_size is null
     or p_expected_size <= 0
     or p_expected_size > 2147483648 then
    return jsonb_build_object('status', 'invalid');
  end if;

  perform pg_advisory_xact_lock(hashtextextended('vantage:video-upload:global', 0));
  perform pg_advisory_xact_lock(hashtextextended('vantage:video-upload:user:' || p_user_id::text, 0));

  delete from public.video_upload_sessions
   where (status in ('completed', 'expired') and created_at < v_now - interval '7 days')
      or expires_at < v_now - interval '1 day';

  select count(*)::integer into v_active_count
    from public.video_upload_sessions
   where user_id = p_user_id
     and status = 'uploading'
     and expires_at > v_now;
  if v_active_count > 0 then
    return jsonb_build_object('status', 'active');
  end if;

  select count(*)::integer into v_user_minute_count
    from public.video_upload_sessions
   where user_id = p_user_id
     and created_at > v_now - interval '1 minute';
  if v_user_minute_count >= 1 then
    return jsonb_build_object('status', 'user_minute_limit');
  end if;

  select count(*)::integer into v_site_minute_count
    from public.video_upload_sessions
   where created_at > v_now - interval '1 minute';
  if v_site_minute_count >= 10 then
    return jsonb_build_object('status', 'site_minute_limit');
  end if;

  select count(*)::integer into v_site_day_count
    from public.video_upload_sessions
   where created_at > v_now - interval '24 hours';
  if v_site_day_count >= 100 then
    return jsonb_build_object('status', 'site_daily_limit');
  end if;

  insert into public.video_upload_sessions
    (user_id, upload_url_hash, expected_size, uploaded_bytes, status, created_at, expires_at)
  values
    (p_user_id, p_upload_url_hash, p_expected_size, 0, 'uploading', v_now, v_now + interval '2 hours');

  return jsonb_build_object('status', 'registered');
end;
$$;

revoke all on function public.register_video_upload_session(uuid, text, bigint) from public, anon, authenticated;
grant execute on function public.register_video_upload_session(uuid, text, bigint) to service_role;

create or replace function public.claim_video_upload_chunk(
  p_user_id uuid,
  p_upload_url_hash text,
  p_offset bigint,
  p_chunk_size bigint,
  p_total bigint
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_session public.video_upload_sessions%rowtype;
begin
  if p_user_id is null or p_upload_url_hash is null or p_upload_url_hash !~ '^[0-9a-f]{64}$'
     or p_offset is null or p_offset < 0
     or p_chunk_size is null or p_chunk_size <= 0 or p_chunk_size > 33554432
     or p_total is null or p_total <= 0 then
    return jsonb_build_object('status', 'invalid');
  end if;

  select * into v_session
    from public.video_upload_sessions
   where user_id = p_user_id and upload_url_hash = p_upload_url_hash
   for update;

  if not found or v_session.expires_at <= clock_timestamp() then
    return jsonb_build_object('status', 'not_found');
  end if;
  if v_session.status <> 'uploading' then
    return jsonb_build_object('status', v_session.status, 'uploaded_bytes', v_session.uploaded_bytes);
  end if;
  if v_session.expected_size <> p_total then
    return jsonb_build_object('status', 'size_mismatch');
  end if;
  if v_session.uploaded_bytes <> p_offset then
    return jsonb_build_object('status', 'offset_mismatch', 'uploaded_bytes', v_session.uploaded_bytes);
  end if;
  if p_offset + p_chunk_size > v_session.expected_size then
    return jsonb_build_object('status', 'invalid');
  end if;

  update public.video_upload_sessions
     set uploaded_bytes = p_offset + p_chunk_size
   where id = v_session.id;

  return jsonb_build_object('status', 'claimed', 'uploaded_bytes', p_offset + p_chunk_size);
end;
$$;

revoke all on function public.claim_video_upload_chunk(uuid, text, bigint, bigint, bigint) from public, anon, authenticated;
grant execute on function public.claim_video_upload_chunk(uuid, text, bigint, bigint, bigint) to service_role;

create or replace function public.sync_video_upload_session(
  p_user_id uuid,
  p_upload_url_hash text,
  p_uploaded_bytes bigint,
  p_status text default 'uploading'
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_session public.video_upload_sessions%rowtype;
begin
  if p_user_id is null or p_upload_url_hash is null or p_upload_url_hash !~ '^[0-9a-f]{64}$'
     or p_uploaded_bytes is null or p_uploaded_bytes < 0
     or p_status not in ('uploading', 'uploaded') then
    return jsonb_build_object('status', 'invalid');
  end if;

  select * into v_session
    from public.video_upload_sessions
   where user_id = p_user_id and upload_url_hash = p_upload_url_hash
   for update;

  if not found or v_session.expires_at <= clock_timestamp() then
    return jsonb_build_object('status', 'not_found');
  end if;
  if v_session.status = 'completed' then
    return jsonb_build_object('status', 'completed');
  end if;
  if v_session.status not in ('uploading', 'uploaded') or p_uploaded_bytes > v_session.expected_size then
    return jsonb_build_object('status', 'invalid');
  end if;
  if p_status = 'uploaded' and p_uploaded_bytes <> v_session.expected_size then
    return jsonb_build_object('status', 'incomplete');
  end if;

  update public.video_upload_sessions
     set uploaded_bytes = p_uploaded_bytes,
         status = p_status
   where id = v_session.id;

  return jsonb_build_object('status', p_status, 'uploaded_bytes', p_uploaded_bytes);
end;
$$;

revoke all on function public.sync_video_upload_session(uuid, text, bigint, text) from public, anon, authenticated;
grant execute on function public.sync_video_upload_session(uuid, text, bigint, text) to service_role;
