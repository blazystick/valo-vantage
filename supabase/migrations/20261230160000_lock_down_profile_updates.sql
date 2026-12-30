-- Profile changes must go through the authenticated Edge Function.
-- Direct UPDATE lets a user desynchronize profiles.username from Auth metadata.
drop policy if exists "Users can update their own profile" on public.profiles;

revoke update on table public.profiles from public, anon, authenticated;
grant update on table public.profiles to service_role;
