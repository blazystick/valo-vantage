-- Profile records are provisioned by the Auth trigger and updated only by trusted server-side code.
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
REVOKE UPDATE ON TABLE public.profiles FROM PUBLIC, anon, authenticated;
GRANT UPDATE ON TABLE public.profiles TO service_role;
