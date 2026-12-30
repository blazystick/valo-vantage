import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { checkAuthSessionActive, readAccountBan } from "../_shared/maintenance.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://blazystick.github.io",
  "Vary": "Origin",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});

function randomKey(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const hex = [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
  return "VNT-" + hex.match(/.{1,8}/g)!.join("-");
}
async function hashKey(value: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value.trim().toUpperCase()));
  return [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function encryptionKey(secret: string): Promise<CryptoKey> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(secret));
  return await crypto.subtle.importKey("raw", digest, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
}
async function encryptKey(value: string, secret: string): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await encryptionKey(secret), new TextEncoder().encode(value)));
  const packed = new Uint8Array(iv.length + encrypted.length);
  packed.set(iv); packed.set(encrypted, iv.length);
  let binary = ""; for (const byte of packed) binary += String.fromCharCode(byte);
  return "v1:" + btoa(binary);
}
async function decryptKey(value: string | null, secret: string): Promise<string | null> {
  if (!value || !value.startsWith("v1:")) return null;
  try {
    const binary = atob(value.slice(3));
    const packed = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const iv = packed.slice(0, 12), ciphertext = packed.slice(12);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, await encryptionKey(secret), ciphertext);
    return new TextDecoder().decode(plain);
  } catch { return null; }
}

