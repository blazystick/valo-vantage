-- VANTAGE username/password authentication
-- Run this entire file in Supabase Dashboard > SQL Editor > New query.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null,
  created_at timestamptz not null default now(),
  constraint profiles_username_format check (username ~ '^[A-Za-z0-9_]{3,20}$')
);

create unique index if not exists profiles_username_lower_unique
  on public.profiles (lower(username));

alter table public.profiles enable row level security;

drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

create or replace function public.handle_new_vantage_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  requested_username text;
begin
  requested_username := new.raw_user_meta_data ->> 'username';

  if requested_username is null
     or requested_username !~ '^[A-Za-z0-9_]{3,20}$' then
    raise exception 'Invalid username';
  end if;

  insert into public.profiles (id, username)
  values (new.id, requested_username);

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_vantage on auth.users;
create trigger on_auth_user_created_vantage
  after insert on auth.users
  for each row execute procedure public.handle_new_vantage_user();

-- The browser must never be able to enumerate all usernames.
-- The internal Auth email is derived from the normalized username in the app.


-- Private video storage. Each user can access only files inside their own UUID folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'vantage-videos',
  'vantage-videos',
  false,
  524288000,
  array['video/mp4', 'video/webm', 'video/quicktime']
)
on conflict (id) do update
set public = false,
    file_size_limit = 524288000,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Users can upload their own VANTAGE videos" on storage.objects;
create policy "Users can upload their own VANTAGE videos"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'vantage-videos'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Users can read their own VANTAGE videos" on storage.objects;
create policy "Users can read their own VANTAGE videos"
on storage.objects for select to authenticated
using (
  bucket_id = 'vantage-videos'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Users can delete their own VANTAGE videos" on storage.objects;
create policy "Users can delete their own VANTAGE videos"
on storage.objects for delete to authenticated
using (
  bucket_id = 'vantage-videos'
  and (storage.foldername(name))[1] = auth.uid()::text
);


-- Video analysis jobs keep Gemini file references private to their owner.
create table if not exists public.video_analysis_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  gemini_file_name text not null,
  gemini_file_uri text not null,
  mime_type text not null,
  created_at timestamptz not null default now()
);

alter table public.video_analysis_jobs enable row level security;

drop policy if exists "Users can create their own video analysis jobs" on public.video_analysis_jobs;
create policy "Users can create their own video analysis jobs"
on public.video_analysis_jobs for insert to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can read their own video analysis jobs" on public.video_analysis_jobs;
create policy "Users can read their own video analysis jobs"
on public.video_analysis_jobs for select to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can delete their own video analysis jobs" on public.video_analysis_jobs;
create policy "Users can delete their own video analysis jobs"
on public.video_analysis_jobs for delete to authenticated
using (auth.uid() = user_id);


-- Persistent video analysis activity logs. Users can append only their own records.
create table if not exists public.analysis_logs (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  file_name text not null,
  file_size_bytes bigint not null default 0,
  video_duration_seconds numeric,
  status text not null check (status in ('success', 'failed')),
  duration_seconds integer,
  error_message text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists analysis_logs_created_at_idx on public.analysis_logs (created_at desc);
create index if not exists analysis_logs_user_id_idx on public.analysis_logs (user_id);
alter table public.analysis_logs enable row level security;
drop policy if exists "Users can insert their own analysis logs" on public.analysis_logs;
create policy "Users can insert their own analysis logs"
  on public.analysis_logs for insert to authenticated
  with check (auth.uid() = user_id);
