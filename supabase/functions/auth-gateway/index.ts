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
function requestIp(req: Request): string {
  const chain = req.headers.get("x-forwarded-for")?.split(",").map((part) => part.trim()).filter(Boolean);
  return (chain?.at(-1) || req.headers.get("x-real-ip") || "").trim().toLowerCase();
}
function trustedRateLimitIp(req: Request): string {
  return (req.headers.get("cf-connecting-ip") || "").trim().toLowerCase();
}
function internalEmail(username: string) {
  return username.toLowerCase() + "@users.vantage.invalid";
}
function randomInternalPassword() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const origin = req.headers.get("Origin");
  if (origin && origin !== "https://blazystick.github.io") return json({ error: "Origin not allowed." }, 403);
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  try {
    const url = Deno.env.get("SUPABASE_URL") || "";
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    const hashSecret = Deno.env.get("IP_HASH_SECRET") || "";
    const keySecret = Deno.env.get("ACCESS_KEY_HASH_SECRET") || hashSecret;
    if (!url || !anonKey || !serviceKey || hashSecret.length < 32 || keySecret.length < 32) {
      return json({ error: "Authentication gateway is not configured." }, 500);
    }

    const body = await req.json().catch(() => ({}));
    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    if (String(body.action || "") === "validate-key") {
      const accessKey = String(body.accessKey || "").trim().toUpperCase();
      if (!/^VNT-(?:[A-F0-9]{8}-){3}[A-F0-9]{8}$/.test(accessKey)) return json({ code: "KEY_INVALID", error: "Geçerli bir VANTAGE KEY gir." }, 400);
      const keyHash = await hmacHex(accessKey, keySecret);
      const { data: key, error: keyError } = await admin.from("access_keys")
        .select("id,redeemed_by,revoked_at,is_paused,expires_at").eq("key_hash", keyHash).maybeSingle();
      if (keyError) return json({ error: "KEY doğrulanamadı. Daha sonra tekrar dene." }, 503);
      if (!key || key.revoked_at || key.is_paused || (key.expires_at && Date.parse(key.expires_at) <= Date.now())) {
        return json({ code: "KEY_INVALID", error: "KEY geçersiz, durdurulmuş veya süresi dolmuş." }, 403);
      }
      if (key.redeemed_by) {
        const { data: profile, error: profileError } = await admin.from("profiles").select("username").eq("id", key.redeemed_by).maybeSingle();
        if (profileError || !profile?.username) return json({ error: "KEY hesabı doğrulanamadı." }, 503);
        const { data: membership, error: membershipError } = await admin.from("account_memberships").select("access_key_id,expires_at").eq("user_id", key.redeemed_by).maybeSingle();
        if (membershipError) return json({ error: "KEY üyeliği doğrulanamadı." }, 503);
        if (!membership || membership.access_key_id !== key.id || !membership.expires_at || Date.parse(membership.expires_at) <= Date.now()) {
          return json({ code: "KEY_INVALID", error: "Bu KEY artık hesap için geçerli değil." }, 403);
        }
        return json({ valid: true, used: true, username: profile.username });
      }
      return json({ valid: true, used: false, username: "" });
    }

    const username = String(body.username || "").trim();
    const accessKey = String(body.accessKey || "").trim().toUpperCase();
    const deviceId = String(body.deviceId || "");
    if (String(body.action || "") !== "access" || !/^[A-Za-z0-9_]{3,20}$/.test(username) ||
        !/^VNT-(?:[A-F0-9]{8}-){3}[A-F0-9]{8}$/.test(accessKey) ||
        deviceId.length < 24 || deviceId.length > 160) {
      return json({ code: "INVALID_ACCESS_REQUEST", error: "Kullanıcı adı ve geçerli VANTAGE KEY girmelisin." }, 400);
    }

    const ip = requestIp(req);
    const ipHash = ip ? await hmacHex(ip, hashSecret) : "";
    const rate = async (value: string, seconds: number, limit: number) => {
      const key = await hmacHex(value, hashSecret);
      const { data, error } = await admin.rpc("claim_auth_rate_limit", { p_key: key, p_window_seconds: seconds, p_limit: limit });
      if (error) throw new Error("Authentication rate limit could not be checked.");
      return data as { allowed?: boolean; retry_after_seconds?: number };
    };
    const usernameLimit = await rate("username:" + username.toLowerCase(), 900, 8);
    if (!usernameLimit?.allowed) return json({ code: "AUTH_RATE_LIMITED", error: "Çok fazla giriş denemesi yapıldı. Daha sonra tekrar dene.", retry_after_seconds: Math.max(1, Number(usernameLimit?.retry_after_seconds) || 60) }, 429);
    const trustedIp = trustedRateLimitIp(req);
    if (trustedIp) {
      const ipLimit = await rate("ip:" + trustedIp, 60, 60);
      if (!ipLimit?.allowed) return json({ code: "AUTH_RATE_LIMITED", error: "Bu bağlantıdan çok fazla giriş denemesi yapıldı. Daha sonra tekrar dene.", retry_after_seconds: Math.max(1, Number(ipLimit?.retry_after_seconds) || 60) }, 429);
    }

    const findActiveIpBan = async () => {
      const { data, error } = await admin.from("ip_bans").select("banned_until,reason")
        .eq("ip_hash", ipHash).or("banned_until.is.null,banned_until.gt." + new Date().toISOString())
        .order("created_at", { ascending: false }).limit(1);
      if (error) throw new Error("IP ban status could not be checked.");
      return data?.[0] || null;
    };

    const keyHash = await hmacHex(accessKey, keySecret);
    const { data: key, error: keyError } = await admin.from("access_keys")
      .select("id,redeemed_by,revoked_at,is_paused,expires_at,duration_seconds")
      .eq("key_hash", keyHash).maybeSingle();
    if (keyError) return json({ error: "KEY doğrulanamadı. Daha sonra tekrar dene." }, 503);
    if (!key || key.revoked_at || key.is_paused || (key.expires_at && Date.parse(key.expires_at) <= Date.now())) {
      return json({ code: "KEY_INVALID", error: "KEY geçersiz, durdurulmuş veya süresi dolmuş." }, 403);
    }

    let userId: string | undefined = key.redeemed_by || undefined;
    const isNewAccount = !userId;
    if (isNewAccount) {
      const profileResult = await admin.from("profiles").select("id").ilike("username", username).limit(1);
      if (profileResult.error) return json({ error: "Account could not be checked." }, 503);
      if (profileResult.data?.length) return json({ code: "USERNAME_TAKEN", error: "Bu kullanıcı adı mevcut. Lütfen başka bir kullanıcı adı seç." }, 409);
      const registrationLimit = await rate("register:" + username.toLowerCase(), 3600, 3);
      if (!registrationLimit?.allowed) return json({ code: "AUTH_RATE_LIMITED", error: "Bu kullanıcı adı için çok fazla hesap oluşturma denemesi yapıldı. Daha sonra tekrar dene.", retry_after_seconds: Math.max(1, Number(registrationLimit?.retry_after_seconds) || 60) }, 429);
      if (trustedIp) {
        const registrationIpLimit = await rate("register-ip:" + trustedIp, 3600, 5);
        if (!registrationIpLimit?.allowed) return json({ code: "AUTH_RATE_LIMITED", error: "Bu bağlantıdan çok fazla hesap oluşturma denemesi yapıldı. Daha sonra tekrar dene.", retry_after_seconds: Math.max(1, Number(registrationIpLimit?.retry_after_seconds) || 60) }, 429);
      }
      const maintenanceEnabled = await readMaintenanceEnabled(url);
      if (maintenanceEnabled !== false) return json({ code: "SITE_MAINTENANCE", error: "VANTAGE bakımda. Yeni hesap oluşturulamıyor." }, 503);
      if (ipHash) {
        const { data: bans, error: banError } = await admin.from("ip_bans").select("banned_until,reason")
          .eq("ip_hash", ipHash).or("banned_until.is.null,banned_until.gt." + new Date().toISOString()).limit(1);
        if (banError) return json({ error: "IP ban status could not be checked." }, 503);
        if (bans?.length) return json({ code: "IP_BANNED", error: "Bu bağlantı engellendi.", banned_until: bans[0].banned_until, reason: bans[0].reason || "" }, 403);
      }
      const { data: created, error: createError } = await admin.auth.admin.createUser({
        email: internalEmail(username), password: randomInternalPassword(), email_confirm: true,
        user_metadata: { username },
      });
      if (createError || !created.user) return json({ error: createError?.message || "Hesap oluşturulamadı." }, 400);
      userId = created.user.id;
    } else {
      const { data: profile, error: profileError } = await admin.from("profiles").select("username").eq("id", userId).maybeSingle();
      if (profileError) return json({ error: "Account could not be checked." }, 503);
      if (!profile?.username || String(profile.username).toLowerCase() !== username.toLowerCase()) {
        return json({ code: "KEY_USERNAME_MISMATCH", error: "Bu KEY farklı bir kullanıcı adına bağlı." }, 403);
      }
      const { data: membership, error: membershipError } = await admin.from("account_memberships")
        .select("access_key_id,expires_at").eq("user_id", userId).maybeSingle();
      if (membershipError) return json({ error: "KEY membership could not be checked." }, 503);
      if (!membership || membership.access_key_id !== key.id || !membership.expires_at || Date.parse(membership.expires_at) <= Date.now()) {
        return json({ code: "KEY_INVALID", error: "Bu KEY artık bu hesap için geçerli değil." }, 403);
      }
    }

    const { data: adminRecord, error: adminRoleError } = await admin.from("admin_users").select("user_id").eq("user_id", userId).eq("role", "admin").maybeSingle();
    if (adminRoleError) return json({ error: "Account role could not be checked." }, 503);
    const isAdmin = Boolean(adminRecord);

    const banCheck = await readAccountBan(url, userId);
    if (banCheck.status === "unavailable") return json({ code: "ACCOUNT_STATUS_UNAVAILABLE", error: "Hesap erişimi doğrulanamadı." }, 503);
    if (banCheck.status === "banned") return json({ code: "ACCOUNT_BANNED", error: "Bu hesap banlı.", username, reason: banCheck.reason, banned_until: banCheck.bannedUntil }, 403);
    if (!isAdmin && ipHash) {
      const ipBan = await findActiveIpBan();
      if (ipBan) return json({ code: "IP_BANNED", error: "Bu bağlantı engellendi.", banned_until: ipBan.banned_until, reason: ipBan.reason || "" }, 403);
    }

    const deviceHash = await hmacHex(deviceId, keySecret);
    const { data: device, error: deviceError } = await admin.from("account_device_sessions").select("device_hash").eq("user_id", userId).maybeSingle();
    if (deviceError) return json({ code: "DEVICE_UNAVAILABLE", error: "Cihaz kaydı doğrulanamadı." }, 503);
    if (device?.device_hash && device.device_hash !== deviceHash) return json({ code: "DEVICE_LOCKED", error: "Bu hesap başka bir cihaza bağlı. Cihaz değişikliği için admin ile iletişime geç." }, 403);
    if (!device) {
      const { error } = await admin.from("account_device_sessions").insert({ user_id: userId, device_hash: deviceHash });
      if (error) return json({ code: "DEVICE_BIND_FAILED", error: "Cihaz hesaba bağlanamadı." }, 503);
    } else if (!device.device_hash) {
      const { error } = await admin.from("account_device_sessions").update({ device_hash: deviceHash, bound_at: new Date().toISOString() }).eq("user_id", userId).is("device_hash", null);
      if (error) return json({ code: "DEVICE_BIND_FAILED", error: "Cihaz hesaba bağlanamadı." }, 503);
    }

    // Reserve the account only when it has no active Auth session.
    // Unlike the previous behavior, a new login must never kick an existing user.
    const loginClaimToken = crypto.randomUUID();
    const { data: loginClaimed, error: loginClaimError } = await admin.rpc("claim_vantage_account_login", {
      p_user_id: userId,
      p_claim_token: loginClaimToken,
    });
    if (loginClaimError) return json({ error: "Account session status could not be checked." }, 503);
    if (!loginClaimed) {
      return json({ code: "ACCOUNT_IN_USE", error: "Bu hesap şu anda başka biri tarafından kullanılıyor. Aynı anda yalnızca bir kişi giriş yapabilir." }, 409);
    }
    const releaseLoginClaim = async () => {
      const { error } = await admin.rpc("release_vantage_account_login", {
        p_user_id: userId,
        p_claim_token: loginClaimToken,
      });
      if (error) console.error("Account login claim release failed:", error.message);
    };

    const { data: account, error: accountError } = await admin.auth.admin.getUserById(userId);
    if (accountError || !account.user?.email) {
      await releaseLoginClaim();
      return json({ error: "Account authentication could not be prepared." }, 503);
    }
    const { data: linkData, error: linkError } = await admin.auth.admin.generateLink({ type: "magiclink", email: account.user.email });
    const tokenHash = linkData?.properties?.hashed_token;
    if (linkError || !tokenHash) {
      await releaseLoginClaim();
      return json({ error: "KEY login session could not be created." }, 503);
    }
    const verifyResponse = await fetch(url + "/auth/v1/verify", {
      method: "POST", headers: { "Content-Type": "application/json", apikey: anonKey },
      body: JSON.stringify({ token_hash: tokenHash, type: "magiclink" }),
    });
    const session = await verifyResponse.json().catch(() => ({}));
    if (!verifyResponse.ok || !session.access_token || !session.refresh_token) {
      if (isNewAccount) await admin.auth.admin.deleteUser(userId);
      await releaseLoginClaim();
      return json({ error: isNewAccount ? "Yeni hesap oluşturuldu ancak oturum doğrulanamadı. KEY kullanılmadan bırakıldı; lütfen tekrar dene." : "Hesap oturumu oluşturulamadı. Tekrar dene.", auth_error: session?.msg || session?.message || session?.error_description || session?.error || "verification_failed" }, 503);
    }
    if (isNewAccount) {
      const { data: redeemed, error: redeemError } = await admin.rpc("redeem_vantage_access_key", { p_key_hash: keyHash, p_user_id: userId });
      if (redeemError || !redeemed?.ok) {
        await admin.auth.admin.deleteUser(userId);
        await releaseLoginClaim();
        return json({ code: redeemed?.code || "KEY_REDEMPTION_FAILED", error: "KEY kullanılamadı; hesap oluşturulmadı. KEY'i kontrol edip yeniden dene." }, 400);
      }
      await admin.from("access_key_logs").insert({ access_key_id: key.id, actor_user_id: userId, target_user_id: userId, action: "account_created", details: { new_account: true } });
    }
    if (ipHash) {
      const { error } = await admin.from("account_ip_history").upsert({ user_id: userId, ip_hash: ipHash, last_seen_at: new Date().toISOString() }, { onConflict: "user_id,ip_hash", ignoreDuplicates: false });
      if (error) console.error("IP history write failed:", error.message);
    }
    await releaseLoginClaim();
    return json({ user: session.user || account.user, created: isNewAccount, session: { access_token: session.access_token, refresh_token: session.refresh_token } });
  } catch (error) {
    console.error("auth-gateway error:", error instanceof Error ? error.message : "Unexpected error");
    return json({ error: error instanceof Error ? error.message : "Unexpected server error." }, 500);
  }
});
