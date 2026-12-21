import { readAccountBan } from "../_shared/maintenance.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://blazystick.github.io",
  "Vary": "Origin",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const requestOrigin = req.headers.get("Origin");
  if (requestOrigin && requestOrigin !== "https://blazystick.github.io") {
    return new Response("Origin not allowed.", { status: 403 });
  }
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    const authorization = req.headers.get("Authorization") || "";

    if (!supabaseUrl || !anonKey || !serviceRoleKey || !authorization.startsWith("Bearer ")) {
      return json({ error: "Missing configuration or session." }, 401);
    }

    const authClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: authData, error: authError } = await authClient.auth.getUser();
    if (authError || !authData.user) return json({ error: "Your session is invalid. Please log in again." }, 401);
    const banCheck = await readAccountBan(supabaseUrl, authData.user.id);
    if (banCheck.status === "unavailable") return json({ code: "ACCOUNT_STATUS_UNAVAILABLE", error: "Account access could not be verified." }, 503);
    if (banCheck.status === "banned") return json({ code: "ACCOUNT_BANNED", error: "This account is banned." }, 403);

    const adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const body = await req.json().catch(() => ({}));
    const action = String(body.action || "");
    if (action === "username-change") {
      const newUsername = String(body.username || "").trim();
      if (!/^[A-Za-z0-9_]{3,20}$/.test(newUsername)) return json({ error: "Kullanıcı adı 3-20 karakter olmalı; yalnızca harf, rakam ve alt çizgi kullanılabilir." }, 400);
      const { data: duplicate, error: duplicateError } = await adminClient.from("profiles").select("id").ilike("username", newUsername).neq("id", authData.user.id).maybeSingle();
      if (duplicateError) return json({ error: "Kullanıcı adı kontrol edilemedi." }, 503);
      if (duplicate) return json({ error: "Bu kullanıcı adı zaten kullanılıyor." }, 409);
      const oldUsername = String(authData.user.user_metadata?.username || "");
      const { data: profile, error: profileError } = await adminClient.from("profiles").update({ username: newUsername }).eq("id", authData.user.id).select("id").maybeSingle();
      if (profileError || !profile) return json({ error: "Kullanıcı adı güncellenemedi." }, 503);
      const { data: updated, error: authUpdateError } = await adminClient.auth.admin.updateUserById(authData.user.id, {
        email: newUsername.toLowerCase() + "@users.vantage.invalid",
        email_confirm: true,
        user_metadata: { ...(authData.user.user_metadata || {}), username: newUsername },
      });
      if (authUpdateError || !updated.user) {
        await adminClient.from("profiles").update({ username: oldUsername }).eq("id", authData.user.id);
        return json({ error: authUpdateError?.message || "Kullanıcı adı değiştirilemedi." }, 400);
      }
      return json({ success: true, user: updated.user });
    }
    const { data: adminRecord, error: roleError } = await adminClient
      .from("admin_users")
      .select("user_id, role")
      .eq("user_id", authData.user.id)
      .eq("role", "admin")
      .maybeSingle();

    if (roleError) return json({ error: "Admin authorization could not be checked." }, 500);
    if (action === "check") return json({ isAdmin: Boolean(adminRecord) });
    if (!adminRecord) return json({ error: "You do not have permission to use the admin panel." }, 403);
    if (action === "maintenance-get") {
      const { data, error } = await adminClient
        .from("site_settings")
        .select("maintenance_enabled, updated_at")
        .eq("id", "global")
        .maybeSingle();
      if (error || !data) return json({ error: "Bakım durumu okunamadı." }, 503);
      return json({ maintenanceEnabled: data.maintenance_enabled === true, updatedAt: data.updated_at });
    }

    if (action === "maintenance-set") {
      if (typeof body.enabled !== "boolean") return json({ error: "Bakım durumu geçersiz." }, 400);
      const { data, error } = await adminClient
        .from("site_settings")
        .update({
          maintenance_enabled: body.enabled,
          updated_at: new Date().toISOString(),
          updated_by: authData.user.id,
        })
        .eq("id", "global")
        .select("maintenance_enabled, updated_at")
        .maybeSingle();
      if (error || !data) return json({ error: "Bakım durumu kaydedilemedi." }, 503);
      return json({ success: true, maintenanceEnabled: data.maintenance_enabled === true, updatedAt: data.updated_at });
    }
    const reason = String(body.reason || "").trim().slice(0, 500);

    const announcementModels = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-2.5-flash-lite"];
    async function announcementGemini(prompt: string) {
      const key = Deno.env.get("GEMINI_API_KEY");
      if (!key) throw new Error("GEMINI_API_KEY is not configured.");
      let last = "Translation service unavailable.";
      for (const model of announcementModels) {
        try {
          const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
            method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
            body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }),
            signal: AbortSignal.timeout(20000),
          });
          const data = await response.json().catch(() => ({}));
          if (!response.ok) { last = String(data?.error?.message || "Gemini HTTP " + response.status); if ([400, 401, 403].includes(response.status)) break; continue; }
          const raw = String(data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text || "").join("") || "").replace(/^\s*`{3}(?:json)?/i, "").replace(/`{3}\s*$/, "").trim();
          return JSON.parse(raw);
        } catch (error) { last = error instanceof Error ? error.message : String(error); }
      }
      throw new Error(last);
    }

    if (action === "announcements-detect") {
      const githubToken = Deno.env.get("GITHUB_TOKEN")?.trim();
      const githubHeaders: Record<string, string> = {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "VANTAGE-file-review",
        ...(githubToken ? { Authorization: "Bearer " + githubToken } : {}),
      };
      const api = "https://api.github.com/repos/blazystick/valo-vantage";
      const requestGitHub = async (url: string) => {
        const response = await fetch(url, { headers: githubHeaders, signal: AbortSignal.timeout(15000) });
        if (!response.ok) {
          const remaining = response.headers.get("x-ratelimit-remaining");
          const details = await response.text().catch(() => "");
          const limited = response.status === 403 && (remaining === "0" || /rate limit/i.test(details));
          throw new Error(limited
            ? "GitHub API rate limit reached. Check the server-side GITHUB_TOKEN secret."
            : "GitHub API request failed (" + response.status + "): " + details.slice(0, 220));
        }
        return await response.json();
      };
      try {
        const scanWindow = async (windowHours: number) => {
          const since = new Date(Date.now() - windowHours * 60 * 60 * 1000);
        const ref = await requestGitHub(api + "/git/ref/heads/main");
        const headSha = String(ref?.object?.sha || "");
        if (!/^[0-9a-f]{40}$/i.test(headSha)) throw new Error("The main branch reference is invalid.");

        const inWindow: any[] = [];
        let reachedOlderCommit = false;
        for (let page = 1; page <= 10; page++) {
          const recent = await requestGitHub(api + "/commits?sha=main&since=" + encodeURIComponent(since.toISOString()) + "&per_page=100&page=" + page);
          if (!Array.isArray(recent)) throw new Error("GitHub returned an invalid commit list.");
          if (!recent.length) break;
          for (const entry of recent) {
            const date = Date.parse(String(entry?.commit?.committer?.date || entry?.commit?.author?.date || ""));
            if (!Number.isFinite(date) || date < since.getTime()) { reachedOlderCommit = true; continue; }
            if (/^[0-9a-f]{40}$/i.test(String(entry?.sha || ""))) inWindow.push(entry);
          }
          if (recent.length < 100 || reachedOlderCommit) break;
          if (page === 10) throw new Error("More than 1,000 commits were found in the selected scan period. The scan stopped to avoid an incomplete result.");
        }
        if (!inWindow.length) return { changelog: [], reviewed: 0, windowHours };

        const oldest = inWindow.reduce((a: any, b: any) => {
          const ta = Date.parse(String(a.commit?.committer?.date || a.commit?.author?.date || ""));
          const tb = Date.parse(String(b.commit?.committer?.date || b.commit?.author?.date || ""));
          return ta <= tb ? a : b;
        });
        const baseSha = String(oldest?.parents?.[0]?.sha || "");
        if (!/^[0-9a-f]{40}$/i.test(baseSha)) throw new Error("Could not determine the repository state at the 24-hour boundary.");

        const [headCommit, baseCommit] = await Promise.all([
          requestGitHub(api + "/git/commits/" + headSha),
          requestGitHub(api + "/git/commits/" + baseSha),
        ]);
        const headTreeSha = String(headCommit?.tree?.sha || "");
        const baseTreeSha = String(baseCommit?.tree?.sha || "");
        if (!/^[0-9a-f]{40}$/i.test(headTreeSha) || !/^[0-9a-f]{40}$/i.test(baseTreeSha)) {
          throw new Error("GitHub did not return valid file-tree references.");
        }
        const [headTree, baseTree] = await Promise.all([
          requestGitHub(api + "/git/trees/" + headTreeSha + "?recursive=1"),
          requestGitHub(api + "/git/trees/" + baseTreeSha + "?recursive=1"),
        ]);
        if (headTree?.truncated || baseTree?.truncated) {
          throw new Error("The repository file list was truncated. No partial release notes were created.");
        }
        if (!Array.isArray(headTree?.tree) || !Array.isArray(baseTree?.tree)) throw new Error("GitHub returned an invalid file tree.");

        const sourcePattern = /\.(?:[cm]?[jt]sx?|html?|css|scss|sql)$/i;
        const ignoredPattern = /(^|\/)(?:node_modules|vendor|dist|build|\.git)(\/|$)|(?:^|\/)(?:package-lock\.json|pnpm-lock\.yaml|yarn\.lock)$/i;
        const baseFiles = new Map<string, any>(baseTree.tree.filter((x: any) => x?.type === "blob").map((x: any) => [String(x.path), x] as [string, any]));
        const headFiles = new Map<string, any>(headTree.tree.filter((x: any) => x?.type === "blob").map((x: any) => [String(x.path), x] as [string, any]));
        const changedPaths = new Set<string>();
        for (const [filePath, entry] of headFiles) {
          if (baseFiles.get(filePath)?.sha !== entry.sha) changedPaths.add(filePath);
        }
        for (const filePath of baseFiles.keys()) if (!headFiles.has(filePath)) changedPaths.add(filePath);
        const reviewPaths = [...changedPaths].filter((filePath) => sourcePattern.test(filePath) && !ignoredPattern.test(filePath)).sort();
        if (!reviewPaths.length) return { changelog: [], reviewed: 0, windowHours };
        if (reviewPaths.length > 80) throw new Error("More than 80 source files changed in 24 hours. Review the changes in smaller batches; no partial result was returned.");

        const redactSensitive = (value: string) => value
          .replace(/(api[_-]?key|secret|access[_-]?token|refresh[_-]?token|password|service[_-]?role|authorization)(\s*[:=]\s*)["\x27]?[^\s"\x27,;]+/gi, "$1$2[REDACTED]")
          .replace(/\bAIza[0-9A-Za-z_-]{20,}\b/g, "[REDACTED_KEY]")
          .replace(/\bgh[pousr]_[A-Za-z0-9]{20,}\b/g, "[REDACTED_TOKEN]")
          .replace(/\bsb_secret_[A-Za-z0-9_-]{20,}\b/g, "[REDACTED_SECRET]")
          .replace(/\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g, "[REDACTED_JWT]")
          .replace(/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g, "[REDACTED_PRIVATE_KEY]")
          .replace(/\bAKIA[0-9A-Z]{16}\b/g, "[REDACTED_AWS_KEY]")
          .replace(/\bsk-(?:proj-)?[A-Za-z0-9_-]{20,}\b/g, "[REDACTED_API_TOKEN]")
          .replace(/\bxox[baprs]-[A-Za-z0-9-]{20,}\b/g, "[REDACTED_TOKEN]");
        const readBlob = async (sha: string, size: number) => {
          if (!sha) return "";
          if (size > 150000) throw new Error("A changed source file is larger than the safe review limit.");
          const blob = await requestGitHub(api + "/git/blobs/" + sha);
          if (blob?.encoding !== "base64" || typeof blob?.content !== "string") throw new Error("A source file could not be read completely.");
          const binary = atob(blob.content.replace(/\s/g, ""));
          const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
          return new TextDecoder().decode(bytes);
        };
        const positiveSecurity = /\bauthClient\.auth\.getUser\s*\(|\bsupabase\.auth\.getUser\s*\(|\.eq\(\s*["']user_id|if\s*\(\s*!adminRecord|enable\s+row\s+level\s+security|create\s+policy|with\s+check|using\s*\(|rate.?limit|authorization\.startsWith|origin\s+not\s+allowed|input\s+validation/i;
        const weakeningSecurity = /\b(disable row level security|drop policy|grant all|service_role.*client|authorization:\s*["']bearer\s*\+\s*body|verifyjwt:\s*false|allow.?all|origin:\s*["']\*|role\s*=\s*["']admin|skip.*auth|bypass.*auth)\b/i;
        const reviewedFiles: Array<{ path: string; category: string; added: string; removed: string }> = [];
        for (const filePath of reviewPaths) {
          const before = baseFiles.get(filePath);
          const after = headFiles.get(filePath);
          const [oldText, newText] = await Promise.all([
            before ? readBlob(String(before.sha), Number(before.size) || 0) : Promise.resolve(""),
            after ? readBlob(String(after.sha), Number(after.size) || 0) : Promise.resolve(""),
          ]);
          const oldLines = oldText.split(/\r?\n/);
          const newLines = newText.split(/\r?\n/);
          const oldSet = new Set(oldLines.map((line) => line.trim()).filter(Boolean));
          const newSet = new Set(newLines.map((line) => line.trim()).filter(Boolean));
          const added = newLines.filter((line) => line.trim() && !oldSet.has(line.trim())).join("\n");
          const removed = oldLines.filter((line) => line.trim() && !newSet.has(line.trim())).join("\n");
          if (!added && !removed) continue;
          const pathLower = filePath.toLowerCase();
          let category = "site";
          if (/(auth-gateway|admin-users|security|rate.?limit|ban)/i.test(pathLower)) category = "security";
          else if (/(migration|migrations|\.sql$)/i.test(pathLower)) category = positiveSecurity.test(added) && !weakeningSecurity.test(added) ? "security" : "database";
          else if (/(video-analysis|ai-coach|coach-chat|gemini)/i.test(pathLower)) category = "video";
          else if (/(chat|coach|prompt)/i.test(pathLower)) category = "coaching";
          else if (/\.(css|scss)$/.test(pathLower)) category = "appearance";
          else if (/(index\.html|app\.js|\.html$)/i.test(pathLower)) category = "site";
          const normalizedAdded = added.replace(/\s+/g, " ").trim();
          const normalizedRemoved = removed.replace(/\s+/g, " ").trim();
          if (normalizedAdded === normalizedRemoved) continue;
          if (category === "security") {
            if (!positiveSecurity.test(added) || weakeningSecurity.test(added)) continue;
          }
          reviewedFiles.push({ path: filePath, category, added: redactSensitive(added).slice(0, 5000), removed: redactSensitive(removed).slice(0, 3000) });
        }

        const headline = String(body.announcementTitle || "").trim().slice(0, 160);
        const requestedSecurity = /(güvenlik|security|vulnerabilit|açık|acik)/i.test(headline);
        const requestedVideo = /(video|analiz|analysis)/i.test(headline);
        const requestedAppearance = /(arayüz|tasarım|görünüm|ui|design|appearance|style)/i.test(headline);
        const requestedCoaching = /(koç|coach|sohbet|chat|taktik)/i.test(headline);
        const requestedDatabase = /(veritabanı|database|migration)/i.test(headline);
        const requestedSite = /(site|özellik|feature|iyileştirme|güncelleme|update|bug|hata)/i.test(headline);
        const selected = reviewedFiles.filter((file) => {
          if (requestedSecurity) return file.category === "security";
          if (requestedVideo) return file.category === "video";
          if (requestedAppearance) return file.category === "appearance" || file.category === "site";
          if (requestedCoaching) return file.category === "coaching";
          if (requestedDatabase) return file.category === "database" || (file.category === "security" && /\.sql$/i.test(file.path));
          if (requestedSite) return file.category !== "security" || !/(güvenlik|security)/i.test(headline);
          return true;
        });
        const describeChange = (file: typeof selected[number]) => {
          const path = file.path.toLowerCase();
          const diff = (file.added + "\n" + file.removed).toLowerCase();
          const has = (pattern: RegExp) => pattern.test(diff);
          if (has(/typewriter|typing.?effect|char.?by.?char|letter.?by.?letter/)) return { title: "Sohbet mesajları harf harf yazılıyor", description: "AI yanıtlarının ekranda tek seferde görünmesi yerine karakter karakter yazılması sağlandı." };
          if (has(/spell.?check|typo|misspell|yazım hatası|imla hatası|metin düzelt/)) return { title: "Metinlerdeki yazım hataları düzeltildi", description: "Değiştirilen arayüz metinlerindeki yazım ve ifade hataları giderildi." };
          if (/(app\.js|index\.html|\.html)$/.test(path) && file.added && file.removed && has(/placeholder|aria-label|textcontent|innertext|\.text\s*=/)) return { title: "Arayüz metinleri yenilendi", description: "Kullanıcının gördüğü başlık, açıklama ve alan metinleri daha açık ifadelerle düzenlendi." };
          if ( has(/translation|translations|i18n|locale|language|turkish|english|title_en|description_en/)) return { title: "Dil desteği güncellendi", description: "Türkçe ve İngilizce arayüz metinleri ile dil seçimine bağlı içeriklerin eşleşmesi düzenlendi." };
          if (has(/uploadprogress|upload_progress|uploadedbytes|upload.*percent|progress.*upload/)) return { title: "Video yükleme göstergesi iyileştirildi", description: "Video yüklenirken ilerleme yüzdesinin ve yüklenen veri miktarının gösterimi düzenlendi." };
          if (has(/seekbar|seek-bar|currenttime|duration|playbackrate|skip.*second|video.?player|timeupdate/)) return { title: "Video oynatıcı kontrolleri güncellendi", description: "Video oynatma, ileri-geri sarma ve zaman çizelgesi kontrollerinde düzenlemeler yapıldı." };
          if (has(/gemini|generatecontent|systeminstruction|prompt|coaching.?mode/)) return { title: "AI koçun yanıt sistemi güncellendi", description: "AI koçun istekleri işleme ve yanıt oluşturma kuralları değiştirildi." };
          if (has(/chat.?message|message.?list|sendmessage|appendmessage|conversation|chat.?title/)) return { title: "Sohbet işleyişi düzenlendi", description: "Mesaj gönderme, sohbet geçmişi ve sohbet başlıklarının oluşturulma davranışı değiştirildi." };
          if (has(/quota|rate.?limit|usage.?limit|daily.?limit|minute.?limit/)) return { title: "Kullanım limitleri güncellendi", description: "İstek sınırları ve dakika/gün bazlı kullanım kontrolleri düzenlendi." };
          if (has(/auth\.getuser|authorization|admin_users|adminrecord|row level security|create policy|with check/)) return { title: "Hesap ve erişim kontrolleri güçlendirildi", description: "Oturum doğrulama, yetki kontrolü ve izinsiz istekleri engelleyen kurallar üzerinde değişiklik yapıldı." };
          if (has(/maintenance_enabled|bakım modu|maintenance mode/)) return { title: "Bakım modu yönetimi güncellendi", description: "Sitenin bakım moduna alınması ve bakım durumunun kontrol edilmesiyle ilgili işlemler düzenlendi." };
          if (has(/analysis_logs|video_analysis_jobs|analysis.?status|job.?status/)) return { title: "Video analiz kayıtları düzenlendi", description: "Analiz işlerinin durum takibi ve işlem kayıtlarının yönetimi güncellendi." };
          if (has(/create table|alter table|create index|drop index|add column|references|constraint/)) return { title: "Veritabanı yapısı değiştirildi", description: "Uygulamanın kullandığı tablo, alan veya indeks yapısında güncelleme yapıldı." };
          if (/\.css$|\.scss$/.test(path)) {
            if (has(/font|line-height|letter-spacing|text-transform|text-decoration/)) return { title: "Yazı görünümü düzenlendi", description: "Yazı tipi, satır aralığı veya metin biçimlendirmesi üzerinde görsel düzenlemeler yapıldı." };
            if (has(/@media|responsive|breakpoint|flex-wrap|grid-template/)) return { title: "Mobil ve ekran uyumu iyileştirildi", description: "Farklı ekran genişliklerinde öğelerin yerleşimi ve boyutları düzenlendi." };
            return { title: "Arayüz bileşenlerinin görünümü değiştirildi", description: "Sayfadaki ilgili bileşenlerin renk, boşluk, boyut veya yerleşim stilleri güncellendi." };
          }
          if (/\.sql$/.test(path)) return { title: "Veritabanı işlemleri güncellendi", description: "Veri saklama, erişim veya tablo kurallarında kod değişiklikleri yapıldı." };
          if (/(video-analysis|video)/.test(path)) return { title: "Video analiz akışı güncellendi", description: "Video dosyasının alınması, işlenmesi veya analiz durumunun yönetilmesiyle ilgili kod değiştirildi." };
          if (/(coach|chat|prompt)/.test(path)) return { title: "Koçluk ve sohbet davranışı değiştirildi", description: "Koçluk isteklerinin işlenmesi veya sohbet yanıtlarının yönetilmesiyle ilgili kod güncellendi." };
          return { title: "Uygulama davranışı güncellendi", description: "Uygulamanın çalışma mantığını etkileyen kod eklendi, kaldırıldı veya yeniden düzenlendi." };
        };
        const changelog = selected.slice(0, 40).map((file, index) => {
          const item = describeChange(file);
          return { commit: headSha + ":" + index + ":" + file.category, title_tr: item.title, description_tr: item.description, priority: file.category === "security" ? "high" : "normal", category: file.category };
        });
                return { changelog, reviewed: reviewedFiles.length, matched: selected.length, windowHours, method: "file-tree-rules" };
      };
      const recentResult = await scanWindow(24);
      if (recentResult.matched >= 5) return json(recentResult);

      const weeklyResult = await scanWindow(24 * 7);
      if (weeklyResult.matched >= 5) {
        return json({ ...weeklyResult, fallback: true, fallbackReason: "24 saat içinde 5 güncellemeden az bulundu." });
      }

      const biweeklyResult = await scanWindow(24 * 14);
      return json({
        ...biweeklyResult,
        fallback: true,
        fallbackReason: "Son 7 gün içinde de 5 güncellemeden az bulundu; son 14 günde bulunan tüm güncellemeler gösteriliyor.",
      });
      } catch (error) {
        return json({ error: "Dosya değişiklikleri incelenemedi: " + (error instanceof Error ? error.message : String(error)) }, 502);
      }
    }

    if (action === "announcements-list") {
      const { data, error } = await adminClient.from("site_announcements")
        .select("*").order("updated_at", { ascending: false }).limit(100);
      if (error) return json({ error: "Announcements could not be loaded: " + error.message }, 500);
      return json({ announcements: data || [] });
    }

    if (action === "announcements-save") {
      const item = body.announcement || {};
      const kind = String(item.kind || "");
      if (!["info", "announcement", "release", "warning"].includes(kind)) return json({ error: "Invalid announcement type." }, 400);
      const clean = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);
      const title_tr = clean(item.title_tr, 120);
      const id = clean(item.id, 64);
      const { data: activeAnnouncements, error: activeLookupError } = await adminClient.from("site_announcements").select("id").eq("is_published", true).limit(2);
      if (activeLookupError) return json({ error: "Published announcement status could not be checked: " + activeLookupError.message }, 500);
      const anotherPublished = (activeAnnouncements || []).some((row) => row.id !== id);
      if (anotherPublished) return json({ error: "Zaten yayında bir duyuru var. İkinci duyuruyu yayınlamak için önce mevcut duyuruyu silmelisin." }, 409);
      let body_tr = clean(item.body_tr, kind === "release" ? 20 : 2000);
      if (kind === "release" && !body_tr) {
        const { data: priorReleases } = await adminClient.from("site_announcements").select("body_tr").eq("kind", "release").order("updated_at", { ascending: false }).limit(100);
        const versions = (priorReleases || []).map((row) => String(row.body_tr || "").trim()).filter((value) => /^v\d+\.\d+\.\d+$/.test(value));
        versions.sort((a, b) => { const av = a.slice(1).split(".").map(Number), bv = b.slice(1).split(".").map(Number); for (let i = 0; i < 3; i++) if (av[i] !== bv[i]) return bv[i] - av[i]; return 0; });
        body_tr = versions[0] || "v1.0.0";
      }
      if (!title_tr || !body_tr) return json({ error: kind === "release" ? "Başlık ve sürüm numarası zorunludur." : "Başlık ve mesaj zorunludur." }, 400);
      if (kind === "release" && !/^v\d+\.\d+\.\d+$/.test(body_tr)) return json({ error: "Sürüm numarası v1.2.3 biçiminde olmalı; başında v bulunmalı." }, 400);
      const sourceChanges = Array.isArray(item.changelog) ? item.changelog.slice(0, 100).map((entry: Record<string, unknown>) => ({
        id: clean(entry.id, 100), title_tr: clean(entry.title_tr, 160), description_tr: clean(entry.description_tr, 500),
        title_en: clean(entry.title_en, 160), description_en: clean(entry.description_en, 500),
        commit: clean(entry.commit, 120), category: clean(entry.category, 40),
      })).filter((entry: { title_tr: string; description_tr: string }) => entry.title_tr && entry.description_tr) : [];
      if (kind === "release" && !sourceChanges.length) return json({ error: "Yenilik paylaşmak için en az bir güncelleme maddesi eklemelisin." }, 400);

      let title_en = "";
      let body_en = "";
      let changelog: Array<Record<string, string>> = [];
      if (kind === "release") {
        const titleTranslations: Record<string, string> = {
          "yenilikler": "What's new", "güncellemeler": "Updates", "güvenlik açıkları": "Security improvements",
          "güvenlik güncellemeleri": "Security updates", "site güncellemeleri": "Site updates",
          "video analizi": "Video analysis", "arayüz iyileştirmeleri": "Interface improvements",
        };
        const itemTranslations: Record<string, { title: string; description: string }> = {
          security: { title: "Security improvement", description: "Access and permission checks have been strengthened." },
          video: { title: "Video analysis improvements", description: "Changes have been made to the video analysis workflow." },
          coaching: { title: "Coaching system updates", description: "The chat and coaching experience has been improved." },
          appearance: { title: "Interface improvements", description: "The site's appearance and interface have been updated." },
          site: { title: "Site improvements", description: "Changes have been made to the site's functionality." },
          database: { title: "Database updates", description: "Changes have been made to the database structure and data handling." },
        };
        const normalizedTitle = title_tr.toLocaleLowerCase("tr-TR");
        title_en = titleTranslations[normalizedTitle] || title_tr;
        body_en = body_tr;
        changelog = sourceChanges.map((entry) => {
          const translated = itemTranslations[entry.category] || null;
          return {
            id: entry.id, title_tr: entry.title_tr, description_tr: entry.description_tr,
            title_en: entry.title_en || translated?.title || entry.title_tr,
            description_en: entry.description_en || (translated ? translated.description : entry.description_tr),
            commit: entry.commit, category: entry.category,
          };
        });
      } else {
        const localized = await announcementGemini("Translate this VANTAGE announcement from Turkish to natural English. Preserve meaning, game terminology and concise tone. Return JSON only with title_en and body_en. Source: " + JSON.stringify({ title_tr, body_tr }));
        title_en = clean(localized?.title_en, 120);
        body_en = clean(localized?.body_en, 2000);
        if (!title_en || !body_en) return json({ error: "İngilizce sürüm otomatik hazırlanamadı. Tekrar dene." }, 502);
        changelog = sourceChanges.map((entry) => ({
          ...entry, title_en: entry.title_en || entry.title_tr, description_en: entry.description_en || entry.description_tr,
        }));
      }
      const is_published = true;
      const payload = {
        kind, title_tr, title_en, body_tr, body_en, changelog, is_published,
        updated_at: new Date().toISOString(),
        ...(is_published ? { published_at: item.published_at || new Date().toISOString() } : { published_at: null }),
      };
      const result = id
        ? await adminClient.from("site_announcements").update(payload).eq("id", id).select("*").single()
        : await adminClient.from("site_announcements").insert({ ...payload, created_by: authData.user.id }).select("*").single();
      if (result.error) return json({ error: "Announcement could not be saved: " + result.error.message }, 500);
      return json({ announcement: result.data });
    }

    if (action === "announcements-delete") {
      const id = String(body.id || "");
      if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: "Invalid announcement ID." }, 400);
      const { error } = await adminClient.from("site_announcements").delete().eq("id", id);
      if (error) return json({ error: "Announcement could not be deleted: " + error.message }, 500);
      return json({ success: true });
    }

    if (action === "list") {
      const page = Math.max(1, Math.min(1000, Number(body.page) || 1));
      const perPage = Math.max(1, Math.min(100, Number(body.perPage) || 50));
      const { data, error } = await adminClient.auth.admin.listUsers({ page, perPage });
      if (error) return json({ error: error.message }, 400);

      const users = data.users || [];
      const ids = users.map((user) => user.id);
      const { data: profiles, error: profileError } = ids.length
        ? await adminClient.from("profiles").select("id, username, created_at").in("id", ids)
        : { data: [], error: null };
      if (profileError) return json({ error: "User profiles could not be loaded." }, 500);

      const { data: adminRows, error: adminsError } = ids.length
        ? await adminClient.from("admin_users").select("user_id, role").eq("role", "admin").in("user_id", ids)
        : { data: [], error: null };
      if (adminsError) return json({ error: "Admin roles could not be loaded." }, 500);
      const { data: accountKeys, error: keysError } = ids.length
        ? await adminClient.from("access_keys").select("id,key_prefix,key_suffix,redeemed_by,is_paused,revoked_at,expires_at").in("redeemed_by", ids)
        : { data: [], error: null };
      if (keysError) return json({ error: "Account KEYs could not be loaded." }, 500);
      const keyByUser = new Map<string, any>();
      for (const key of accountKeys || []) keyByUser.set(key.redeemed_by, {
        id: key.id, display: String(key.key_prefix || "VNT") + "…" + String(key.key_suffix || ""),
        paused: key.is_paused === true, revoked: Boolean(key.revoked_at), expires_at: key.expires_at,
      });

      const profileMap = new Map((profiles || []).map((profile) => [profile.id, profile]));
      const adminIds = new Set((adminRows || []).map((row) => row.user_id));
      const { data: banLogs, error: banLogsError } = ids.length
        ? await adminClient.from("admin_audit_logs").select("target_user_id, reason, created_at").eq("action", "ban").in("target_user_id", ids).order("created_at", { ascending: false })
        : { data: [], error: null };
      if (banLogsError) return json({ error: "Ban reasons could not be loaded." }, 500);
      const banReasonMap = new Map<string, string>();
      for (const entry of banLogs || []) if (entry.target_user_id && !banReasonMap.has(entry.target_user_id)) banReasonMap.set(entry.target_user_id, entry.reason || "");

      const { data: ipRows, error: ipRowsError } = await adminClient
        .from("account_ip_history").select("user_id, ip_hash");
      if (ipRowsError) return json({ error: "Account network history could not be loaded." }, 500);
      const usersByHash = new Map<string, Set<string>>();
      for (const row of ipRows || []) {
        if (!usersByHash.has(row.ip_hash)) usersByHash.set(row.ip_hash, new Set());
        usersByHash.get(row.ip_hash)!.add(row.user_id);
      }
      const multiAccountIds = new Set<string>();
      for (const row of ipRows || []) {
        if ((usersByHash.get(row.ip_hash)?.size || 0) > 1) multiAccountIds.add(row.user_id);
      }
      return json({
        users: users.map((user) => ({
          id: user.id,
          username: profileMap.get(user.id)?.username || user.user_metadata?.username || "Unknown",
          created_at: user.created_at,
          last_sign_in_at: user.last_sign_in_at,
          banned_until: user.banned_until || null,
          ban_reason: banReasonMap.get(user.id) || "",
          is_admin: adminIds.has(user.id),
          key: keyByUser.get(user.id) || null,
          is_multi_account: multiAccountIds.has(user.id),
        })),
        page,
        perPage,
        total: data.total ?? null,
      });
    }

    if (action === "analysis-logs") {
      const limit = Math.max(1, Math.min(200, Number(body.limit) || 100));
      const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
      const { data: logs, error: logsError } = await adminClient
        .from("analysis_logs")
        .select("id, user_id, file_name, file_size_bytes, video_duration_seconds, status, duration_seconds, error_message, details, created_at")
        .gte("created_at", sevenDaysAgo)
        .order("created_at", { ascending: false })
        .limit(limit);
      if (logsError) return json({ error: "Analysis logs could not be loaded: " + logsError.message }, 500);
      const ids = [...new Set((logs || []).map((log) => log.user_id))];
      const { data: profiles, error: profileError } = ids.length
        ? await adminClient.from("profiles").select("id, username").in("id", ids)
        : { data: [], error: null };
      if (profileError) return json({ error: "Log usernames could not be loaded." }, 500);
      const names = new Map((profiles || []).map((profile) => [profile.id, profile.username]));
      return json({ logs: (logs || []).map((log) => ({
        ...log,
        username: names.get(log.user_id) || "Unknown",
      })) });
    }

    if (action === "usage-stats") {
      const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      const minuteSince = new Date(Date.now() - 60 * 1000).toISOString();
      const events: Array<{ model: string; usage_type: string; created_at: string }> = [];
      for (let offset = 0; offset < 20000; offset += 1000) {
        const { data: page, error: usageError } = await adminClient
          .from("gemini_usage_events")
          .select("model, usage_type, created_at")
          .gte("created_at", since)
          .order("created_at", { ascending: false })
          .range(offset, offset + 999);
        if (usageError) return json({ error: "Gemini usage statistics could not be loaded: " + usageError.message }, 500);
        events.push(...(page || []));
        if (!page || page.length < 1000) break;
      }

      const knownModels = [
        { model: "gemini-3.5-flash-lite", minuteLimit: 15, dailyLimit: 500 },
        { model: "gemini-3.1-flash-lite", minuteLimit: 15, dailyLimit: 500 },
        { model: "gemini-4-hydrogen", minuteLimit: null, dailyLimit: null },
        { model: "gemini-3.8-flash", minuteLimit: null, dailyLimit: null },
        { model: "gemini-3.6-flash", minuteLimit: null, dailyLimit: null },
        { model: "gemini-2.5-flash-lite", minuteLimit: 10, dailyLimit: 20 },
      ];
      const now = Date.now();
      const stats = knownModels.map((config) => {
        const modelEvents = events.filter((event) => event.model === config.model);
        const minuteEvents = modelEvents.filter((event) => new Date(event.created_at).getTime() >= now - 60000);
        const countTypes = (rows: typeof modelEvents) => ({
          total: rows.length,
          chat: rows.filter((event) => event.usage_type === "chat").length,
          analysis: rows.filter((event) => event.usage_type === "analysis").length,
        });
        const minute = countTypes(minuteEvents);
        const daily = countTypes(modelEvents);
        return {
          model: config.model,
          limits: { minute: config.minuteLimit, daily: config.dailyLimit },
          minute: { ...minute, remaining: config.minuteLimit === null ? null : Math.max(0, config.minuteLimit - minute.total) },
          daily: { ...daily, remaining: config.dailyLimit === null ? null : Math.max(0, config.dailyLimit - daily.total) },
          limitKnown: config.minuteLimit !== null && config.dailyLimit !== null,
        };
      });
      return json({
        models: stats,
        trackedSince: since,
        generatedAt: new Date().toISOString(),
        note: "Counts are successful VANTAGE requests recorded by the server. Daily counts use a rolling 24-hour window; Google AI Studio live quota is not directly queried.",
      });
    }

    const targetUserId = String(body.userId || "");
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(targetUserId)) {
      return json({ error: "A valid user ID is required." }, 400);
    }
    if (targetUserId === authData.user.id) {
      return json({ error: "You cannot ban or delete your own admin account here." }, 400);
    }

    const { data: targetAdmin, error: targetRoleError } = await adminClient
      .from("admin_users")
      .select("user_id, role")
      .eq("user_id", targetUserId)
      .eq("role", "admin")
      .maybeSingle();
    if (targetRoleError) return json({ error: "Target account permissions could not be checked." }, 500);
    if (targetAdmin) return json({ error: "Admin accounts cannot be banned or deleted from this panel." }, 403);

    if (action === "kick") {
      // Write the kick marker first so an already-open browser can lock itself
      // even though Supabase access JWTs remain valid until their expiry.
      const { data: kickLog, error: logError } = await adminClient.from("admin_audit_logs").insert({
        admin_id: authData.user.id, target_user_id: targetUserId, action: "kick",
        reason, details: { sessions_revoked: 0, pending_revocation: true },
      }).select("id").single();
      if (logError || !kickLog) return json({ error: "Kick request could not be recorded: " + (logError?.message || "audit log unavailable") }, 503);
      const { data: removed, error } = await adminClient.rpc("kick_vantage_user_sessions", { p_user_id: targetUserId });
      if (error) {
        await adminClient.from("admin_audit_logs").delete().eq("id", kickLog.id);
        return json({ error: "Account sessions could not be revoked: " + error.message }, 503);
      }
      const { error: updateLogError } = await adminClient.from("admin_audit_logs").update({
        details: { sessions_revoked: Number(removed) || 0, pending_revocation: false },
      }).eq("id", kickLog.id);
      if (updateLogError) {
        console.error("Kick succeeded but the audit details could not be updated:", updateLogError.message);
      }
      return json({ success: true, sessions_revoked: Number(removed) || 0, kicked_at: new Date().toISOString(), auditUpdated: !updateLogError });
    }

    if (action === "ban") {
      const hasDuration = (body.durationMinutes !== undefined && body.durationMinutes !== null)
        || (body.durationHours !== undefined && body.durationHours !== null);
      const hasReason = body.reason !== undefined;
      if (!hasDuration && !hasReason) return json({ error: "Choose whether to change the ban duration or reason." }, 400);
      const reason = hasReason ? String(body.reason || "").trim().slice(0, 500) : null;
      let bannedUntil: string | null = null;
      let durationMinutes = 0;
      if (hasDuration) {
        durationMinutes = body.durationMinutes !== undefined && body.durationMinutes !== null
          ? Number(body.durationMinutes)
          : Number(body.durationHours) * 60;
        if (!Number.isFinite(durationMinutes) || durationMinutes < 1 || durationMinutes > 52560000) {
          return json({ error: "Ban duration must be between 1 minute and 100 years." }, 400);
        }
        durationMinutes = Math.floor(durationMinutes);
        const { data: updated, error } = await adminClient.auth.admin.updateUserById(targetUserId, {
          ban_duration: `${durationMinutes}m`,
        });
        if (error) return json({ error: error.message }, 400);
        bannedUntil = updated.user?.banned_until || new Date(Date.now() + durationMinutes * 60000).toISOString();
      } else {
        const { data: current, error } = await adminClient.auth.admin.getUserById(targetUserId);
        if (error) return json({ error: error.message }, 400);
        bannedUntil = current.user?.banned_until || null;
      }

      const { data: latestAction, error: latestActionError } = await adminClient
        .from("admin_audit_logs").select("id, action, reason, details").eq("target_user_id", targetUserId)
        .order("created_at", { ascending: false }).limit(1).maybeSingle();
      if (latestActionError) return json({ error: "Previous ban details could not be checked: " + latestActionError.message }, 500);
      if (!bannedUntil && latestAction?.action === "ban" && typeof latestAction.details?.banned_until === "string") {
        bannedUntil = latestAction.details.banned_until;
      }
      if (!bannedUntil || !Number.isFinite(Date.parse(bannedUntil)) || Date.parse(bannedUntil) <= Date.now()) {
        return json({ error: "Ban was not applied: the Auth service did not return a valid future ban expiry." }, 503);
      }
      const finalReason = hasReason ? reason! : (latestAction?.action === "ban" ? (latestAction.reason || "") : "");
      const logPayload = {
        admin_id: authData.user.id,
        target_user_id: targetUserId,
        action: "ban",
        reason: finalReason,
        details: {
          ...(latestAction?.action === "ban" && latestAction.details && typeof latestAction.details === "object" ? latestAction.details : {}),
          ...(hasDuration ? { duration_minutes: durationMinutes, duration_hours: durationMinutes / 60 } : {}),
          banned_until: bannedUntil,
        },
      };
      const logResult = latestAction?.action === "ban"
        ? await adminClient.from("admin_audit_logs").update(logPayload).eq("id", latestAction.id)
        : await adminClient.from("admin_audit_logs").insert(logPayload);
      if (logResult.error) return json({ error: "Ban details could not be saved: " + logResult.error.message }, 500);
      // Revoke every current session as well as applying the durable ban marker.
      const { error: sessionRevokeError } = await adminClient.rpc("kick_vantage_user_sessions", { p_user_id: targetUserId });
      if (sessionRevokeError) return json({ error: "Ban is recorded, but active sessions could not be revoked: " + sessionRevokeError.message }, 503);

      let ipBansSynced = true;
      try {
        const { data: accountIps, error: accountIpsError } = await adminClient
          .from("account_ip_history").select("ip_hash").eq("user_id", targetUserId);
        if (accountIpsError) throw accountIpsError;
        if (accountIps?.length) {
          const { data: adminAccounts, error: adminAccountsError } = await adminClient.from("admin_users").select("user_id").eq("role", "admin");
          if (adminAccountsError) throw adminAccountsError;
          const adminIds = (adminAccounts || []).map((row) => row.user_id);
          const ipHashes = [...new Set(accountIps.map((row) => row.ip_hash))];
          const { data: adminIpRows, error: adminIpError } = adminIds.length
            ? await adminClient.from("account_ip_history").select("ip_hash").in("user_id", adminIds).in("ip_hash", ipHashes)
            : { data: [], error: null };
          if (adminIpError) throw adminIpError;
          const protectedHashes = new Set((adminIpRows || []).map((row) => row.ip_hash));
          const ipBanRows = accountIps.filter((row) => !protectedHashes.has(row.ip_hash)).map((row) => ({
            ip_hash: row.ip_hash, source_user_id: targetUserId, banned_until: bannedUntil, reason: finalReason,
          }));
          if (ipBanRows.length) {
            const { error: ipBanSyncError } = await adminClient.from("ip_bans").upsert(ipBanRows, { onConflict: "ip_hash,source_user_id" });
            if (ipBanSyncError) throw ipBanSyncError;
          }
        }
      } catch (ipError) {
        ipBansSynced = false;
        console.error("Account ban succeeded but IP ban synchronization failed:", ipError);
      }
      return json({ success: true, banned_until: bannedUntil, ipBansSynced });
    }

    if (action === "unban") {
      const { error: ipUnbanError } = await adminClient.from("ip_bans").delete().eq("source_user_id", targetUserId);
      if (ipUnbanError) return json({ error: "IP bans could not be removed: " + ipUnbanError.message }, 500);
      // Persist the unban marker before clearing Auth. If Auth rejects the update,
      // readAccountBan still checks Auth's live ban first and keeps the account blocked.
      const { error: logError } = await adminClient.from("admin_audit_logs").insert({
        admin_id: authData.user.id, target_user_id: targetUserId, action: "unban",
        reason, details: { ip_bans_removed: true },
      });
      if (logError) return json({ error: "Unban history could not be saved: " + logError.message }, 500);
      const { data: updated, error } = await adminClient.auth.admin.updateUserById(targetUserId, { ban_duration: "none" });
      if (error) return json({ error: error.message }, 400);
      return json({ success: true, banned_until: updated.user?.banned_until || null });
    }

    if (action === "delete") {
      if (body.confirm !== true) return json({ error: "Account deletion requires explicit confirmation." }, 400);
      const { error } = await adminClient.auth.admin.deleteUser(targetUserId);
      if (error) return json({ error: error.message }, 400);
      const { error: keyDeleteError } = await adminClient.from("access_keys").delete().eq("redeemed_by", targetUserId);
      if (keyDeleteError) return json({ error: "Account deleted, but its KEY and KEY logs could not be removed: " + keyDeleteError.message }, 500);

      const { error: logError } = await adminClient.from("admin_audit_logs").insert({
        admin_id: authData.user.id,
        target_user_id: targetUserId,
        action: "delete",
        reason,
        details: { deleted: true },
      });
      if (logError) return json({ error: "Account deleted, but audit logging failed: " + logError.message }, 500);
      return json({ success: true });
    }

    return json({ error: "Unknown admin action." }, 400);
  } catch (error) {
    console.error("admin-users error:", error);
    return json({ error: error instanceof Error ? error.message : "Unexpected server error." }, 500);
  }
});
