create table if not exists public.site_settings (
  id text primary key check (id = 'global'),
  maintenance_enabled boolean not null default false,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

insert into public.site_settings (id, maintenance_enabled)
values ('global', false)
on conflict (id) do nothing;

alter table public.site_settings enable row level security;
revoke all on table public.site_settings from public, anon, authenticated;
grant select, insert, update on table public.site_settings to service_role;
