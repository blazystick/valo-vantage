-- Keep the manually created admin table represented in the repository.
-- Existing live table/rows are preserved; this fills in missing schema pieces.
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

alter table public.admin_users
  add column if not exists role text not null default 'admin',
  add column if not exists created_at timestamptz not null default now();

alter table public.admin_users enable row level security;
revoke all on table public.admin_users from public, anon, authenticated;
grant select, insert, update, delete on table public.admin_users to service_role;
