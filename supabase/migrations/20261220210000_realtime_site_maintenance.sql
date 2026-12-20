-- Allow the public client to read only the single global maintenance flag.
grant select on table public.site_settings to anon, authenticated;
drop policy if exists "Public can read global maintenance status" on public.site_settings;
create policy "Public can read global maintenance status"
on public.site_settings for select to anon, authenticated
using (id = 'global');

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'site_settings'
  ) then
    alter publication supabase_realtime add table public.site_settings;
  end if;
end $$;
