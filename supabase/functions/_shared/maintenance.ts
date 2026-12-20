type MaintenanceAccess = "allowed" | "maintenance" | "unavailable";

function serviceCredentials() {
  let secretKey = "";
  try {
    const parsed = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
    secretKey = typeof parsed.default === "string" ? parsed.default : "";
  } catch {
    console.error("Could not parse Supabase secret key configuration.");
  }
  const legacyKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  const key = secretKey || legacyKey;
  if (!key) return null;
  return {
    key,
    headers: {
      apikey: key,
      ...(!secretKey ? { Authorization: "Bearer " + key } : {}),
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

export type AccountBan = { banned_until: string | null; reason: string; username: string };

export async function readAccountBan(supabaseUrl: string, userId: string): Promise<AccountBan | null | "unavailable"> {
  const credentials = serviceCredentials();
  if (!credentials || !supabaseUrl || !userId) return "unavailable";
  try {
    const response = await fetch(
      supabaseUrl + "/auth/v1/admin/users/" + encodeURIComponent(userId),
      { headers: credentials.headers, signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) return "unavailable";
    const payload = await response.json();
    const until = payload?.user?.banned_until || payload?.banned_until || null;
    if (!until || !Number.isFinite(Date.parse(until)) || Date.parse(until) <= Date.now()) return null;
    const [profileResponse, auditResponse] = await Promise.all([
      fetch(supabaseUrl + "/rest/v1/profiles?select=username&id=eq." + encodeURIComponent(userId) + "&limit=1", { headers: credentials.headers, signal: AbortSignal.timeout(8000) }),
      fetch(supabaseUrl + "/rest/v1/admin_audit_logs?select=reason&target_user_id=eq." + encodeURIComponent(userId) + "&action=eq.ban&order=created_at.desc&limit=1", { headers: credentials.headers, signal: AbortSignal.timeout(8000) }),
    ]);
    if (!profileResponse.ok || !auditResponse.ok) return "unavailable";
    const profiles = await profileResponse.json();
    const logs = await auditResponse.json();
    return {
      banned_until: until,
      reason: Array.isArray(logs) ? String(logs[0]?.reason || "") : "",
      username: Array.isArray(profiles) ? String(profiles[0]?.username || "") : "",
    };
  } catch {
    return "unavailable";
  }
}
