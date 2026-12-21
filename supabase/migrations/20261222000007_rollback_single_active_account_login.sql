-- Roll back the temporary single-active-session login-claim implementation.
drop function if exists public.release_vantage_account_login(uuid, uuid);
drop function if exists public.claim_vantage_account_login(uuid, uuid);
drop table if exists public.vantage_account_login_claims;
