-- Explicitly deny direct API-role access to internal security and processing tables.
-- These tables are intentionally accessed by trusted Edge Functions using service_role.
revoke all privileges on table
  public.access_key_logs,
  public.access_keys,
  public.account_device_sessions,
  public.account_ip_history,
  public.account_memberships,
  public.admin_audit_logs,
  public.admin_users,
  public.ai_chat_rate_limits,
  public.ai_request_idempotency,
  public.auth_attempt_rate_limits,
  public.gemini_usage_events,
  public.ip_bans,
  public.video_upload_sessions
from public, anon, authenticated;

-- Keep SECURITY DEFINER RPCs unavailable to anonymous and PUBLIC callers.
-- Authenticated execution is retained because the application uses user-scoped RPCs
-- and each function checks auth.uid() and scopes operations to that user.
revoke execute on function public.accept_vantage_key_resume() from public, anon;
revoke execute on function public.claim_ai_chat_rate_limit() from public, anon;
revoke execute on function public.claim_ai_request(text, text, boolean) from public, anon;
revoke execute on function public.claim_video_analysis_job(uuid) from public, anon;
revoke execute on function public.complete_ai_request(text, text, jsonb) from public, anon;
revoke execute on function public.expire_stale_ai_request(text) from public, anon;
revoke execute on function public.fail_ai_request(text, text, jsonb) from public, anon;

grant execute on function public.accept_vantage_key_resume() to authenticated, service_role;
grant execute on function public.claim_ai_chat_rate_limit() to authenticated, service_role;
grant execute on function public.claim_ai_request(text, text, boolean) to authenticated, service_role;
grant execute on function public.claim_video_analysis_job(uuid) to authenticated, service_role;
grant execute on function public.complete_ai_request(text, text, jsonb) to authenticated, service_role;
grant execute on function public.expire_stale_ai_request(text) to authenticated, service_role;
grant execute on function public.fail_ai_request(text, text, jsonb) to authenticated, service_role;
