type MaintenanceAccess = "allowed" | "maintenance" | "unavailable";

function serviceCredentials() {
  const legacyKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  let secretKey = "";
  if (!legacyKey) {
    try {
      const parsed = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
      secretKey = typeof parsed.default === "string" ? parsed.default : "";
    } catch {
      console.error("Could not parse Supabase secret key configuration.");
    }
  }
  const usingLegacyJwt = Boolean(legacyKey);
  const key = usingLegacyJwt ? legacyKey : secretKey;
  if (!key) return null;
  return {
    key,
    headers: {
      apikey: key,
      ...(usingLegacyJwt ? { Authorization: "Bearer " + key } : {}),
    },
  };
}

export async function readMaintenanceEnabled(supabaseUrl: string): Promise<boolean | null> {
  const credentials = serviceCredentials();
  if (!credentials || !supabaseUrl) return null;
  try {
    const response = await fetch(
      supabaseUrl + "/rest/v1/site_settings?select=maintenance_enabled&id=eq.global&limit=1",
      { headers: credentials.headers, signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) return null;
    const rows = await response.json();
    if (!Array.isArray(rows) || rows.length !== 1 || typeof rows[0]?.maintenance_enabled !== "boolean") return null;
    return rows[0].maintenance_enabled;
  } catch {
    return null;
  }
}

export async function isSiteAdmin(supabaseUrl: string, userId: string): Promise<boolean | null> {
  const credentials = serviceCredentials();
  if (!credentials || !supabaseUrl || !userId) return null;
  try {
    const response = await fetch(
      supabaseUrl + "/rest/v1/admin_users?select=user_id&user_id=eq." + encodeURIComponent(userId) + "&role=eq.admin&limit=1",
      { headers: credentials.headers, signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) return null;
    const rows = await response.json();
    return Array.isArray(rows) ? rows.length > 0 : null;
  } catch {
    return null;
  }
}

export async function checkMaintenanceAccess(supabaseUrl: string, userId: string): Promise<MaintenanceAccess> {
  const enabled = await readMaintenanceEnabled(supabaseUrl);
  if (enabled === null) return "unavailable";
  if (!enabled) return "allowed";
  const admin = await isSiteAdmin(supabaseUrl, userId);
  if (admin === null) return "unavailable";
  return admin ? "allowed" : "maintenance";
}


export async function checkAuthSessionActive(supabaseUrl: string, authorization: string, userId: string): Promise<boolean | null> {
  const tokenPart = authorization.trim().replace(/^Bearer\s+/i, "").split(".")[1] || "";
  let sessionId = "";
  try {
    const normalized = tokenPart.replace(/-/g, "+").replace(/_/g, "/");
    const claims = JSON.parse(atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=")));
    sessionId = String(claims.session_id || "");
    if (String(claims.sub || "") !== userId) return false;
  } catch {
    return false;
  }
  if (!/^[0-9a-f-]{36}$/i.test(sessionId) || !/^[0-9a-f-]{36}$/i.test(userId)) return null;
  const credentials = serviceCredentials();
  if (!credentials) return null;
  try {
    const response = await fetch(supabaseUrl + "/rest/v1/rpc/vantage_auth_session_is_active", {
      method: "POST",
      headers: { ...credentials.headers, "Content-Type": "application/json" },
      body: JSON.stringify({ p_session_id: sessionId, p_user_id: userId }),
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return null;
    const result = await response.json();
    return result === true;
  } catch {
    return null;
  }
}

export type AccountBanCheck =
  | { status: "clear" }
  | { status: "banned"; bannedUntil: string; reason: string }
  | { status: "unavailable" };

export async function readAccountBan(supabaseUrl: string, userId: string): Promise<AccountBanCheck> {
  const credentials = serviceCredentials();
  if (!credentials || !supabaseUrl || !userId) return { status: "unavailable" };
  try {
    let authBannedUntil = "";
    const authResponse = await fetch(
      supabaseUrl + "/auth/v1/admin/users/" + encodeURIComponent(userId),
      { headers: credentials.headers, signal: AbortSignal.timeout(8000) },
    );
    if (authResponse.ok) {
      const payload = await authResponse.json();
      const user = payload?.user || payload;
      authBannedUntil = typeof user?.banned_until === "string" ? user.banned_until : "";
    }

    // Auth's admin endpoint is the primary source. The audit log is a fallback
    // because the current Auth session can be invalidated as soon as a ban is applied.
    const auditResponse = await fetch(
      supabaseUrl + "/rest/v1/admin_audit_logs?select=action,reason,details,created_at&target_user_id=eq." +
        encodeURIComponent(userId) + "&action=in.(ban,unban)&order=created_at.desc&limit=1",
      { headers: credentials.headers, signal: AbortSignal.timeout(6000) },
    );
    let auditBanUntil = "";
    let reason = "";
    let latestAction = "";
    if (auditResponse.ok) {
      const rows = await auditResponse.json();
      if (Array.isArray(rows) && rows.length) {
        latestAction = String(rows[0]?.action || "");
        reason = String(rows[0]?.reason || "").slice(0, 500);
        const loggedUntil = rows[0]?.details?.banned_until;
        auditBanUntil = typeof loggedUntil === "string" ? loggedUntil : "";
      }
    }

    const authExpiry = authBannedUntil ? Date.parse(authBannedUntil) : NaN;
    if (Number.isFinite(authExpiry) && authExpiry > Date.now()) {
      return { status: "banned", bannedUntil: authBannedUntil, reason };
    }
    const auditExpiry = auditBanUntil ? Date.parse(auditBanUntil) : NaN;
    if (latestAction === "ban" && Number.isFinite(auditExpiry) && auditExpiry > Date.now()) {
      return { status: "banned", bannedUntil: auditBanUntil, reason };
    }
    // Never treat a failed Auth admin lookup as an unban. The audit log may be
    // readable while Auth is still banned or temporarily unavailable.
    if (!authResponse.ok) return { status: "unavailable" };
    return { status: "clear" };
  } catch {
    return { status: "unavailable" };
  }
}

export type AccountEntitlementCheck =
  | { status: "legacy" | "admin" | "active" | "paused" | "resume_required" }
  | { status: "expired" | "revoked" | "unavailable" };

export async function checkAccountEntitlement(supabaseUrl: string, userId: string): Promise<AccountEntitlementCheck> {
  const credentials = serviceCredentials();
  if (!credentials || !supabaseUrl || !userId) return { status: "unavailable" };
  try {
    const adminResponse = await fetch(supabaseUrl + "/rest/v1/admin_users?select=user_id&user_id=eq." + encodeURIComponent(userId) + "&role=eq.admin&limit=1", { headers: credentials.headers, signal: AbortSignal.timeout(8000) });
    if (!adminResponse.ok) return { status: "unavailable" };
    const admins = await adminResponse.json();
    if (Array.isArray(admins) && admins.length) return { status: "admin" };

    const membershipResponse = await fetch(supabaseUrl + "/rest/v1/account_memberships?select=access_key_id,expires_at&user_id=eq." + encodeURIComponent(userId) + "&limit=1", { headers: credentials.headers, signal: AbortSignal.timeout(8000) });
    if (!membershipResponse.ok) return { status: "unavailable" };
    const memberships = await membershipResponse.json();
    if (!Array.isArray(memberships) || memberships.length === 0) return { status: "legacy" };
    const membership = memberships[0];
    if (!membership.expires_at || Date.parse(membership.expires_at) <= Date.now()) return { status: "expired" };
    if (membership.access_key_id) {
      const keyResponse = await fetch(supabaseUrl + "/rest/v1/access_keys?select=revoked_at,is_paused,resume_pending&id=eq." + encodeURIComponent(membership.access_key_id) + "&limit=1", { headers: credentials.headers, signal: AbortSignal.timeout(8000) });
      if (!keyResponse.ok) return { status: "unavailable" };
      const keys = await keyResponse.json();
      if (!Array.isArray(keys) || !keys.length || keys[0].revoked_at) return { status: "revoked" };
      if (keys[0].is_paused) return { status: "paused" };
      if (keys[0].resume_pending) return { status: "resume_required" };
    }
    return { status: "active" };
  } catch {
    return { status: "unavailable" };
  }
}
