create table if not exists public.site_announcements (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('info','announcement','release','warning')),
  title_tr text not null default '',
  title_en text not null default '',
  body_tr text not null default '',
  body_en text not null default '',
  changelog jsonb not null default '[]'::jsonb,
  is_published boolean not null default false,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create index if not exists site_announcements_published_idx
  on public.site_announcements (is_published, published_at desc);

alter table public.site_announcements enable row level security;

drop policy if exists "Published announcements are readable by everyone" on public.site_announcements;
create policy "Published announcements are readable by everyone"
  on public.site_announcements for select
  to anon, authenticated
  using (is_published = true);

grant select on public.site_announcements to anon, authenticated;
