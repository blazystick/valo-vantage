-- Internal trigger hooks must not be callable as public PostgREST RPC endpoints.
REVOKE EXECUTE ON FUNCTION public.handle_new_vantage_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.rls_auto_enable() FROM PUBLIC, anon, authenticated;

-- KEY resume is an authenticated per-user action, never an anonymous action.
REVOKE EXECUTE ON FUNCTION public.accept_vantage_key_resume() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.accept_vantage_key_resume() TO authenticated;
