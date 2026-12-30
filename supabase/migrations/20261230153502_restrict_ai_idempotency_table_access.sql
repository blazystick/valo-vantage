-- Idempotency state is managed only by trusted Edge Functions.
REVOKE ALL ON TABLE public.ai_request_idempotency FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.ai_request_idempotency TO service_role;
