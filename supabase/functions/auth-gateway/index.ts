import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { readAccountBan, readMaintenanceEnabled } from "../_shared/maintenance.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://blazystick.github.io",
  "Vary": "Origin",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});

async function hmacHex(value: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function hashIp(ip: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(ip));
  return [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function requestIp(req: Request): string {
  const forwardedChain = req.headers.get("x-forwarded-for")?.split(",").map((part) => part.trim()).filter(Boolean);
  const candidate = forwardedChain?.at(-1) || req.headers.get("x-real-ip") || "";
  return candidate.trim().toLowerCase();
}

function trustedRateLimitIp(req: Request): string {
  return (req.headers.get("cf-connecting-ip") || "").trim().toLowerCase();
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const requestOrigin = req.headers.get("Origin");
  if (requestOrigin && requestOrigin !== "https://blazystick.github.io") {
    return new Response("Origin not allowed.", { status: 403 });
  }
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  try {
    const url = Deno.env.get("SUPABASE_URL") || "";
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    const hashSecret = Deno.env.get("IP_HASH_SECRET") || "";

    const body = await req.json().catch(() => ({}));
    const action = String(body.action || "");

    if (!url || !anonKey || !serviceKey || !hashSecret) {
      return json({ error: "Authentication gateway is not configured." }, 500);
    }

    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const username = String(body.username || "");
    const accessKey = String(body.accessKey || "").trim();
    const deviceId = String(body.deviceId || "");
    const accessKeySecret = Deno.env.get("ACCESS_KEY_HASH_SECRET") || "";
    const accessKey = String(body.accessKey || "").trim();
    const deviceId = String(body.deviceId || "");
    const accessKeySecret = Deno.env.get("ACCESS_KEY_HASH_SECRET") || "";
    const accessKey = String(body.accessKey || "").trim();
    const deviceId = String(body.deviceId || "");
    const accessKeySecret = Deno.env.get("ACCESS_KEY_HASH_SECRET") || "";

    if (!["login", "register"].includes(action) || !email || !password || !/^[A-Za-z0-9_]{3,20}$/.test(username) || email !== username.toLowerCase() + "@users.vantage.invalid") {
      return json({ error: "Invalid authentication request." }, 400);
    }
    if (action === "register" && (!accessKey || accessKey.length < 20 || !accessKeySecret || accessKeySecret.length < 32)) {
      return json({ code: "KEY_REQUIRED", error: "Kayıt için geçerli bir VANTAGE KEY girmelisin." }, 400);
    }
    if (action === "register" && (!accessKey || accessKey.length < 20 || !accessKeySecret || accessKeySecret.length < 32)) {
      return json({ code: "KEY_REQUIRED", error: "Kayıt için geçerli bir VANTAGE KEY girmelisin." }, 400);
    }
    if (action === "register" && (!accessKey || accessKey.length < 20 || !accessKeySecret || accessKeySecret.length < 32)) {
      return json({ code: "KEY_REQUIRED", error: "Kayıt için geçerli bir VANTAGE KEY girmelisin." }, 400);
    }
    if (action === "register" && username.toLowerCase() === password.toLowerCase()) {
      return json({ code: "USERNAME_PASSWORD_MATCH", error: "Kullanıcı adı ve şifre aynı olamaz." }, 400);
    }
    if (action === "register") {
      const maintenanceEnabled = await readMaintenanceEnabled(url);
      if (maintenanceEnabled !== false) {
        return json({ code: "SITE_MAINTENANCE", error: "VANTAGE bakımda. Yeni hesap oluşturulamıyor." }, 503);
      }
    }

    const ip = requestIp(req);
    const ipHash = ip ? await hashIp(ip, hashSecret) : "";
    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

    const usernameRateKey = await hashIp("username:" + username.toLowerCase(), hashSecret);
    const trustedIp = trustedRateLimitIp(req);
    const trustedIpRateKey = trustedIp ? await hashIp("ip:" + trustedIp, hashSecret) : "";
    const claimRateLimit = async (key: string, windowSeconds: number, limit: number) => {
      const { data, error } = await admin.rpc("claim_auth_rate_limit", {
        p_key: key, p_window_seconds: windowSeconds, p_limit: limit,
      });
      if (error) throw new Error("Authentication rate limit could not be checked.");
      return data as { allowed?: boolean; retry_after_seconds?: number };
    };

    const usernameLimit = await claimRateLimit(usernameRateKey, action === "login" ? 900 : 3600, action === "login" ? 8 : 3);
    if (!usernameLimit?.allowed) {
      return json({
        code: "AUTH_RATE_LIMITED",
        error: "Çok fazla giriş veya kayıt denemesi yapıldı. Bir süre sonra tekrar dene.",
        retry_after_seconds: Math.max(1, Number(usernameLimit?.retry_after_seconds) || 60),
      }, 429);
    }
    if (trustedIpRateKey) {
      const ipLimit = await claimRateLimit(trustedIpRateKey, action === "login" ? 60 : 3600, action === "login" ? 60 : 5);
      if (!ipLimit?.allowed) {
        return json({
          code: "AUTH_RATE_LIMITED",
          error: "Bu bağlantıdan çok fazla giriş veya kayıt denemesi yapıldı. Bir süre sonra tekrar dene.",
          retry_after_seconds: Math.max(1, Number(ipLimit?.retry_after_seconds) || 60),
        }, 429);
      }
    }

    const findActiveIpBan = async () => {
      const { data: bans, error } = await admin.from("ip_bans")
        .select("banned_until, reason")
        .eq("ip_hash", ipHash)
        .or("banned_until.is.null,banned_until.gt." + new Date().toISOString())
        .order("created_at", { ascending: false })
        .limit(1);
      if (error) throw new Error("IP ban status could not be checked.");
      return bans?.[0] || null;
    };
    const ipBanResponse = (ban: { banned_until: string | null; reason: string } ) => json({
      code: "IP_BANNED",
      error: "This network address is blocked.",
      banned_until: ban.banned_until,
      reason: ban.reason || "",
    }, 403);

    if (action === "register" && ipHash) {
      const ban = await findActiveIpBan();
      if (ban) return ipBanResponse(ban);
    }

    let keyDigest = "";
    if (action === "register") {
      keyDigest = await hmacHex(accessKey.toUpperCase(), accessKeySecret);
      const { data: matchingKey, error: keyCheckError } = await admin.from("access_keys")
        .select("id").eq("key_hash", keyDigest).is("redeemed_by", null).is("revoked_at", null).maybeSingle();
      if (keyCheckError) return json({ error: "KEY doğrulanamadı. Daha sonra tekrar dene." }, 503);
      if (!matchingKey) return json({ code: "KEY_INVALID", error: "KEY geçersiz, kullanılmış veya iptal edilmiş." }, 400);
    }

    const endpoint = action === "register"
      ? url + "/auth/v1/signup"
      : url + "/auth/v1/token?grant_type=password";
    const authPayload = action === "register"
      ? { email, password, data: { username } }
      : { email, password };

    const authResponse = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: anonKey },
      body: JSON.stringify(authPayload),
    });
    const authData = await authResponse.json().catch(() => ({}));

    if (!authResponse.ok) {
      const authErrorText = String(authData.msg || authData.message || authData.error_description || authData.error || "");
      const authErrorCode = String(authData.code || authData.error || "");
      if (action === "login" && /banned|ban/i.test(authErrorText + " " + authErrorCode)) {
        const { data: profile } = await admin.from("profiles")
          .select("id, username").ilike("username", username).maybeSingle();
        let bannedUntil: string | null = null;
        let accountUsername = username;
        let reason = "";
        if (profile?.id) {
          accountUsername = profile.username || username;
          const { data: account } = await admin.auth.admin.getUserById(profile.id);
          bannedUntil = account?.user?.banned_until || null;
          const { data: logs } = await admin.from("admin_audit_logs")
            .select("reason").eq("target_user_id", profile.id).eq("action", "ban")
            .order("created_at", { ascending: false }).limit(1);
          reason = logs?.[0]?.reason || "";
        }
        return json({
          code: "ACCOUNT_BANNED",
          error: "This account is banned.",
          username: accountUsername,
          reason,
          banned_until: bannedUntil,
        }, 403);
      }
      return json({
        error: authData.msg || authData.message || authData.error_description || authData.error || "Authentication failed.",
        code: authData.code || authData.error || "AUTH_FAILED",
      }, authResponse.status);
    }

    const userId = authData.user?.id || authData.id;
    if (action === "login" && userId) {
      const { data: membership, error: membershipError } = await admin.from("account_memberships").select("access_key_id,expires_at").eq("user_id", userId).maybeSingle();
      if (membershipError) return json({ code: "MEMBERSHIP_UNAVAILABLE", error: "Üyelik durumu doğrulanamadı." }, 503);
      if (membership) {
        if (Date.parse(membership.expires_at) <= Date.now()) return json({ code: "MEMBERSHIP_EXPIRED", error: "Üyelik süren dolmuş. Admin ile iletişime geç." }, 403);
        if (membership.access_key_id) {
          const { data: keyStatus, error: keyStatusError } = await admin.from("access_keys").select("revoked_at").eq("id", membership.access_key_id).maybeSingle();
          if (keyStatusError || !keyStatus) return json({ code: "MEMBERSHIP_UNAVAILABLE", error: "Üyelik durumu doğrulanamadı." }, 503);
          if (keyStatus.revoked_at) return json({ code: "MEMBERSHIP_REVOKED", error: "Erişim KEY'i iptal edilmiş. Admin ile iletişime geç." }, 403);
        }
        if (!deviceId || deviceId.length < 24 || deviceId.length > 160 || !accessKeySecret) return json({ code: "DEVICE_REQUIRED", error: "Bu hesap kayıtlı cihaz doğrulaması gerektiriyor." }, 400);
        const deviceHash = await hmacHex(deviceId, accessKeySecret);
        const { data: device, error: deviceError } = await admin.from("account_device_sessions").select("device_hash").eq("user_id", userId).maybeSingle();
        if (deviceError) return json({ code: "DEVICE_UNAVAILABLE", error: "Cihaz kaydı doğrulanamadı." }, 503);
        if (device?.device_hash && device.device_hash !== deviceHash) return json({ code: "DEVICE_LOCKED", error: "Bu hesap başka bir cihaza bağlı. Cihaz değişikliği için admin ile iletişime geç." }, 403);
        if (!device) {
          const { error: bindError } = await admin.from("account_device_sessions").insert({ user_id: userId, device_hash: deviceHash });
          if (bindError) return json({ code: "DEVICE_BIND_FAILED", error: "Cihaz hesaba bağlanamadı." }, 503);
        } else if (!device.device_hash) {
          const { error: bindError } = await admin.from("account_device_sessions").update({ device_hash: deviceHash, bound_at: new Date().toISOString() }).eq("user_id", userId).is("device_hash", null);
          if (bindError) return json({ code: "DEVICE_BIND_FAILED", error: "Cihaz hesaba bağlanamadı." }, 503);
        }
      }
    }

    if (action === "login" && userId) {
      const banCheck = await readAccountBan(url, String(userId));
      if (banCheck.status === "unavailable") {
        return json({ code: "ACCOUNT_STATUS_UNAVAILABLE", error: "Account access could not be verified." }, 503);
      }
      if (banCheck.status === "banned") {
        return json({
          code: "ACCOUNT_BANNED",
          error: "This account is banned.",
          username,
          reason: banCheck.reason,
          banned_until: banCheck.bannedUntil,
        }, 403);
      }
    }
    if (action === "login" && ipHash && userId) {
      const { data: adminRecord, error: adminRoleError } = await admin.from("admin_users")
        .select("user_id").eq("user_id", userId).maybeSingle();
      if (adminRoleError) return json({ error: "Account role could not be checked." }, 500);
      if (!adminRecord) {
        const ban = await findActiveIpBan();
        if (ban) return ipBanResponse(ban);
      }
    }
    if (action === "register" && userId) {
      const { data: redeemed, error: redeemError } = await admin.rpc("redeem_vantage_access_key", { p_key_hash: keyDigest, p_user_id: userId });
      if (redeemError || !redeemed?.ok) {
        await admin.auth.admin.deleteUser(userId);
        return json({ code: redeemed?.code || "KEY_REDEMPTION_FAILED", error: "KEY kullanılamadı. Hesap kaydı tamamlanmadı; KEY'i kontrol edip yeniden dene." }, 400);
      }
    }
    if (ipHash && userId) {
      const { error: historyError } = await admin.from("account_ip_history").upsert({
        user_id: userId,
        ip_hash: ipHash,
        last_seen_at: new Date().toISOString(),
      }, { onConflict: "user_id,ip_hash", ignoreDuplicates: false });
      if (historyError) console.error("IP history write failed:", historyError.message);
    }

    return json({
      user: authData.user || authData,
      session: authData.access_token ? {
        access_token: authData.access_token,
        refresh_token: authData.refresh_token,
      } : null,
    });
  } catch (error) {
    console.error("auth-gateway error:", error);
    return json({ error: error instanceof Error ? error.message : "Unexpected server error." }, 500);
  }
});