async function hmacExact(value: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.headers.get("Origin") && req.headers.get("Origin") !== "https://blazystick.github.io") return json({ error: "Origin not allowed." }, 403);
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  try {
    const url = Deno.env.get("SUPABASE_URL") || "";
    const anon = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    const hashSecret = Deno.env.get("ACCESS_KEY_HASH_SECRET") || Deno.env.get("IP_HASH_SECRET") || "";
    const authorization = req.headers.get("Authorization") || "";
    if (!url || !anon || !service || !hashSecret || hashSecret.length < 32 || !authorization.startsWith("Bearer ")) {
      return json({ error: "KEY management is not configured or session is missing." }, 503);
    }

    const auth = createClient(url, anon, { global: { headers: { Authorization: authorization } }, auth: { persistSession: false, autoRefreshToken: false } });
    const { data: authData, error: authError } = await auth.auth.getUser();
    if (authError || !authData.user) return json({ error: "Session invalid." }, 401);
    const sessionActive = await checkAuthSessionActive(url, authorization, authData.user.id);
    if (sessionActive === null) return json({ code: "SESSION_STATUS_UNAVAILABLE", error: "Oturum durumu doğrulanamıyor." }, 503);
    if (!sessionActive) return json({ code: "SESSION_REVOKED", error: "Yönetici oturumu sonlandırıldı. Yeniden giriş yap." }, 401);
    const banCheck = await readAccountBan(url, authData.user.id);
    if (banCheck.status === "unavailable") return json({ code: "ACCOUNT_STATUS_UNAVAILABLE", error: "Hesap erişimi doğrulanamıyor." }, 503);
    if (banCheck.status === "banned") return json({ code: "ACCOUNT_BANNED", error: "Bu hesap banlı." }, 403);

    const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: role, error: roleError } = await admin.from("admin_users").select("user_id").eq("user_id", authData.user.id).eq("role", "admin").maybeSingle();
    if (roleError) return json({ error: "Admin permission check failed." }, 503);
    if (!role) return json({ error: "Admin access required." }, 403);

    const body = await req.json().catch(() => ({}));
    const action = String(body.action || "");
    const logKey = async (keyId: string, logAction: string, targetUserId: string | null = null, details: Record<string, unknown> = {}) => {
      const { error } = await admin.from("access_key_logs").insert({
        access_key_id: keyId, actor_user_id: authData.user.id, target_user_id: targetUserId,
        action: logAction, details,
      });
      if (error) throw new Error("KEY activity could not be recorded.");
    };
    const audit = async (auditAction: string, targetUserId: string | null, reason: string, details: Record<string, unknown>) => {
      const { error } = await admin.from("admin_audit_logs").insert({
        admin_id: authData.user.id, target_user_id: targetUserId,
        action: auditAction, reason: reason.slice(0, 500), details,
      });
      if (error) console.error("KEY audit logging failed:", error.message);
    };

    if (action === "create-admin-key") {
      const deviceId = String(body.deviceId || "");
      if (deviceId.length < 24 || deviceId.length > 160) return json({ error: "Device identifier is required." }, 400);
      const { data: existingMembership, error: membershipReadError } = await admin.from("account_memberships").select("user_id").eq("user_id", authData.user.id).maybeSingle();
      if (membershipReadError) return json({ error: "Admin membership could not be checked." }, 503);
      if (existingMembership) return json({ error: "Admin account already has a KEY membership. Do not overwrite it automatically." }, 409);
      const raw = randomKey();
      const now = new Date();
      const startsAt = now.toISOString();
      const expiresAt = "9999-12-31T23:59:59.999Z";
      const durationSeconds = 253402300799;
      const digest = await hashKey(raw, hashSecret);
      const { data: inserted, error: insertError } = await admin.from("access_keys").insert({
        key_hash: digest, key_encrypted: await encryptKey(raw, hashSecret), key_prefix: raw.slice(0, 8), key_suffix: raw.slice(-5),
        duration_seconds: durationSeconds, created_by: authData.user.id, note: "Admin unlimited access",
        redeemed_by: authData.user.id, redeemed_at: startsAt, starts_at: startsAt, expires_at: expiresAt,
      }).select("id").single();
      if (insertError || !inserted) return json({ error: "Admin KEY could not be created." }, 503);
      const { error: membershipError } = await admin.from("account_memberships").insert({
        user_id: authData.user.id, access_key_id: inserted.id, starts_at: startsAt, expires_at: expiresAt,
        extended_by: authData.user.id, updated_at: startsAt,
      });
      if (membershipError) {
        await admin.from("access_keys").delete().eq("id", inserted.id);
        return json({ error: "Admin KEY membership could not be created." }, 503);
      }
      const deviceHash = await hmacExact(String(body.deviceId), hashSecret);
      const { error: deviceError } = await admin.from("account_device_sessions").upsert({
        user_id: authData.user.id, device_hash: deviceHash, bound_at: startsAt,
        reset_by: authData.user.id, reset_at: startsAt,
      }, { onConflict: "user_id" });
      if (deviceError) {
        await admin.from("account_memberships").delete().eq("user_id", authData.user.id);
        await admin.from("access_keys").delete().eq("id", inserted.id);
        return json({ error: "Admin KEY could not be bound to this device. No KEY was kept; you can retry." }, 503);
      }
      const { error: logError } = await admin.from("access_key_logs").insert([
        { access_key_id: inserted.id, actor_user_id: authData.user.id, target_user_id: authData.user.id, action: "created", details: { unlimited: true } },
        { access_key_id: inserted.id, actor_user_id: authData.user.id, target_user_id: authData.user.id, action: "redeemed", details: { unlimited: true } },
      ]);
      if (logError) {
        await admin.from("account_memberships").delete().eq("user_id", authData.user.id);
        await admin.from("access_keys").delete().eq("id", inserted.id);
        return json({ error: "Admin KEY history could not be saved. No KEY was kept; retry once." }, 503);
      }
      await audit("key_create_admin_unlimited", authData.user.id, "Admin unlimited KEY", { key_id: inserted.id });
      return json({ success: true, keys: [{ id: inserted.id, key: raw, durationSeconds, unlimited: true }] });
    }

    if (action === "replace-user-key") {
      const userId = String(body.userId || "");
      const raw = String(body.newKey || "").trim().toUpperCase();
      if (!/^[0-9a-f-]{36}$/i.test(userId) || !/^VNT-(?:[A-F0-9]{8}-){3}[A-F0-9]{8}$/.test(raw)) return json({ error: "Valid account and KEY are required." }, 400);
      const digest = await hashKey(raw, hashSecret);
      const { data: selectedKey, error: keyReadError } = await admin.from("access_keys")
        .select("id,duration_seconds,redeemed_by,revoked_at,is_paused,expires_at")
        .eq("key_hash", digest).maybeSingle();
      if (keyReadError) return json({ error: "The entered KEY could not be checked." }, 503);
      if (!selectedKey || selectedKey.redeemed_by || selectedKey.revoked_at || selectedKey.is_paused ||
          (selectedKey.expires_at && Date.parse(selectedKey.expires_at) <= Date.now()) ||
          !Number.isSafeInteger(Number(selectedKey.duration_seconds)) || Number(selectedKey.duration_seconds) < 60 ||
          Number(selectedKey.duration_seconds) > 315360000) {
        return json({ error: "Enter an unused, active KEY that has not expired." }, 409);
      }
      const { data: keyId, error } = await admin.rpc("replace_vantage_user_key_with_existing", {
        p_user_id: userId, p_key_hash: digest, p_admin_id: authData.user.id,
      });
      if (error || !keyId) return json({ error: "User KEY could not be replaced: " + (error?.message || "transaction failed") }, 503);
      await audit("key_replace", userId, "Admin KEY replacement with selected KEY", { key_id: keyId, key_prefix: raw.slice(0, 8), key_suffix: raw.slice(-5) });
      return json({ success: true, keys: [{ id: keyId, key: raw }] });
    }

    if (action === "create") {
      const durationSeconds = Number(body.durationSeconds);
      const count = Math.min(50, Math.max(1, Math.floor(Number(body.count) || 1)));
      if (!Number.isSafeInteger(durationSeconds) || durationSeconds < 60 || durationSeconds > 315360000) return json({ error: "Duration must be from 1 minute to 10 years." }, 400);
      const generated = await Promise.all(Array.from({ length: count }, async () => {
        const raw = randomKey();
        return { raw, digest: await hashKey(raw, hashSecret) };
      }));
      const rows = await Promise.all(generated.map(async ({ raw, digest }) => ({
        key_hash: digest, key_encrypted: await encryptKey(raw, hashSecret), key_prefix: raw.slice(0, 8), key_suffix: raw.slice(-5),
        duration_seconds: durationSeconds, created_by: authData.user.id,
        note: String(body.note || "").slice(0, 200) || null,
      })));
      const { data: inserted, error: insertError } = await admin.from("access_keys").insert(rows).select("id");
      if (insertError || !inserted || inserted.length !== count) return json({ error: "KEY creation failed. No partial batch was returned." }, 503);
      const created = generated.map(({ raw }, index) => ({
        id: inserted[index].id, key: raw, prefix: raw.slice(0, 8), suffix: raw.slice(-5), durationSeconds,
      }));
      try {
        for (const row of inserted) await logKey(row.id, "created", null, { duration_seconds: durationSeconds });
      } catch {
        await admin.from("access_keys").delete().in("id", inserted.map((row: any) => row.id));
        return json({ error: "KEY audit history could not be saved. No KEYs were kept." }, 503);
      }
      await audit("key_create", null, String(body.note || ""), { count, duration_seconds: durationSeconds });
      // Plaintext is returned to the authenticated admin and stored only as authenticated ciphertext; never log KEY values.
      return json({ success: true, keys: created, warning: "KEY values are encrypted at rest and can be recovered by admins." });
    }

    if (action === "list") {
      const { data, error } = await admin.from("access_keys")
        .select("id,key_prefix,key_suffix,key_encrypted,duration_seconds,created_at,redeemed_by,redeemed_at,starts_at,expires_at,revoked_at,is_paused,resume_pending,paused_at,note")
        .order("created_at", { ascending: false }).limit(500);
      if (error) return json({ error: "KEY list could not be loaded." }, 503);
      const userIds = [...new Set((data || []).map((x: any) => x.redeemed_by).filter(Boolean))];
      const usernames = new Map<string, string>();
      if (userIds.length) {
        const { data: profiles, error: profileError } = await admin.from("profiles").select("id,username").in("id", userIds);
        if (profileError) return json({ error: "Linked accounts could not be loaded." }, 503);
        for (const profile of profiles || []) usernames.set(profile.id, profile.username || "Unknown");
      }
      return json({ keys: await Promise.all((data || []).map(async (x: any) => {
        const { key_encrypted, ...safe } = x;
        return {
          ...safe,
          key: await decryptKey(key_encrypted, hashSecret),
          linkedUsername: x.redeemed_by ? (usernames.get(x.redeemed_by) || "Unknown") : null,
          unlimited: Number(x.duration_seconds) > 315360000,
          status: x.revoked_at ? "revoked" : x.is_paused ? "paused" : x.resume_pending ? "resume_required" : x.redeemed_by ? (x.expires_at && Date.parse(x.expires_at) <= Date.now() ? "expired" : "used") : "unused",
        };
      })) });
    }

    if (action === "all-logs") {
      const limit = Math.min(500, Math.max(1, Number(body.limit) || 200));
      const { data: logs, error } = await admin.from("access_key_logs").select("id,access_key_id,action,actor_user_id,target_user_id,details,created_at").order("created_at", { ascending: false }).limit(limit);
      if (error) return json({ error: "KEY activity could not be loaded." }, 503);
      const ids = [...new Set((logs || []).flatMap((x: any) => [x.actor_user_id, x.target_user_id]).filter(Boolean))];
      const names = new Map<string, string>();
      if (ids.length) {
        const { data: profiles, error: profileError } = await admin.from("profiles").select("id,username").in("id", ids);
        if (profileError) return json({ error: "KEY log usernames could not be loaded." }, 503);
        for (const profile of profiles || []) names.set(profile.id, profile.username || "Unknown");
      }
      const { data: auditLogs, error: auditError } = await admin.from("admin_audit_logs").select("id,admin_id,target_user_id,action,reason,details,created_at").order("created_at", { ascending: false }).limit(limit);
      if (auditError) return json({ error: "Admin activity could not be loaded." }, 503);
      const auditIds = [...new Set((auditLogs || []).flatMap((x: any) => [x.admin_id, x.target_user_id]).filter(Boolean))];
      if (auditIds.length) {
        const { data: auditProfiles, error: auditProfileError } = await admin.from("profiles").select("id,username").in("id", auditIds);
        if (auditProfileError) return json({ error: "Admin log usernames could not be loaded." }, 503);
        for (const profile of auditProfiles || []) names.set(profile.id, profile.username || "Unknown");
      }
      const keyEntries = (logs || []).map((x: any) => ({ ...x, actor_username: names.get(x.actor_user_id) || "Admin/system", target_username: names.get(x.target_user_id) || "—", source: "key" }));
      const adminEntries = (auditLogs || []).map((x: any) => ({ ...x, actor_user_id: x.admin_id, actor_username: names.get(x.admin_id) || "Admin/system", target_username: names.get(x.target_user_id) || "—", details: { ...(x.details || {}), reason: x.reason }, source: "admin" }));
      return json({ logs: [...keyEntries, ...adminEntries].sort((a: any, b: any) => Date.parse(b.created_at) - Date.parse(a.created_at)).slice(0, limit) });
    }

    if (action === "logs") {
      const keyId = String(body.keyId || "");
      if (!/^[0-9a-f-]{36}$/i.test(keyId)) return json({ error: "Invalid KEY ID." }, 400);
      const { data, error } = await admin.from("access_key_logs").select("id,action,actor_user_id,target_user_id,details,created_at").eq("access_key_id", keyId).order("created_at", { ascending: false }).limit(100);
      if (error) return json({ error: "KEY activity could not be loaded." }, 503);
      return json({ logs: data || [] });
    }

    if (action === "pause" || action === "resume") {
      const id = String(body.keyId || "");
      if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: "Invalid KEY ID." }, 400);
      const paused = action === "pause";
      const { data: currentKey, error: currentKeyError } = await admin.from("access_keys").select("redeemed_by,is_paused,resume_pending,paused_at,paused_by").eq("id", id).maybeSingle();
      if (currentKeyError || !currentKey) return json({ error: "KEY not found." }, 404);
      if (paused && currentKey.redeemed_by) {
        const { data: targetAdmin } = await admin.from("admin_users").select("user_id").eq("user_id", currentKey.redeemed_by).eq("role", "admin").maybeSingle();
        if (targetAdmin) return json({ error: "The permanent administrator KEY cannot be paused." }, 403);
      }
      const { data, error } = await admin.from("access_keys").update({
        is_paused: paused, resume_pending: !paused && Boolean(currentKey.redeemed_by),
        paused_at: paused ? new Date().toISOString() : null,
        paused_by: paused ? authData.user.id : null,
      }).eq("id", id).is("revoked_at", null).select("id,redeemed_by").maybeSingle();
      if (error) return json({ error: "KEY status could not be changed." }, 503);
      if (!data) return json({ error: "KEY not found or revoked." }, 404);
      try { await logKey(id, paused ? "paused" : "resumed", data.redeemed_by, {}); }
      catch {
        await admin.from("access_keys").update({ is_paused: currentKey.is_paused, resume_pending: currentKey.resume_pending === true, paused_at: currentKey.paused_at, paused_by: currentKey.paused_by }).eq("id", id);
        return json({ error: "KEY status history could not be saved; the previous status was restored." }, 503);
      }
      return json({ success: true, paused });
    }

    if (action === "change-duration") {
      const id = String(body.keyId || "");
      const durationSeconds = Number(body.durationSeconds);
      if (!/^[0-9a-f-]{36}$/i.test(id) || !Number.isSafeInteger(durationSeconds) || durationSeconds < 60 || durationSeconds > 315360000) return json({ error: "Invalid KEY or duration." }, 400);
      const { data: key, error: keyError } = await admin.from("access_keys").select("redeemed_by,starts_at").eq("id", id).maybeSingle();
      if (keyError || !key) return json({ error: "KEY not found." }, 404);
      if (key.redeemed_by) {
        const { data: targetAdmin } = await admin.from("admin_users").select("user_id").eq("user_id", key.redeemed_by).eq("role", "admin").maybeSingle();
        if (targetAdmin) return json({ error: "The permanent administrator KEY duration cannot be changed." }, 403);
      }
      const expiresAt = key.starts_at ? new Date(Date.parse(key.starts_at) + durationSeconds * 1000).toISOString() : null;
      const { error: updateError } = await admin.from("access_keys").update({ duration_seconds: durationSeconds, ...(expiresAt ? { expires_at: expiresAt } : {}) }).eq("id", id);
      if (updateError) return json({ error: "KEY duration could not be changed." }, 503);
      if (key.redeemed_by && expiresAt) {
        const { error: membershipError } = await admin.from("account_memberships").update({ expires_at: expiresAt, updated_at: new Date().toISOString(), extended_by: authData.user.id }).eq("user_id", key.redeemed_by);
        if (membershipError) return json({ error: "KEY changed but account expiry could not be synchronized." }, 503);
      }
      try { await logKey(id, "duration_changed", key.redeemed_by, { duration_seconds: durationSeconds, expires_at: expiresAt }); }
      catch { return json({ error: "KEY duration was changed, but its history could not be saved. Refresh and verify the current duration." }, 503); }
      return json({ success: true, expiresAt });
    }

    if (action === "delete") {
      const id = String(body.keyId || "");
      if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: "Invalid KEY ID." }, 400);
      const { data: key, error: readError } = await admin.from("access_keys").select("redeemed_by,key_prefix,key_suffix").eq("id", id).maybeSingle();
      if (readError || !key) return json({ error: "KEY not found." }, 404);
      if (key.redeemed_by) {
        const { data: targetAdmin } = await admin.from("admin_users").select("user_id").eq("user_id", key.redeemed_by).eq("role", "admin").maybeSingle();
        if (targetAdmin) return json({ error: "The permanent administrator KEY cannot be deleted." }, 403);
        const { error: membershipError } = await admin.from("account_memberships").update({ expires_at: new Date().toISOString(), updated_at: new Date().toISOString(), extended_by: authData.user.id }).eq("user_id", key.redeemed_by);
        if (membershipError) return json({ error: "KEY could not be detached from the account." }, 503);
      }
      const { error } = await admin.from("access_keys").delete().eq("id", id);
      if (error) return json({ error: "KEY could not be deleted." }, 503);
      await audit("key_delete", key.redeemed_by || null, "KEY deleted", { key_id: id, key_prefix: key.key_prefix, key_suffix: key.key_suffix, key_logs_deleted: true });
      return json({ success: true, logsDeleted: true });
    }

    if (action === "revoke") {
      const id = String(body.keyId || "");
      if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: "Invalid KEY ID." }, 400);
      const { data: currentKey, error: currentKeyError } = await admin.from("access_keys").select("redeemed_by").eq("id", id).maybeSingle();
      if (currentKeyError || !currentKey) return json({ error: "KEY not found." }, 404);
      if (currentKey.redeemed_by) {
        const { data: targetAdmin } = await admin.from("admin_users").select("user_id").eq("user_id", currentKey.redeemed_by).eq("role", "admin").maybeSingle();
        if (targetAdmin) return json({ error: "The permanent administrator KEY cannot be revoked." }, 403);
      }
      const { data, error } = await admin.from("access_keys").update({ revoked_at: new Date().toISOString() }).eq("id", id).is("revoked_at", null).select("id").maybeSingle();
      if (error) return json({ error: "KEY could not be revoked." }, 503);
      if (!data) return json({ error: "KEY not found or already revoked." }, 404);
      try { await logKey(id, "revoked", currentKey.redeemed_by, {}); }
      catch {
        await admin.from("access_keys").update({ revoked_at: null }).eq("id", id);
        return json({ error: "KEY revocation history could not be saved; the KEY was restored." }, 503);
      }
      return json({ success: true });
    }

    if (action === "extend") {
      const userId = String(body.userId || "");
      const seconds = Number(body.seconds);
      if (!/^[0-9a-f-]{36}$/i.test(userId) || !Number.isSafeInteger(seconds) || seconds < 60 || seconds > 315360000) return json({ error: "Invalid account or extension duration." }, 400);
      const { data: membership, error: readError } = await admin.from("account_memberships").select("expires_at").eq("user_id", userId).maybeSingle();
      if (readError || !membership) return json({ error: "Membership not found." }, 404);
      const oldExpiry = Date.parse(membership.expires_at);
      const base = Math.max(Date.now(), oldExpiry);
      const expiresAt = new Date(base + seconds * 1000).toISOString();
      const { error } = await admin.from("account_memberships").update({ expires_at: expiresAt, extended_by: authData.user.id, updated_at: new Date().toISOString() }).eq("user_id", userId);
      if (error) return json({ error: "Membership could not be extended." }, 503);
      return json({ success: true, expiresAt });
    }

    if (action === "adjust-membership") {
      const userId = String(body.userId || "");
      const seconds = Number(body.seconds);
      if (!/^[0-9a-f-]{36}$/i.test(userId) || !Number.isSafeInteger(seconds) || Math.abs(seconds) < 60 || Math.abs(seconds) > 315360000) return json({ error: "Invalid account or duration adjustment." }, 400);
      const { data: targetAdmin } = await admin.from("admin_users").select("user_id").eq("user_id", userId).eq("role", "admin").maybeSingle();
      if (targetAdmin) return json({ error: "Administrator membership cannot be adjusted here." }, 403);
      const { data: membership, error: readError } = await admin.from("account_memberships").select("access_key_id,starts_at,expires_at").eq("user_id", userId).maybeSingle();
      if (readError) return json({ error: "Membership could not be checked." }, 503);
      if (!membership && seconds < 0) return json({ error: "This account has no membership duration to decrease." }, 409);
      const now = Date.now();
      const currentExpiry = membership?.expires_at ? Date.parse(membership.expires_at) : now;
      if (!Number.isFinite(currentExpiry)) return json({ error: "Current membership expiry is invalid." }, 409);
      const base = membership ? (seconds > 0 ? Math.max(now, currentExpiry) : currentExpiry) : now;
      const expiresAt = new Date(base + seconds * 1000).toISOString();
      if (membership) {
        const startsAt = Date.parse(membership.starts_at);
        if (!Number.isFinite(startsAt) || Date.parse(expiresAt) <= startsAt) {
          return json({ error: "Azaltmak istediğin süre üyeliğin başlangıcından daha geriye gidiyor. Daha küçük bir süre gir." }, 409);
        }
        if (membership.access_key_id) {
          const { error: keyUpdateError } = await admin.from("access_keys").update({ expires_at: expiresAt }).eq("id", membership.access_key_id);
          if (keyUpdateError) return json({ error: "KEY expiry could not be updated." }, 503);
        }
        const { error: membershipUpdateError } = await admin.from("account_memberships").update({ expires_at: expiresAt, extended_by: authData.user.id, updated_at: new Date().toISOString() }).eq("user_id", userId);
        if (membershipUpdateError) {
          if (membership.access_key_id) await admin.from("access_keys").update({ expires_at: membership.expires_at }).eq("id", membership.access_key_id);
          return json({ error: "Membership expiry could not be updated." }, 503);
        }
      } else {
        const nowIso = new Date(now).toISOString();
        const { error: insertError } = await admin.from("account_memberships").insert({
          user_id: userId, access_key_id: null, starts_at: nowIso, expires_at: expiresAt,
          extended_by: authData.user.id, updated_at: nowIso,
        });
        if (insertError) return json({ error: "Membership could not be created." }, 503);
      }
      try {
        if (membership?.access_key_id) await logKey(membership.access_key_id, seconds > 0 ? "extended" : "duration_decreased", userId, { adjustment_seconds: seconds, expires_at: expiresAt });
        await audit("membership_adjust", userId, seconds > 0 ? "Membership increased" : "Membership decreased", { adjustment_seconds: seconds, expires_at: expiresAt, created_membership: !membership });
      } catch { return json({ error: "Duration was updated, but its activity log could not be saved. Refresh and verify the new expiry." }, 503); }
      return json({ success: true, expiresAt, adjustmentSeconds: seconds });
    }

    if (action === "grant-membership") {
      const userId = String(body.userId || "");
      const seconds = Number(body.seconds);
      if (!/^[0-9a-f-]{36}$/i.test(userId) || !Number.isSafeInteger(seconds) || seconds < 60 || seconds > 315360000) return json({ error: "Invalid account or membership duration." }, 400);
      const { data: existing, error: readError } = await admin.from("account_memberships").select("expires_at").eq("user_id", userId).maybeSingle();
      if (readError) return json({ error: "Membership could not be checked." }, 503);
      const now = new Date();
      const start = existing && Date.parse(existing.expires_at) > now.getTime() ? Date.parse(existing.expires_at) : now.getTime();
      const expiresAt = new Date(start + seconds * 1000).toISOString();
      const updatedAt = now.toISOString();
      let saveError: string | null = null;
      if (existing) {
        const { error } = await admin.from("account_memberships")
          .update({ expires_at: expiresAt, extended_by: authData.user.id, updated_at: updatedAt })
          .eq("user_id", userId);
        saveError = error?.message || null;
      } else {
        const { error } = await admin.from("account_memberships").insert({
          user_id: userId, access_key_id: null, starts_at: updatedAt,
          expires_at: expiresAt, extended_by: authData.user.id, updated_at: updatedAt,
        });
        saveError = error?.message || null;
      }
      if (saveError) return json({ error: "Membership could not be saved." }, 503);
      return json({ success: true, expiresAt });
    }

    if (action === "reset-device") {
      const userId = String(body.userId || "");
      if (!/^[0-9a-f-]{36}$/i.test(userId)) return json({ error: "Invalid account ID." }, 400);
      const { error } = await admin.rpc("reset_vantage_user_device", { p_user_id: userId, p_admin_id: authData.user.id });
      if (error) return json({ error: "Device reset failed: " + error.message }, 503);
      return json({ success: true, sessions_revoked: true });
    }

    return json({ error: "Unknown action." }, 400);
  } catch (error) {
    console.error("key-admin error:", error instanceof Error ? error.message : "Unexpected error");
    return json({ error: "Unexpected KEY management error." }, 500);
  }
});
