(() => {
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const words={
 tr:{
  language:"Dil",analysisModeLabel:"Analiz modu",detailedMode:"Detaylı",detailedModeHint:"Daha fazla ayrıntı",quickMode:"Hızlı",quickModeHint:"Daha kısa sürer",title:"Maç analizi",intro:"Videonu yükle ve başlat.",chooseVideo:"Video seç",dropVideo:'Videoyu buraya sürükle veya <u>bilgisayarından seç</u>',fileTypes:"MP4, MOV veya WEBM · En fazla 2 GB",remove:"Kaldır",analyze:"Analizi başlat",setupNote:"Önce bir video seç.",videoReview:"Video",analysisPending:"Bekliyor",importantMoments:"Önemli anlar",momentsEmpty:"",noPins:"Henüz işaret yok.",reviewNotes:"Video notları",reviewDescription:"Önemli anlar burada görünür.",timelineLegendOpen:"Renk açıklaması",timelineLegendKicker:"ZAMAN ÇİZELGESİ",timelineLegendTitle:"Önem Seviyeleri",timelineLegendIntro:"Renk, o anın maçta ne kadar önemli olduğunu gösterir.",timelineLegendCritical:"Kritik",timelineLegendCriticalDesc:"Roundun sonucunu değiştirebilecek anlar.",timelineLegendHigh:"Yüksek",timelineLegendHighDesc:"Maça belirgin etki eden anlar.",timelineLegendMedium:"Orta",timelineLegendMediumDesc:"Oyuna etki eden ama roundu tek başına belirlemeyen anlar.",timelineLegendLow:"Düşük",timelineLegendLowDesc:"Küçük hatalar ve kısa notlar.",timelineLegendClose:"Kapat",coachChat:"Sohbet",coachEyebrow:"",friendlyMode:"Samimi",professionalMode:"Profesyonel",personalityRequired:"Önce sohbet tarzını seç.",personalitySetupTitle:"Nasıl konuşalım?",personalitySetupDescription:"Bir konuşma tarzı seç. İstediğinde değiştirebilirsin.",personalitySetupFriendly:"Samimi",personalitySetupProfessional:"Profesyonel",personalitySetupFriendlyHint:"Rahat ve doğal.",personalitySetupProfessionalHint:"Net ve taktik odaklı.",newChatLabel:"Yeni sohbet",coachSubtitle:"VALORANT OYUN KOÇUN",chatHistoryTitle:"Mesajlar",notConnected:"Gemini hazır",coachIntro:"Önce maç videonu yükle. Analiz tamamlandığında sorularını cevaplayabilirim.",analyzing:"Video analiz ediliyor...",readyToAnalyze:"Video hazır. Analizi başlatabilirsin.",analysisStarting:"Hazırlanıyor...",analysisProcessing:"Video inceleniyor...",analysisDurationNote:"Süre, video ve bağlantı hızına göre değişir.",analysisDone:"Bitti.",resumeAnalysisTitle:"Devam edelim mi?",resumeAnalysisDescription:"Önceki analiz bu cihazda kayıtlı. Kaldığın yerden devam edilsin mi?",resumeAnalysisNo:"Hayır",resumeAnalysisYes:"Evet, devam et",analysisFailed:"Video açılamadı. Tekrar deneyebilirsin.",analysisTitle:"Maç notları",chatLocked:"Mesaj...",chatTimeout:"Yanıt zaman aşımına uğradı. Tekrar deneyebilirsin.",chatSending:"Yanıt hazırlanıyor...",chatLogin:"Sohbet için önce giriş yap.",chatError:"Mesaj gönderilemedi. Biraz sonra tekrar dene.",chatEmpty:"Bir mesaj yaz.",chatPlaceholder:"Mesaj...",send:"Gönder",disclaimer:"Riot Games ile bağlantısı olmayan topluluk projesi.",invalid:"Lütfen MP4, MOV veya WEBM video seç.",tooLarge:"Video, Gemini'nin teknik sınırı olan 2 GB'ı aşamaz.",capacityError:"Şu an yoğunluk var. Birkaç dakika sonra tekrar dene. Videon silinmedi.",memoryError:"Bellek yetersiz. Diğer sekmeleri kapatıp tekrar dene.",durationTooLong:"Video en fazla 60 dakika olabilir.",durationChecking:"Video bilgisi okunuyor. Birkaç saniye bekleyip tekrar dene.",largeVideoArchiveSkipped:"Analiz tamamlandı ancak video çok büyük olduğu için cihazına arşivlenmedi. Sohbetin ve analiz raporun kayıtlı.",localOnly:"Görüntüler cihazında hazırlanır. Yalnızca seçilen kareler gönderilir.",analysisUnavailable:"Video analizi şu an kullanılamıyor.",chatUnavailable:"Sohbet henüz etkin değil.",chooseAgain:"Başka video seç",login:"Giriş yap",register:"Kayıt ol",loginTitle:"Giriş yap",registerTitle:"Hesap oluştur",loginDescription:"Kullanıcı adını ve şifreni yaz.",registerDescription:"Yeni bir hesap aç.",username:"Kullanıcı adı",usernamePlaceholder:"Kullanıcı adını gir",password:"Şifre",passwordPlaceholder:"Şifreni gir",authNote:"E-posta adresi gerekmiyor. Kullanıcı adın ve şifrenle devam edebilirsin.",authUnavailable:"Giriş yapılamadı.",logout:"Çıkış yap",welcome:"Giriş başarılı",usernameInvalid:"Kullanıcı adı 3-20 karakter olmalı; yalnızca harf, rakam ve alt çizgi kullan.",usernameTaken:"Bu kullanıcı adı dolu. Başka bir tane dene.",invalidCredentials:"Kullanıcı adı veya şifre hatalı.",signupSuccess:"Hesap açıldı.",loginSuccess:"Giriş yapıldı.",logoutSuccess:"Çıkış yapıldı.",authError:"Olmadı. Bilgilerini kontrol et.",accountSettings:"Hesap",settingsDescription:"Kullanıcı adını ve şifreni buradan değiştir.",edit:"Düzenle",newUsername:"Yeni kullanıcı adı",oldPassword:"Eski şifre",repeatPassword:"Yeni şifre tekrarı",cancel:"İptal",save:"Kaydet",newPassword:"Yeni şifre",passwordOptional:"Değiştirmek istemiyorsan boş bırak",saveChanges:"Değişiklikleri kaydet",settingsHint:"Şifre alanını boş bırakırsan şifren değişmez.",settingsSaved:"Kaydedildi.",settingsNoChanges:"Önce bir değişiklik yap.",settingsUsernameError:"Kullanıcı adı 3-20 karakter olmalı; yalnızca harf, rakam ve alt çizgi kullan.",settingsEmailConfirm:"Kullanıcı adı değişikliği Supabase tarafında onay bekliyor. E-posta değişikliği onayını kapatman gerekiyor.",adminPanel:"Yönetim",adminTitle:"Yönetim paneli",adminSubtitle:"Hesapları ve erişimleri yönet.",adminRefresh:"Yenile",adminSearch:"Kullanıcı ara...",adminUsers:"Kullanıcılar",adminAnnouncements:"Duyurular",adminTotal:"Toplam hesap",adminBanned:"Banlı hesap",adminAdmins:"Yönetici",adminUsername:"Kullanıcı adı",adminCreated:"Kayıt tarihi",adminLastSeen:"Son giriş",adminStatus:"Durum",adminActions:"İşlemler",adminActive:"Aktif",adminBannedStatus:"Banlı",adminAdminStatus:"Admin",adminBan:"Banla",adminUnban:"Banı kaldır",adminChangeDuration:"Süreyi / Sebebi Değiştir",adminChangeDurationOnly:"Süreyi değiştir",adminChangeReasonOnly:"Sebebi değiştir",adminDelete:"Hesabı sil",adminDuration:"Ban süresi",adminManual:"Manuel ayarlama",adminOneDay:"1 gün",adminSevenDays:"7 gün",adminUnlimited:"Süresiz",adminDurationHelp:"min = dakika, h = saat, d = gün, mo = ay (30 gün). Örn: 30min 2d 15h veya 1mo",adminDurationInvalid:"Geçersiz süre. Örn: 30min 2d 15h veya 1mo",adminReason:"Sebep / not",adminReasonPlaceholder:"İşlem nedenini yaz...",adminCancel:"Vazgeç",adminApply:"Onayla",adminDeleteConfirm:"Bu hesabı kalıcı olarak silmek istediğine emin misin?",adminBanConfirm:"Bu kullanıcıya belirtilen süre boyunca ban uygulansın mı?",adminUnbanConfirm:"Bu kullanıcının banı kaldırılsın mı?",adminNoUsers:"Kullanıcı bulunamadı.",adminNever:"Hiç",adminDone:"İşlem tamamlandı.",adminAnalysisLogs:"Analiz logları",adminGeminiUsage:"Gemini kota takibi",adminUsageNote:"Başarılı VANTAGE isteklerine göre hesaplanır; Google canlı kotası değildir.",adminUsageLoading:"Kota verileri yükleniyor...",adminUsageDisclaimer:"Günlük sayaç son 24 saati kapsar. Limiti bilinmeyen modellerde kalan kota hesaplanamaz.",adminUsageMinute:"Dakikalık",adminUsageDaily:"Günlük (son 24 saat)",adminUsageUsed:"Kullanılan",adminUsageRemaining:"Kalan",adminUsageLimit:"Başlangıç limiti",adminUsageChat:"Sohbet",adminUsageAnalysis:"Video analizi",adminUsageUnknown:"Limit tanımlı değil",adminUsageModel:"MODEL",adminUsageTracked:"İzleniyor",adminUsageRequests:"istek",adminUsageConsumed:"kullanıldı",adminUsageMinuteHint:"Her 60 saniyelik pencere",adminUsageDailyHint:"Son 24 saat",adminUsageNoLimit:"Bu model için limit bilgisi girilmemiş.",adminUsageNoData:"Henüz izlenen model verisi yok.",adminLogDate:"Tarih",adminLogUser:"Kullanıcı",adminLogFile:"Video",adminLogStatus:"Durum",adminLogDuration:"Süre",adminLogDetails:"Detay",adminLogsEmpty:"Henüz analiz kaydı yok.",adminEndsAt:"Ban bitişi",adminReasonLabel:"Sebep",adminMultiAccount:"Çoklu hesap"
 },
 en:{
  language:"Language",analysisModeLabel:"Analysis mode",detailedMode:"Detailed",detailedModeHint:"More detail",quickMode:"Quick",quickModeHint:"Faster review",title:"Analyze your match",intro:"Upload a video and start.",chooseVideo:"Choose a video",dropVideo:'Drag a video here or <u>choose from your computer</u>',fileTypes:"MP4, MOV or WEBM · Up to 2 GB",remove:"Remove",analyze:"Start analysis",setupNote:"Choose a video first.",videoReview:"Video",analysisPending:"Waiting",importantMoments:"Key moments",momentsEmpty:"",noPins:"No markers yet.",reviewNotes:"Video notes",reviewDescription:"Key moments will appear here.",timelineLegendOpen:"Color guide",timelineLegendKicker:"TIMELINE",timelineLegendTitle:"Importance Levels",timelineLegendIntro:"The color shows how much that moment matters in the match.",timelineLegendCritical:"Critical",timelineLegendCriticalDesc:"Moments that can turn the round around.",timelineLegendHigh:"High",timelineLegendHighDesc:"Moments that have a clear impact on the round.",timelineLegendMedium:"Medium",timelineLegendMediumDesc:"Moments that matter but do not decide the round on their own.",timelineLegendLow:"Low",timelineLegendLowDesc:"Small mistakes and minor notes.",timelineLegendClose:"Close",coachChat:"Chat",coachEyebrow:"",friendlyMode:"Friendly",professionalMode:"Professional",personalityRequired:"Before starting the analysis, choose Friendly or Professional mode in the chat section.",personalitySetupTitle:"Choose a style",personalitySetupDescription:"Choose a conversation style. You can change it any time.",personalitySetupFriendly:"Casual",personalitySetupProfessional:"Focused",personalitySetupFriendlyHint:"Relaxed and natural.",personalitySetupProfessionalHint:"Clear and focused on tactics.",newChatLabel:"New chat",coachSubtitle:"YOUR VALORANT GAME COACH",chatHistoryTitle:"Messages",notConnected:"Gemini ready",coachIntro:"Upload your match video first. Once the analysis is complete, I can answer your questions.",analyzing:"Analysing video...",readyToAnalyze:"Video is ready. Start the analysis when you are ready.",analysisStarting:"Preparing...",analysisProcessing:"Reviewing video...",analysisDurationNote:"Time depends on video length and connection.",analysisDone:"Done.",resumeAnalysisTitle:"Continue?",resumeAnalysisDescription:"Your previous analysis is saved on this device. Pick up where you left off?",resumeAnalysisNo:"No",resumeAnalysisYes:"Yes, continue",analysisFailed:"Could not open the video. Try again.",analysisTitle:"Match notes",chatLocked:"Message...",chatTimeout:"The request timed out. Please try again.",chatSending:"Preparing a reply...",chatLogin:"Log in to use the chat.",chatError:"Your message could not be sent. Try again shortly.",chatEmpty:"Write a message.",chatPlaceholder:"Message...",send:"Send",disclaimer:"Community project, not affiliated with Riot Games.",invalid:"Choose an MP4, MOV or WEBM video.",tooLarge:"The video cannot exceed Gemini's technical limit of 2 GB.",capacityError:"Things are busy right now. Try again in a few minutes. Your video is safe.",memoryError:"Not enough memory. Close other tabs and try again.",durationTooLong:"The video must be 60 minutes or shorter.",durationChecking:"Video metadata is still loading. Wait a few seconds and try again.",largeVideoArchiveSkipped:"Analysis completed, but this video was too large to archive on this device. Your chat and analysis report are saved.",localOnly:"Frames are prepared on your device. Only selected frames are sent.",analysisUnavailable:"Video analysis is unavailable right now.",chatUnavailable:"Chat is currently unavailable.",chooseAgain:"Choose another video",login:"Log in",register:"Sign up",loginTitle:"Log in",registerTitle:"Create account",loginDescription:"Enter your username and password.",registerDescription:"Create your account.",username:"Username",usernamePlaceholder:"Enter your username",password:"Password",passwordPlaceholder:"Enter your password",authNote:"No email address is needed. Continue with a username and password.",authUnavailable:"Could not log in.",logout:"Log out",welcome:"Signed in",usernameInvalid:"Username must be 3-20 characters using letters, numbers or underscores.",usernameTaken:"That username is already taken. Choose another.",invalidCredentials:"Username or password is incorrect.",signupSuccess:"Account created.",loginSuccess:"Signed in.",logoutSuccess:"Signed out.",authError:"That didn't work. Check your details.",accountSettings:"Account",settingsDescription:"Change your username or password.",edit:"Edit",newUsername:"New username",oldPassword:"Current password",repeatPassword:"Repeat new password",cancel:"Cancel",save:"Save",newPassword:"New password",passwordOptional:"Leave blank to keep your current password",saveChanges:"Save changes",settingsHint:"Leave the password field blank to keep your current password.",settingsSaved:"Saved.",settingsNoChanges:"Make a change first.",settingsUsernameError:"Username must be 3-20 characters using letters, numbers or underscores.",settingsEmailConfirm:"The username change is awaiting Supabase confirmation. Email-change confirmation must be disabled.",adminPanel:"Admin",adminTitle:"Admin panel",adminSubtitle:"Manage accounts and access.",adminRefresh:"Refresh",adminSearch:"Search users...",adminUsers:"Users",adminAnnouncements:"Announcements",adminTotal:"Total accounts",adminBanned:"Banned",adminAdmins:"Admins",adminUsername:"Username",adminCreated:"Created",adminLastSeen:"Last sign-in",adminStatus:"Status",adminActions:"Actions",adminActive:"Active",adminBannedStatus:"Banned",adminAdminStatus:"Admin",adminBan:"Ban",adminUnban:"Unban",adminChangeDuration:"Change Duration / Reason",adminChangeDurationOnly:"Change duration",adminChangeReasonOnly:"Change reason",adminDelete:"Delete account",adminDuration:"Ban duration",adminManual:"Manual adjustment",adminOneDay:"1 day",adminSevenDays:"7 days",adminUnlimited:"Indefinite",adminDurationHelp:"min = minute, h = hour, d = day, mo = month (30 days). Example: 30min 2d 15h or 1mo",adminDurationInvalid:"Invalid duration. Example: 30min 2d 15h or 1mo",adminReason:"Reason / note",adminReasonPlaceholder:"Enter a reason...",adminCancel:"Cancel",adminApply:"Confirm",adminDeleteConfirm:"Permanently delete this account?",adminBanConfirm:"Apply a ban for the selected duration?",adminUnbanConfirm:"Remove this user's ban?",adminNoUsers:"No users found.",adminNever:"Never",adminDone:"Action completed.",adminAnalysisLogs:"Analysis Logs",adminGeminiUsage:"Gemini quota tracking",adminUsageNote:"Calculated from successful VANTAGE requests; not Google live quota.",adminUsageLoading:"Loading quota data...",adminUsageDisclaimer:"Daily counter covers the last 24 hours. Remaining quota cannot be calculated for models with unknown limits.",adminUsageMinute:"Per minute",adminUsageDaily:"Daily (last 24 hours)",adminUsageUsed:"Used",adminUsageRemaining:"Remaining",adminUsageLimit:"Starting limit",adminUsageChat:"Chat",adminUsageAnalysis:"Video analysis",adminUsageUnknown:"No limit set",adminUsageModel:"MODEL",adminUsageTracked:"TRACKED",adminUsageRequests:"requests",adminUsageConsumed:"used",adminUsageMinuteHint:"Each 60-second window",adminUsageDailyHint:"Last 24 hours",adminUsageNoLimit:"No limit information is configured for this model.",adminUsageNoData:"No tracked model data yet.",adminLogDate:"Date",adminLogUser:"User",adminLogFile:"Video",adminLogStatus:"Status",adminLogDuration:"Duration",adminLogDetails:"Details",adminLogsEmpty:"No analysis logs yet.",adminEndsAt:"Ban ends",adminReasonLabel:"Reason",adminMultiAccount:"Multiple accounts"
 }
 };
 let lang="en",url=null,timer,authMode="login",authKeyValidated=false,pendingAccessKey="",pendingKeyUsed=false,pendingKeyUsername="",analysisMode="detailed";
 const SUPABASE_URL="https://axeefmvzbgskwlaslvtf.supabase.co";
 const SUPABASE_PUBLISHABLE_KEY="sb_publishable_KBbbiT78MyXkDN4HAx502Q_eUpEKNW1";
 const supabaseClient=window.supabase?.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
 let authBusy=false,currentAuthUser=null,analysisContext="",analysisReady=false,analysisBusy=false,analysisInferenceStarted=false,latestAnalysisResult=null,selectedVideoDuration=null,activeAnalysisController=null,activeAnalysisIdempotencyKey=null,pendingResumePromptActive=false;
 const input=$("#videoInput"),zone=$("#uploadZone"),toast=$("#toast"),modal=$("#authModal");
 const t=k=>words[lang][k]||k;

function debugLog(level,event,details){
  if(window.__vantageBanLocked)return;
  const stamp=new Date().toLocaleTimeString("tr-TR",{hour12:false}),prefix="[VANTAGE "+stamp+"]";
  if(level==="error")console.error(prefix,event,details===undefined?"":JSON.stringify(details,null,2));else if(level==="warn")console.warn(prefix,event,details===undefined?"":JSON.stringify(details,null,2));else console.info(prefix,event,details===undefined?"":JSON.stringify(details));
 }
 function describeError(error){return {name:error?.name||"Error",message:error?.message||String(error||"Bilinmeyen hata"),stack:error?.stack||null,status:error?.context?.status||null,statusText:error?.context?.statusText||null};}
 function getCapacityFailureType(error){
  const message=String(error?.message||error||"").toLowerCase(),name=String(error?.name||"").toLowerCase();
  const status=Number(error?.status||error?.context?.status||0);
  if(name==="quotaexceedederror"||/quota.?exceeded|storage.?full|disk.?full|not.?enough.?space/.test(message))return "storage";
  if(/out of memory|memory allocation|allocation failed|array buffer allocation failed|javascript heap out of memory|rangeerror.*memory/.test(message)||name==="rangeerror"&&/memory|buffer|allocation/.test(message))return "memory";
  if([429,502,503,504].includes(status)||/http (429|502|503|504)|too many requests|resource exhausted|overloaded|temporarily unavailable|capacity|high demand|server is busy/.test(message))return "capacity";
  return null;
 }
 window.addEventListener("error",e=>debugLog("error","js:error",{message:e.message,file:e.filename,line:e.lineno,column:e.colno,stack:e.error?.stack}));
 window.addEventListener("unhandledrejection",e=>debugLog("error","promise:error",describeError(e.reason)));
  function notify(msg){const adminModal=$("#adminActionModal");if(adminModal&&!adminModal.hidden){let notice=$("#adminInlineNotice",adminModal);if(!notice){notice=document.createElement("div");notice.id="adminInlineNotice";notice.className="admin-inline-notice";notice.setAttribute("role","alert");$("#adminActionForm",adminModal).prepend(notice);}notice.textContent=msg;notice.classList.remove("is-visible");void notice.offsetWidth;notice.classList.add("is-visible");return;}toast.textContent=msg;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),2800)}
 function setLanguage(value){
  lang=value==="en"?"en":"tr";try{localStorage.setItem("vantage_language",lang);}catch{}document.documentElement.lang=lang;document.title=lang==="tr"?"VANTAGE — Maç Analizi":"VANTAGE — Match Review";
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-html]").forEach(el=>el.innerHTML=t(el.dataset.i18nHtml));
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
  $("#languageSelect").value=lang;
  const maintenanceLanguageSelect=$("#maintenanceLanguageSelect");if(maintenanceLanguageSelect)maintenanceLanguageSelect.value=lang;
  const accountBanLanguageSelect=$("#accountBanLanguageSelect");if(accountBanLanguageSelect)accountBanLanguageSelect.value=lang;
  const authGateLanguageSelect=$("#authGateLanguageSelect");if(authGateLanguageSelect)authGateLanguageSelect.value=lang;
  const gateTitle=$("#authGateTitle"),gateMessage=$("#authGateMessage"),gateLogin=$("#authGateLogin");
  if(gateTitle)gateTitle.textContent=lang==="tr"?"VANTAGE'a giriş yap":"Sign in to VANTAGE";
  if(gateMessage)gateMessage.textContent=lang==="tr"?"Site içeriğine erişmek için hesabınla giriş yapmalısın. Hesabın yoksa geçerli bir KEY ile hesap oluşturabilirsin.":"Sign in to access the site. If you do not have an account yet, you can create one with a valid KEY.";
  if(gateLogin)gateLogin.textContent=lang==="tr"?"Giriş yap":"Sign in";
  const resumeTitle=$("#keyResumePromptTitle"),resumeMessage=$("#keyResumePromptMessage"),resumeYes=$("#keyResumeYes"),resumeNo=$("#keyResumeNo");
  if(resumeTitle)resumeTitle.textContent=lang==="tr"?"KEY yeniden etkinleştirildi":"Your KEY has been reactivated";
  if(resumeMessage)resumeMessage.textContent=lang==="tr"?"Hesabına yeniden bağlanmak ister misin?":"Would you like to reconnect your account?";
  if(resumeYes)resumeYes.textContent=lang==="tr"?"Evet":"Yes";
  if(resumeNo)resumeNo.textContent=lang==="tr"?"Hayır":"No";
  if(accountBanActive)renderAccountBanScreen(activeAccountBanData);
  const sendButton=$("#sendChatButton");if(sendButton)sendButton.setAttribute("aria-label",lang==="tr"?"Mesajı gönder":"Send message");
  const profileLabel=$("#signedInLabel .profile-copy small");if(profileLabel)profileLabel.textContent=lang==="tr"?"PROFİL":"PROFILE";
  if(input.files[0]){$("#uploadTitle").textContent=lang==="tr"?"Video seçildi":"Video selected";$("#uploadSubtitle").textContent=t("chooseAgain")}
  if(analysisBusy&&analysisInferenceStarted){$("#momentsStatus").textContent=t("analysisProcessing");$("#momentsStatus").hidden=false;}
  if($("#usernameSetupModal").hidden)setAuthMode(authMode);
  else{
   $("#usernameSetupTitle").textContent=lang==="tr"?"Kullanıcı adını belirle":"Choose your username";
   $("#usernameSetupDescription").textContent=pendingKeyUsed?(lang==="tr"?"Bu KEY daha önce bir hesaba bağlanmış. O hesaba ait kullanıcı adıyla devam et.":"This KEY is already linked to an account. Continue with its username."):(lang==="tr"?"KEY doğrulandı. Hesap oluşturmak için bir kullanıcı adı seç.":"KEY verified. Choose a username to create your account.");
   $("#usernameSetupSubmit").textContent=lang==="tr"?"Devam et":"Continue";
  }
  if(window.__vantageBanLocked)return;
  if(typeof renderChatHistory==="function"){renderChatHistory();renderActiveChat();}
  const maintenanceTab=document.querySelector('[data-admin-view="maintenance"]');
  if(maintenanceTab)maintenanceTab.textContent=lang==="tr"?"Bakım":"Maintenance";
  const keysTab=document.querySelector('[data-admin-view="keys"]');if(keysTab)keysTab.textContent=lang==="tr"?"KEY sistemi":"KEY access";
  if($("#adminKeysTitle"))$("#adminKeysTitle").textContent=lang==="tr"?"KEY / Üyelik yönetimi":"KEY & membership management";
  if($("#adminKeysIntro"))$("#adminKeysIntro").textContent=lang==="tr"?"KEY düz metin olarak saklanmaz; oluşturulduğunda bir kez gösterilir.":"KEYs are stored as hashes and shown only once when created.";
  if($("#adminKeyDurationLabel"))$("#adminKeyDurationLabel").firstChild.textContent=lang==="tr"?"KEY süresi (örn. 30d, 1mo, 90d, 1h, 15m) ":"KEY duration (e.g. 30d, 1mo, 90d, 1h, 15m) ";
  if($("#adminKeyCountLabel"))$("#adminKeyCountLabel").firstChild.textContent=lang==="tr"?"Adet (1-50) ":"Quantity (1-50) ";
  
  if($("#adminKeyCreateButton"))$("#adminKeyCreateButton").textContent=lang==="tr"?"KEY oluştur":"Create KEYs";
  if($("#adminKeyCopyButton")){const label=lang==="tr"?"Oluşturulan KEY'leri kopyala":"Copy generated KEYs";$("#adminKeyCopyButton").setAttribute("aria-label",label);$("#adminKeyCopyButton").title=label;}
  if($("#adminCreateUnlimitedKey"))$("#adminCreateUnlimitedKey").textContent=lang==="tr"?"Hesabım için sınırsız KEY oluştur":"Create permanent admin KEY";

  $("#adminMaintenanceTitle").textContent=lang==="tr"?"Sunucu bakımı":"Server maintenance";
  $("#adminMaintenanceHint").textContent=lang==="tr"?"Bakım açıkken adminler hariç siteye erişim kapatılır.":"Only admins can access the site while maintenance is on.";
  $("#adminMaintenanceRefresh").textContent=lang==="tr"?"Durumu yenile":"Refresh status";
  $("#adminMaintenanceNote").textContent=lang==="tr"?"Bakım açıldığında kullanıcılar hesaplarından çıkarılmaz. Adminler siteyi ve yönetim panelini kullanmaya devam eder. Bakımı buradan kapatabilirsin.":"Users are not signed out when maintenance starts. Admins keep access to the site and control panel. You can end maintenance here.";
  if(adminVerified){renderAdminUsers();if(!$("#adminKeysView").hidden)refreshAdminKeys();if(!$("#adminAnnouncementsView").hidden)renderAdminAnnouncements();if(!$("#adminMaintenanceView").hidden)refreshAdminMaintenance();}
  if(document.body.classList.contains("maintenance-active"))refreshSiteStatus();
  loadPublicAnnouncements();

 }
 $("#languageSelect").addEventListener("change",e=>setLanguage(e.target.value));
 $("#maintenanceLanguageSelect").addEventListener("change",e=>setLanguage(e.target.value));
 $("#accountBanLanguageSelect").addEventListener("change",e=>setLanguage(e.target.value));
 let pendingAnalysisMode=null;
 function closeAnalysisModeModal(){ $("#analysisModeModal").hidden=true;pendingAnalysisMode=null;$("#analysisModeConfirm").disabled=true;document.querySelectorAll("#analysisModeSwitch [data-analysis-mode]").forEach(item=>{item.classList.remove("active");item.setAttribute("aria-pressed","false");});}
 function openAnalysisModeModal(){
  if(!input.files[0]||analysisBusy||analysisReady)return;
  pendingAnalysisMode=null;$("#analysisModeConfirm").disabled=true;$("#analysisModeWrap").hidden=false;
  document.querySelectorAll("#analysisModeSwitch [data-analysis-mode]").forEach(item=>{item.classList.remove("active");item.setAttribute("aria-pressed","false");});
  $("#analysisModeDialogTitle").textContent=lang==="tr"?"Analiz modu":"Analysis mode";
  $("#analysisModeDialogDescription").textContent=lang==="tr"?"Devam etmek için bir analiz modu seç.":"Choose an analysis mode to continue.";
  $("#analysisModeCancel").textContent=lang==="tr"?"Vazgeç":"Cancel";
  $("#analysisModeConfirm").textContent=lang==="tr"?"Analizi başlat":"Start analysis";
  $("#analysisModeModal").hidden=false;
  $("#analysisModeSwitch [data-analysis-mode]").focus();
 }
 document.querySelectorAll("#analysisModeSwitch [data-analysis-mode]").forEach(button=>button.addEventListener("click",()=>{
  pendingAnalysisMode=button.dataset.analysisMode==="quick"?"quick":"detailed";
  document.querySelectorAll("#analysisModeSwitch [data-analysis-mode]").forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active));});
  $("#analysisModeConfirm").disabled=false;
 }));
 $("#analysisModeCancel").addEventListener("click",closeAnalysisModeModal);
 $("#analysisModeConfirm").addEventListener("click",()=>{
  if(!pendingAnalysisMode||!input.files[0]||analysisBusy||analysisReady)return;
  analysisMode=pendingAnalysisMode;closeAnalysisModeModal();
  debugLog("info","analysis:mode",{mode:analysisMode});
  startVideoAnalysis(input.files[0]);
 });
 $("#analysisModeModal").addEventListener("click",event=>{if(event.target.id==="analysisModeModal")closeAnalysisModeModal();});
 document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!$("#analysisModeModal").hidden)closeAnalysisModeModal();});
 const timelineLegendModal=$("#timelineLegendModal");
 const timelineLegendButton=$("#timelineLegendButton");
 const timelineLegendClose=$("#timelineLegendClose");
 function closeTimelineLegend(){
  if(!timelineLegendModal||timelineLegendModal.hidden)return;
  timelineLegendModal.hidden=true;
  timelineLegendButton?.focus();
 }
 timelineLegendButton?.addEventListener("click",()=>{
  timelineLegendModal.hidden=false;
  timelineLegendClose?.focus();
 });
 timelineLegendClose?.addEventListener("click",closeTimelineLegend);
 timelineLegendModal?.addEventListener("click",event=>{
  if(event.target===timelineLegendModal)closeTimelineLegend();
 });
 document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&timelineLegendModal&&!timelineLegendModal.hidden)closeTimelineLegend();
 });
 function choose(file){
  if(!file)return;
  const valid=["video/mp4","video/webm","video/quicktime"].includes(file.type)||/\.(mp4|webm|mov)$/i.test(file.name);
  if(!valid){notify(t("invalid"));input.value="";return}
  if(file.size>2*1024*1024*1024){notify(t("tooLarge"));input.value="";return}
  if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(file);selectedVideoDuration=null;
  $("#fileName").textContent=file.name;$("#uploadTitle").textContent=lang==="tr"?"Video seçildi":"Video selected";$("#uploadSubtitle").textContent=t("chooseAgain");
  $("#fileRow").hidden=false;$("#analysisModeWrap").hidden=false;$("#analyzeButton").disabled=false;geminiVideoFile=null;$("#analyzeButton").textContent=t("analyze");$("#setupNote").textContent=t("readyToAnalyze");$("#setupNote").hidden=true;
  $("#reviewCard").hidden=false;$("#analyzeButton").disabled=false;$("#setupNote").textContent=t("readyToAnalyze");$("#videoPreview").onloadedmetadata=()=>{const duration=Number($("#videoPreview").duration);selectedVideoDuration=Number.isFinite(duration)?duration:null;debugLog("info","video:metadata",{durationSeconds:selectedVideoDuration,fileSizeMB:Number((file.size/1048576).toFixed(2))});};$("#videoPreview").onerror=()=>{selectedVideoDuration=null;debugLog("warn","video:metadata-pending");};$("#videoPreview").src=url;syncVideoControls();$("#momentsStatus").hidden=true;$("#analysisResults").hidden=true;$("#analysisResults").textContent="";$("#timelineTrack").innerHTML="<span class=\"timeline-empty\">"+t("noPins")+"</span>";analysisContext="";analysisReady=false;latestAnalysisResult=null;currentVideoChatId=null;setChatEnabled(false);$("#reviewCard").scrollIntoView({behavior:"smooth",block:"nearest"});
 }
function formatClock(seconds){const s=Math.max(0,Math.floor(Number(seconds)||0));return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");}
 function syncVideoControls(){
  const video=$("#videoPreview"),seek=$("#videoSeek"),current=$("#videoCurrentTime"),duration=$("#videoDuration"),toggle=$("#toggleVideoPlayback");
  if(!video||!seek||!current||!duration||!toggle)return;
  const total=Number.isFinite(video.duration)?video.duration:0,now=Number(video.currentTime)||0;
  seek.disabled=analysisBusy;
  $("#toggleVideoPlayback").disabled=analysisBusy;
  $("#rewindVideo10").disabled=analysisBusy;
  $("#forwardVideo10").disabled=analysisBusy;
  seek.setAttribute("aria-disabled",String(analysisBusy));
  seek.value=String(total>0?Math.round(now/total*1000):0);
  seek.style.setProperty("--seek-progress",(total>0?Math.max(0,Math.min(100,now/total*100)):0)+"%");
  current.textContent=formatClock(now);duration.textContent=formatClock(total);
  toggle.classList.toggle("icon-play",video.paused);toggle.classList.toggle("icon-pause",!video.paused);
  toggle.setAttribute("aria-label",video.paused?(lang==="tr"?"Videoyu oynat":"Play video"):(lang==="tr"?"Videoyu duraklat":"Pause video"));
  $("#rewindVideo10").classList.add("icon-rewind");
  $("#forwardVideo10").classList.add("icon-forward");
  seek.setAttribute("aria-label",lang==="tr"?"Video konumu":"Video position");
  $("#rewindVideo10")?.setAttribute("aria-label",lang==="tr"?"10 saniye geri sar":"Rewind 10 seconds");
  $("#forwardVideo10")?.setAttribute("aria-label",lang==="tr"?"10 saniye ileri sar":"Forward 10 seconds");
 }
 function seekVideoTo(seconds){
  const video=$("#videoPreview"),duration=Number(video?.duration)||0;
  if(analysisBusy||!video||!duration)return;
  video.currentTime=Math.max(0,Math.min(duration,Number(seconds)||0));
  syncVideoControls();
 }
 function toggleVideo(){
  const video=$("#videoPreview");if(analysisBusy||!video?.src)return;
  const willPlay=video.paused;
  if(willPlay)video.play().catch(()=>{});else video.pause();
  const feedback=$("#videoPlayerFeedback");
  if(feedback){feedback.classList.toggle("icon-play",willPlay);feedback.classList.toggle("icon-pause",!willPlay);feedback.classList.add("is-visible");clearTimeout(videoFeedbackTimer);videoFeedbackTimer=setTimeout(()=>feedback.classList.remove("is-visible"),450);}
 }
 let videoFeedbackTimer=null;
 const previewVideo=$("#videoPreview");
 previewVideo.addEventListener("click",toggleVideo);
 let activeTimelineEnd=null;
 previewVideo.addEventListener("timeupdate",()=>{
  if(activeTimelineEnd!==null&&previewVideo.currentTime>=activeTimelineEnd){
   previewVideo.pause();
   activeTimelineEnd=null;
  }
  syncVideoControls();
 });
 previewVideo.addEventListener("loadedmetadata",syncVideoControls);
 previewVideo.addEventListener("durationchange",syncVideoControls);
 previewVideo.addEventListener("play",syncVideoControls);
 previewVideo.addEventListener("pause",syncVideoControls);
 $("#videoSeek").addEventListener("input",event=>{
  if(analysisBusy)return;
  activeTimelineEnd=null;
  const duration=Number(previewVideo.duration)||0;
  if(duration)seekVideoTo(duration*(Number(event.currentTarget.value)/1000));
 });
 $("#toggleVideoPlayback").addEventListener("click",toggleVideo);
 $("#rewindVideo10").addEventListener("click",()=>seekVideoTo((Number(previewVideo.currentTime)||0)-10));
 $("#forwardVideo10").addEventListener("click",()=>seekVideoTo((Number(previewVideo.currentTime)||0)+10));
 let geminiVideoFile=null;
 async function callAiCoach(payload,timeoutMs=148000){
  if(!supabaseClient)throw new Error("Supabase bağlantısı başlatılamadı.");
  const action=payload?.action||"unknown",started=Date.now();
  debugLog("info","edge:start",{function:"ai-coach",action,timeoutMs,fileAttached:!!payload?.fileUri,questionLength:payload?.question?.length||0,payloadFields:Object.keys(payload||{}).filter(k=>!["fileUri","history","question","analysis"].includes(k))});
  let timer,stopped=false;
  try{
   const result=await Promise.race([(async()=>{
    let response;
    for(let attempt=0;attempt<74;attempt++){
     if(stopped||activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
     response=await supabaseClient.functions.invoke("ai-coach",{body:payload});
     if(stopped||activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
     if(response.error?.context?.status===429){
      let quotaBody=null;try{quotaBody=await response.error.context.clone().json();}catch{}
      if(quotaBody?.code==="AI_MINUTE_QUOTA_EXCEEDED"){
       const quotaRetry=Number(quotaBody.retryAfterSeconds)||60;
       debugLog("warn","edge:quota-wait",{action,retryAfterSeconds:quotaRetry,attempt:attempt+1});
       const statusNode=$("#vrfLabStatus");
       if(statusNode&&payload?.analysis?.vrfReplay)statusNode.textContent=lang==="tr"?"Gemini kotası dolu. "+quotaRetry+" saniye bekleniyor; analiz otomatik devam edecek…":"Gemini quota reached. Waiting "+quotaRetry+" seconds; analysis will resume automatically…";
       await new Promise(resolve=>setTimeout(resolve,(quotaRetry+3)*1000));
       attempt--;
       continue;
      }
     }
     if(response.data?.status!=="processing")return response;
     debugLog("info","edge:wait",{action,attempt:attempt+1});
     await new Promise(resolve=>setTimeout(resolve,2000));
    }
    throw new Error("Analiz sunucuda beklenenden uzun sürüyor. Biraz sonra tekrar dene.");
   })(),new Promise((_,reject)=>{timer=setTimeout(()=>{stopped=true;reject(new Error("AI isteği zaman aşımına uğradı ("+timeoutMs+" ms)."));},timeoutMs);})]);
   const {data,error}=result;
   if(error){
    let detail=error.message||"Edge Function hatası.",responseBody=null;
    if(error.context?.clone){try{responseBody=await error.context.clone().json();}catch{try{responseBody=await error.context.clone().text();}catch{}}}
    debugLog("error","edge:http-error",{action,durationMs:Date.now()-started,status:error.context?.status||null,statusText:error.context?.statusText||null,message:detail,response:responseBody});
    if(responseBody&&typeof responseBody==="object")detail=responseBody.error||responseBody.message||detail;
    throw new Error(detail);
   }
   if(data?.error){debugLog("error","edge:error",{action,durationMs:Date.now()-started,code:data.code||null,model:data.model||null,httpStatus:data.httpStatus||null,geminiElapsedMs:data.elapsedMs||null,geminiError:data.code?data.error:null,response:data});throw new Error(data.error);}
   debugLog("info","edge:done",{action,durationMs:Date.now()-started,responseFields:Object.keys(data||{})});
   return data||{};
  }catch(error){debugLog("error","edge:exception",{action,durationMs:Date.now()-started,...describeError(error)});throw error;}
  finally{clearTimeout(timer);}
 }
 // VRF analysis creates a normal, persistent VANTAGE chat with the decoded replay as its context.
  window.VantageResolveVrfPlayerNames=async function(bundle){
   const sourcePlayers=Array.isArray(bundle?.players)?bundle.players.slice(0,20):[];
   const roster=sourcePlayers.map(player=>({id:player?.id??null,agent:player?.agent??null,team:player?.team??null,puuid:player?.puuid??null,subject:player?.subject??null,keys:player&&typeof player==="object"?Object.keys(player):[]}));
   debugLog("info","vrf-player-names:resolver-enter",{format:bundle?.format??null,players:sourcePlayers.length,hasSupabase:!!supabaseClient,authenticated:!!currentAuthUser,roster});
   if(!supabaseClient||!currentAuthUser||!Array.isArray(bundle?.players)){
    debugLog("warn","vrf-player-names:lookup-skipped",{reason:!supabaseClient?"supabase-client-missing":!currentAuthUser?"user-not-authenticated":"players-array-missing",players:sourcePlayers.length});
    return {};
   }
   const players=sourcePlayers.filter(player=>typeof player?.puuid==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(player.puuid)).map(player=>({id:Number(player.id),puuid:player.puuid}));
   debugLog("info","vrf-player-names:lookup-start",{rosterCount:sourcePlayers.length,identifiable:players.length,players});
   if(!players.length){
    debugLog("warn","vrf-player-names:no-puuid",{roster});
    return {};
   }
   try{
    const {data,error}=await supabaseClient.functions.invoke("valorant-player-names",{body:{players}});
    if(error){
     let response=null;
     try{response=await error.context?.clone?.().json();}catch{}
     debugLog("error","vrf-player-names:invoke-error",{message:error.message||String(error),status:error.context?.status||null,response});
     throw error;
    }
    const names=data?.names&&typeof data.names==="object"?data.names:{};
    debugLog("info","vrf-player-names:lookup-result",{checked:data?.checked??players.length,resolved:Object.keys(names).length,lookup:data?.lookup||null,providerError:data?.providerError||null,names});
    return names;
   }catch(error){
    debugLog("error","vrf-player-names:lookup-failed",{...describeError(error),players});
    return {};
   }
  };
  window.VantageAnalyzeVRF=async function(bundle,selectedPlayerId,resumeOptions={}){
   if(!currentAuthUser)throw new Error(lang==="tr"?"Önce hesabına giriş yap.":"Please sign in first.");
   if(!bundle||bundle.format!=="vrfview"||!Array.isArray(bundle.rounds)||!Array.isArray(bundle.events))throw new Error(lang==="tr"?"VRF maç verisi geçersiz.":"Invalid VRF match data.");
   const sourcePlayers=(bundle.players||[]).slice(0,20);
   if(!Number.isInteger(Number(selectedPlayerId))||Number(selectedPlayerId)<1||Number(selectedPlayerId)>sourcePlayers.length)throw new Error(lang==="tr"?"VRF View ekranında kendi oyuncu kartına sağ tıklayarak seçmelisin.":"Right-click your player card in VRF View to select yourself.");
   const playerIds=new Map(sourcePlayers.map((p,index)=>[p.id,index+1]));
   const idFor=value=>playerIds.get(value)??null;
   const agentNames={Clay:"Raze",Vampire:"Reyna",Stealth:"Yoru",Grenadier:"KAY/O",Paprika:"Iso",Wushu:"Jett",Smonk:"Clove"};
    const players=sourcePlayers.map((p,index)=>{const agent=agentNames[p.agent]||null;return {id:index+1,name:agent||"Ajan bilinmiyor",team:p.team||"unknown",agent,role:p.role||null};});
   const rounds=(bundle.rounds||[]).map(r=>({number:r.number,startSeconds:Number(r.start)/1000,endSeconds:Number(r.end)/1000,liveSeconds:Number(r.live)/1000||null,postSeconds:Number(r.post)/1000||null,attack:r.attack,winner:r.winner,result:r.result,firstKill:r.tactics?.firstKill?{timeSeconds:Number(r.tactics.firstKill.t)/1000,playerId:idFor(r.tactics.firstKill.p),targetPlayerId:idFor(r.tactics.firstKill.target)}:null,clutches:(r.tactics?.clutches||[]).map(c=>({playerId:idFor(c.p),againstPlayerId:idFor(c.against),timeSeconds:Number(c.t)/1000,won:c.won}))}));
   const roundDetails=(bundle.rounds||[]).map(r=>{
    const events=(bundle.events||[]).filter(e=>e.t>=r.start&&e.t<=r.end).map(e=>[Math.round((Number(e.t)-r.start)/100),e.kind,idFor(e.p),idFor(e.target),e.weapon||null,e.site||e.at||null,e.outcome||null,(e.assists||[]).map(a=>[idFor(a.p),a.kind])]);
    const rawStates=(bundle.states||[]).filter(s=>s.t>=r.start&&s.t<=r.end),stateStep=Math.max(1,Math.ceil(rawStates.length/6));
    const states=rawStates.filter((_,index)=>index%stateStep===0).map(s=>[Math.round((Number(s.t)-r.start)/100),idFor(s.p),s.hp,s.armor,s.weapon,s.magazineAmmo,s.ult,s.ultReady]);
    const positions=(bundle.tracks||[]).map(track=>{
     const source=track.samples||[],count=Math.floor(source.length/6),indices=[];
     for(let i=0;i<count;i++){const t=Number(source[i*6]);if(t>=r.start&&t<=r.end)indices.push(i);}
     const step=Math.max(1,Math.ceil(indices.length/2)),samples=[];
     for(let j=0;j<indices.length;j+=step){const i=indices[j];for(let k=0;k<6;k++)samples.push(k===0?Math.round((Number(source[i*6])-r.start)/100):Math.round(Number(source[i*6+k])*10)/10);}
     return [idFor(track.p),samples];
    }).filter(track=>track[1].length);
    return {number:r.number,attack:r.attack,winner:r.winner,result:r.result,events,states,positions};
   });
   const selectedPlayer=players.find(p=>p.id===Number(selectedPlayerId))||null;
   const compact={source:"Valorant VRF replay",map:bundle.map?.name||"unknown",selectedPlayerId:Number(selectedPlayerId),selectedPlayerAgent:selectedPlayer?.agent||selectedPlayer?.name||null,players:players.map(p=>[p.id,p.team,p.agent||p.name,p.role||null]),rounds:roundDetails};
   const analysis={summary:"DECODED VRF MATCH DATA (COMPACT JSON ARRAYS): each round.events item is [roundLocalSeconds,eventKind,playerId,targetPlayerId,weapon,site,outcome,assists]; each states item is [roundLocalSeconds,playerId,hp,armor,weapon,ammo,credits,ult,ultReady]; each positions item is [playerId,flatSixNumberSamples]. Every round and every recorded event is included. "+JSON.stringify(compact),coachMessage:"",rounds,vrfReplay:true,mapName:bundle.map?.name||"unknown",roundCount:rounds.length};
   const question=lang==="tr"
    ?"DİL KURALI: Yanıtın tamamı yalnızca Türkçe olmalı. İngilizce başlık, cümle, takım rengi veya oyun terimi kullanma. MISTAKES yerine HATALAR; GOOD DECISIONS yerine DOĞRU KARARLAR; BLUE/BLUE TEAM yerine MAVİ TAKIM; RED/RED TEAM yerine KIRMIZI TAKIM; won yerine kazandı; Source yerine Zaman; spacing yerine mesafe düzeni; trade yerine takasa girme veya karşılıklı destek yaz. Round yerine Raunt yaz. Ajan ve silah adları özgün kalabilir. Türkçe ve İngilizceyi asla karıştırma. Bu VRF maçını takım koçu gibi analiz et. Seçilen oyuncu "+(compact.selectedPlayerAgent||"seçili ajan")+"; bu kişi kullanıcıdır, kişisel değerlendirmelerde doğrudan ona 'sen' diye hitap et. Oyuncuları ID numarasıyla ASLA anma; mümkün olduğunda ajan adını kullan. Aynı ajandan birden fazla varsa ID vermek yerine takımını/rolünü veya 'takım arkadaşın/rakibin' ifadesini kullan. ZORUNLU KAPSAM: veride bulunan HER ROUND'U numara sırasıyla TEK TEK incele; hiçbir round'u atlama, birleştirme veya yalnızca önemli round'ları seçme. Her round için ayrı başlık kullan: \`### Round N\`. Önce \`**HATALAR**\`, sonra \`**DOĞRULAR**\` bölümü olsun. Her bulgu ayrı madde olsun; ham VRF kaydını, sayı dizisini, JSON'u, oyuncu ID'sini veya teknik kaynak satırını ASLA yazma. Olayı doğal dille kısaca açıkla, ardından takım oyununa etkisini ve somut öneriyi yaz. Kaynak yoksa açıkça belirt; veri eksikliğini hata/başarı sayma. Oyuncuları Player 1/2/3/4, Oyuncu 1/2/3/4 veya ID ile ASLA adlandırma; her zaman ajan adını kullan. Aynı ajandan birden fazla varsa takımını/rolünü ya da 'takım arkadaşın/rakibin' ifadesini kullan. Seçili ajan kullanıcıdır; onun kararlarından söz ederken ajan adını tekrarlamak yerine 'sen' diye hitap et. Takım koordinasyonu, trade, spacing, rotasyon, giriş/retake, harita kontrolü, Spike ve rol paylaşımına odaklan. Aim/mekanik veya ses/iletişim hakkında çıkarım yapma. Her bulgunun sonuna mutlaka tıklanabilir zaman aralığı ekle: `Round {round} · 00:59–01:01` biçimini kullan (dakika:saniye). Aralık yaklaşık 2 saniye olsun ve gerçek olay zamanını kapsasın; başlangıcı olaydan yaklaşık 1 saniye önce, bitişi 1 saniye sonra seç. Round süresini aşma. Zamanı ve round numarasını veriden al, asla uydurma. Tek bir saniyeyi düz metin olarak bırakma. Her round'u sırayla bitir ve sonunda kısa takım özeti yaz. Samimi modda doğal, sıcak ve arkadaşınla konuşur gibi senli benli ol; gereksiz resmiyetten kaçın ama saygıyı koru. Profesyonel modda sakin, ölçülü ve net ol. Her iki modda da samimi-profesyonel dengeyi koru; yapmacık argo veya küfür kullanma."
    :"LANGUAGE RULE: The entire response must be English only. Do not use Turkish headings, sentences, team labels or explanations. Keep agent and weapon names unchanged. Never mix languages. Coach this VRF match as a thoughtful team-play coach. The selected player is "+(compact.selectedPlayerAgent||"the selected agent")+"; this is the user, so address their personal decisions directly as 'you'. NEVER refer to players as Player ID numbers. Use agent names; if multiple players share an agent, distinguish them by team/role or say teammate/opponent instead of using IDs. REQUIRED SCOPE: inspect EVERY round in numerical order, without skipping or merging. Use \`### Round N\` headings, then separate \`**MISTAKES**\` and \`**GOOD DECISIONS**\` sections. Put each finding on its own bullet. NEVER print raw VRF records, tuple arrays, JSON, player IDs or technical source rows. Describe the supporting event naturally, then explain team-play impact and give a concrete recommendation. If no source exists, say so plainly; do not turn missing data into a mistake or success. NEVER call players Player 1/2/3/4 or use player IDs in the report; always use agent names. If multiple players share an agent, distinguish them by team/role or say teammate/opponent. The selected agent is the user: refer to their decisions as 'you', not by the agent name. Focus on coordination, trades, spacing, rotations, entry/retake timing, map control, Spike decisions and role coverage. Do not infer aim/mechanics or audio/comms. End every finding with a clickable time range using exactly `Round {round} · 00:59–01:01` (minutes:seconds). Make the range about 2 seconds and include the actual event time, starting roughly 1 second before and ending 1 second after it. Do not exceed the round duration. Use only timestamps and round numbers present in the data; never invent them. Never leave a timestamp as plain text. Finish every round in order, then add a short team summary. In friendly mode, be warm, natural and conversational, speaking directly like a teammate while staying respectful. In professional mode, be calm, measured and precise. Keep a balance of friendliness and professionalism in both modes; avoid forced slang or profanity.";

   const vrfStartedAt=Date.now(),vrfRequestKey=resumeOptions.idempotencyKey||crypto.randomUUID();
   let vrfLogId=resumeOptions.analysisLogId||null;
   await savePendingVRFAnalysis(bundle,selectedPlayerId,vrfRequestKey,vrfLogId);
   const writeVrfLog=async(status,errorMessage="")=>{
    try{
     const payload={status,log_id:vrfLogId,file_name:"VRF · "+(bundle.map?.name||"Match"),file_size_bytes:Math.max(1,JSON.stringify(compact).length),duration_seconds:Math.round((Date.now()-vrfStartedAt)/1000),error_message:errorMessage?String(errorMessage).slice(0,1000):null,details:{category:"vrf",mime_type:"application/x-valorant-vrf",map_name:String(bundle.map?.name||"unknown"),round_count:rounds.length}};
     const {data,error}=await supabaseClient.functions.invoke("analysis-log",{body:payload});
     if(error)throw error;if(data?.id)vrfLogId=data.id;
     await savePendingVRFAnalysis(bundle,selectedPlayerId,vrfRequestKey,vrfLogId);
    }catch(error){debugLog("warn","vrf-analysis-log:error",{status,message:error?.message||String(error)});}
   };
   await writeVrfLog("processing");
   const progress=$("#vrfLabStatus");
   if(progress){progress.hidden=false;progress.classList.remove("is-error");progress.textContent=lang==="tr"?"Tüm round verileri tek istekte analiz ediliyor…":"Analyzing the complete match in one request…";}
   let report="";
   let reportParts=[];
   let matchSummary="";
   try{
    const matchQuestion=lang==="tr"
     ? "Bu VRF maçının TAMAMINI tek bir bütün olarak analiz et. Aşağıdaki rounds dizisindeki HER round'u numara sırasıyla ayrı başlık altında incele; hiçbir round'u atlama veya birleştirme. Her round için başlığı tam olarak `### Raunt N` biçiminde yaz (N yerine gerçek round numarası); altında önce **HATALAR**, sonra **DOĞRULAR** olsun. Her bulgu ayrı madde; seçili oyuncunun (kullanıcının) kararlarına odaklan ve doğrudan 'sen' diye hitap et. Oyuncu ID'si, Player 1/2 gibi adlar, ham JSON, tuple veya teknik kayıt yazma; ajan adlarını kullan, aynı ajandan birden fazla varsa takım/rol ya da 'takım arkadaşın/rakibin' de. Events kayıtları [round içi saniye, tür, oyuncu, hedef, silah, konum, sonuç, asistler] şeklindedir; kill'de oyuncu öldüren, hedef öldürülendir. 'shot' isabet/hasar kanıtı değildir. Takım ilişkisini roster'dan doğrula. Yalnızca verinin desteklediği olayları değerlendir; eksik veriyi hata/başarı sayma. Aim, ses veya iletişim çıkarımı yapma. Trade, spacing, rotasyon, giriş/retake, site ve Spike kararlarına odaklan. Her bulgunun sonuna tıklanabilir zaman ekle: Round N · 00:59–01:01; round içi saniyeyi doğru dakika:saniyeye çevir, yaklaşık 2 saniyelik aralıkla gerçek olayı kapsa ve round süresini aşma. Zaman uydurma. Bütün round'ları tamamladıktan sonra kısa takım özeti ekle. Yanıtın tamamı Türkçe olsun."
     : "Review this ENTIRE VRF match as one connected match. Inspect EVERY round in the rounds array in numerical order; do not skip or merge rounds. Use the exact heading `### Round N` for every round (replace N with its actual number), followed by separate **MISTAKES** then **GOOD DECISIONS** sections. Each finding gets its own bullet and focuses on the selected player (the user), addressing them as 'you'. Never print player IDs, Player 1 labels, raw JSON, tuples or technical records; use agent names, and distinguish duplicate agents by team/role or teammate/opponent. Events are [round-relative seconds, kind, player, target, weapon, location, outcome, assists]; for kills player is killer and target is victim. A shot does not prove a hit or damage. Verify team relation from roster. Discuss only supported evidence; missing data is neither a mistake nor success. Do not infer aim, audio or comms. Focus on trades, spacing, rotations, entry/retake, site and Spike decisions. End each finding with a clickable time range: Round N · 00:59–01:01, converted from round-relative seconds, about two seconds around the real event, never beyond the round duration. Never invent timestamps. Finish with a concise team summary. Write entirely in English.";
    const matchAnalysis={
     summary:"VRF MATCH ROSTER AND CONTEXT: "+JSON.stringify({source:compact.source,map:compact.map,selectedPlayerId:compact.selectedPlayerId,selectedPlayerAgent:compact.selectedPlayerAgent,players:compact.players})+". Round event tuples: [roundLocalSeconds,eventKind,playerId,targetPlayerId,weapon,site,outcome,assists]. State tuples: [roundLocalSeconds,playerId,hp,armor,weapon,ammo,ult,ultReady]. Position tuples: [playerId,flatSixNumberSamples]. Full round data is supplied once in the rounds array.",
     coachMessage:"",
     rounds:roundDetails,
     vrfReplay:true,
     mapName:bundle.map?.name||"unknown",
     roundCount:rounds.length
    };
    const matchResult=await callAiCoach({
     action:"chat",language:lang,analysis:matchAnalysis,question:matchQuestion,history:[],
     personalityMode:selectedPersonalityMode==="professional"?"professional":"friendly",
     analysisLogId:vrfLogId,vrfMatchReview:true
    },148000);
    report=String(matchResult.text||"").trim();
    if(!report)throw new Error(lang==="tr"?"Maç analizi boş yanıt döndürdü.":"The match analysis returned an empty reply.");
    reportParts=rounds.map(round=>{
     const heading=new RegExp("^#{1,4}\\s*(?:Round|Raunt)\\s*"+Number(round.number)+"\\b[^\\n]*\\n?","im");
     const match=report.match(heading);
     if(!match)return "";
     const begin=match.index+match[0].length;
     const next=report.slice(begin).search(/^#{1,4}\\s*(?:Round|Raunt)\\s*\\d+\\b/m);
     return report.slice(begin,next>=0?begin+next:report.length).trim();
    });
    const lastRoundHeading=new RegExp("^#{1,4}\\s*(?:Round|Raunt)\\s*"+Number(rounds[rounds.length-1]?.number||rounds.length)+"\\b[^\\n]*\\n?","im");
    const lastRoundMatch=report.match(lastRoundHeading);
    if(lastRoundMatch){
     const afterLastRound=report.slice(lastRoundMatch.index+lastRoundMatch[0].length);
     const summaryHeading=afterLastRound.search(/^(?:#{1,4}\\s*)?(?:Takım Özeti|Maç Özeti|Team Summary|Match Summary|Özet)\\b/im);
     if(summaryHeading>=0){
      matchSummary=afterLastRound.slice(summaryHeading).trim();
      reportParts[reportParts.length-1]=String(reportParts[reportParts.length-1]||"").slice(0,summaryHeading).trim();
     }
    }
    if(reportParts.every(part=>!part)) {
     throw new Error(lang==="tr"?"Gemini round başlıklarını oluşturamadı; analiz güvenli şekilde kaydedilmedi.":"Gemini did not return round headings; the report was not saved.");
    }
    if(progress){progress.hidden=false;progress.classList.remove("is-error");progress.textContent=lang==="tr"?"Tüm "+rounds.length+" round tek Gemini isteğiyle tamamlandı.":"All "+rounds.length+" rounds completed in one Gemini request.";}
   }catch(error){await writeVrfLog("failed",error?.message||"VRF analysis failed");throw error;}
   
   const title="VRF · "+(bundle.map?.name||(lang==="tr"?"Takım Analizi":"Team Review"));
   const id=createChatSession(title);
   const session=chatSessions.find(item=>item.id===id);
   if(!session)throw new Error(lang==="tr"?"VRF sohbeti oluşturulamadı.":"Could not open the shared chat.");
   session.title=title;
   session.videoName="VRF";
   session.analysis={summary:lang==="tr"?"VRF maç analizi tamamlandı. İncelemek istediğin round'u aç.":"VRF match analysis is complete. Open a round to inspect it.",coachMessage:matchSummary,rounds,vrfRoundReports:reportParts,vrfReplay:true,mapName:bundle.map?.name||"unknown",roundCount:rounds.length};
   session.messages.push({role:"model",text:lang==="tr"?"Maç analizi tamamlandı. Hata ve doğru kararları görmek için aşağıdaki round'lara tıkla.":"Match analysis complete. Click a round below to inspect mistakes and good decisions.",at:new Date().toISOString()});
   session.personalityMode=selectedPersonalityMode;
   activeChatId=id;currentVideoChatId=id;latestAnalysisResult=session.analysis;analysisReady=true;
   saveChatSessions();renderChatHistory();renderActiveChat();setChatEnabled(true);
   const vrfProgress=$("#vrfLabStatus");if(vrfProgress)vrfProgress.hidden=true;
   await writeVrfLog("success");
   try{localStorage.setItem("vantage_completed_analysis_"+currentAuthUser.id,vrfRequestKey);}catch{}
   await deletePendingAnalysis(currentAuthUser.id);
   return report;
  };
  async function uploadGeminiChunk(uploadUrl,chunk,offset,totalBytes,isFinal,onProgress,signal,accessToken){
  let token=accessToken;
  if(!token){const {data:{session},error:sessionError}=await supabaseClient.auth.getSession();if(sessionError||!session?.access_token)throw new Error("Video yüklemek için oturum doğrulanamadı.");token=session.access_token;}
  return await new Promise((resolve,reject)=>{
   const xhr=new XMLHttpRequest();
   xhr.open("POST",SUPABASE_URL+"/functions/v1/video-analysis",true);
   xhr.timeout=120000;
   xhr.setRequestHeader("Authorization","Bearer "+token);
   xhr.setRequestHeader("apikey",SUPABASE_PUBLISHABLE_KEY);
   xhr.setRequestHeader("Content-Type","application/octet-stream");
   xhr.setRequestHeader("X-Vantage-Action","upload-chunk");
   xhr.setRequestHeader("X-Vantage-Upload-Url",uploadUrl);
   xhr.setRequestHeader("X-Vantage-Upload-Offset",String(offset));
   xhr.setRequestHeader("X-Vantage-Upload-Total",String(totalBytes));
   xhr.setRequestHeader("X-Vantage-Upload-Command",isFinal?"upload, finalize":"upload");
   xhr.upload.addEventListener("progress",event=>{if(event.lengthComputable)onProgress(Math.min(totalBytes-1,offset+event.loaded),totalBytes);});
   xhr.addEventListener("load",()=>{
    let result={};try{result=xhr.responseText?JSON.parse(xhr.responseText):{};}catch{result={raw:xhr.responseText};}
    if(xhr.status<200||xhr.status>=300){reject(Object.assign(new Error(result.error?.message||result.error||result.message||("Gemini aktarım hatası (HTTP "+xhr.status+").")),{status:xhr.status,response:result}));return;}
    onProgress(Math.min(totalBytes,offset+chunk.size),totalBytes);resolve(result);
   });
   xhr.addEventListener("error",()=>reject(new Error("Video aktarımı sırasında ağ hatası oluştu.")));
   xhr.addEventListener("timeout",()=>reject(new Error("Video aktarımı zaman aşımına uğradı.")));
   xhr.addEventListener("abort",()=>reject(new DOMException("Cancelled","AbortError")));
   if(signal){if(signal.aborted){xhr.abort();return;}signal.addEventListener("abort",()=>xhr.abort(),{once:true});}
   xhr.send(chunk);
  });
 }
 function beginUploadTimeline(){
  const track=$("#timelineTrack");if(!track)return;
  track.replaceChildren();track.classList.add("is-uploading");
  const fill=document.createElement("span");fill.className="upload-progress-fill";
  const head=document.createElement("span");head.className="upload-progress-head";
  track.append(fill,head);
 }
 function formatVideoTime(seconds){
  const value=Math.max(0,Math.floor(Number(seconds)||0));
  return Math.floor(value/60)+":"+String(value%60).padStart(2,"0");
 }
 function updateUploadTimeline(sent,total,segmentStart=0,segmentEnd=selectedVideoDuration||0){
  const video=$("#videoPreview"),track=$("#timelineTrack");if(!video||!track)return;
  const fraction=total>0?Math.max(0,Math.min(1,sent/total)):0;
  const duration=Math.max(1,Number(selectedVideoDuration||video.duration||segmentEnd||1));
  const targetTime=Math.max(0,Math.min(duration,segmentStart+(segmentEnd-segmentStart)*fraction));
  const overall=targetTime/duration;
  const fill=track.querySelector(".upload-progress-fill"),head=track.querySelector(".upload-progress-head");
  if(fill)fill.style.width=(overall*100)+"%";
  if(head)head.style.left=(overall*100)+"%";

  const current=$("#videoCurrentTime"),durationLabel=$("#videoDuration");
  if(current)current.textContent=formatVideoTime(targetTime);
  if(durationLabel)durationLabel.textContent=formatVideoTime(duration);
  if(Number.isFinite(targetTime)&&Math.abs((Number(video.currentTime)||0)-targetTime)>0.2){try{video.currentTime=targetTime;}catch{}}
 }
 async function queryGeminiUploadOffset(uploadUrl,totalBytes,accessToken){
  let token=accessToken;
  if(!token){const {data:{session},error:sessionError}=await supabaseClient.auth.getSession();if(sessionError||!session?.access_token)throw new Error("Video yükleme oturumu doğrulanamadı.");token=session.access_token;}
  const response=await fetch(SUPABASE_URL+"/functions/v1/video-analysis",{
   method:"POST",
   headers:{"Authorization":"Bearer "+token,"apikey":SUPABASE_PUBLISHABLE_KEY,"X-Vantage-Action":"upload-chunk","X-Vantage-Upload-Url":uploadUrl,"X-Vantage-Upload-Offset":"0","X-Vantage-Upload-Total":String(totalBytes),"X-Vantage-Upload-Command":"query"}
  });
  if(!response.ok)throw new Error("Gemini yükleme durumu doğrulanamadı (HTTP "+response.status+").");
  const receivedHeader=response.headers.get("X-Vantage-Upload-Size-Received");
  const received=Number(receivedHeader),status=String(response.headers.get("X-Vantage-Upload-Status")||"").toLowerCase();
  if(!receivedHeader||!Number.isSafeInteger(received)||received<0||received>totalBytes)throw new Error("Gemini yükleme konumunu doğrulayamadı.");
  return {received,status};
 }
 async function uploadVideoToGemini(file,segmentStart=0,segmentEnd=selectedVideoDuration||0){
  const uploadStarted=Date.now(),mimeType=file.type||"video/mp4";
  debugLog("info","upload:start",{fileName:file.name,fileSizeBytes:file.size,fileSizeMB:Number((file.size/1048576).toFixed(2)),mimeType,transport:"Browser → VANTAGE Edge Function → Gemini"});

  const {data:init,error:initError}=await supabaseClient.functions.invoke("video-analysis",{
   body:{action:"start",mimeType,size:file.size}
  });
  if(initError)throw new Error(initError.message||"Gemini yükleme oturumu başlatılamadı.");
  const {data:{session:uploadSession},error:uploadSessionError}=await supabaseClient.auth.getSession();
  if(uploadSessionError||!uploadSession?.access_token)throw new Error("Video yüklemek için oturum doğrulanamadı.");
  const uploadAccessToken=uploadSession.access_token;
  if(!init?.uploadUrl)throw new Error(init?.error||"Gemini yükleme oturumu başlatılamadı.");
  const minimumChunkSize=8*1024*1024;
  const maximumChunkSize=32*1024*1024;
  const serverGranularity=Number(init.chunkGranularity)||minimumChunkSize;
  let chunkSize=Math.max(serverGranularity,maximumChunkSize);
  debugLog("info","upload:chunk-size",{strategy:"large-resumable-chunks",chunkSizeMB:Number((chunkSize/1048576).toFixed(1)),serverGranularityMB:Number((serverGranularity/1048576).toFixed(1))});
  if(chunkSize>32*1024*1024)throw new Error("Gemini sunucusunun istediği parça boyutu desteklenen aktarım sınırını aşıyor.");
  let uploaded=0,lastLoggedPercent=-1,lastUiPercent=-1,lastUiUpdate=0,chunkNumber=0;
  const signal=activeAnalysisController?.signal;
  while(uploaded<file.size){
   if(signal?.aborted)throw new DOMException("Cancelled","AbortError");
   const nextOffset=Math.min(file.size,uploaded+chunkSize),chunk=file.slice(uploaded,nextOffset),isFinal=nextOffset===file.size;
   chunkNumber++;
   let result=null,lastError=null,recovered=false;
   const chunkStarted=Date.now();
   for(let attempt=1;attempt<=3;attempt++){
    try{
     result=await uploadGeminiChunk(init.uploadUrl,chunk,uploaded,file.size,isFinal,(sent,total)=>{
      const percent=Math.min(100,Math.floor(sent/total*100)),now=performance.now();
      if(percent!==lastUiPercent||now-lastUiUpdate>=150){updateUploadTimeline(sent,total,segmentStart,segmentEnd);lastUiPercent=percent;lastUiUpdate=now;}
      if(percent!==lastLoggedPercent){lastLoggedPercent=percent;$("#analyzeButton").textContent=percent+"%";}
     },signal,uploadAccessToken);
     lastError=null;break;
    }catch(error){
     lastError=error;
     if(signal?.aborted)throw new DOMException("Cancelled","AbortError");
     const retryable=!error.status||[408,429,500,502,503,504].includes(error.status);
     debugLog("warn","upload:chunk-error",{chunkNumber,attempt,offset:uploaded,chunkBytes:chunk.size,status:error.status||null,message:error.message,retryable});
     if(!retryable||attempt===3)break;
     try{
      const state=await queryGeminiUploadOffset(init.uploadUrl,file.size,uploadAccessToken),serverOffset=state.received;
      debugLog("info","upload:resume-offset",{localOffset:uploaded,serverOffset,status:state.status,totalBytes:file.size});
      if(serverOffset<uploaded||serverOffset>nextOffset&&serverOffset!==file.size)throw new Error("Gemini aktarım konumu beklenen aralıkta değil.");
      if(isFinal&&serverOffset===file.size)throw new Error("Gemini son parçayı almış olabilir ancak tamamlanma yanıtı doğrulanamadı. Aynı parçayı tekrar göndermedim; videoyu yeniden seçip tekrar dene.");
      if(serverOffset>uploaded){if(serverOffset!==file.size&&serverOffset%serverGranularity!==0)throw new Error("Gemini aktarım konumu sunucu parça sınırıyla uyuşmuyor.");uploaded=serverOffset;lastError=null;recovered=true;break;}
     }catch(statusError){if(signal?.aborted)throw new DOMException("Cancelled","AbortError");if(isFinal)throw new Error("Son video parçasının Gemini sunucusuna ulaşıp ulaşmadığı doğrulanamadı. Çift yükleme riskini önlemek için tekrar göndermedim. Videoyu yeniden seçip tekrar dene.");debugLog("warn","upload:offset-error",{message:statusError?.message||String(statusError)});}
     await new Promise(resolve=>setTimeout(resolve,900*Math.pow(2,attempt-1)));
    }
   }
   if(lastError)throw lastError;
   if(recovered)continue;
   uploaded=nextOffset;
   const chunkSeconds=Math.max(0.1,(Date.now()-chunkStarted)/1000),throughputMBps=(chunk.size/1048576)/chunkSeconds;
   const desiredChunk=throughputMBps>=1?maximumChunkSize:16*1024*1024;
   chunkSize=Math.max(serverGranularity,Math.min(maximumChunkSize,Math.ceil(desiredChunk/serverGranularity)*serverGranularity));
   debugLog("info","upload:chunk-done",{chunkNumber,uploadedBytes:uploaded,totalBytes:file.size,percent:Math.round(uploaded/file.size*100),elapsedMs:Date.now()-uploadStarted,throughputMBps:Number(throughputMBps.toFixed(2)),nextChunkSizeMB:Number((chunkSize/1048576).toFixed(1))});
   if(isFinal&&result?.file){
    debugLog("info","upload:done",{elapsedMs:Date.now()-uploadStarted,fileName:result.file.name});
    const registration=await supabaseClient.functions.invoke("video-analysis",{body:{action:"finish",fileName:result.file.name,fileUri:result.file.uri,mimeType:result.file.mimeType||mimeType,uploadUrl:init.uploadUrl}});
    if(registration.error){
     let detail=registration.data?.error||"";
     const response=registration.error.context;
     if(!detail&&response?.clone){
      const payload=await response.clone().json().catch(()=>null);
      if(payload?.error)detail=payload.error;
      else if(payload?.message)detail=payload.message;
      else if(payload)detail=JSON.stringify(payload);
     }
     if(!detail)detail=registration.error.message||"Video kullanıcı hesabına kaydedilemedi.";
     debugLog("error","video:attach-error",{
      status:response?.status||null,
      detail:String(detail).slice(0,500)
     });
     throw new Error("Video güvenli şekilde hesaba bağlanamadı: "+detail);
    }
    debugLog("info","video:attached",{jobId:registration.data?.jobId||null,fileName:result.file.name});
    return result.file;
   }
  }
  throw new Error("Gemini doğrudan yüklemesi tamamlandı ancak dosya bilgisi alınamadı.");
 }

 async function createCompressedVideoSegment(file,start,end,index,total,mb,targetHeight,reencode=true){
  const input=new mb.Input({source:new mb.BlobSource(file),formats:mb.ALL_FORMATS});
  const output=new mb.Output({format:new mb.Mp4OutputFormat(),target:new mb.BufferTarget()});
  let seenFrames=0,droppedFrames=0,lastKeptPixels=null,lastKeptTimestamp=-Infinity,frameCanvas=null,frameContext=null;
  const filterFrame=sample=>{
   seenFrames++;
   try{
    if(!frameCanvas){frameCanvas=typeof OffscreenCanvas!=="undefined"?new OffscreenCanvas(48,27):document.createElement("canvas");frameCanvas.width=48;frameCanvas.height=27;frameContext=frameCanvas.getContext("2d",{willReadFrequently:true});}
    if(!frameContext)return sample;
    sample.draw(frameContext,0,0,48,27);
    const pixels=frameContext.getImageData(0,0,48,27).data;
    let lumaSum=0,lumaSquareSum=0;
    for(let pixel=0;pixel<pixels.length;pixel+=4){const luma=pixels[pixel]*0.2126+pixels[pixel+1]*0.7152+pixels[pixel+2]*0.0722;lumaSum+=luma;lumaSquareSum+=luma*luma;}
    const meanLuma=lumaSum/(48*27),lumaVariance=Math.max(0,lumaSquareSum/(48*27)-meanLuma*meanLuma);
    const blankFrame=meanLuma<8&&lumaVariance<25;
    const elapsedSinceKept=Number(sample.timestamp)-lastKeptTimestamp;
    if(blankFrame&&elapsedSinceKept<2.5){droppedFrames++;return null;}
    if(lastKeptPixels){
     let totalDiff=0,regionSums=new Float64Array(18),regionCounts=new Uint16Array(18);
     for(let y=0;y<27;y++)for(let x=0;x<48;x++){
      const pixel=(y*48+x)*4,region=Math.floor(y/9)*6+Math.floor(x/8);
      for(let channel=0;channel<3;channel++){const diff=Math.abs(pixels[pixel+channel]-lastKeptPixels[pixel+channel]);totalDiff+=diff;regionSums[region]+=diff;regionCounts[region]++;}
     }
     const averageDiff=totalDiff/(48*27*3),largestRegionDiff=Math.max(...regionSums.map((value,i)=>value/Math.max(1,regionCounts[i])));
     const meaningfulChange=averageDiff>2.5||largestRegionDiff>7.5;
     const contextRefresh=elapsedSinceKept>=0.8;
     if(!meaningfulChange&&!contextRefresh){droppedFrames++;return null;}
    }
    lastKeptPixels=new Uint8ClampedArray(pixels);lastKeptTimestamp=Number(sample.timestamp)||0;
    return sample;
   }catch(error){lastKeptPixels=null;lastKeptTimestamp=Number(sample.timestamp)||0;return sample;}
  };
  const conversion=await mb.Conversion.init({
   input,output,trim:{start,end},tracks:"primary",
   video:reencode?async track=>{
    const sourceHeight=await track.getDisplayHeight(),outputHeight=Math.min(sourceHeight,targetHeight||sourceHeight);
    const sourceBitrate=file.size*8/Math.max(1,selectedVideoDuration||end-start);
    const bitrate=Math.max(350000,Math.min(2400000,sourceBitrate*0.82));
    return {codec:"avc",height:outputHeight,bitrate,hardwareAcceleration:"prefer-hardware",process:filterFrame};
   }: {},
   audio:{},copy:{mode:"preferred"}
  });
  if(!conversion.isValid)throw new Error("Video segmenti "+index+" için uygun codec bulunamadı: "+JSON.stringify(conversion.discardedTracks?.map(item=>({reason:item.reason,track:item.track?.type}))));
  conversion.onProgress=progress=>{$("#analyzeButton").textContent=(lang==="tr"?"Video hazırlanıyor ":"Preparing video ")+index+"/"+total+" · "+Math.round(progress*100)+"%";};
  try{await conversion.execute();}catch(error){throw new Error("Video hazırlama "+index+"/"+total+" segmentinde başarısız: "+(error?.message||String(error)));}
  const buffer=output.target.buffer;
  if(!buffer||!buffer.byteLength)throw new Error("Hazırlanan video segmenti boş döndü ("+index+").");
  const blob=new Blob([buffer],{type:"video/mp4"});
  const segmentFile=new File([blob],file.name.replace(/\.[^.]+$/,"")+"_part_"+String(index).padStart(2,"0")+".mp4",{type:"video/mp4",lastModified:file.lastModified});
  debugLog("info","video:ready",{segment:index,total,startSeconds:start,endSeconds:end,reencoded:reencode,sourceMB:Number((file.size/1048576).toFixed(1)),outputMB:Number((blob.size/1048576).toFixed(1)),framesSeen:seenFrames,nearDuplicateFramesRemoved:droppedFrames});
  return segmentFile;
 }
 function chooseCompressionHeight(file,duration){
  const mb=file.size/1048576,minutes=Math.max(1,duration/60),rate=mb/minutes;
  const height=720;
  debugLog("info","video:quality",{sourceMB:Number(mb.toFixed(1)),durationMinutes:Number(minutes.toFixed(1)),mbPerMinute:Number(rate.toFixed(1)),targetHeight:height});
  return height;
 }
 function mergeSegmentAnalyses(items){
  const merged={summary:"",videoType:"full_gameplay",editSegments:[],coachMessage:"",spectator:{mode:"unknown"},playerPovSegments:[],rounds:[],combatEncounters:[],mistakes:[],limitations:""};
  const shift=(entry,offset,keys)=>{const copy={...entry};for(const key of keys)if(Number.isFinite(Number(copy[key])))copy[key]=Number(copy[key])+offset;return copy;};
  const addUnique=(target,entry,timeKey,titleKey)=>{const time=Number(entry[timeKey]||0),title=String(entry[titleKey]||"").toLowerCase();if(target.some(old=>Math.abs(Number(old[timeKey]||0)-time)<8&&String(old[titleKey]||"").toLowerCase()===title))return;target.push(entry);};
  for(const {analysis,offset,index} of items){
   if(analysis.summary)merged.summary+=(merged.summary?" ":"")+analysis.summary;
   if(analysis.coachMessage)merged.coachMessage+=(merged.coachMessage?"\n\n":"")+analysis.coachMessage.replace(/^\s*(Bölüm|Part|Segment)\s*\d+\s*[:：-]\s*/i,"");
   for(const item of Array.isArray(analysis.editSegments)?analysis.editSegments:[])merged.editSegments.push(shift(item,offset,["startSeconds","endSeconds"]));
   for(const item of Array.isArray(analysis.playerPovSegments)?analysis.playerPovSegments:[])merged.playerPovSegments.push(shift(item,offset,["startSeconds","endSeconds"]));
   for(const item of Array.isArray(analysis.rounds)?analysis.rounds:[])addUnique(merged.rounds,shift(item,offset,["startSeconds","endSeconds"]),"startSeconds","number");
   for(const item of Array.isArray(analysis.combatEncounters)?analysis.combatEncounters:[])addUnique(merged.combatEncounters,shift(item,offset,["timestampSeconds","startSeconds","endSeconds"]),"timestampSeconds","title");
   for(const item of Array.isArray(analysis.mistakes)?analysis.mistakes:[])addUnique(merged.mistakes,shift(item,offset,["timestampSeconds","startSeconds","endSeconds"]),"timestampSeconds","title");
   if(analysis.limitations)merged.limitations+=(merged.limitations?" ":"")+analysis.limitations;
   if(analysis.spectator?.mode==="mixed"||(analysis.spectator?.mode==="player"&&merged.spectator.mode==="spectator")||(analysis.spectator?.mode==="spectator"&&merged.spectator.mode==="player"))merged.spectator={...analysis.spectator,mode:"mixed"};else if(analysis.spectator?.mode==="player"||analysis.spectator?.mode==="spectator"||merged.spectator.mode==="unknown"&&analysis.spectator)merged.spectator={...analysis.spectator};
   if(analysis.videoType==="practice_range")merged.videoType="practice_range";else if(analysis.videoType==="montage_or_highlight")merged.videoType="montage_or_highlight";else if(analysis.videoType==="lightly_edited_gameplay"&&merged.videoType==="full_gameplay")merged.videoType="lightly_edited_gameplay";
  }
  merged.playerPovSegments.sort((a,b)=>a.startSeconds-b.startSeconds);merged.rounds.sort((a,b)=>a.startSeconds-b.startSeconds);merged.combatEncounters.sort((a,b)=>a.timestampSeconds-b.timestampSeconds);merged.mistakes.sort((a,b)=>a.timestampSeconds-b.timestampSeconds);merged.editSegments.sort((a,b)=>a.startSeconds-b.startSeconds);
  return merged;
 }

function classifyExcludedValorantFrame(pixels){
 const width=192,height=108,total=width*height,lum=new Float32Array(total);
 let sum=0,sq=0,bright=0,black=0,white=0,saturation=0;
 for(let i=0;i<total;i++){const p=i*4,r=pixels[p],g=pixels[p+1],b=pixels[p+2],y=.2126*r+.7152*g+.0722*b;lum[i]=y;sum+=y;sq+=y*y;if(y>205)bright++;if(y<18)black++;if(r>220&&g>220&&b>220)white++;saturation+=Math.max(r,g,b)-Math.min(r,g,b);}
 const mean=sum/total,contrast=Math.sqrt(Math.max(0,sq/total-mean*mean)),brightRatio=bright/total,blackRatio=black/total,whiteRatio=white/total,meanSat=saturation/total;
 if(brightRatio>.91&&contrast<24&&whiteRatio>.55)return {exclude:true,reason:"full-screen-flash"};
 if(contrast<18&&meanSat>105&&mean>48)return {exclude:true,reason:"color-flash"};
 if(blackRatio>.94&&mean<19)return {exclude:true,reason:"death-fade"};
 let center=0,outer=0,cn=0,on=0,vertical=0,horizontal=0;
 for(let y=15;y<96;y++)for(let x=35;x<158;x++){center+=lum[y*width+x];cn++;}
 for(let y=8;y<101;y++)for(let x=0;x<width;x++)if(x<25||x>166){outer+=lum[y*width+x];on++;}
 center/=cn;outer/=on;
 for(let x=42;x<153;x++){let edges=0;for(let y=22;y<91;y++)if(Math.abs(lum[y*width+x]-lum[y*width+x-1])>22)edges++;if(edges>13)vertical++;}
 for(let y=22;y<92;y++){let edges=0;for(let x=38;x<156;x++)if(Math.abs(lum[y*width+x]-lum[(y-1)*width+x])>22)edges++;if(edges>18)horizontal++;}
 if((outer-center>8||outer<75)&&vertical>=5&&horizontal>=5&&meanSat<105)return {exclude:true,reason:"shop-overlay"};
 let bannerBright=0,bannerEdges=0,sideBright=0;
 for(let y=32;y<72;y++)for(let x=28;x<164;x++){const i=y*width+x;if(lum[i]>185)bannerBright++;if(x>0&&Math.abs(lum[i]-lum[i-1])>55)bannerEdges++;}
 for(let y=25;y<83;y++)for(let x=0;x<22;x++)if(lum[y*width+x]>120)sideBright++;
 if(bannerBright/(40*136)>.13&&bannerEdges>310&&sideBright<65&&mean<125)return {exclude:true,reason:"match-result-overlay"};
 return {exclude:false,reason:""};
}

async function extractRelevantVideoRanges(file){
 const video=document.createElement("video");video.muted=true;video.playsInline=true;video.preload="auto";
 const objectUrl=URL.createObjectURL(file);video.src=objectUrl;
 const waitFor=event=>new Promise((resolve,reject)=>{const done=()=>{cleanup();resolve();},fail=()=>{cleanup();reject(new Error("Video bölümleri taranamadı."));},cleanup=()=>{video.removeEventListener(event,done);video.removeEventListener("error",fail);};video.addEventListener(event,done,{once:true});video.addEventListener("error",fail,{once:true});});
 try{
  if(video.readyState<1)await waitFor("loadedmetadata");
  const duration=Number(video.duration)||selectedVideoDuration||0;
  if(!duration)throw new Error("Video süresi okunamadı.");
  const sampleRate=2,step=1/sampleRate,totalSamples=Math.max(1,Math.ceil(duration*sampleRate)),canvas=document.createElement("canvas");canvas.width=192;canvas.height=108;
  const context=canvas.getContext("2d",{willReadFrequently:true}),kept=[],excludedCounts={};
  debugLog("info","video-filter:start",{durationSeconds:Number(duration.toFixed(1)),sampleRate,filterVersion:"local-state-filter-v1"});
  for(let sample=0;sample<totalSamples;sample++){
   if(activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
   const timestamp=Math.min(Math.max(0,duration-0.02),sample*step);
   if(Math.abs(video.currentTime-timestamp)>0.01){const seeked=waitFor("seeked");video.currentTime=timestamp;await seeked;}
   context.drawImage(video,0,0,192,108);
   const result=classifyExcludedValorantFrame(context.getImageData(0,0,192,108).data);
   if(result.exclude)excludedCounts[result.reason]=(excludedCounts[result.reason]||0)+1;
   else kept.push(sample);
   updateUploadTimeline(Math.min(duration,(sample+1)*step),duration);
  }
  if(!kept.length)throw new Error("Videoda güvenilir biçimde analiz edilebilecek bir oyun bölümü bulunamadı.");
  let ranges=[];
  for(const sample of kept){
   const last=ranges[ranges.length-1];
   if(last&&sample<=last.endSample+1)last.endSample=sample;
   else ranges.push({startSample:sample,endSample:sample});
  }
  ranges=ranges.map(range=>({startSeconds:range.startSample*step,endSeconds:Math.min(duration,(range.endSample+1)*step)}));
  let mergedForApi=0;
  while(ranges.length>10){
   let bestIndex=0,bestGap=Infinity;
   for(let i=0;i<ranges.length-1;i++){const gap=ranges[i+1].startSeconds-ranges[i].endSeconds;if(gap<bestGap){bestGap=gap;bestIndex=i;}}
   ranges[bestIndex]={startSeconds:ranges[bestIndex].startSeconds,endSeconds:ranges[bestIndex+1].endSeconds};
   ranges.splice(bestIndex+1,1);mergedForApi++;
  }
  const selectedSeconds=ranges.reduce((sum,range)=>sum+Math.max(0,range.endSeconds-range.startSeconds),0);
  const excludedSamples=Object.values(excludedCounts).reduce((sum,count)=>sum+count,0);
  debugLog("info","video-filter:done",{durationSeconds:Number(duration.toFixed(1)),selectedSeconds:Number(selectedSeconds.toFixed(1)),excludedSamples,excludedCounts,segmentCount:ranges.length,segments:ranges.map(range=>({start:Number(range.startSeconds.toFixed(2)),end:Number(range.endSeconds.toFixed(2))})),mergedForApi});
  return ranges;
 }finally{URL.revokeObjectURL(objectUrl);video.removeAttribute("src");video.load();}
}
async function extractQuick72Frames(file){
 const video=document.createElement("video");video.muted=true;video.playsInline=true;video.preload="auto";
 const objectUrl=URL.createObjectURL(file);video.src=objectUrl;
 const waitFor=(event)=>new Promise((resolve,reject)=>{const done=()=>{cleanup();resolve();},fail=()=>{cleanup();reject(new Error("Video kareleri okunamadı."));},cleanup=()=>{video.removeEventListener(event,done);video.removeEventListener("error",fail);};video.addEventListener(event,done,{once:true});video.addEventListener("error",fail,{once:true});});
 try{
  if(video.readyState<1)await waitFor("loadedmetadata");
  const duration=Number(video.duration)||selectedVideoDuration||0;
  if(!duration)throw new Error("Video süresi okunamadı.");
  const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d",{willReadFrequently:true});
  const frames=[];
  for(let i=0;i<72;i++){
   if(activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
   const sec=Number((i===71?Math.max(0,duration-0.02):(duration*i/72)).toFixed(2));
   if(Math.abs(video.currentTime-sec)>0.01){const seeked=waitFor("seeked");video.currentTime=sec;await seeked;}
   const scale=Math.min(1,640/Math.max(1,video.videoWidth));
   canvas.width=Math.max(1,Math.round(video.videoWidth*scale));canvas.height=Math.max(1,Math.round(video.videoHeight*scale));
   ctx.drawImage(video,0,0,canvas.width,canvas.height);
   let image=canvas.toDataURL("image/jpeg",0.48);
   if(image.length>70000){
    const compact=document.createElement("canvas");compact.width=480;compact.height=Math.max(1,Math.round(480*canvas.height/canvas.width));
    compact.getContext("2d").drawImage(canvas,0,0,compact.width,compact.height);image=compact.toDataURL("image/jpeg",0.34);
    if(image.length>70000){compact.width=360;compact.height=Math.max(1,Math.round(360*canvas.height/canvas.width));compact.getContext("2d").drawImage(canvas,0,0,compact.width,compact.height);image=compact.toDataURL("image/jpeg",0.24);}
   }
   frames.push({timestampSeconds:sec,image});
   updateUploadTimeline(i+1,72);
   const pct=Math.max(1,Math.round((i+1)/72*45));$("#analyzeButton").textContent=pct+"%";
   if(i%8===0||i===71)debugLog("info","frames:quick-extract",{frame:i+1,totalFrames:72,timestampSeconds:sec});
  }
  debugLog("info","frames:quick-extracted",{durationSeconds:Number(duration.toFixed(2)),totalFrames:frames.length,filter:"none"});
  return frames;
 }finally{video.removeAttribute("src");video.load();URL.revokeObjectURL(objectUrl);}
}
async function extractFrameIntelligence(file){
  const video=document.createElement("video");video.muted=true;video.playsInline=true;video.preload="auto";
  const objectUrl=URL.createObjectURL(file);video.src=objectUrl;
  const waitFor=(event)=>new Promise((resolve,reject)=>{const done=()=>{cleanup();resolve();},fail=()=>{cleanup();reject(new Error("Video kareleri okunamadı."));},cleanup=()=>{video.removeEventListener(event,done);video.removeEventListener("error",fail);};video.addEventListener(event,done,{once:true});video.addEventListener("error",fail,{once:true});});
  try{
   if(video.readyState<1)await waitFor("loadedmetadata");
   const duration=Number(video.duration)||selectedVideoDuration||0;
   if(!duration)throw new Error("Video süresi okunamadı.");
   const totalSeconds=Math.max(1,Math.ceil(duration));
   debugLog("info","frames:budget",{durationSeconds:Number(duration.toFixed(1)),mode:analysisMode,rawFrames:totalSeconds,framesPerSecond:1,filter:"idle-near-duplicates-only"});
   const scanCanvas=document.createElement("canvas");scanCanvas.width=192;scanCanvas.height=108;
   const scanContext=scanCanvas.getContext("2d",{willReadFrequently:true});
   const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d",{willReadFrequently:true});
   let previousPixels=null,lastKeptAt=-10;
   const frames=[];
   for(let second=0;second<totalSeconds;second++){
    if(activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
    const sec=Math.min(Math.max(0,duration-0.02),second);
    if(Math.abs(video.currentTime-sec)>0.01){const seeked=waitFor("seeked");video.currentTime=sec;await seeked;}
    // Keep the visible preview and timeline aligned with the second currently being scanned.
    updateUploadTimeline(second+1,totalSeconds);
    scanContext.drawImage(video,0,0,192,108);
    const pixels=scanContext.getImageData(0,0,192,108).data;
    const excluded=classifyExcludedValorantFrame(pixels);
    if(excluded.exclude){debugLog("info","frames:state-skip",{timestampSeconds:sec,reason:excluded.reason});previousPixels=new Uint8ClampedArray(pixels);continue;}
    let totalDiff=0,centerDiff=0,redPixels=0,centerSamples=0,lumaSum=0,lumaSquareSum=0,edgeSum=0,edgeSamples=0;
    for(let y=0;y<108;y++)for(let x=0;x<192;x++){
     const p=(y*192+x)*4;
     const luma=0.2126*pixels[p]+0.7152*pixels[p+1]+0.0722*pixels[p+2];
     lumaSum+=luma;lumaSquareSum+=luma*luma;
     if(x>0){const left=p-4;const leftLuma=0.2126*pixels[left]+0.7152*pixels[left+1]+0.0722*pixels[left+2];edgeSum+=Math.abs(luma-leftLuma);edgeSamples++;}
     if(previousPixels){
      const diff=(Math.abs(pixels[p]-previousPixels[p])+Math.abs(pixels[p+1]-previousPixels[p+1])+Math.abs(pixels[p+2]-previousPixels[p+2]))/765;
      totalDiff+=diff;
      if(x>=48&&x<144&&y>=20&&y<92){centerDiff+=diff;centerSamples++;}
      if(pixels[p]>pixels[p+1]*1.35&&pixels[p]>pixels[p+2]*1.2&&pixels[p]>90)redPixels++;
     }
    }
    const visualChange=previousPixels?totalDiff/(192*108):1;
    const centerChange=centerSamples?centerDiff/centerSamples:0;
    const redRatio=redPixels/(192*108);
    const meanLuma=lumaSum/(192*108);
    const lumaVariance=Math.max(0,lumaSquareSum/(192*108)-meanLuma*meanLuma);
    const contrast=Math.sqrt(lumaVariance);
    const edgeDetail=edgeSamples?edgeSum/edgeSamples:0;
    const informationScore=Number((contrast/255*0.55+edgeDetail/255*0.45).toFixed(5));
    // Reject genuinely blank/near-uniform images, but never reject a frame marked as likely combat.
    const lowInformation=(meanLuma<7)||(contrast<3.5&&edgeDetail<2.5);
    const combatProtected=centerChange>0.006||visualChange>0.018||redRatio>0.012;
    const idleDuplicate=previousPixels&&visualChange<0.0017&&centerChange<0.0022&&!combatProtected&&sec-lastKeptAt<8;
    previousPixels=new Uint8ClampedArray(pixels);
    if(lowInformation&&!combatProtected){
     if(second%15===0)debugLog("info","frames:blank-skip",{timestampSeconds:sec,meanLuma:Number(meanLuma.toFixed(1)),contrast:Number(contrast.toFixed(1)),edgeDetail:Number(edgeDetail.toFixed(1))});
     continue;
    }
    if(idleDuplicate){
     if(second%30===0)debugLog("info","frames:idle-skip",{timestampSeconds:sec,visualChange:Number(visualChange.toFixed(5))});
     continue;
    }
    const scale=Math.min(1,640/Math.max(1,video.videoWidth));
    canvas.width=Math.max(1,Math.round(video.videoWidth*scale));canvas.height=Math.max(1,Math.round(video.videoHeight*scale));
    ctx.drawImage(video,0,0,canvas.width,canvas.height);
    let dataUrl=canvas.toDataURL("image/jpeg",0.48);
    if(dataUrl.length>70000){
     const compactCanvas=document.createElement("canvas");compactCanvas.width=480;compactCanvas.height=Math.max(1,Math.round(480*canvas.height/canvas.width));
     const compactContext=compactCanvas.getContext("2d");compactContext.drawImage(canvas,0,0,compactCanvas.width,compactCanvas.height);
     dataUrl=compactCanvas.toDataURL("image/jpeg",0.34);
     if(dataUrl.length>70000){compactCanvas.width=360;compactCanvas.height=Math.max(1,Math.round(360*canvas.height/canvas.width));compactContext.drawImage(canvas,0,0,compactCanvas.width,compactCanvas.height);dataUrl=compactCanvas.toDataURL("image/jpeg",0.24);}
    }
    const selectionScore=Number((informationScore*100+visualChange*100+centerChange*180+redRatio*35+(combatProtected?8:0)).toFixed(4));
    frames.push({timestampSeconds:Number(sec.toFixed(2)),image:dataUrl,selectionScore,informationScore,meanLuma:Number(meanLuma.toFixed(1)),contrast:Number(contrast.toFixed(1)),edgeDetail:Number(edgeDetail.toFixed(1)),combatProtected,visualChange:Number(visualChange.toFixed(5)),centerChange:Number(centerChange.toFixed(5))});
    lastKeptAt=sec;
    const pct=Math.min(45,Math.max(1,Math.round((second+1)/totalSeconds*45)));
    $("#analyzeButton").textContent=pct+"%";
    if(second%15===0||second===totalSeconds-1)debugLog("info","frames:extract",{second:second+1,totalSeconds,keptFrames:frames.length,timestampSeconds:sec});
   }
   debugLog("info","frames:extracted",{durationSeconds:Number(duration.toFixed(1)),rawSeconds:totalSeconds,keptFrames:frames.length,filteredIdleFrames:totalSeconds-frames.length});
   return frames;
  }finally{video.removeAttribute("src");video.load();URL.revokeObjectURL(objectUrl);}
}
function selectFramesForGemini(frames,limit=100){
 const all=Array.isArray(frames)?frames:[];
 const source=all.filter(frame=>frame.combatProtected||(Number(frame.informationScore)||0)>=0.025);
 if(!source.length)return all.slice().sort((a,b)=>b.selectionScore-a.selectionScore).slice(0,Math.min(limit,all.length));
 if(source.length<=limit)return source.slice().sort((a,b)=>a.timestampSeconds-b.timestampSeconds);
 const chosen=new Map();
 const add=frame=>{if(frame)chosen.set(Number(frame.timestampSeconds).toFixed(2),frame);};
 const protectedFrames=source.filter(frame=>frame.combatProtected).sort((a,b)=>(b.selectionScore||0)-(a.selectionScore||0));
 for(const frame of protectedFrames.slice(0,Math.min(70,limit)))add(frame);
 // Keep temporal coverage only by choosing the strongest informative frame in each interval.
 const bucketCount=Math.min(24,limit,source.length);
 const start=source[0].timestampSeconds,end=source[source.length-1].timestampSeconds;
 for(let bucket=0;bucket<bucketCount;bucket++){
  const from=start+(end-start)*bucket/bucketCount,to=start+(end-start)*(bucket+1)/bucketCount;
  const candidate=source.filter(frame=>frame.timestampSeconds>=from&&(bucket===bucketCount-1?frame.timestampSeconds<=to:frame.timestampSeconds<to))
   .sort((a,b)=>(b.selectionScore||0)-(a.selectionScore||0))[0];
  add(candidate);
 }
 const ranked=source.filter(frame=>!chosen.has(Number(frame.timestampSeconds).toFixed(2))).sort((a,b)=>(b.selectionScore||0)-(a.selectionScore||0));
 for(const frame of ranked){if(chosen.size>=limit)break;add(frame);}
 return [...chosen.values()].sort((a,b)=>a.timestampSeconds-b.timestampSeconds).slice(0,limit);
}
function selectRequestedFrames(allFrames,alreadySent,requests,maxExtra=20){
 const sent=new Set(alreadySent.map(frame=>Number(frame.timestampSeconds).toFixed(2)));
 const ranges=(Array.isArray(requests)?requests:[]).slice(0,3).map(item=>({start:Math.max(0,Number(item.startSeconds)||0),end:Math.max(0,Number(item.endSeconds)||0)})).filter(item=>item.end>=item.start);
 const candidates=allFrames.filter(frame=>!sent.has(Number(frame.timestampSeconds).toFixed(2))&&ranges.some(range=>frame.timestampSeconds>=Math.max(0,range.start-1)&&frame.timestampSeconds<=range.end+1));
 candidates.sort((a,b)=>(b.selectionScore||0)-(a.selectionScore||0));
 return candidates.slice(0,maxExtra).sort((a,b)=>a.timestampSeconds-b.timestampSeconds);
}
  async function uploadAndAnalyzeVideoSegments(file,pendingRecord=null){
   const started=Date.now();
   if(analysisMode==="quick"){
    const cachedFrames=Array.isArray(pendingRecord?.frames)&&pendingRecord.frameEngineVersion===4&&pendingRecord.frames.length===72?pendingRecord.frames:null;
    const frames=cachedFrames?.length?cachedFrames:await extractQuick72Frames(file);
    if(!frames.length)throw new Error("Videodan analiz edilebilecek kare çıkarılamadı.");
    await savePendingAnalysis(file,activeAnalysisIdempotencyKey,analysisMode,frames,pendingRecord?.analysisLogId||null);
    analysisInferenceStarted=true;
    $("#momentsStatus").textContent=lang==="tr"?"72 kare analiz ediliyor...":"Analyzing 72 frames...";
    $("#momentsStatus").hidden=false;
    if(activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
    const selectedFrames=frames.slice(0,72);
    if(selectedFrames.length!==72)throw new Error("Hızlı mod için 72 kare çıkarılamadı.");
    const toPayload=items=>items.map(({timestampSeconds,image})=>({timestampSeconds,image}));
    window.__vantageAdminFrameAudit={
     videoName:String(file?.name||"Video"),
     capturedAt:new Date().toISOString(),
     stage:"quick-72",
     frames:selectedFrames.map(frame=>({timestampSeconds:frame.timestampSeconds,image:frame.image,stage:"initial"}))
    };
    window.__vantageAdminVideoAudit=null;
    debugLog("info","frames:quick-selected",{rawFrames:frames.length,selectedFrames:selectedFrames.length,targetFrames:72,videoUploadedToGemini:false});
    const result=await callAiCoach({action:"analyze-frames",language:lang,analysisMode:"quick",frameImages:toPayload(selectedFrames),idempotencyKey:activeAnalysisIdempotencyKey,videoDurationSeconds:selectedVideoDuration,frameReviewStage:"initial"},148000);
    if(!result?.analysis)throw new Error("72 kare analizi sonuç döndürmedi.");
    result.analysis.needsMoreFrames=false;
    delete result.analysis.frameRequests;
    result.analysis.frameIntelligence={sampledFrames:frames.length,initialSentFrames:selectedFrames.length,additionalSentFrames:0,totalSentFrames:selectedFrames.length,targetFrames:72,method:"quick-72-frame-image-analysis",videoUploadedToGemini:false,audioAnalyzed:false};
    geminiVideoFile=null;
    debugLog("info","frames:quick-finished",{elapsedMs:Date.now()-started,sampledFrames:frames.length,sentFrames:selectedFrames.length});
    return result;
   }
   const videoSegments=await extractRelevantVideoRanges(file);
   await savePendingAnalysis(file,activeAnalysisIdempotencyKey,analysisMode,null,pendingRecord?.analysisLogId||null);
   analysisInferenceStarted=true;
   $("#momentsStatus").textContent=lang==="tr"?"Seçilen oyun bölümleri inceleniyor...":"Reviewing selected gameplay segments...";
   $("#momentsStatus").hidden=false;
   if(activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
   const selectedSeconds=videoSegments.reduce((sum,segment)=>sum+segment.endSeconds-segment.startSeconds,0);
   window.__vantageAdminVideoAudit={videoName:String(file?.name||"Video"),capturedAt:new Date().toISOString(),segments:videoSegments.map((segment,index)=>({...segment,index:index+1})),sourceDurationSeconds:selectedVideoDuration,selectedDurationSeconds:selectedSeconds};
   window.__vantageAdminFrameAudit={videoName:String(file?.name||"Video"),capturedAt:new Date().toISOString(),stage:"video-segments",frames:[],videoSegments:window.__vantageAdminVideoAudit.segments};
   debugLog("info","video:filtered-input",{sourceDurationSeconds:selectedVideoDuration,selectedDurationSeconds:Number(selectedSeconds.toFixed(2)),selectedSegments:videoSegments.length,transport:"video-file-with-selected-time-ranges"});
   $("#analyzeButton").textContent=lang==="tr"?"Video yükleniyor...":"Uploading video...";
   const uploadedFile=await uploadVideoToGemini(file);
   if(activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
   await waitForGeminiVideo(uploadedFile);
   if(activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
   const analyzingMessage=lang==="tr"?"Yapay zekâ videonu analiz ediyor...":"AI is analyzing your video...";
   $("#momentsStatus").textContent=analyzingMessage;$("#momentsStatus").hidden=false;$("#analyzeButton").textContent=analyzingMessage;
   const result=await callAiCoach({
    action:"analyze-video",language:lang,analysisMode,
    fileUri:uploadedFile.uri,mimeType:uploadedFile.mimeType||file.type||"video/mp4",
    videoSegments,videoFps:2,videoDurationSeconds:selectedVideoDuration,
    idempotencyKey:activeAnalysisIdempotencyKey
   },148000);
   if(!result?.analysis)throw new Error("Gemini video analizi sonuç döndürmedi.");
   result.analysis.videoIntelligence={method:"local-state-filter-plus-agentic-video",sourceDurationSeconds:selectedVideoDuration,selectedDurationSeconds:Number(selectedSeconds.toFixed(2)),selectedSegments:videoSegments.length,videoUploadedToGemini:true,audioAnalyzed:false};
   geminiVideoFile=null;
   debugLog("info","video:analysis-finished",{elapsedMs:Date.now()-started,sourceDurationSeconds:selectedVideoDuration,selectedDurationSeconds:Number(selectedSeconds.toFixed(2)),selectedSegments:videoSegments.length,mistakeCount:result.analysis.mistakes?.length||0});
   return result;
 }
 function waitForAnalysisPageVisible(){
  if(!document.hidden)return Promise.resolve();
  return new Promise(resolve=>{
   const onVisibilityChange=()=>{
    if(document.hidden)return;
    document.removeEventListener("visibilitychange",onVisibilityChange);
    resolve();
   };
   document.addEventListener("visibilitychange",onVisibilityChange);
  });
 }
 function waitForAnalysisPoll(delayMs){
  return new Promise(resolve=>{
   let finished=false;
   const finish=()=>{
    if(finished)return;
    finished=true;
    clearTimeout(timer);
    document.removeEventListener("visibilitychange",onVisibilityChange);
    resolve();
   };
   const onVisibilityChange=()=>{if(!document.hidden)finish();};
   const timer=setTimeout(finish,delayMs);
   document.addEventListener("visibilitychange",onVisibilityChange);
  });
 }
 async function waitForGeminiVideo(file){
  const started=Date.now();debugLog("info","gemini:processing",{fileName:file.name,maxAttempts:100,initialPollIntervalMs:1500,backgroundAware:true});
  for(let attempt=0;attempt<100;attempt++){
   // Browser background-tab timer throttling must not consume the polling attempts.
   await waitForAnalysisPageVisible();
   const result=await callAiCoach({action:"file-status",name:file.name},30000),current=result.file||{};
   debugLog("info","gemini:status",{attempt:attempt+1,state:current.state||"unknown",elapsedMs:Date.now()-started,visibility:document.hidden?"hidden":"visible"});
   if(current.state==="ACTIVE"){debugLog("info","gemini:ready",{elapsedMs:Date.now()-started});return current;}
   if(current.state==="FAILED"){
    const detail=current.error?.message||current.error?.details||"Gemini dosyayı işleyemedi.";
    debugLog("error","gemini:failed",current);
    throw new Error("Gemini video dosyasını işleyemedi: "+detail);
   }
   const preparingMessage=lang==="tr"?"Yapay zekâ videonu analiz için hazırlıyor...":"Preparing your video for AI analysis...";
   $("#analyzeButton").textContent=preparingMessage;$("#momentsStatus").textContent=preparingMessage;$("#momentsStatus").hidden=false;
   await waitForAnalysisPoll(attempt<10?1500:attempt<30?2500:4000);
  }
  throw new Error("Gemini videoyu hazırlamak için bekledi ancak işlem tamamlanmadı. Biraz sonra tekrar deneyebilirsin.");
 }
 async function startVideoAnalysis(file,pendingRecord=null){
  if(analysisBusy||analysisReady)return;
  if(!Number.isFinite(selectedVideoDuration)){notify(t("durationChecking"));return;}
  if(selectedVideoDuration>60*60){notify(t("durationTooLong"));$("#setupNote").textContent=t("durationTooLong");return;}
  if(!currentAuthUser){notify(t("chatLogin"));openAuth("login");$("#setupNote").textContent=t("chatLogin");$("#analyzeButton").textContent=t("analyze");return;}
  if(!personalitySelectionConfirmed){$(".chat-card")?.scrollIntoView({behavior:"smooth",block:"center"});$("#coachPersonalitySwitch")?.classList.add("needs-selection");notify(t("personalityRequired"));return;}
  let analysisLogId=pendingRecord?.analysisLogId||null;
  const analysisStarted=Date.now();activeAnalysisIdempotencyKey=pendingRecord?.idempotencyKey||crypto.randomUUID();const resumeSaved=await savePendingAnalysis(file,activeAnalysisIdempotencyKey,analysisMode,pendingRecord?.frameEngineVersion===2?pendingRecord.frames:null,analysisLogId);if(!resumeSaved)notify(lang==="tr"?"Video bu cihazın tarayıcı depolamasına kaydedilemedi. Analiz devam eder ancak sayfa yenilenirse kaldığı yerden devam edemeyebilir.":"The video could not be saved in this browser's local storage. Analysis will continue, but may not resume after a page reload.");debugLog("info","analysis:start",{fileName:file.name,fileSizeBytes:file.size,userId:currentAuthUser?.id||null,resuming:!!pendingRecord});
  const writeAnalysisLog=async(status,errorMessage="")=>{try{if(!supabaseClient)return;const {data,error}=await supabaseClient.functions.invoke("analysis-log",{body:{status,log_id:analysisLogId,file_name:String(file.name||"").slice(0,255),file_size_bytes:file.size,video_duration_seconds:Number(selectedVideoDuration)||null,duration_seconds:Math.round((Date.now()-analysisStarted)/1000),error_message:errorMessage?String(errorMessage).slice(0,1000):null,details:{mime_type:file.type||null}}});if(error)throw error;if(data?.id)analysisLogId=data.id;}catch(logError){debugLog("warn","analysis-log:error",{message:logError?.message||String(logError)});}};
  analysisBusy=true;analysisInferenceStarted=false;activeAnalysisController=new AbortController();await writeAnalysisLog("processing");if(analysisLogId)await savePendingAnalysis(file,activeAnalysisIdempotencyKey,analysisMode,pendingRecord?.frameEngineVersion===2?pendingRecord.frames:null,analysisLogId);$("#analysisModeWrap").hidden=true;$("#videoPreview").pause();syncVideoControls();beginUploadTimeline();$("#momentsStatus").hidden=true;$("#analyzeButton").disabled=true;$("#analyzeButton").textContent=t("analysisStarting");$("#setupNote").textContent=t("analysisDurationNote");$("#setupNote").hidden=true;$("#analyzeButton").classList.add("is-loading");
  const cancelButton=document.createElement("button");cancelButton.id="cancelAnalysisButton";cancelButton.type="button";cancelButton.className="remove-file";cancelButton.style.marginTop="10px";cancelButton.textContent=lang==="tr"?"Analizi iptal et":"Cancel analysis";$("#analyzeButton").insertAdjacentElement("afterend",cancelButton);cancelButton.onclick=()=>{activeAnalysisController?.abort();cancelButton.disabled=true;cancelButton.textContent=lang==="tr"?"İptal ediliyor...":"Cancelling...";};
  try{
   const result=await uploadAndAnalyzeVideoSegments(file,pendingRecord);if(activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
   if(!result?.analysis)throw new Error("Gemini analiz sonucu döndürmedi.");
   const povMode=result.analysis.spectator?.mode||"unknown";
   debugLog("info","analysis:done",{elapsedMs:Date.now()-analysisStarted,spectatorMode:povMode,mistakeCount:result.analysis.mistakes?.length||0,combatCount:result.analysis.combatEncounters?.length||0,roundCount:result.analysis.rounds?.length||0,coachMessageLength:String(result.analysis.coachMessage||"").length,limitations:result.analysis.limitations||null});
   try{localStorage.setItem("vantage_completed_analysis_"+currentAuthUser.id,activeAnalysisIdempotencyKey);}catch{}
   await deletePendingAnalysis();latestAnalysisResult=result.analysis;analysisContext=JSON.stringify(latestAnalysisResult);
   renderAnalysis(latestAnalysisResult);analysisReady=true;
   const generatedTitle=String(result.analysis.title||"").replace(/[\r\n]+/g," ").replace(/\s+/g," ").replace(/[<>]/g,"").trim().slice(0,48);
   currentVideoChatId=createChatSession(generatedTitle||(lang==="tr"?"Maç İncelemesi":"Match Review"));
   const analysedSession=chatSessions.find(item=>item.id===currentVideoChatId);if(analysedSession){analysedSession.analysis=latestAnalysisResult;analysedSession.videoName=file.name;saveChatSessions();}
   if(file.size<=450*1024*1024){try{await saveVideoArchive(currentVideoChatId,file,result.analysis);}catch(storageError){debugLog("warn","local-save:error",{message:storageError?.message||String(storageError)});notify(lang==="tr"?"Analiz kaydedildi ancak video cihazına kaydedilemedi.":"Analysis saved, but the video could not be stored on this device.");}}else{debugLog("warn","local-save:large-file",{sizeMB:Number((file.size/1048576).toFixed(2))});notify(t("largeVideoArchiveSkipped"));}
   const coachMessage=String(result.analysis.coachMessage||"").trim()||buildCoachOpening(result.analysis);
   addChatMessage("model",coachMessage,true,true,true);
   renderChatHistory();setChatEnabled(true);
   $("#setupNote").hidden=true;$("#analyzeButton").textContent=t("analysisDone");
   await writeAnalysisLog("success");
  }catch(error){
   const wasCancelled=error?.name==="AbortError"||activeAnalysisController?.signal.aborted;
   debugLog(wasCancelled?"warn":"error",wasCancelled?"Video analizi iptal edildi":"Video analiz süreci başarısız",{elapsedMs:Date.now()-analysisStarted,failureType:getCapacityFailureType(error),...describeError(error)});
   const failureType=getCapacityFailureType(error);
   await writeAnalysisLog("failed",error?.message||"Analysis failed");
   const message=wasCancelled?(lang==="tr"?"Analiz iptal edildi. Yüklenmiş geçici dosyalar sağlayıcı tarafında bir süre kalabilir.":"Analysis cancelled. Uploaded temporary files may remain temporarily."):failureType==="memory"?t("memoryError"):failureType==="capacity"||failureType==="storage"?t("capacityError"):String(error.message||t("analysisFailed"));
   $("#setupNote").textContent=message;$("#setupNote").hidden=false;$("#analyzeButton").textContent=t("analyze");notify(message);
  }finally{analysisBusy=false;analysisInferenceStarted=false;activeAnalysisController=null;activeAnalysisIdempotencyKey=null;if(!analysisReady)$("#analysisModeWrap").hidden=false;syncVideoControls();$("#cancelAnalysisButton")?.remove();$("#momentsStatus").hidden=true;$("#analyzeButton").disabled=analysisReady;$("#analyzeButton").classList.remove("is-loading");if(!analysisReady)$("#analyzeButton").textContent=t("analyze");}
 }
 function renderAnalysis(result){
  const box=$("#analysisResults");box.hidden=true;box.replaceChildren();
  const track=$("#timelineTrack");track.classList.remove("is-uploading");track.replaceChildren();
  const events=[];
  (Array.isArray(result.combatEncounters)?result.combatEncounters:[]).forEach((event,index)=>events.push({sec:Number(event.timestampSeconds)||0,startSec:Number(event.startSeconds),endSec:Number(event.endSeconds),title:event.title||("Çatışma "+(index+1)),importance:event.importance,kind:"combat",roundNumber:event.roundNumber??event.round}));
  (Array.isArray(result.mistakes)?result.mistakes:[]).forEach((event,index)=>events.push({sec:Number(event.timestampSeconds)||0,startSec:Number(event.startSeconds),endSec:Number(event.endSeconds),title:event.title||("Hata "+(index+1)),importance:event.importance,kind:"mistake",roundNumber:event.roundNumber??event.round}));
  (Array.isArray(result.rounds)?result.rounds:[]).forEach(round=>events.push({sec:Number(round.startSeconds)||0,startSec:Number(round.startSeconds),endSec:Number(round.endSeconds),title:"Round "+round.number,importance:"low",kind:"round",roundNumber:round.number}));
  const duration=Math.max(1,$("#videoPreview").duration||1);
  const placed=[];
  const priority=event=>event.kind==="mistake"?4:event.kind==="combat"?3:1;
  // Keep every independently reported event visible. The lane allocator below prevents overlap without merging nearby mistakes.
  events.filter(event=>Number.isFinite(event.sec)&&event.sec>=0).sort((a,b)=>a.sec-b.sec).forEach((event)=>{
   if(!Number.isFinite(event.sec)||event.sec<0)return;
   const fallbackSpan=Math.max(3,Math.min(7,duration*0.018));
   const rawStart=Number.isFinite(event.startSec)?event.startSec:event.sec-fallbackSpan/2,rawEnd=Number.isFinite(event.endSec)?event.endSec:event.sec+fallbackSpan/2;
   const start=Math.max(0,Math.min(duration,Math.min(rawStart,rawEnd))),end=Math.max(start+0.5,Math.min(duration,Math.max(rawStart,rawEnd)));
   let lane=0;while(placed.some(item=>item.lane===lane&&start<item.end+0.12&&end>item.start-0.12))lane++;
   placed.push({start,end,lane});
   const importance=String(event.importance||"").toLowerCase();
   const level=({critical:4,urgent:4,high:3,major:3,medium:2,moderate:2,low:1,minor:1})[importance]|| (event.kind==="mistake"?3:event.kind==="combat"?2:1);
   const range=document.createElement("button");range.type="button";range.className="timeline-range importance-"+level;
   const left=Math.max(0,Math.min(100,start/duration*100)),width=Math.max(1.8,Math.min(100-left,(end-start)/duration*100));
   range.style.left=left+"%";range.style.width=width+"%";range.style.top=(2+lane*9)+"px";range.style.transform="none";
    if(Number.isFinite(Number(event.roundNumber)))range.dataset.roundNumber=String(event.roundNumber);
   const timeRange=formatClock(start)+" – "+formatClock(end),eventLabel=event.title;range.title=timeRange+" — "+eventLabel;range.setAttribute("aria-label",timeRange+" — "+eventLabel);
   const rangeLabel=document.createElement("span");rangeLabel.className="timeline-range-label";rangeLabel.textContent=event.title;range.append(rangeLabel);
   range.addEventListener("click",()=>{activeTimelineEnd=end;seekVideoTo(start);if(Number.isFinite(Number(event.roundNumber)))focusCoachRound(event.roundNumber);$("#videoPreview").play().catch(()=>{});});track.append(range);
  });
  track.style.height=Math.max(14,placed.reduce((max,item)=>Math.max(max,item.lane+1),1)*9+3)+"px";
  if(!events.length){track.innerHTML="<span class='timeline-empty'>"+t("noPins")+"</span>";}
 }
 function buildCoachOpening(result){
  const lines=[];
  if(result.summary)lines.push(result.summary);
  const fights=Array.isArray(result.combatEncounters)?result.combatEncounters:[];
  if(fights.length){lines.push(lang==="tr"?"**Çatışma incelemesi**":"**Combat review**");fights.slice(0,8).forEach((fight,index)=>lines.push((index+1)+". **"+(fight.title||"Çatışma")+"** ("+formatClock(fight.timestampSeconds)+"): "+[fight.outcome,fight.observation,fight.improvement].filter(Boolean).join(" "))); }
  const mistakes=Array.isArray(result.mistakes)?result.mistakes:[];
  if(mistakes.length){lines.push(lang==="tr"?"**Öncelikli geliştirme noktaları**":"**Priority improvements**");mistakes.slice(0,3).forEach((mistake,index)=>lines.push((index+1)+". **"+(mistake.title||"Hata")+"**: "+[mistake.observation,mistake.correction].filter(Boolean).join(" ")));}
  if(result.limitations)lines.push((lang==="tr"?"**Not:** ":"**Note:** ")+result.limitations);
  return lines.join("\n\n")||(lang==="tr"?"Videonu genel oyun alışkanlıkların üzerinden değerlendirelim. Özellikle nişangâh yüksekliğini, açı kontrolünü, çatışmaya giriş şeklini ve pozisyon almanı geliştirmeye odaklan.":"Let’s review your overall gameplay habits, focusing on crosshair placement, angle clearing, fight initiation and positioning.");
 }
  function setChatEnabled(enabled){
  const ready=!!enabled&&!!currentAuthUser&&!!activeChatId&&!pendingChatIds.has(activeChatId);
  $("#chatInput").disabled=!ready;$("#chatForm button").disabled=!ready;
  $("#chatInput").placeholder=ready?t("chatPlaceholder"):t("chatLocked");
  const status=$(".chat-status");if(status){status.querySelector(".status-dot").classList.toggle("muted",!ready);status.querySelector("[data-i18n='notConnected']").textContent=ready?(lang==="tr"?"Gemini çevrimiçi":"Gemini online"):(lang==="tr"?"Analiz bekleniyor":"Waiting for analysis");}
 }
 input.addEventListener("change",event=>{
  const file=event.currentTarget.files&&event.currentTarget.files[0];
  if(!file)return;
  try{choose(file)}catch(error){
   console.error("VANTAGE file selection error:",error);
   notify(lang==="tr"?"Video seçilirken hata oluştu: "+(error.message||"Bilinmeyen hata"):"Could not select video: "+(error.message||"Unknown error"));
  }
 });
 input.addEventListener("cancel",()=>{if(!input.files?.length)$("#setupNote").textContent=t("setupNote")});

 ["dragenter","dragover"].forEach(type=>zone.addEventListener(type,e=>{e.preventDefault();zone.classList.add("dragover")}));
 ["dragleave","drop"].forEach(type=>zone.addEventListener(type,e=>{e.preventDefault();zone.classList.remove("dragover")}));
 zone.addEventListener("drop",e=>choose(e.dataTransfer.files[0]));
 $("#removeFile").addEventListener("click",()=>{
  input.value="";$("#fileRow").hidden=true;$("#uploadTitle").textContent=t("chooseVideo");$("#uploadSubtitle").innerHTML=t("dropVideo");
  $("#analyzeButton").disabled=true;$("#analyzeButton").textContent=t("analyze");$("#setupNote").textContent=t("setupNote");$("#setupNote").hidden=true;$("#reviewCard").hidden=true;$("#videoPreview").pause();$("#videoPreview").removeAttribute("src");syncVideoControls();$("#analysisResults").hidden=true;$("#timelineTrack").innerHTML="<span class=\"timeline-empty\">"+t("noPins")+"</span>";analysisContext="";analysisReady=false;latestAnalysisResult=null;currentVideoChatId=null;setChatEnabled(false);
  if(url)URL.revokeObjectURL(url);url=null;geminiVideoFile=null;
 });
 $("#analyzeButton").addEventListener("click",openAnalysisModeModal);
 let chatSessions=[];let activeChatId=null;const pendingChatIds=new Set();let currentVideoChatId=null;

 const VIDEO_DB_NAME="vantage-local-videos",VIDEO_DB_VERSION=4,VIDEO_STORE="archives",PENDING_STORE="pending-analysis";
 function openVideoDb(){
  return new Promise((resolve,reject)=>{
   if(!("indexedDB" in window)){reject(new Error("Bu tarayıcı yerel video depolamasını desteklemiyor."));return;}
   const request=indexedDB.open(VIDEO_DB_NAME,VIDEO_DB_VERSION);
   request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains(VIDEO_STORE))db.createObjectStore(VIDEO_STORE,{keyPath:"id"});if(!db.objectStoreNames.contains(PENDING_STORE))db.createObjectStore(PENDING_STORE,{keyPath:"id"});if(db.objectStoreNames.contains("analysis-cache"))db.deleteObjectStore("analysis-cache");};
   request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error||new Error("Yerel video deposu açılamadı."));
  });
 }
 const PENDING_ANALYSIS_RETENTION_MS=24*60*60*1000;
 async function savePendingAnalysis(file,key,mode,frames=null,analysisLogId=null){
  if(!currentAuthUser||!file)return false;
  let db;
  try{db=await openVideoDb();const id=currentAuthUser.id,now=Date.now();await new Promise((resolve,reject)=>{const tx=db.transaction(PENDING_STORE,"readwrite"),store=tx.objectStore(PENDING_STORE),get=store.get(id);get.onsuccess=()=>{const previous=get.result||{};store.put({id,userId:id,fileBlob:file,fileName:file.name,mimeType:file.type||"video/mp4",fileSize:file.size,idempotencyKey:key,analysisMode:mode,videoDurationSeconds:selectedVideoDuration,frames:frames||null,frameEngineVersion:4,analysisLogId:analysisLogId||previous.analysisLogId||null,createdAt:previous.createdAt||now,updatedAt:now,expiresAt:now+PENDING_ANALYSIS_RETENTION_MS});};tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||new Error("Local resume save failed"));tx.onabort=()=>reject(tx.error||new Error("Local resume save aborted"));});return true;}catch(error){debugLog("warn","resume:save-error",{message:error?.message||String(error),fileSizeBytes:file.size,storage:"user-device-indexeddb"});return false;}finally{db?.close();}
 }
async function savePendingVRFAnalysis(bundle,selectedPlayerId,key,analysisLogId=null){
  if(!currentAuthUser||!bundle||!key)return false;
  let db;
  try{
   db=await openVideoDb();const id=currentAuthUser.id,now=Date.now();
   await new Promise((resolve,reject)=>{
    const tx=db.transaction(PENDING_STORE,"readwrite"),store=tx.objectStore(PENDING_STORE),get=store.get(id);
    get.onsuccess=()=>{
     const previous=get.result||{};
     store.put({id,userId:id,kind:"vrf",vrfBundle:bundle,selectedPlayerId:Number(selectedPlayerId),idempotencyKey:key,analysisMode:"vrf",analysisLogId:analysisLogId||previous.analysisLogId||null,createdAt:previous.createdAt||now,updatedAt:now,expiresAt:now+PENDING_ANALYSIS_RETENTION_MS});
    };
    tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||new Error("VRF resume save failed"));tx.onabort=()=>reject(tx.error||new Error("VRF resume save aborted"));
   });
   return true;
  }catch(error){debugLog("warn","vrf-resume:save-error",{message:error?.message||String(error)});return false;}
  finally{db?.close();}
 }
  async function getPendingAnalysis(userId){
  let db;
  try{db=await openVideoDb();const record=await new Promise((resolve,reject)=>{const request=db.transaction(PENDING_STORE,"readonly").objectStore(PENDING_STORE).get(userId);request.onsuccess=()=>resolve(request.result||null);request.onerror=()=>reject(request.error);});if(!record||record.userId!==userId)return null;const savedAt=Number(record.updatedAt||record.createdAt||0),expiresAt=Number(record.expiresAt)||savedAt+PENDING_ANALYSIS_RETENTION_MS;if(!savedAt||Date.now()>=expiresAt){await new Promise((resolve,reject)=>{const tx=db.transaction(PENDING_STORE,"readwrite");tx.objectStore(PENDING_STORE).delete(userId);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});debugLog("info","resume:expired",{userId,ageMs:savedAt?Date.now()-savedAt:null});return null;}return record;}catch(error){debugLog("warn","resume:read-error",{message:error?.message||String(error)});return null;}finally{db?.close();}
 }
 async function deletePendingAnalysis(userId=currentAuthUser?.id){
  if(!userId)return;try{const db=await openVideoDb();await new Promise((resolve,reject)=>{const tx=db.transaction(PENDING_STORE,"readwrite");tx.objectStore(PENDING_STORE).delete(userId);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});db.close();}catch(error){debugLog("warn","resume:delete-error",{message:error?.message||String(error)});}
 }
 async function askToResumePendingAnalysis(user){
  if(!user?.id||analysisBusy||pendingResumePromptActive)return;
  pendingResumePromptActive=true;
  const pending=await getPendingAnalysis(user.id);
  if(!pending?.idempotencyKey||(!pending.fileBlob&&!(pending.kind==="vrf"&&pending.vrfBundle))){pendingResumePromptActive=false;return;}
  let completedKey=null;try{completedKey=localStorage.getItem("vantage_completed_analysis_"+user.id);}catch{}
  if(completedKey===pending.idempotencyKey){await deletePendingAnalysis(user.id);pendingResumePromptActive=false;return;}
  // Never discard a saved resume record solely because the analysis took a long time.
  // The user must be offered the choice to continue or decline, even after a long restart.
  const pendingAgeMs=Math.max(0,Date.now()-Number(pending.updatedAt||pending.createdAt||Date.now()));
  const resumeModal=$("#resumeAnalysisModal");
  const yesButton=$("#resumeAnalysisYes"),noButton=$("#resumeAnalysisNo");
  if(!resumeModal||!yesButton||!noButton){pendingResumePromptActive=false;debugLog("error","resume:modal-missing");return;}
  resumeModal.hidden=false;
  document.body.classList.add("resume-analysis-open");
  const resume=await new Promise(resolve=>{
   const finish=value=>{
    resumeModal.hidden=true;document.body.classList.remove("resume-analysis-open");
    yesButton.removeEventListener("click",onYes);noButton.removeEventListener("click",onNo);
    resolve(value);
   };
   const onYes=()=>finish(true),onNo=()=>finish(false);
   yesButton.addEventListener("click",onYes);noButton.addEventListener("click",onNo);
   yesButton.focus();
  });
  if(!resume){
   if(pending.analysisLogId){
    try{
     const {error}=await supabaseClient.functions.invoke("analysis-log",{body:{status:"declined",log_id:pending.analysisLogId,duration_seconds:Math.round(pendingAgeMs/1000),error_message:"Kullanıcı yarım kalan analize devam etmeyi seçmedi."}});
     if(error)debugLog("warn","analysis-log:declined-error",{message:error.message});
    }catch(error){debugLog("warn","analysis-log:declined-error",{message:error?.message||String(error)});}
   }
   try{const {error}=await supabaseClient.functions.invoke("ai-coach",{body:{action:"expire-analysis",idempotencyKey:pending.idempotencyKey}});if(error)debugLog("warn","resume:unlock-error",{message:error.message});}catch(error){debugLog("warn","resume:unlock-error",{message:error?.message||String(error)});}
   await deletePendingAnalysis(user.id);pendingResumePromptActive=false;
   debugLog("info","resume:declined");return;
  }
  if(pending.kind==="vrf"&&pending.vrfBundle){
   try{
    document.querySelector('[data-category="vrf"]')?.click();
    if(typeof window.VantageAnalyzeVRF!=="function")throw new Error(lang==="tr"?"VRF analiz bağlantısı hazır değil.":"VRF analysis is not ready.");
    pendingResumePromptActive=false;
    await window.VantageAnalyzeVRF(pending.vrfBundle,pending.selectedPlayerId,{resuming:true,idempotencyKey:pending.idempotencyKey,analysisLogId:pending.analysisLogId});
   }catch(error){pendingResumePromptActive=false;notify((lang==="tr"?"VRF analizi sürdürülemedi: ":"Could not resume VRF analysis: ")+(error?.message||String(error)));}
   return;
  }
  if(url)URL.revokeObjectURL(url);
  choose(pending.fileBlob);analysisMode=pending.analysisMode==="quick"?"quick":"detailed";
  const video=$("#videoPreview");
  if(video.readyState<1)await new Promise(resolve=>{video.addEventListener("loadedmetadata",resolve,{once:true});video.addEventListener("error",resolve,{once:true});});
  selectedVideoDuration=Number.isFinite(video.duration)?video.duration:Number(pending.videoDurationSeconds)||null;
  $("#reviewCard").hidden=false;$("#reviewCard").scrollIntoView({behavior:"smooth",block:"center"});
  pendingResumePromptActive=false;await startVideoAnalysis(pending.fileBlob,pending);
 }
 async function saveVideoArchive(chatId,file,analysis){
  await cleanupExpiredVideoArchives();
  const db=await openVideoDb(),id=currentAuthUser.id+":"+chatId;
  await new Promise((resolve,reject)=>{
   const tx=db.transaction(VIDEO_STORE,"readwrite");
   tx.objectStore(VIDEO_STORE).put({id,userId:currentAuthUser.id,chatId,fileBlob:file,name:file.name,mimeType:file.type||"video/mp4",analysis,savedAt:Date.now()});
   tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||new Error("Video yerel depolamaya kaydedilemedi."));tx.onabort=()=>reject(tx.error||new Error("Video kaydı iptal edildi."));
  });
  db.close();
  const session=chatSessions.find(item=>item.id===chatId);if(session){session.videoArchiveId=id;session.analysis=analysis;saveChatSessions();}
  debugLog("info","local-save:done",{chatId,fileName:file.name,sizeMB:Number((file.size/1048576).toFixed(2)),storage:"IndexedDB"});
 }
 const VIDEO_RETENTION_MS=24*60*60*1000;
 async function cleanupExpiredVideoArchives(){
  let db;
  try{
   db=await openVideoDb();
   const now=Date.now();
   await new Promise((resolve,reject)=>{
    const tx=db.transaction([VIDEO_STORE,PENDING_STORE],"readwrite");
    const archiveStore=tx.objectStore(VIDEO_STORE);
    const pendingStore=tx.objectStore(PENDING_STORE);
    const archiveRequest=archiveStore.getAll();
    const pendingRequest=pendingStore.getAll();
    archiveRequest.onsuccess=()=>{
     for(const record of archiveRequest.result||[]){
      const savedAt=Number(record.savedAt)||0;
      if(!savedAt||now-savedAt>=VIDEO_RETENTION_MS)archiveStore.delete(record.id);
     }
    };
    pendingRequest.onsuccess=()=>{
     for(const record of pendingRequest.result||[]){
      const savedAt=Number(record.updatedAt||record.createdAt)||0;
      const expiresAt=Number(record.expiresAt)||(savedAt+PENDING_ANALYSIS_RETENTION_MS);
      if(!savedAt||now>=expiresAt)pendingStore.delete(record.id);
     }
    };
    archiveRequest.onerror=()=>reject(archiveRequest.error);
    pendingRequest.onerror=()=>reject(pendingRequest.error);
    tx.oncomplete=resolve;
    tx.onerror=()=>reject(tx.error||new Error("Süre dolmuş videolar temizlenemedi."));
    tx.onabort=()=>reject(tx.error||new Error("Yerel video temizliği iptal edildi."));
   });
   debugLog("info","local-cleanup:done",{retentionHours:24,stores:[VIDEO_STORE,PENDING_STORE]});
  }catch(error){
   debugLog("warn","local-cleanup:error",{message:error?.message||String(error)});
  }finally{db?.close();}
 }
 async function getVideoArchive(chatId){
  const db=await openVideoDb(),id=currentAuthUser.id+":"+chatId;
  const record=await new Promise((resolve,reject)=>{
   const request=db.transaction(VIDEO_STORE,"readonly").objectStore(VIDEO_STORE).get(id);
   request.onsuccess=()=>resolve(request.result||null);request.onerror=()=>reject(request.error);
  });
  db.close();return record;
 }
 async function deleteVideoArchive(chatId){
  if(!currentAuthUser)return;
  try{
   const db=await openVideoDb(),id=currentAuthUser.id+":"+chatId;
   await new Promise((resolve,reject)=>{const tx=db.transaction(VIDEO_STORE,"readwrite");tx.objectStore(VIDEO_STORE).delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});
   db.close();
  }catch(error){console.warn("VANTAGE local video cleanup failed",error);}
 }
 async function openArchivedVideo(chatId){
  if(!currentAuthUser)return;
  try{
   const record=await getVideoArchive(chatId);
   if(!record?.fileBlob||!record.analysis){notify(lang==="tr"?"Bu videonun cihazında kayıtlı kopyası bulunamadı.":"The local copy of this video was not found on this device.");return;}
   if(url)URL.revokeObjectURL(url);
   url=URL.createObjectURL(record.fileBlob);
   input.value="";geminiVideoFile=null;
   $("#fileName").textContent=record.name;$("#uploadTitle").textContent=lang==="tr"?"Kayıtlı video":"Saved video";$("#uploadSubtitle").textContent=lang==="tr"?"Bu video bu cihazdan açıldı":"Opened from this device";
   $("#fileRow").hidden=false;$("#analyzeButton").disabled=true;$("#analyzeButton").textContent=t("analysisDone");$("#setupNote").textContent=lang==="tr"?"Kayıtlı analiz yüklendi. Gemini yeniden çalıştırılmadı.":"Saved analysis loaded. Gemini was not called again.";
   $("#reviewCard").hidden=false;$("#videoPreview").src=url;$("#videoPreview").load();
   latestAnalysisResult=record.analysis;analysisContext=JSON.stringify(record.analysis);analysisReady=true;
   activeChatId=chatId;currentVideoChatId=chatId;
   renderAnalysis(record.analysis);
   $("#videoPreview").addEventListener("loadedmetadata",()=>renderAnalysis(record.analysis),{once:true});
   renderChatHistory();renderActiveChat();setChatEnabled(true);
   $("#reviewCard").scrollIntoView({behavior:"smooth",block:"center"});
   debugLog("info","archive:open",{chatId,fileName:record.name});
  }catch(error){
   debugLog("error","archive:error",describeError(error));
   notify(lang==="tr"?"Video cihaz depolamasından açılamadı. Tarayıcı depolama iznini kontrol et.":"Could not open the video from browser storage. Check browser storage permissions.");
  }
 }

 function chatStorageKey(){return currentAuthUser?.id?"vantage_chat_sessions_user_"+currentAuthUser.id:null;}
 function saveChatSessions(){const key=chatStorageKey();if(!key)return;try{localStorage.setItem(key,JSON.stringify(chatSessions.slice(-40)));}catch(error){console.warn("Could not save chat history",error);}}
 function loadChatSessions(){const key=chatStorageKey();chatSessions=[];activeChatId=null;if(!key)return;try{const saved=JSON.parse(localStorage.getItem(key)||"[]");chatSessions=Array.isArray(saved)?saved.filter(x=>x&&typeof x.id==="string"&&Array.isArray(x.messages)).slice(-40):[];}catch{chatSessions=[];}}
 function activeChat(){return chatSessions.find(x=>x.id===activeChatId)||null;}
 const PERSONALITY_STORAGE_KEY="vantage_default_personality_mode";
 let selectedPersonalityMode=(()=>{try{return localStorage.getItem(PERSONALITY_STORAGE_KEY)==="professional"?"professional":"friendly";}catch{return "friendly";}})();
 let personalitySelectionConfirmed=false;
 function setPersonalityMode(mode){
  selectedPersonalityMode=mode==="professional"?"professional":"friendly";
  personalitySelectionConfirmed=true;
  $("#coachPersonalitySwitch")?.classList.remove("needs-selection");
  try{localStorage.setItem(PERSONALITY_STORAGE_KEY,selectedPersonalityMode);}catch{}
  const session=activeChat();
  if(session){session.personalityMode=selectedPersonalityMode;saveChatSessions();}
  if(currentAuthUser&&supabaseClient){
   supabaseClient.auth.updateUser({data:{vantage_personality_mode:selectedPersonalityMode,vantage_personality_setup_done:true}})
    .then(({data,error})=>{if(error)debugLog("warn","chat-preference:save-error",{message:error.message});else if(data?.user)currentAuthUser=data.user;})
    .catch(error=>debugLog("warn","chat-preference:local-error",{message:error?.message||String(error)}));
  }
  renderPersonalityMode();
 }
 function showPersonalitySetupIfNeeded(){
  if(!currentAuthUser||currentAuthUser.user_metadata?.vantage_personality_setup_done)return;
  const overlay=$("#personalitySetupModal");
  if(!overlay||!overlay.hidden)return;
  overlay.hidden=false;document.body.classList.add("personality-setup-open");
 }
 async function chooseInitialPersonality(mode){
  if(!currentAuthUser||!supabaseClient)return;
  const selected=mode==="professional"?"professional":"friendly";
  document.querySelectorAll("[data-personality-setup]").forEach(button=>button.disabled=true);
  const {data,error}=await supabaseClient.auth.updateUser({data:{
   vantage_personality_setup_done:true,
   vantage_personality_mode:selected
  }});
  if(error){
   document.querySelectorAll("[data-personality-setup]").forEach(button=>button.disabled=false);
   notify(lang==="tr"?"Tercih kaydedilemedi. Tekrar dene.":"Could not save your preference. Please try again.");
   debugLog("error","chat-preference:init-error",{message:error.message});
   return;
  }
  currentAuthUser=data.user||currentAuthUser;
  selectedPersonalityMode=selected;
  personalitySelectionConfirmed=true;
  $("#coachPersonalitySwitch")?.classList.remove("needs-selection");
  try{localStorage.setItem(PERSONALITY_STORAGE_KEY,selected);}catch{}
  const session=activeChat();if(session){session.personalityMode=selected;saveChatSessions();}
  $("#personalitySetupModal").hidden=true;document.body.classList.remove("personality-setup-open");
  document.querySelectorAll("[data-personality-setup]").forEach(button=>button.disabled=false);
  renderPersonalityMode();
 }
 function renderPersonalityMode(){
  const session=activeChat(),mode=session?(session.personalityMode==="professional"?"professional":"friendly"):selectedPersonalityMode;
  document.querySelectorAll("[data-personality]").forEach(button=>{const active=button.dataset.personality===mode;button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active));button.disabled=!!session&&pendingChatIds.has(session.id);});
 }
 function createChatSession(title){
  if(!currentAuthUser)return null;
  const id="chat-"+Date.now()+"-"+Math.random().toString(36).slice(2,8);
  chatSessions.push({id,title:(title||"Yeni sohbet").slice(0,90),videoName:String(title||"").replace(/^(Maç analizi|Match review)\s*[·-]\s*/,""),createdAt:new Date().toISOString(),messages:[],analysis:null,personalityMode:selectedPersonalityMode});
  activeChatId=id;saveChatSessions();renderChatHistory();renderActiveChat();return id;
 }
 async function activateChatSession(id){
  const session=chatSessions.find(item=>item.id===id);if(!session)return;
  activeChatId=id;currentVideoChatId=id;geminiVideoFile=null;
  selectedPersonalityMode=session.personalityMode==="professional"?"professional":"friendly";
  try{localStorage.setItem(PERSONALITY_STORAGE_KEY,selectedPersonalityMode);}catch{}
  latestAnalysisResult=session.analysis&&typeof session.analysis==="object"?session.analysis:{};
  analysisReady=!!session.analysis;
  renderChatHistory();renderActiveChat();setChatEnabled(true);
  if(!session.analysis){
   try{
    const archive=await getVideoArchive(id);
    if(archive?.analysis){
     session.analysis=archive.analysis;session.videoName=session.videoName||archive.name||"";
     latestAnalysisResult=archive.analysis;analysisReady=true;saveChatSessions();
     debugLog("info","chat-context:restored",{chatId:id});
    }else debugLog("info","chat-context:no-video",{chatId:id});
   }catch(error){debugLog("warn","chat-context:archive-error",{chatId:id,message:error?.message||String(error)});}
  }
  setChatEnabled(true);
 }
 function deleteChatSession(id){
  const session=chatSessions.find(x=>x.id===id);if(!session)return;
  chatSessions=chatSessions.filter(x=>x.id!==id);
  deleteVideoArchive(id);
  if(currentVideoChatId===id)currentVideoChatId=null;
  if(activeChatId===id)activeChatId=chatSessions.length?chatSessions[chatSessions.length-1].id:null;
  saveChatSessions();renderChatHistory();renderActiveChat();
  setChatEnabled(!!activeChatId);
 }
 function renderMarkdown(source){
  const decodeEntities=value=>{const node=document.createElement("textarea");node.innerHTML=String(value??"");return node.value;};
  const normalize=value=>{let text=String(value??"");text=text.replace(/<\/?(?:strong|b|em|i|code|p|br|div|span|ul|ol|li|h[1-6])\b[^>]*>/gi,tag=>/^<br\b/i.test(tag)?"\n":"");return decodeEntities(text);};
  const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  let out=esc(normalize(source));
  out=out.replace(/```([\s\S]*?)```/g,"<pre><code>$1</code></pre>");
  out=out.replace(/^### (.+)$/gm,"<h5>$1</h5>").replace(/^## (.+)$/gm,"<h4>$1</h4>").replace(/^# (.+)$/gm,"<h3>$1</h3>");
  out=out.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>").replace(/`([^`]+)`/g,"<code>$1</code>");
  out=out.replace(/^&gt; (.+)$/gm,"<blockquote>$1</blockquote>");
  out=out.replace(/(?:^|\n)([-*] .+(?:\n[-*] .+)*)/g,m=>"<ul>"+m.trim().split("\n").map(x=>"<li>"+x.replace(/^[-*] /,"")+"</li>").join("")+"</ul>");
  out=out.replace(/(?:^|\n)(\d+\. .+(?:\n\d+\. .+)*)/g,m=>"<ol>"+m.trim().split("\n").map(x=>"<li>"+x.replace(/^\d+\. /,"")+"</li>").join("")+"</ol>");
  return out.replace(/\n/g,"<br>");
 }
 async function animateCoachText(element,message){
  const fullText=String(message||"");
  const chatBox=$("#chatMessages");
  element.classList.add("is-typing");
  element.innerHTML=renderMarkdown(fullText);
   linkVrfTimeRanges(element,activeChat());
  const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
  const nodes=[];let node;
  while((node=walker.nextNode())){if(node.nodeValue)nodes.push({node,text:node.nodeValue});}
  nodes.forEach(item=>item.node.nodeValue="");
  let nodeIndex=0,offset=0;
  while(nodeIndex<nodes.length){
   if(!element.isConnected)break;
   const item=nodes[nodeIndex];
   if(offset>=item.text.length){nodeIndex++;offset=0;continue;}
   const take=Math.min(3,item.text.length-offset);
   item.node.nodeValue+=item.text.slice(offset,offset+take);
   offset+=take;
   element.querySelectorAll("li").forEach(li=>li.classList.toggle("has-typed-content",!!li.textContent.trim()));
   const last=item.text[offset-1]||"";
   const delay=/[.!?…]/.test(last)?105:/[,;:]/.test(last)?55:12;
   if(chatBox&&chatBox.scrollHeight-chatBox.scrollTop-chatBox.clientHeight<100)chatBox.scrollTop=chatBox.scrollHeight;
   await new Promise(resolve=>setTimeout(resolve,delay));
  }
  element.querySelectorAll("li").forEach(li=>li.classList.add("has-typed-content"));
  element.classList.remove("is-typing");
 }
 function linkVrfTimeRanges(content,session,contextRoundNumber=null){
  const analysis=session?.analysis;
  if(!analysis?.vrfReplay||!Array.isArray(analysis.rounds)){linkCoachTimeReferences(content,session);return;}
  const walker=document.createTreeWalker(content,NodeFilter.SHOW_TEXT,{acceptNode(node){
    const parent=node.parentElement;
    return parent&&!parent.closest("code,pre,a,button")?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
  }});
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  // Supports explicit "Round 4 · 00:59", plain timestamps inside a round panel,
  // and ranges. A single timestamp seeks a short 2-second preview window.
  const pattern=/\\b(?:(?:R|Round|Raunt)\\s*(\\d+)\\s*[·:]\\s*)?(\\d{1,2}:\\d{2}(?:[.,]\\d+)?)(?:\\s*(?:–|—|-)\\s*(\\d{1,2}:\\d{2}(?:[.,]\\d+)?))?/gi;
  const toSeconds=value=>{const normalized=String(value).replace(",",".");const parts=normalized.split(":");return parts.length===2?Number(parts[0])*60+Number(parts[1]):Number(normalized);};
  for(const node of nodes){
    const value=node.nodeValue||"";pattern.lastIndex=0;let match,last=0,found=false;
    const fragment=document.createDocumentFragment();
    while((match=pattern.exec(value))){
      const roundNumber=Number(match[1]||contextRoundNumber||0);
      const round=analysis.rounds.find(item=>Number(item.number)===roundNumber);
      if(!round)continue;
      const startSeconds=toSeconds(match[2]);
      const endSeconds=match[3]?toSeconds(match[3]):startSeconds+2;
      if(!Number.isFinite(startSeconds)||startSeconds<0||!Number.isFinite(endSeconds)||endSeconds<=startSeconds)continue;
      const roundStart=Number(round.startSeconds),roundEnd=Number(round.endSeconds);
      const roundDuration=Number.isFinite(roundStart)&&Number.isFinite(roundEnd)?Math.max(0,roundEnd-roundStart):0;
      if(roundDuration>0&&(startSeconds>roundDuration+1||endSeconds>roundDuration+2))continue;
      found=true;
      if(match.index>last)fragment.append(document.createTextNode(value.slice(last,match.index)));
      const button=document.createElement("button");button.type="button";button.className="vrf-time-range-link";
      button.textContent=match[0];
      button.dataset.roundNumber=String(roundNumber);
      button.dataset.roundSeconds=String(startSeconds);
      button.title=lang==="tr"?"Raunt "+roundNumber+" · "+formatClock(startSeconds)+" saniyesine git":"Jump to Round "+roundNumber+" at "+formatClock(startSeconds);
      button.setAttribute("aria-label",button.title);
      button.addEventListener("click",()=>{
        if(typeof window.VantageSeekVRFRange!=="function"){
          console.error("[VANTAGE VRF] Time navigation is unavailable.");
          return;
        }
        focusCoachRound(roundNumber);
        window.VantageSeekVRFRange(roundNumber,startSeconds,endSeconds,analysis.mapName||"",Number(analysis.roundCount)||analysis.rounds.length);
      });
      fragment.append(button);last=pattern.lastIndex;
    }
    if(found){if(last<value.length)fragment.append(document.createTextNode(value.slice(last)));node.parentNode?.replaceChild(fragment,node);}
  }
}
function focusCoachRound(roundNumber){
  if(!Number.isFinite(Number(roundNumber)))return;
  const track=$("#timelineTrack");if(!track)return;
  track.querySelectorAll(".timeline-range.is-current-round").forEach(node=>node.classList.remove("is-current-round"));
  const marker=[...track.querySelectorAll(".timeline-range[data-round-number]")].find(node=>Number(node.dataset.roundNumber)===Number(roundNumber));
  if(marker){marker.classList.add("is-current-round");marker.scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"});}
 }
 function linkCoachTimeReferences(content,session){
  const analysis=session?.analysis;
  if(!analysis||analysis.vrfReplay)return;
  const rounds=Array.isArray(analysis.rounds)?analysis.rounds:[];
  const toSeconds=value=>{const normalized=String(value||"").replace(",",".");const parts=normalized.split(":");return parts.length===2?Number(parts[0])*60+Number(parts[1]):Number(normalized);};
  const walker=document.createTreeWalker(content,NodeFilter.SHOW_TEXT,{acceptNode(node){
   const parent=node.parentElement;
   return parent&&!parent.closest("code,pre,a,button")?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
  }});
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  const pattern=/\b(?:(?:Round|Raunt)\s*(\d+)\s*[·:]\s*)?(\d{1,2}:\d{2}(?:[.,]\d+)?)(?:\s*(?:–|—|-)\s*(\d{1,2}:\d{2}(?:[.,]\d+)?))?/gi;
  for(const node of nodes){
   const value=node.nodeValue||"";pattern.lastIndex=0;let match,last=0,found=false;
   const fragment=document.createDocumentFragment();
   while((match=pattern.exec(value))){
    const explicitRound=match[1]?rounds.find(item=>Number(item.number)===Number(match[1])):null;
    const relativeStart=toSeconds(match[2]),relativeEnd=match[3]?toSeconds(match[3]):relativeStart+2;
    if(!Number.isFinite(relativeStart)||relativeStart<0||!Number.isFinite(relativeEnd)||relativeEnd<relativeStart)continue;
    let targetStart=relativeStart,targetEnd=relativeEnd,round=explicitRound;
    if(explicitRound){
     const roundStart=Number(explicitRound.startSeconds),roundEnd=Number(explicitRound.endSeconds);
     const roundDuration=Number.isFinite(roundStart)&&Number.isFinite(roundEnd)?Math.max(0,roundEnd-roundStart):0;
     const isRoundRelative=roundDuration>0&&relativeStart<=roundDuration+0.5&&relativeEnd<=roundDuration+1;
     if(isRoundRelative){targetStart=roundStart+relativeStart;targetEnd=roundStart+relativeEnd;}
    }else{
     round=rounds.find(item=>Number.isFinite(Number(item.startSeconds))&&Number.isFinite(Number(item.endSeconds))&&targetStart>=Number(item.startSeconds)&&targetStart<=Number(item.endSeconds));
    }
    if(match.index>last)fragment.append(document.createTextNode(value.slice(last,match.index)));
    const button=document.createElement("button");button.type="button";button.className="coach-time-link";button.textContent=match[0];
    const roundLabel=round?.number?((lang==="tr"?"Raunt ":"Round ")+round.number+" · "):"";
    button.title=lang==="tr"?"Videoda "+roundLabel+formatClock(targetStart)+" anına git":"Jump to "+roundLabel+formatClock(targetStart);
    button.addEventListener("click",()=>{
     const video=$("#videoPreview");
     if(!video||!Number.isFinite(Number(video.duration))||Number(video.duration)<=0)return;
     activeTimelineEnd=match[3]?Math.min(Number(video.duration),targetEnd):null;
     seekVideoTo(targetStart);
     if(round?.number)focusCoachRound(round.number);
     video.play().catch(()=>{});
    });
    fragment.append(button);last=pattern.lastIndex;found=true;
   }
   if(found){if(last<value.length)fragment.append(document.createTextNode(value.slice(last)));node.parentNode?.replaceChild(fragment,node);}
  }
 }
 function renderVrfRoundReport(content,session){
  const analysis=session?.analysis;
  if(!analysis?.vrfReplay||!Array.isArray(analysis.vrfRoundReports))return false;
  const intro=document.createElement("p");
  intro.className="vrf-report-intro";
  intro.textContent=lang==="tr"?"Round başlığına tıklayarak o round'un hatalarını ve doğru kararlarını inceleyebilirsin.":"Click a round heading to inspect its mistakes and good decisions.";
  content.append(intro);
  const list=document.createElement("div");
  list.className="vrf-round-accordion";
  analysis.vrfRoundReports.forEach((report,index)=>{
   const meta=Array.isArray(analysis.rounds)?analysis.rounds[index]||{}:{};
   const details=document.createElement("details");
   details.className="vrf-round-item";
   const summary=document.createElement("summary");
   summary.className="vrf-round-heading";
   const title=document.createElement("span");
   title.className="vrf-round-title";
   title.textContent="Round "+(meta.number||index+1);
   const result=document.createElement("span");
   result.className="vrf-round-meta";
   const resultParts=[];
   const localizeTeam=value=>{
    const raw=String(value||"").trim(),upper=raw.toUpperCase();
    if(lang==="tr"){
     if(["BLUE","BLU","DEFENDER","DEFENDERS"].includes(upper))return "MAVİ TAKIM";
     if(["RED","ATTACKER","ATTACKERS"].includes(upper))return "KIRMIZI TAKIM";
     if(upper==="ATTACK")return "HÜCUM";
     if(upper==="DEFENSE"||upper==="DEFENCE")return "SAVUNMA";
    }else{
     if(["MAVİ","MAVI","MAVİ TAKIM"].includes(upper))return "BLUE TEAM";
     if(["KIRMIZI","KIRMIZI TAKIM"].includes(upper))return "RED TEAM";
    }
    return raw;
   };
   if(meta.attack)resultParts.push(localizeTeam(meta.attack));
   if(meta.winner)resultParts.push(localizeTeam(meta.winner)+(lang==="tr"?" KAZANDI":" WON"));
   result.textContent=resultParts.join(" · ");
   const chevron=document.createElement("span");
   chevron.className="vrf-round-chevron";
   chevron.setAttribute("aria-hidden","true");
   summary.append(title,result,chevron);
   const panel=document.createElement("div");
   panel.className="vrf-round-content";
   panel.innerHTML=renderMarkdown(String(report||""));
   linkVrfTimeRanges(panel,session,meta.number||index+1);
   details.append(summary,panel);
   list.append(details);
  });
  content.append(list);
  if(analysis.coachMessage){
   const teamSummary=document.createElement("section");
   teamSummary.className="vrf-match-summary";
   const heading=document.createElement("h3");
   heading.textContent=lang==="tr"?"TAKIM ÖZETİ":"TEAM SUMMARY";
   const body=document.createElement("div");
   body.innerHTML=renderMarkdown(String(analysis.coachMessage));
   linkVrfTimeRanges(body,session);
   teamSummary.append(heading,body);
   content.append(teamSummary);
  }
  return true;
}
function addChatMessage(role,message,save=true,showVideoSource=false,animate=false){
  $("#chatMessages").querySelectorAll(".chat-empty").forEach(node=>node.remove());
  const row=document.createElement("div");row.className=role==="user"?"coach-message user-message":"coach-message";
  if(showVideoSource&&role==="model"){const session=activeChat();if(session?.videoName){const source=document.createElement("a");source.className="chat-video-source-link";source.href="#reviewCard";source.textContent=(lang==="tr"?"VİDEO: ":"VIDEO: ")+session.videoName;source.title=lang==="tr"?"Bu sohbetin bağlı olduğu videoya git":"Jump to the video linked to this chat";source.addEventListener("click",event=>{event.preventDefault();openArchivedVideo(session.id);});row.append(source);}}
  const avatar=document.createElement("div");avatar.className="coach-avatar";avatar.textContent=role==="user"?"S":"C";
  const body=document.createElement("div");body.className="message-body";
  const name=document.createElement("strong");name.textContent=role==="user"?(currentAuthUser?.user_metadata?.username||"Sen"):"Vantage AI Coach";
  const content=document.createElement("div");content.className="rich-message";
  const currentSession=activeChat();
  const hasVrfReport=role==="model"&&currentSession?.analysis?.vrfReplay&&Array.isArray(currentSession.analysis.vrfRoundReports);
  if(hasVrfReport)renderVrfRoundReport(content,currentSession);
  else{content.innerHTML=animate?"":renderMarkdown(message);if(!animate)linkVrfTimeRanges(content,currentSession);}
  body.append(name,content);row.append(avatar,body);const chatBox=$("#chatMessages");chatBox.append(row);chatBox.scrollTop=chatBox.scrollHeight;
  if(save){const session=activeChat();if(session){session.messages.push({role,text:message,at:new Date().toISOString()});saveChatSessions();}}
  if(animate)animateCoachText(content,message);
  return content;
 }
 function appendChatTypingIndicator(box=$("#chatMessages")){
  const pending=document.createElement("div");pending.className="chat-typing-indicator";pending.setAttribute("role","status");pending.setAttribute("aria-label",lang==="tr"?"Yanıt hazırlanıyor":"Preparing reply");pending.innerHTML="<span></span><span></span><span></span>";box.append(pending);box.scrollTop=box.scrollHeight;return pending;
 }
 function renderActiveChat(){
  const box=$("#chatMessages");box.replaceChildren();const session=activeChat();renderPersonalityMode();
  if(!session){const empty=document.createElement("div");empty.className="chat-empty";empty.textContent=lang==="tr"?"Bir şey sormak için mesaj yaz.":"Write a message to get started.";box.append(empty);return;}
  if(!session.messages.length){if(session.analysis)return;const empty=document.createElement("div");empty.className="chat-empty";const p=document.createElement("p");p.textContent=lang==="tr"?"Bir şey sormak için mesaj yaz.":"Write a message to get started.";empty.append(p);box.append(empty);return;}
  session.messages.forEach((m,index)=>addChatMessage(m.role,m.text,false,index===0&&m.role==="model"&&!!session.videoName));
  if(pendingChatIds.has(session.id))appendChatTypingIndicator(box);
 }
 function renderChatHistory(){
  const list=$("#chatHistoryList");if(!list)return;list.replaceChildren();
  if(!currentAuthUser){const empty=document.createElement("p");empty.className="history-empty";empty.textContent=lang==="tr"?"Sohbetlerini görmek için giriş yap":"Log in to view your chats";list.append(empty);return;}
  if(!chatSessions.length){const empty=document.createElement("p");empty.className="history-empty";empty.textContent=lang==="tr"?"Henüz sohbet yok":"No chats yet";list.append(empty);return;}
  [...chatSessions].reverse().forEach(session=>{
   const row=document.createElement("div");row.className="history-row";
   const button=document.createElement("button");button.type="button";button.className="history-item"+(session.id===activeChatId?" active":"");button.textContent=session.title||"Sohbet";button.title=button.textContent;button.addEventListener("click",()=>{activateChatSession(session.id);});
   const remove=document.createElement("button");remove.type="button";remove.className="history-delete";remove.classList.add("icon-trash");remove.title=lang==="tr"?"Sohbeti sil":"Delete chat";remove.setAttribute("aria-label",remove.title);remove.addEventListener("click",event=>{event.stopPropagation();deleteChatSession(session.id);});
   row.append(button,remove);list.append(row);
  });
 }
 document.querySelectorAll("[data-personality]").forEach(button=>button.addEventListener("click",()=>setPersonalityMode(button.dataset.personality)));
 document.querySelectorAll("[data-personality-setup]").forEach(button=>button.addEventListener("click",()=>chooseInitialPersonality(button.dataset.personalitySetup)));
 $("#newChatButton").addEventListener("click",()=>{const id=createChatSession(lang==="tr"?"Yeni sohbet":"New chat");if(id){currentVideoChatId=id;latestAnalysisResult=null;analysisReady=false;geminiVideoFile=null;setChatEnabled(true);}});
 renderChatHistory();renderActiveChat();
 cleanupExpiredVideoArchives();
 function resizeChatInput(field=$("#chatInput")){
  if(!field)return;
  const maxHeight=150;
  field.style.setProperty("height","auto","important");
  const contentHeight=field.scrollHeight;
  const nextHeight=Math.min(contentHeight,maxHeight);
  field.style.setProperty("height",nextHeight+"px","important");
  field.style.overflowY=contentHeight>maxHeight?"auto":"hidden";
 }
 const chatInput=$("#chatInput");
 chatInput.addEventListener("keydown",event=>{
  if(event.key==="Enter"&&!event.shiftKey&&!event.isComposing){
   event.preventDefault();
   if(!chatInput.disabled)$("#chatForm").requestSubmit();
  }
 });
 chatInput.addEventListener("input",()=>resizeChatInput(chatInput));
 resizeChatInput(chatInput);
 async function sendCoachMessage(e){
  e.preventDefault();
  const field=$("#chatInput"),message=field.value.trim();
  if(!message){notify(t("chatEmpty"));return;}
  if(!currentAuthUser){notify(t("chatLogin"));openAuth("login");return;}
  let session=activeChat();
  if(!session){const id=createChatSession(lang==="tr"?"Yeni sohbet":"New chat");session=chatSessions.find(item=>item.id===id);}
  if(!session){notify(t("chatError"));return;}
  if(pendingChatIds.has(session.id))return;
  currentVideoChatId=session.id;
  const hasAnalysisTitle=/^(Maç analizi|Match review)\s*[·-]\s*/.test(session.title||"");
  const chatMessages=session.messages.filter((item,index)=>!(index===0&&item.role==="model"&&(!!session.videoName||hasAnalysisTitle)));
  const history=chatMessages.slice(-12).map(m=>({role:m.role==="model"?"model":"user",text:m.text}));
  const isFirstMessage=history.length===0&&!session.analysis&&!session.videoName&&(["Yeni sohbet","New chat","Sohbet"].includes(session.title||"")||hasAnalysisTitle);
  const analysis=session.analysis&&typeof session.analysis==="object"?session.analysis:{};
  const attachedVideoUri=geminiVideoFile?.uri||"";
  const attachedVideoMime=geminiVideoFile?.mimeType||"video/mp4";
  field.value="";resizeChatInput(field);
  session.messages.push({role:"user",text:message,at:new Date().toISOString()});saveChatSessions();
  pendingChatIds.add(session.id);
  renderActiveChat();renderChatHistory();setChatEnabled(true);
  try{
   debugLog("info","chat:request",{chatId:session.id,questionLength:message.length,historyCount:history.length,videoAttached:!!attachedVideoUri});
   const chatStarted=Date.now();
   const result=await callAiCoach({action:"chat",language:lang,analysis,fileUri:attachedVideoUri,mimeType:attachedVideoMime,history,question:message,personalityMode:session.personalityMode==="professional"?"professional":"friendly"},140000);
   const reply=result.text||"";
   if(!reply)throw new Error("Gemini boş yanıt döndürdü.");
   if(isFirstMessage&&typeof result.title==="string"){
    const smartTitle=result.title.replace(/[\r\n]+/g," ").replace(/\s+/g," ").trim().slice(0,48);
    if(smartTitle){session.title=smartTitle;renderChatHistory();}
   }
   debugLog("info","chat:response",{chatId:session.id,elapsedMs:Date.now()-chatStarted,replyLength:reply.length});
   session.messages.push({role:"model",text:reply,at:new Date().toISOString()});saveChatSessions();
   pendingChatIds.delete(session.id);
   if(activeChatId===session.id){renderActiveChat();const last=$("#chatMessages .coach-message:last-child .rich-message");if(last)await animateCoachText(last,reply);}
  }catch(error){
   const errorText=t("chatError")+" "+String(error?.message||"");
   session.messages.push({role:"model",text:errorText,at:new Date().toISOString()});saveChatSessions();
   pendingChatIds.delete(session.id);
   if(activeChatId===session.id)renderActiveChat();
   debugLog("error","chat:error",describeError(error));
  }finally{
   pendingChatIds.delete(session.id);renderChatHistory();setChatEnabled(true);
   if(activeChatId===session.id)field.focus();
  }
 }

 $("#chatForm").addEventListener("submit",sendCoachMessage);
 function setAuthMode(){authMode="login";authKeyValidated=false;$("#authTitle").textContent=lang==="tr"?"Giriş yap":"Sign in";$("#authDescription").textContent=lang==="tr"?"Önce VANTAGE KEY'ini gir.":"Enter your VANTAGE KEY first.";$("#authSubmit").textContent=lang==="tr"?"KEY doğrula":"Verify KEY";$("#authAccessKey").hidden=false;$("#authAccessKey").required=true;$("#authAccessKeyLabel").hidden=false;$("#authUsername").hidden=true;$("#authUsernameLabel").hidden=true;$("#authUsername").required=false;}
 function resetPendingAccess(){pendingAccessKey="";pendingKeyUsed=false;pendingKeyUsername="";authKeyValidated=false;const setupInput=$("#usernameSetupInput");if(setupInput)setupInput.readOnly=false;}
 function openAuth(){closeUsernameSetup();resetPendingAccess();setAuthMode();const message=$("#authMessage");if(message){message.textContent="";message.style.color="";}modal.hidden=false;document.body.classList.add("modal-open");$("#authAccessKey").focus()}
 function closeAuth(){modal.hidden=true;$("#authAccessKey").value="";resetPendingAccess();if($("#usernameSetupModal").hidden)document.body.classList.remove("modal-open");}
 function closeUsernameSetup(){const setup=$("#usernameSetupModal");if(setup)setup.hidden=true;resetPendingAccess();if(modal.hidden)document.body.classList.remove("modal-open");}
 function showUsernameSetupMessage(message,isError=false){const el=$("#usernameSetupMessage");el.textContent=message;el.style.color=isError?"#ff7777":"";}
 function setUsernameSetupBusy(busy){authBusy=busy;const button=$("#usernameSetupSubmit");button.disabled=busy;button.textContent=busy?(lang==="tr"?"Bekle...":"Please wait..."):(lang==="tr"?"Devam et":"Continue");}
 document.querySelectorAll("[data-open-auth]").forEach(button=>button.addEventListener("click",()=>openAuth()));
 $("#closeAuth").addEventListener("click",closeAuth);
 $("#accountBanLogin").addEventListener("click",async()=>{const type=activeAccountBanData?.type;if(type==="kicked"||type==="banned"){await supabaseClient.auth.signOut().catch(()=>{});pendingAuthUser=null;lastKnownAuthUser=null;lastAccessToken="";try{sessionStorage.removeItem("vantage_last_access_token");sessionStorage.removeItem("vantage_last_user_id");sessionStorage.removeItem("vantage_last_username");}catch{}clearPersistedAccessLock();renderAccountBanScreen(null);setAuthGateRequired(true);return;}await refreshSiteStatus();});
 $("#authGateLogin").addEventListener("click",()=>openAuth());
 $("#authGateLanguageSelect").addEventListener("change",e=>setLanguage(e.target.value));
 $("#keyResumeNo").addEventListener("click",()=>{
  showKeyResumeLoginGate(activeAccountBanData?.userId||pendingAuthUser?.id||lastKnownAuthUser?.id||"");
 });
 $("#keyResumeBarButton").addEventListener("click",()=>{
  keyResumePromptActive=true;
  renderAccountBanScreen({type:"key-resumed",userId:activeAccountBanData?.userId||pendingAuthUser?.id||lastKnownAuthUser?.id||""});
 });
 async function acceptKeyResume(){
  if(keyResumeBusy)return;
  keyResumeBusy=true;
  const yes=$("#keyResumeYes"),no=$("#keyResumeNo");yes.disabled=true;no.disabled=true;
  try{
   let {data,error}=await supabaseClient.auth.getSession();
   let session=data?.session||null;
   if(!session){
    const refreshed=await supabaseClient.auth.refreshSession();
    if(refreshed.error){
     keyResumePromptActive=false;
     renderAccountBanScreen({type:"kicked",userId:activeAccountBanData?.userId||""});
     openAuth();
     return;
    }
    session=refreshed.data?.session||null;
   }
   if(!session?.access_token){
    keyResumePromptActive=false;
    renderAccountBanScreen({type:"kicked",userId:activeAccountBanData?.userId||""});
    openAuth();
    return;
   }
   rememberAccessSession(session);pendingAuthUser=session.user;
   const {data:acceptedData,error:acceptError}=await supabaseClient.functions.invoke("account-access",{body:{action:"accept-resume"}});
   if(acceptError)throw acceptError;
   if(acceptedData?.accepted!==true)throw new Error(lang==="tr"?"KEY onayı kaydedilemedi. Tekrar dene.":"KEY acknowledgement could not be saved. Please try again.");
   await refreshAccountBanStatus(true);
  }catch(error){notify(lang==="tr"?"Hesaba bağlanılamadı. Tekrar dene.":"Could not reconnect. Please try again.");}
  finally{keyResumeBusy=false;yes.disabled=false;no.disabled=false;}
 }
 $("#keyResumeYes").addEventListener("click",acceptKeyResume);
 $("#closeUsernameSetup").addEventListener("click",closeUsernameSetup);
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!$("#usernameSetupModal").hidden)closeUsernameSetup();else if(!modal.hidden)closeAuth();else closeAccountDropdown();}});
 function internalAuthEmail(username){return username.toLowerCase()+"@users.vantage.invalid"}
 function setAuthBusy(busy){
  authBusy=busy;$("#authSubmit").disabled=busy;$("#authSubmit").textContent=busy?(lang==="tr"?"Bekle...":"Please wait..."):t(authMode);
 }
 function showAuthMessage(message,isError=false){
  const el=$("#authMessage");el.textContent=message;el.style.color=isError?"#ff7777":"";
 }
 function readableAuthError(error){
  const raw=String(error?.message||error?.error_description||error||"Unknown error");
  debugLog("error","auth:error",describeError(error));
  if(/already|registered|duplicate|unique/i.test(raw))return t("usernameTaken");
  if(/invalid.*email|email.*invalid/i.test(raw))return lang==="tr"?"Supabase dahili giriş adresini kabul etmedi. Giriş ayarlarını kontrol et.":"Supabase rejected the internal sign-in address. Check Auth settings.";
  if(/password.*(short|weak)|weak.*password/i.test(raw))return lang==="tr"?"Şifre çok kısa veya güvenlik koşullarını karşılamıyor.":"Password is too short or does not meet security requirements.";
  return (lang==="tr"?"Supabase hatası: ":"Supabase error: ")+raw;
 }

 let adminUsers=[],adminVerified=false,adminBusy=false,adminTarget=null,adminAction=null,adminLogs=[],adminMaintenanceEnabled=false,adminMaintenanceBusy=false,maintenanceStatusKnown=false,accountBanActive=false,accountBanLoginBlocked=false,activeAccountBanData=null,maintenanceStatusBusy=false,maintenanceStatusPending=false,maintenanceAdminCodeBuffer="",pendingAuthUser=null,lastKnownAuthUser=null,lastAccessToken="",accessUiInitialized=false,renderedAuthUserId=null,keyResumePromptActive=false,keyResumeBusy=false;
 const ACCESS_LOCK_STORAGE_KEY="vantage_access_lock";
 function readPersistedAccessLock(){
  try{
   const raw=localStorage.getItem(ACCESS_LOCK_STORAGE_KEY)||sessionStorage.getItem(ACCESS_LOCK_STORAGE_KEY);
   if(!raw)return null;
   const value=JSON.parse(raw);
   return value&&["banned","ip","kicked","membership","key-paused","key-resumed"].includes(value.type)?value:null;
  }catch{return null;}
 }
 function persistAccessLock(value,userId){
  if(!value){clearPersistedAccessLock();return;}
  const lock={type:value.type||"banned",reason:String(value.reason||"").slice(0,500),bannedUntil:String(value.bannedUntil||""),userId:userId||value.userId||pendingAuthUser?.id||lastKnownAuthUser?.id||currentAuthUser?.id||""};
  try{localStorage.setItem(ACCESS_LOCK_STORAGE_KEY,JSON.stringify(lock));}catch{try{sessionStorage.setItem(ACCESS_LOCK_STORAGE_KEY,JSON.stringify(lock));}catch{}}
 }
 function clearPersistedAccessLock(){
  try{localStorage.removeItem(ACCESS_LOCK_STORAGE_KEY);}catch{}
  try{sessionStorage.removeItem(ACCESS_LOCK_STORAGE_KEY);}catch{}
 }
 function setAuthGateRequired(required){
  document.body.classList.toggle("auth-required",!!required);
  const gate=$("#authGateScreen");if(gate)gate.hidden=!required;
 }
 window.__vantageAccessVerified=false;window.__vantageBanLocked=false;
 const adminButton=$("#adminPanelButton"),adminPanel=$("#adminPanel");
 const adminPanelHome=adminPanel.parentNode,adminPanelHomeNext=adminPanel.nextSibling;
 const adminEsc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const adminDate=v=>v?new Date(v).toLocaleDateString(lang==="tr"?"tr-TR":"en-US") :t("adminNever");
 const adminDateTime=v=>v?new Date(v).toLocaleString(lang==="tr"?"tr-TR":"en-US") :t("adminNever");
  const adminRemaining=v=>{if(!v)return t("adminNever");const ms=new Date(v).getTime()-Date.now();if(ms<=0)return lang==="tr"?"Süresi doldu":"Expired";if(ms>50*365.25*86400000)return lang==="tr"?"Süresiz":"Indefinite";let s=Math.floor(ms/1000),d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);const parts=[];if(d)parts.push(lang==="tr"?d+" gün":d+"d");if(h)parts.push(lang==="tr"?h+" saat":h+"h");if(!d&&!h&&m)parts.push(lang==="tr"?m+" dakika":m+"m");return parts.slice(0,2).join(" ")|| (lang==="tr"?"1 dakikadan az":"Less than 1 minute")};
 async function adminCall(body){const {data,error}=await supabaseClient.functions.invoke("admin-users",{body});if(error){let detail=error.message||"Request failed";try{const context=error.context;if(context?.clone){const payload=await context.clone().json().catch(()=>null);if(payload?.error)detail=payload.error;}}catch{}debugLog("warn","admin:request-failed",{action:body?.action||"unknown",message:detail,status:error?.context?.status||error?.status||null});throw new Error(detail);}if(data?.error){debugLog("warn","admin:request-rejected",{action:body?.action||"unknown",message:data.error});throw new Error(data.error);}debugLog("info","admin:action-complete",{action:body?.action||"unknown",success:data?.success!==false});return data||{};}
 function renderAccountBanScreen(ban){
  activeAccountBanData=ban||null;
  accountBanActive=!!ban;
  window.__vantageBanLocked=accountBanActive;
  document.body.classList.toggle("account-banned",accountBanActive);
  $("#accountBanScreen").hidden=!accountBanActive;
  if(!accountBanActive){clearPersistedAccessLock();keyResumePromptActive=false;return;}
  persistAccessLock(ban);
  document.body.classList.remove("maintenance-checking","maintenance-active");
  $("#maintenanceScreen").hidden=true;
  const ipBan=ban.type==="ip",membershipBan=ban.type==="membership",kicked=ban.type==="kicked";
  const keyPaused=ban.type==="key-paused",keyResumed=ban.type==="key-resumed";
  const loginButton=$("#accountBanLogin");loginButton.hidden=!(kicked||keyPaused||keyResumed);loginButton.textContent=lang==="tr"?"Yenile":"Refresh";
  $("#keyResumeBar").hidden=!keyResumed||keyResumePromptActive;
  $("#keyResumeBarButton").textContent=lang==="tr"?"KEY yeniden etkinleştirildi · Hesabına bağlan":"KEY reactivated · Connect your account";
   $("#keyResumePromptTitle").textContent=lang==="tr"?"KEY yeniden kullanıma açıldı":"KEY is available again";$("#keyResumePromptMessage").textContent=lang==="tr"?"Hesabına tekrar girmek istiyor musun?":"Would you like to reconnect to your account?";$("#keyResumeNo").textContent=lang==="tr"?"Hayır":"No";$("#keyResumeYes").textContent=lang==="tr"?"Evet":"Yes";
  $("#keyResumeModal").hidden=!keyResumed||!keyResumePromptActive;
  $(".account-ban-details",$("#accountBanScreen")).hidden=keyPaused||keyResumed;
  $("#accountBanStatus").textContent=keyPaused?(lang==="tr"?"KEY YÖNETİCİ TARAFINDAN DURDURULDU":"KEY PAUSED BY ADMIN"):keyResumed?(lang==="tr"?"KEY YENİDEN ETKİNLEŞTİRİLDİ":"KEY REACTIVATED"):membershipBan?(lang==="tr"?"ÜYELİK SÜRESİ DOLDU":"MEMBERSHIP EXPIRED"):ipBan?(lang==="tr"?"AĞ ERİŞİMİ ENGELLENDİ":"NETWORK ACCESS BLOCKED"):kicked?(lang==="tr"?"OTURUM SONLANDIRILDI":"SESSION REVOKED"):(lang==="tr"?"HESAP ERİŞİMİ ENGELLENDİ":"ACCOUNT ACCESS RESTRICTED");
  $("#accountBanTitle").textContent=keyPaused?(lang==="tr"?"KEY'in admin tarafından durduruldu":"Your KEY was paused by an admin"):keyResumed?(lang==="tr"?"KEY'in yeniden etkinleştirildi":"Your KEY has been reactivated"):membershipBan?(lang==="tr"?"Üyelik süren doldu":"Your membership has expired"):ipBan?(lang==="tr"?"Bu IP adresi banlandı":"This IP address is banned"):kicked?(lang==="tr"?"Hesabından çıkarıldın":"You were signed out"):(lang==="tr"?"Hesabın banlandı":"Your account is banned");
  $("#accountBanMessage").textContent=keyPaused?(lang==="tr"?"Yönetici KEY'ini yeniden etkinleştirene kadar hesabına erişemezsin.":"Your account stays locked until an administrator reactivates your KEY."):keyResumed?(lang==="tr"?"KEY'in yeniden kullanıma açıldı. Hesabına bağlanmak için üstteki düğmeyi kullan.":"Your KEY is active again. Use the button above to reconnect your account."):membershipBan?(lang==="tr"?"VANTAGE üyelik süren doldu. Erişim için admin ile iletişime geç.":"Your VANTAGE membership expired. Contact an admin to restore access."):ipBan?(lang==="tr"?"Bu internet bağlantısından VANTAGE'a erişemezsin. Ban kaldırılana veya süresi dolana kadar erişim kapalı kalır.":"This network connection cannot access VANTAGE until the ban is lifted or expires."):kicked?(lang==="tr"?"Yönetici aktif oturumunu sonlandırdı. Siteye yeniden erişmek için giriş yap.":"An administrator ended your active session. Sign in to access the site again."):(lang==="tr"?"Bu hesapla VANTAGE'a erişemezsin. Ban kaldırılana veya süresi dolana kadar siteye giriş yapamazsın.":"This account cannot access VANTAGE until the ban is lifted or expires.");
  $("#accountBanReasonLabel").textContent=lang==="tr"?"Sebep":"Reason";
  $("#accountBanReason").textContent=ban.reason||(keyPaused?(lang==="tr"?"KEY yönetici tarafından geçici olarak durduruldu":"KEY temporarily paused by an administrator"):(lang==="tr"?"Belirtilmedi":"Not specified"));
  $("#accountBanUntilLabel").textContent=lang==="tr"?"Bitiş":"Ends";
  $("#accountBanUntil").textContent=ban.bannedUntil?new Date(ban.bannedUntil).toLocaleString(lang==="tr"?"tr-TR":"en-US"):(lang==="tr"?"Süresiz":"Indefinite");
 }
 async function applyMaintenanceStatus(enabled){
  maintenanceStatusKnown=true;window.__vantageAccessVerified=true;
  const blocked=enabled===true&&!adminVerified;
  document.body.classList.remove("maintenance-checking");document.body.classList.toggle("maintenance-active",blocked);$("#maintenanceScreen").hidden=!blocked;
  if(blocked){$("#maintenanceTitle").textContent=lang==="tr"?"Sunucu bakımda":"Server maintenance";$("#maintenanceMessage").textContent=lang==="tr"?"Şu anda siteye erişilemiyor. Bakım tamamlandığında tekrar açılacak. Hesabından çıkış yapılmadı.":"The site is temporarily unavailable. It will return when maintenance is complete. You have not been signed out.";$("#maintenanceStatus").textContent=lang==="tr"?"BAKIM ÇALIŞMASI SÜRÜYOR":"MAINTENANCE IN PROGRESS";}
  else{$("#maintenanceStatus").textContent="";if(!publicAnnouncementsLoaded)loadPublicAnnouncements();}
  const registerTab=document.querySelector('[data-auth-tab="register"]');if(registerTab)registerTab.hidden=blocked;
  const nextAuthUserId=pendingAuthUser?.id||null;if(!accessUiInitialized||renderedAuthUserId!==nextAuthUserId){accessUiInitialized=true;renderedAuthUserId=nextAuthUserId;updateAuthUI(pendingAuthUser);}
 }
 function rememberAccessSession(session){
  if(session?.access_token&&session?.user){
   lastAccessToken=session.access_token;lastKnownAuthUser=session.user;pendingAuthUser=session.user;
   try{sessionStorage.setItem("vantage_last_access_token",lastAccessToken);sessionStorage.setItem("vantage_last_user_id",session.user.id);sessionStorage.setItem("vantage_last_username",session.user.user_metadata?.username||"");}catch{}
   return;
  }
  // Keep the last signed-in token in this tab so a server-side ban/kick can still
  // be displayed when Auth has already revoked the refresh session.
  try{
   lastAccessToken=sessionStorage.getItem("vantage_last_access_token")||lastAccessToken;
   const userId=sessionStorage.getItem("vantage_last_user_id")||"";
   if(!lastKnownAuthUser&&/^[0-9a-f-]{36}$/i.test(userId))lastKnownAuthUser={id:userId,user_metadata:{username:sessionStorage.getItem("vantage_last_username")||""}};
  }catch{}
 }
 function showKeyResumeLoginGate(userId){
  const resumed={type:"key-resumed",reason:"",bannedUntil:"",userId:userId||activeAccountBanData?.userId||pendingAuthUser?.id||lastKnownAuthUser?.id||""};
  keyResumePromptActive=false;renderAccountBanScreen(resumed);
  document.body.classList.remove("account-banned");accountBanActive=false;window.__vantageBanLocked=false;$("#accountBanScreen").hidden=true;
  setAuthGateRequired(true);
 }
 async function refreshAccountBanStatus(acceptKeyResume=false){
  if(!supabaseClient)return;
  rememberAccessSession(null);
  const checkUser=pendingAuthUser||lastKnownAuthUser;
  if(!lastAccessToken||!checkUser?.id){
   const storedLock=readPersistedAccessLock();
   if(storedLock)renderAccountBanScreen(storedLock);else setAuthGateRequired(true);
   return;
  }
  try{
   const {data:access,error}=await supabaseClient.functions.invoke("account-access",{
    body:{action:"check"},
    headers:{Authorization:"Bearer "+lastAccessToken}
   });
   if(error){
    debugLog("warn","account-access:check-failed",{userId:checkUser.id,message:error.message,status:error.context?.status||error.status||null});
    if(accountBanActive)renderAccountBanScreen(activeAccountBanData);else setAuthGateRequired(true);
    return;
   }
   const storedLock=readPersistedAccessLock();
   if(storedLock?.userId&&storedLock.userId!==checkUser.id)clearPersistedAccessLock();
   if(access?.status==="banned"){
    renderAccountBanScreen({type:"banned",reason:access.reason||"",bannedUntil:access.banned_until||"",userId:checkUser.id});
    debugLog("warn","account-access:banned",{userId:checkUser.id,bannedUntil:access.banned_until||null});
    return;
   }
   if(access?.status==="kicked"){
    if(!accountBanActive||activeAccountBanData?.type!=="kicked")renderAccountBanScreen({type:"kicked",reason:"",bannedUntil:"",userId:checkUser.id});
    const hadSession=!!(pendingAuthUser||lastAccessToken);
    pendingAuthUser=null;lastAccessToken="";lastKnownAuthUser=null;
    try{sessionStorage.removeItem("vantage_last_access_token");sessionStorage.removeItem("vantage_last_user_id");sessionStorage.removeItem("vantage_last_username");}catch{}
    if(hadSession)await supabaseClient.auth.signOut().catch(()=>{});
    return;
   }
   if(access?.status==="paused"){
    if(activeAccountBanData?.type!=="key-paused")renderAccountBanScreen({type:"key-paused",reason:"",bannedUntil:"",userId:checkUser.id});
    else persistAccessLock({type:"key-paused",userId:checkUser.id},checkUser.id);
    return;
   }
   if(access?.status==="resume_required"){
    showKeyResumeLoginGate(checkUser.id);
    return;
   }
   if(access?.status==="expired"||access?.status==="revoked"){
    if(!accountBanActive||activeAccountBanData?.type!=="membership"){
     renderAccountBanScreen({type:"membership",reason:"",bannedUntil:"",userId:checkUser.id});
     pendingAuthUser=null;
     await supabaseClient.auth.signOut().catch(()=>{});
    }
    return;
   }
   if(["active","legacy","admin","clear"].includes(access?.status)){
    const lock=readPersistedAccessLock();
    if(lock?.type==="key-paused"){
     showKeyResumeLoginGate(checkUser.id);
     return;
    }
    if(lock?.type==="key-resumed"&&!acceptKeyResume){
     if(activeAccountBanData?.type!=="key-resumed")keyResumePromptActive=false;
     renderAccountBanScreen(lock);
     return;
    }
    if(lock&&lock.userId&&lock.userId!==checkUser.id)clearPersistedAccessLock();
    if(accountBanActive||readPersistedAccessLock())renderAccountBanScreen(null);
    setAuthGateRequired(false);
    const verifiedUser=pendingAuthUser||lastKnownAuthUser||checkUser;
    if(!accessUiInitialized||renderedAuthUserId!==verifiedUser?.id){
     accessUiInitialized=true;renderedAuthUserId=verifiedUser?.id||null;updateAuthUI(verifiedUser);
    }
    if(acceptKeyResume)notify(lang==="tr"?"Hesabına yeniden bağlandın.":"Your account is connected again.");
   }
  }catch(error){
   debugLog("warn","account-access:check-exception",{userId:checkUser.id,message:String(error?.message||error)});
   if(accountBanActive)renderAccountBanScreen(activeAccountBanData);else setAuthGateRequired(true);
  }
 }
 async function refreshSiteStatus(){if(!supabaseClient)return;try{const {data,error}=await supabaseClient.from("site_settings").select("maintenance_enabled").eq("id","global").maybeSingle();if(!error&&typeof data?.maintenance_enabled==="boolean")await applyMaintenanceStatus(data.maintenance_enabled);await refreshAccountBanStatus();}catch(error){debugLog("warn","site-status:refresh-failed",{message:String(error?.message||error)});}}
 function startMaintenanceRealtime(){if(!supabaseClient||window.__vantageMaintenanceChannel)return;window.__vantageMaintenanceChannel=supabaseClient.channel("vantage-global-maintenance").on("postgres_changes",{event:"UPDATE",schema:"public",table:"site_settings",filter:"id=eq.global"},payload=>{const enabled=payload.new?.maintenance_enabled;if(typeof enabled==="boolean")applyMaintenanceStatus(enabled);}).subscribe();}
 async function refreshAdminMaintenance(){
  if(!adminVerified||adminMaintenanceBusy)return;
  adminMaintenanceBusy=true;
  const refresh=$("#adminMaintenanceRefresh"),toggle=$("#adminMaintenanceToggle");
  if(refresh)refresh.disabled=true;
  if(toggle)toggle.disabled=true;
  try{
   const data=await adminCall({action:"maintenance-get"});
   adminMaintenanceEnabled=data.maintenanceEnabled===true;
   const badge=$("#adminMaintenanceBadge"),description=$("#adminMaintenanceDescription"),updated=$("#adminMaintenanceUpdated");
   badge.className="admin-pill "+(adminMaintenanceEnabled?"banned":"success");
   badge.textContent=adminMaintenanceEnabled?(lang==="tr"?"BAKIM AÇIK":"MAINTENANCE ON"):(lang==="tr"?"NORMAL":"ONLINE");
   description.textContent=adminMaintenanceEnabled
    ?(lang==="tr"?"Bakım açık. Admin olmayan kullanıcılar bakım ekranını görüyor; hesapları açık kalıyor.":"Maintenance is on. Non-admin users see the maintenance screen and remain signed in.")
    :(lang==="tr"?"Bakım kapalı. Site tüm kullanıcılar için açık.":"Maintenance is off. The site is available to everyone.");
   toggle.textContent=adminMaintenanceEnabled?(lang==="tr"?"Bakımı bitir":"End maintenance"):(lang==="tr"?"Bakımı başlat":"Start maintenance");
   toggle.className="admin-primary "+(adminMaintenanceEnabled?"maintenance-stop":"maintenance-start");
   updated.textContent=data.updatedAt?(lang==="tr"?"Son değişiklik: ":"Last changed: ")+adminDateTime(data.updatedAt):"";
  }catch(error){notify(error.message);}
  finally{adminMaintenanceBusy=false;if(refresh)refresh.disabled=false;if(toggle)toggle.disabled=false;}
 }
 async function toggleAdminMaintenance(){
  if(!adminVerified||adminBusy||adminMaintenanceBusy)return;
  const enabled=!adminMaintenanceEnabled;
  const question=enabled
   ?(lang==="tr"?"Bakımı başlatmak istiyor musun? Admin olmayan herkes bakım ekranını görecek. Hiç kimsenin oturumu kapatılmayacak; adminler erişmeye devam edecek.":"Start maintenance? Everyone except admins will see the maintenance screen. No one will be signed out; admins keep access.")
   :(lang==="tr"?"Bakımı bitirip siteyi herkese açmak istiyor musun?":"End maintenance and reopen the site to everyone?");
  if(!await vantageAdminConfirm(question,lang==="tr"?"Bakım ayarı":"Maintenance setting"))return;
  const button=$("#adminMaintenanceToggle");button.disabled=true;
  try{
   const result=await adminCall({action:"maintenance-set",enabled});
   adminMaintenanceEnabled=result.maintenanceEnabled===true;
   await refreshAdminMaintenance();
   await refreshSiteStatus();
   notify(adminMaintenanceEnabled?(lang==="tr"?"Bakım açıldı.":"Maintenance enabled."):(lang==="tr"?"Bakım kapatıldı.":"Maintenance disabled."));
  }catch(error){notify(error.message);}
  finally{button.disabled=false;}
 }
 async function checkAdmin(user){adminVerified=false;adminButton.hidden=true;if(!user){applyMaintenanceStatus(adminMaintenanceEnabled);return;}try{const check=await adminCall({action:"check"});if(currentAuthUser?.id!==user.id||!check?.isAdmin)return;adminVerified=true;adminButton.hidden=false;applyMaintenanceStatus(adminMaintenanceEnabled);}catch(error){debugLog("warn","admin:permission-error",{message:error?.message||String(error)});}}
 let adminFrameAuditBuffer="";
 let adminFrameAuditModal=null;
 function closeAdminFrameAudit(){
  if(adminFrameAuditModal){adminFrameAuditModal.remove();adminFrameAuditModal=null;}
 }
 function showAdminFrameAudit(){
  if(!adminVerified)return;
  const audit=window.__vantageAdminFrameAudit,videoAudit=window.__vantageAdminVideoAudit;
  const hasFrames=!!audit?.frames?.length,hasSegments=!!videoAudit?.segments?.length;
  if(!hasFrames&&!hasSegments){notify(lang==="tr"?"Henüz yapay zekâya gönderilmiş video bölümü veya kare yok. Analiz başladıktan sonra tekrar dene.":"No video segments or frames have been sent to AI yet. Try again after analysis starts.");return;}
  closeAdminFrameAudit();
  const overlay=document.createElement("div");
  overlay.id="vantageAdminFrameAuditModal";
  Object.assign(overlay.style,{position:"fixed",inset:"0",zIndex:"2147483000",background:"rgba(0,0,0,.88)",display:"flex",alignItems:"center",justifyContent:"center",padding:"18px",overflowY:"auto"});
  const panel=document.createElement("section");
  Object.assign(panel.style,{width:"min(1180px,100%)",maxHeight:"92vh",overflowY:"auto",background:"#151515",border:"1px solid #383838",borderRadius:"14px",padding:"18px",color:"#fff",boxShadow:"0 20px 80px rgba(0,0,0,.55)"});
  const top=document.createElement("div");
  Object.assign(top.style,{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"12px",position:"sticky",top:"-18px",background:"#151515",padding:"4px 0 14px",zIndex:"2"});
  const heading=document.createElement("div");
  const title=document.createElement("h2");title.textContent=hasSegments?(lang==="tr"?"Yapay zekâya gönderilen video bölümleri":"Video segments sent to AI"):(lang==="tr"?"Yapay zekâya gönderilen kareler":"Frames sent to AI");title.style.margin="0 0 5px";
  const sub=document.createElement("div");
  if(hasSegments){
   const selected=Number(videoAudit.selectedDurationSeconds)||0,total=Number(videoAudit.sourceDurationSeconds)||0;
   sub.textContent=videoAudit.videoName+" · "+videoAudit.segments.length+" "+(lang==="tr"?"bölüm":"segments")+" · "+formatVideoTime(selected)+" / "+formatVideoTime(total)+" "+(lang==="tr"?"seçildi":"selected");
  }else sub.textContent=audit.videoName+" · "+audit.frames.length+" "+(lang==="tr"?"kare":"frames")+" · "+(audit.stage==="followup"?(lang==="tr"?"Ek karelerle birlikte":"Including additional frames"):(lang==="tr"?"İlk gönderim":"Initial submission"));
  sub.style.cssText="font-size:13px;color:#aaa;overflow-wrap:anywhere";
  heading.append(title,sub);
  const close=document.createElement("button");close.type="button";close.textContent=lang==="tr"?"Kapat":"Close";close.style.cssText="border:1px solid #555;border-radius:8px;background:#242424;color:#fff;padding:8px 14px;cursor:pointer";
  close.addEventListener("click",closeAdminFrameAudit);top.append(heading,close);
  const grid=document.createElement("div");grid.style.cssText=hasSegments?"display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px":"display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px";
  if(hasSegments){
   videoAudit.segments.forEach((segment,index)=>{
    const card=document.createElement("div");card.style.cssText="background:#202020;border:1px solid #333;border-radius:9px;padding:14px";
    const label=document.createElement("div");label.textContent=(lang==="tr"?"Bölüm ":"Segment ")+(index+1);label.style.cssText="font-weight:700;margin-bottom:8px";
    const time=document.createElement("div");time.textContent=formatVideoTime(segment.startSeconds)+" – "+formatVideoTime(segment.endSeconds);time.style.cssText="font-size:14px;color:#eee;font-variant-numeric:tabular-nums";
    const duration=document.createElement("div");duration.textContent=(Math.max(0,segment.endSeconds-segment.startSeconds)).toFixed(1)+" s";duration.style.cssText="font-size:12px;color:#999;margin-top:5px";
    card.append(label,time,duration);grid.append(card);
   });
  }else{
   audit.frames.forEach((frame,index)=>{
    const card=document.createElement("figure");card.style.cssText="margin:0;background:#202020;border:1px solid #333;border-radius:9px;overflow:hidden";
    const img=document.createElement("img");img.src=frame.image;img.alt="AI frame "+(index+1);img.loading="lazy";img.style.cssText="display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain;background:#080808";
    const caption=document.createElement("figcaption");caption.style.cssText="padding:8px 10px;font-size:12px;color:#ddd;display:flex;justify-content:space-between;gap:8px";
    const time=document.createElement("span");time.textContent=formatVideoTime(frame.timestampSeconds);
    const stage=document.createElement("span");stage.textContent=frame.stage==="additional"?(lang==="tr"?"Ek kare":"Additional"):(lang==="tr"?"İlk gönderim":"Initial");
    caption.append(time,stage);card.append(img,caption);grid.append(card);
   });
  }
  panel.append(top,grid);overlay.append(panel);
  overlay.addEventListener("click",event=>{if(event.target===overlay)closeAdminFrameAudit();});
  document.body.append(overlay);adminFrameAuditModal=overlay;
 }
 document.addEventListener("keydown",event=>{
  if(!adminVerified||event.ctrlKey||event.metaKey||event.altKey||event.key.length!==1)return;
  adminFrameAuditBuffer=(adminFrameAuditBuffer+event.key.toLowerCase()).slice(-"checkaistat".length);
  if(adminFrameAuditBuffer==="checkaistat"){adminFrameAuditBuffer="";showAdminFrameAudit();}
 });
 async function getVantageDeviceIdentity(){
  const db=await new Promise((resolve,reject)=>{
   const request=indexedDB.open("vantage-device-identity",1);
   request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains("identity"))request.result.createObjectStore("identity");};
   request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);
  });
  try{
   let identity=await new Promise((resolve,reject)=>{
    const tx=db.transaction("identity","readonly"),request=tx.objectStore("identity").get("device-key");
    request.onsuccess=()=>resolve(request.result||null);request.onerror=()=>reject(request.error);
   });
   if(!identity?.privateKey||!identity?.publicKey){
    const pair=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},false,["sign","verify"]);
    const publicRaw=await crypto.subtle.exportKey("raw",pair.publicKey);
    const publicKey=btoa(String.fromCharCode(...new Uint8Array(publicRaw)));
    identity={privateKey:pair.privateKey,publicKey};
    await new Promise((resolve,reject)=>{
     const tx=db.transaction("identity","readwrite");tx.objectStore("identity").put(identity,"device-key");
     tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);
    });
   }
   const {data,error}=await supabaseClient.functions.invoke("auth-gateway",{body:{action:"device-challenge"}});
   if(error||!data?.challenge)throw new Error(lang==="tr"?"Güvenli cihaz doğrulaması başlatılamadı.":"Could not start secure device verification.");
   const signature=await crypto.subtle.sign({name:"ECDSA",hash:"SHA-256"},identity.privateKey,new TextEncoder().encode(data.challenge));
   const deviceSignature=btoa(String.fromCharCode(...new Uint8Array(signature))).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");
   return {deviceId:getVantageDeviceId(),devicePublicKey:identity.publicKey,deviceChallenge:data.challenge,deviceSignature};
  }finally{db.close();}
 }
 function getVantageDeviceId(){
  try{
   let id=localStorage.getItem("vantage_device_id");
   if(!id||id.length<24){id="vnt-device-"+crypto.randomUUID()+"-"+crypto.randomUUID();localStorage.setItem("vantage_device_id",id);}
   return id;
  }catch{return "vnt-device-"+crypto.randomUUID()+"-"+crypto.randomUUID();}
 }
 async function keyAdminCall(body){
  const {data,error}=await supabaseClient.functions.invoke("key-admin",{body});
  if(error){let detail=error.message||"Request failed";try{const c=error.context;if(c?.clone){const p=await c.clone().json().catch(()=>null);if(p?.error)detail=p.error;}}catch{}debugLog("warn","key-admin:request-failed",{action:body?.action||"unknown",message:detail,status:error?.context?.status||error?.status||null});throw new Error(detail);}
  if(data?.error){debugLog("warn","key-admin:request-rejected",{action:body?.action||"unknown",message:data.error});throw new Error(data.error);}debugLog("info","key-admin:action-complete",{action:body?.action||"unknown",success:data?.success!==false});return data||{};
 }
 function parseKeyDuration(value){
  const match=String(value||"").trim().match(/^([0-9]+)(mo|m|h|d)$/i);
  if(!match)return 0;const n=Number(match[1]),unit=match[2].toLowerCase();
  const seconds=n*(unit==="mo"?30*86400:unit==="d"?86400:unit==="h"?3600:60);
  return Number.isSafeInteger(seconds)&&seconds>=60&&seconds<=315360000?seconds:0;
 }
async function vantageAdminConfirm(message,title){
 const layer=document.createElement("div");layer.className="admin-modal-bg";
 const dialog=document.createElement("section");dialog.className="admin-modal";dialog.setAttribute("role","alertdialog");dialog.setAttribute("aria-modal","true");
 const eyebrow=document.createElement("small");eyebrow.textContent="VANTAGE ADMIN";
 const heading=document.createElement("h2");heading.textContent=title||(lang==="tr"?"İşlemi onayla":"Confirm action");
 const description=document.createElement("p");description.textContent=message;
 const actions=document.createElement("div");
 const cancel=document.createElement("button");cancel.type="button";cancel.className="admin-quiet";cancel.textContent=lang==="tr"?"Vazgeç":"Cancel";
 const approve=document.createElement("button");approve.type="button";approve.className="admin-primary";approve.textContent=lang==="tr"?"Onayla":"Confirm";
 actions.append(cancel,approve);dialog.append(eyebrow,heading,description,actions);layer.append(dialog);document.body.append(layer);
 return await new Promise(resolve=>{let settled=false;const done=value=>{if(settled)return;settled=true;document.removeEventListener("keydown",onKey);layer.remove();resolve(value);};const onKey=e=>{if(e.key==="Escape"){e.preventDefault();done(false);}};cancel.addEventListener("click",()=>done(false));approve.addEventListener("click",()=>done(true));layer.addEventListener("click",e=>{if(e.target===layer)done(false);});document.addEventListener("keydown",onKey);cancel.focus();});
}
async function vantageAdminInputModal(title,message,initial="30d"){
 const layer=document.createElement("div");layer.className="admin-modal-bg";layer.innerHTML='<form class="admin-modal" role="dialog" aria-modal="true"><small>VANTAGE ADMIN</small><h2></h2><p></p><label>Yeni süre <input type="text" autocomplete="off"></label><div><button type="button" class="admin-quiet">Vazgeç</button><button type="submit" class="admin-primary">Kaydet</button></div></form>';
 layer.querySelector("h2").textContent=title;layer.querySelector("p").textContent=message;const input=layer.querySelector("input");input.value=initial;document.body.appendChild(layer);input.focus();
 return await new Promise(resolve=>{const done=v=>{layer.remove();resolve(v);};layer.querySelector(".admin-quiet").onclick=()=>done(null);layer.onclick=e=>{if(e.target===layer)done(null);};layer.querySelector("form").onsubmit=e=>{e.preventDefault();done(input.value);};});
}
async function vantageAdminAdjustDurationModal(){
 const layer=document.createElement("div");layer.className="admin-modal-bg";layer.innerHTML='<form class="admin-modal" role="dialog" aria-modal="true"><small>VANTAGE ADMIN</small><h2></h2><p></p><label class="admin-adjust-mode-label"></label><select><option value="add"></option><option value="subtract"></option></select><label class="admin-adjust-value-label"></label><input type="text" autocomplete="off" spellcheck="false" placeholder="30d, 12h veya 45m"><div><button type="button" class="admin-quiet"></button><button type="submit" class="admin-primary"></button></div></form>';
 const tr=lang==="tr";layer.querySelector("h2").textContent=tr?"Süreyi değiştir":"Change membership duration";layer.querySelector("p").textContent=tr?"Hesabın mevcut bitiş tarihine eklenecek veya çıkarılacak süreyi gir.":"Enter the time to add to or subtract from the current expiry.";
 layer.querySelector(".admin-adjust-mode-label").textContent=tr?"İşlem":"Action";layer.querySelector('option[value="add"]').textContent=tr?"Arttırma":"Increase";layer.querySelector('option[value="subtract"]').textContent=tr?"Azaltma":"Decrease";layer.querySelector(".admin-adjust-value-label").textContent=tr?"Değiştirilecek süre":"Duration";layer.querySelector(".admin-quiet").textContent=tr?"Vazgeç":"Cancel";layer.querySelector(".admin-primary").textContent=tr?"Uygula":"Apply";
 const input=layer.querySelector("input");document.body.appendChild(layer);input.focus();
 return await new Promise(resolve=>{const done=v=>{layer.remove();resolve(v);};layer.querySelector(".admin-quiet").onclick=()=>done(null);layer.onclick=e=>{if(e.target===layer)done(null);};layer.querySelector("form").onsubmit=e=>{e.preventDefault();done({mode:layer.querySelector("select").value,duration:input.value});};});
}
async function vantageAdminKeyModal(){
 const layer=document.createElement("div");layer.className="admin-modal-bg";layer.innerHTML='<form class="admin-modal" role="dialog" aria-modal="true"><small>VANTAGE ADMIN</small><h2></h2><p></p><label></label><input type="text" maxlength="39" autocomplete="off" spellcheck="false" placeholder="VNT-XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX" required><div><button type="button" class="admin-quiet"></button><button type="submit" class="admin-primary"></button></div></form>';
 const tr=lang==="tr";layer.querySelector("h2").textContent=tr?"Kullanıcının KEY'ini değiştir":"Replace user KEY";layer.querySelector("p").textContent=tr?"Kullanıcıya atanacak kullanılmamış KEY'i gir. İşlemden sonra mevcut oturumu sonlandırılacak.":"Enter an unused KEY to assign. The user's current session will be ended.";layer.querySelector("label").textContent=tr?"Yeni VANTAGE KEY":"New VANTAGE KEY";layer.querySelector(".admin-quiet").textContent=tr?"Vazgeç":"Cancel";layer.querySelector(".admin-primary").textContent=tr?"KEY'i değiştir":"Replace KEY";
 const input=layer.querySelector("input");input.addEventListener("input",()=>input.setCustomValidity(""));document.body.appendChild(layer);input.focus();
 return await new Promise(resolve=>{const done=v=>{layer.remove();resolve(v);};layer.querySelector(".admin-quiet").onclick=()=>done(null);layer.onclick=e=>{if(e.target===layer)done(null);};layer.querySelector("form").onsubmit=e=>{e.preventDefault();const value=input.value.trim().toUpperCase();if(!/^VNT-(?:[A-F0-9]{8}-){3}[A-F0-9]{8}$/.test(value)){input.setCustomValidity(tr?"Geçerli bir KEY gir.":"Enter a valid KEY.");input.reportValidity();return;}done(value);};});
}
 async function refreshAdminKeys(){
  if(!adminVerified)return;
  $("#adminKeysBody").innerHTML='<tr><td colspan="6">Yükleniyor…</td></tr>';
  try{
   const data=await keyAdminCall({action:"list"}),keys=data.keys||[];
   $("#adminKeysBody").innerHTML=keys.filter(k=>!k.revoked_at).map(k=>{
    const status=k.status==="unused"?(lang==="tr"?"Kullanılmadı":"Unused"):k.status==="used"?(lang==="tr"?"Kullanıldı":"Used"):k.status==="resume_required"?(lang==="tr"?"Onay bekleniyor":"Awaiting consent"):k.status==="expired"?(lang==="tr"?"Süresi doldu":"Expired"):k.status==="paused"?(lang==="tr"?"Durduruldu":"Paused"):(lang==="tr"?"İptal":"Revoked");
    const linked=k.linkedUsername?adminEsc(k.linkedUsername):"—";
    const end=k.unlimited?"Sınırsız":k.expires_at?adminEsc(adminDateTime(k.expires_at)):"İlk kullanımda başlar";
    const actions=k.revoked_at?"<span>—</span>":'<button data-key-toggle="'+adminEsc(k.id)+'" data-paused="'+String(k.is_paused===true)+'">'+(k.is_paused?"Devam ettir":"Durdur")+'</button><button data-key-duration="'+adminEsc(k.id)+'">Süre</button><button class="danger" data-key-delete="'+adminEsc(k.id)+'">Sil</button>';
    const keyCell=k.key?'<div class="admin-key-value"><b>'+adminEsc(k.key_prefix)+'…'+adminEsc(k.key_suffix)+'</b><button type="button" class="admin-key-copy-icon admin-key-row-copy" data-key-copy="'+adminEsc(k.id)+'" aria-label="'+(lang==="tr"?"KEY'i kopyala":"Copy KEY")+'" title="'+(lang==="tr"?"KEY'i kopyala":"Copy KEY")+'"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="8" y="8" width="12" height="12" rx="2"></rect><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"></path></svg></button><textarea hidden data-key-copy-value="'+adminEsc(k.id)+'">'+adminEsc(k.key)+'</textarea></div>':'<b>'+adminEsc(k.key_prefix)+'…'+adminEsc(k.key_suffix)+'</b>';
    return '<tr><td>'+keyCell+'</td><td>'+status+'</td><td>'+linked+'</td><td>'+adminEsc(adminRemaining(k.expires_at))+'<small>'+end+'</small></td><td>'+adminDateTime(k.created_at)+'</td><td><div class="admin-actions">'+actions+'</div></td></tr>';
   }).join("");
   $("#adminKeysEmpty").hidden=keys.length>0;
  }catch(error){$("#adminKeysBody").innerHTML='<tr><td colspan="6">'+adminEsc(error.message)+'</td></tr>';notify(error.message);}
 }
 $("#adminKeyCreateForm").addEventListener("submit",async e=>{
  e.preventDefault();if(!adminVerified)return;
  const durationSeconds=parseKeyDuration($("#adminKeyDuration").value),count=Math.max(1,Math.min(50,Number($("#adminKeyCount").value)||1));
  if(!durationSeconds){notify(lang==="tr"?"Geçerli süre yaz. Örn: 30d, 1mo, 90d":"Enter a valid duration, e.g. 30d or 1mo");return;}
  const button=$("#adminKeyCreateButton");button.disabled=true;
  try{
   const data=await keyAdminCall({action:"create",durationSeconds,count});
   $("#adminKeyCreatedText").value=data.keys.map(k=>k.key).join("\n");$("#adminKeyCreated").hidden=false;
   await refreshAdminKeys();notify(lang==="tr"?"KEY'ler oluşturuldu. Kopyalama düğmesini kullan.":"KEYs created. Use the copy button.");
  }catch(error){notify(error.message);}finally{button.disabled=false;}
 });
 $("#adminKeyCopyButton").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("#adminKeyCreatedText").value);notify(lang==="tr"?"KEY kopyalandı":"KEY copied");}catch{$("#adminKeyCreatedText").select();notify(lang==="tr"?"Metni seçip kopyala":"Select and copy the text");}});
 $("#adminCreateUnlimitedKey").addEventListener("click",async()=>{
  if(!adminVerified)return;const button=$("#adminCreateUnlimitedKey");if(!await vantageAdminConfirm(lang==="tr"?"Admin hesabına süresiz KEY oluşturulsun mu? Mevcut admin erişimin korunur.":"Create a permanent KEY for your admin account?"))return;
  button.disabled=true;try{
   const data=await keyAdminCall({action:"create-admin-key",deviceId:getVantageDeviceId()});
   $("#adminKeyCreatedText").value=data.keys.map(k=>k.key).join("\n");$("#adminKeyCreated").hidden=false;
   await refreshAdminKeys();notify(lang==="tr"?"Sınırsız admin KEY'i oluşturuldu. Hemen kopyala.":"Permanent admin KEY created. Copy it now.");
  }catch(error){notify(error.message);}finally{button.disabled=false;}
 });
 $("#adminKeysRefresh").addEventListener("click",refreshAdminKeys);
 $("#adminKeysBody").addEventListener("click",async e=>{
  const button=e.target.closest("[data-key-copy]");if(!button)return;
  const value=$("#adminKeysBody [data-key-copy-value='"+button.dataset.keyCopy+"']")?.value||"";
  if(!value){notify(lang==="tr"?"Bu KEY eski kayıtlardan; tam değeri saklanmamış.":"This is a legacy KEY; its full value was not stored.");return;}
  try{await navigator.clipboard.writeText(value);notify(lang==="tr"?"KEY kopyalandı":"KEY copied");}
  catch{const field=$("#adminKeysBody [data-key-copy-value='"+button.dataset.keyCopy+"']");field.hidden=false;field.select();notify(lang==="tr"?"KEY seçildi; Ctrl+C ile kopyala.":"KEY selected; press Ctrl+C to copy.");}
 });
 $("#adminKeysBody").addEventListener("click",async e=>{
  const button=e.target.closest("[data-key-toggle],[data-key-duration],[data-key-delete]");if(!button)return;
  const id=button.dataset.keyToggle||button.dataset.keyDuration||button.dataset.keyDelete;
  try{
   if(button.dataset.keyToggle){
    const pause=button.dataset.paused!=="true";await keyAdminCall({action:pause?"pause":"resume",keyId:id});
    notify(lang==="tr"?(pause?"KEY geçici olarak durduruldu.":"KEY yeniden etkinleştirildi."):(pause?"KEY paused.":"KEY resumed."));await refreshAdminKeys();
   }else if(button.dataset.keyDuration){
    const value=await vantageAdminInputModal("KEY süresini değiştir","Yeni toplam süreyi gir. Örnek: 14d, 1mo, 6h","30d");
    if(value===null)return;const durationSeconds=parseKeyDuration(value);if(!durationSeconds)throw new Error(lang==="tr"?"Geçerli süre gir.":"Enter a valid duration.");
    await keyAdminCall({action:"change-duration",keyId:id,durationSeconds});await refreshAdminKeys();notify(lang==="tr"?"KEY süresi güncellendi.":"KEY duration updated.");
   }else if(button.dataset.keyDelete){
    if(!await vantageAdminConfirm(lang==="tr"?"KEY kalıcı olarak silinsin mi? Bağlı hesabın erişimi durur ve bu KEY'in logları da silinir.":"Permanently delete this KEY? Its linked account will lose access and its KEY logs will also be deleted."))return;
    await keyAdminCall({action:"delete",keyId:id});await refreshAdminKeys();$("#adminKeyLogs").hidden=true;notify(lang==="tr"?"KEY ve ilişkili logları silindi.":"KEY and its logs deleted.");
   }else if(button.dataset.keyLogs){
    const result=await keyAdminCall({action:"logs",keyId:id}),logs=result.logs||[];
    $("#adminKeyDetailLogsBody").innerHTML=logs.map(log=>'<tr><td>'+adminEsc(adminDateTime(log.created_at))+'</td><td>'+adminEsc(log.action)+'</td><td><small>'+adminEsc(JSON.stringify(log.details||{}))+'</small></td></tr>').join("");
    $("#adminKeyLogs").hidden=false;$("#adminKeyLogs").scrollIntoView({behavior:"smooth",block:"nearest"});
   }
  }catch(error){notify(error.message);}
 });
 function renderAdminUsers(){
  const q=$("#adminSearchInput").value.trim().toLowerCase(),rows=adminUsers.filter(u=>(u.username+" "+u.id).toLowerCase().includes(q));
  $("#adminTotalCount").textContent=adminUsers.length;$("#adminBannedCount").textContent=adminUsers.filter(u=>u.banned_until&&new Date(u.banned_until)>new Date()).length;$("#adminCount").textContent=adminUsers.filter(u=>u.is_admin).length;
  $("#adminUsersBody").innerHTML=rows.map(u=>{
   const banned=u.banned_until&&new Date(u.banned_until)>new Date(),status=u.is_admin?t("adminAdminStatus"):banned?t("adminBannedStatus"):t("adminActive");
   const action=u.is_admin?"<span>—</span>":(banned?'<button data-act="ban" data-id="'+adminEsc(u.id)+'">'+t("adminChangeDuration")+'</button><button data-act="unban" data-id="'+adminEsc(u.id)+'">'+t("adminUnban")+'</button>':'<button data-act="ban" data-id="'+adminEsc(u.id)+'">'+t("adminBan")+'</button>')+'<button data-user-key="'+adminEsc(u.id)+'">KEY değiştir</button><button data-membership="'+adminEsc(u.id)+'">Süreyi değiştir</button><button data-device-reset="'+adminEsc(u.id)+'">Cihazı sıfırla</button><button class="danger" data-act="delete" data-id="'+adminEsc(u.id)+'">'+t("adminDelete")+'</button>';
   const expiry=banned?'<small class="admin-ban-meta">'+t("adminEndsAt")+': '+adminEsc(adminRemaining(u.banned_until))+'</small>':"";
   const reason=banned&&u.ban_reason?'<small class="admin-ban-meta">'+t("adminReasonLabel")+': '+adminEsc(u.ban_reason)+'</small>':"";
   const multi=u.is_multi_account?'<small class="admin-ban-meta">'+t("adminMultiAccount")+'</small>':"";
   const noKey=!u.key;
   const keyLabel=noKey?(lang==="tr"?"KEY YOK":"NO KEY"):(u.key.display||"KEY");
   const keyStatus=noKey?'<span class="admin-key-missing"><span aria-hidden="true">!</span> '+keyLabel+'</span>':'<small class="admin-key-linked">'+adminEsc(keyLabel)+'</small>';
   return '<tr class="'+(noKey?"admin-no-key-row":"")+'"><td><b>'+adminEsc(u.username)+'</b>'+keyStatus+'</td><td>'+adminDate(u.created_at)+'</td><td>'+adminDate(u.last_sign_in_at)+'</td><td><span class="admin-pill '+(u.is_admin?"role":banned?"banned":"")+'">'+status+'</span>'+multi+expiry+reason+'</td><td><div class="admin-actions">'+action+'</div></td></tr>';
  }).join("");$("#adminEmpty").hidden=rows.length>0;
 }
 async function refreshAdmin(){if(!adminVerified||adminBusy)return;adminBusy=true;try{const d=await adminCall({action:"list",page:1,perPage:100});adminUsers=d.users||[];renderAdminUsers();}catch(e){notify(e.message);}finally{adminBusy=false;}}
  let adminUsersPollTimer=null;
  function startAdminUsersAutoRefresh(){if(adminUsersPollTimer)clearInterval(adminUsersPollTimer);adminUsersPollTimer=setInterval(()=>{if(adminVerified&&!$("#adminUsersView").hidden)refreshAdmin();},10000);}
  function stopAdminUsersAutoRefresh(){if(adminUsersPollTimer){clearInterval(adminUsersPollTimer);adminUsersPollTimer=null;}}
 let adminLogsPollTimer=null;
 async function refreshAdminLogs(){
  if(!adminVerified||adminBusy)return;adminBusy=true;
  try{
   const d=await adminCall({action:"analysis-logs",limit:100});const cutoff=Date.now()-24*60*60*1000;adminLogs=(d.logs||[]).filter(log=>{const createdAt=Date.parse(log.created_at);return Number.isFinite(createdAt)&&createdAt>=cutoff;});
   $("#adminLogsBody").innerHTML=adminLogs.map(log=>{const statusMap={processing:{label:"PROCESSING",className:"processing"},success:{label:"SUCCESS",className:"success"},failed:{label:"FAILED",className:"banned"},declined:{label:"DECLINED",className:"declined"}};const status=statusMap[log.status]||{label:String(log.status||"UNKNOWN").toUpperCase(),className:""};const requests=Array.isArray(log.details?.vrf_debug?.requests)?log.details.vrf_debug.requests:[];const requestView=requests.length?'<details class="admin-vrf-request"><summary>'+(lang==="tr"?"Gemini istekleri ("+requests.length+")":"Gemini requests ("+requests.length+")")+'</summary>'+requests.map(req=>{let bodyText=String(req.requestBody||"");try{bodyText=JSON.stringify(JSON.parse(bodyText),null,2);}catch{}return '<details><summary>Round '+adminEsc(req.roundNumber||"?")+' · '+adminEsc(req.requestBytes||0)+' B · '+adminEsc(req.promptTokens||"—")+' tokens · '+adminEsc(req.model||"")+'</summary><pre>'+adminEsc(bodyText||req.note||(lang==="tr"?"İstek gövdesi kaydedilmedi.":"Request body was not stored."))+'</pre></details>';}).join("")+'</details>':"";return '<tr><td>'+adminEsc(adminDateTime(log.created_at))+'</td><td>'+adminEsc(log.username||"—")+'</td><td><span class="admin-log-filename" title="'+adminEsc(log.file_name||"")+'">'+adminEsc((log.details?.category==="vrf"?"[VRF] ":"")+(log.file_name||"—"))+'</span></td><td><span class="admin-pill '+status.className+'">'+adminEsc(status.label)+'</span></td><td>'+adminEsc(log.duration_seconds!=null?Math.round(log.duration_seconds)+"s":"—")+'</td><td><small>'+adminEsc(log.error_message||"—")+'</small>'+requestView+'</td></tr>';}).join("");
   $("#adminLogsEmpty").hidden=adminLogs.length>0;
  }catch(e){notify(e.message);$("#adminLogsBody").replaceChildren();$("#adminLogsEmpty").hidden=false;}
  finally{adminBusy=false;}
 }
 async function showAdmin(){const user=currentAuthUser;if(!user||!supabaseClient)return;adminButton.disabled=true;try{const check=await adminCall({action:"check"});if(currentAuthUser?.id!==user.id||check?.isAdmin!==true){adminVerified=false;adminPanel.hidden=true;adminButton.hidden=true;return;}adminVerified=true;document.body.classList.add("admin-panel-open");closeAccountDropdown();document.body.appendChild(adminPanel);adminPanel.hidden=false;$("#adminUsersView").hidden=false;startAdminUsersAutoRefresh();$("#adminLogsView").hidden=true;$("#adminUsageView").hidden=true;$("#adminAnnouncementsView").hidden=true;$("#adminMaintenanceView").hidden=true;$("#adminKeysView").hidden=true;renderAdminUsers();refreshAdmin();window.scrollTo(0,0);}catch(error){adminVerified=false;adminPanel.hidden=true;adminButton.hidden=true;debugLog("warn","admin:open-denied",{message:error?.message||String(error)});}finally{adminButton.disabled=false;}}
 function setAdminView(view){
  $("#adminUsersView").hidden=view!=="users";$("#adminKeysView").hidden=view!=="keys";
  $("#adminLogsView").hidden=view!=="logs";$("#adminKeyLogsView").hidden=view!=="keylogs";
  $("#adminUsageView").hidden=view!=="usage";$("#adminAnnouncementsView").hidden=view!=="announcements";$("#adminMaintenanceView").hidden=view!=="maintenance";
  document.querySelectorAll("[data-admin-view]").forEach(b=>b.classList.toggle("is-active",b.dataset.adminView===view));
  if(adminLogsPollTimer){clearInterval(adminLogsPollTimer);adminLogsPollTimer=null;}
  if(view==="users"){refreshAdmin();startAdminUsersAutoRefresh();}else stopAdminUsersAutoRefresh();
  if(view==="logs"){refreshAdminLogs();adminLogsPollTimer=setInterval(()=>{if(adminVerified&&!$("#adminLogsView").hidden)refreshAdminLogs();},5000);}
  if(view==="keylogs")refreshAdminKeyLogs();if(view==="usage")refreshAdminUsage();if(view==="announcements")refreshAdminAnnouncements();if(view==="maintenance")refreshAdminMaintenance();if(view==="keys")refreshAdminKeys();
 }
 async function refreshAdminKeyLogs(){
  if(!adminVerified||adminBusy)return;adminBusy=true;
  $("#adminKeyLogsBody").innerHTML='<tr><td colspan="5">Yükleniyor…</td></tr>';
  try{
   const d=await keyAdminCall({action:"all-logs",limit:200}),logs=d.logs||[];
   const labels={created:"KEY oluşturuldu",redeemed:"KEY kullanıldı / hesap açıldı",login:"KEY ile giriş yaptı",paused:"KEY durduruldu",resumed:"KEY devam ettirildi",duration_changed:"KEY süresi değiştirildi",revoked:"KEY iptal edildi",assigned:"KEY hesaba atandı",extended:"Üyelik uzatıldı",deleted:"KEY silindi",key_delete:"KEY silindi",key_create:"KEY oluşturuldu",key_create_admin_unlimited:"Sınırsız admin KEY oluşturuldu",key_replace:"Kullanıcının KEY’i değiştirildi",ban:"Kullanıcı banlandı / ban süresi veya nedeni güncellendi",unban:"Kullanıcının banı kaldırıldı",delete:"Kullanıcı hesabı silindi",kick:"Kullanıcı oturumdan atıldı",device_reset:"Kullanıcı cihazı sıfırlandı",account_deleted:"Hesap silindi",membership_extend:"Üyelik süresi uzatıldı"};
   $("#adminKeyLogsBody").innerHTML=logs.map(log=>'<tr><td>'+adminEsc(adminDateTime(log.created_at))+'</td><td>'+adminEsc(log.target_username||"—")+'</td><td>'+adminEsc(labels[log.action]||log.action)+'</td><td>'+adminEsc(log.actor_username||"—")+'</td><td><small>'+adminEsc(JSON.stringify(log.details||{}))+'</small></td></tr>').join("");
   $("#adminKeyLogsEmpty").hidden=logs.length>0;
  }catch(e){$("#adminKeyLogsBody").innerHTML='<tr><td colspan="5">'+adminEsc(e.message)+'</td></tr>';$("#adminKeyLogsEmpty").hidden=true;}
  finally{adminBusy=false;}
 }
 async function refreshAdminUsage(){
  if(!adminVerified||adminBusy)return;adminBusy=true;
  $("#adminUsageGrid").innerHTML='<p class="admin-usage-loading">'+adminEsc(t("adminUsageLoading"))+'</p>';
  try{
   const d=await adminCall({action:"usage-stats"});
   const fmt=n=>n==null?"—":Number(n).toLocaleString(lang==="tr"?"tr-TR":"en-US");
   const period=(key,data,limit)=>{
    const known=limit!=null&&Number(limit)>0,used=Number(data?.total||0);
    const pct=known?Math.min(100,Math.max(0,used/Number(limit)*100)):0;
    const remaining=known?Math.max(0,Number(data?.remaining??(Number(limit)-used))):null;
    return '<section class="quota-period"><div class="quota-period-head"><div><h4>'+adminEsc(t(key))+'</h4><small>'+adminEsc(t(key==="adminUsageMinute"?"adminUsageMinuteHint":"adminUsageDailyHint"))+'</small></div><span class="quota-limit">'+(known?fmt(limit)+' '+adminEsc(t("adminUsageRequests")):adminEsc(t("adminUsageUnknown")))+'</span></div><div class="quota-main"><div><strong>'+fmt(used)+'</strong><span>'+adminEsc(t("adminUsageUsed"))+'</span></div><div class="quota-remaining"><strong>'+(known?fmt(remaining):"—")+'</strong><span>'+adminEsc(t("adminUsageRemaining"))+'</span></div></div>'+(known?'<div class="quota-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(pct)+'"><span style="width:'+pct.toFixed(1)+'%"></span></div><div class="quota-percent">'+Math.round(pct)+'% '+adminEsc(t("adminUsageConsumed"))+'</div>':'<div class="quota-unknown">'+adminEsc(t("adminUsageNoLimit"))+'</div>')+'<div class="quota-breakdown"><div><span>'+adminEsc(t("adminUsageChat"))+'</span><b>'+fmt(data?.chat||0)+'</b></div><div><span>'+adminEsc(t("adminUsageAnalysis"))+'</span><b>'+fmt(data?.analysis||0)+'</b></div></div></section>';
   };
   const models=d.models||[];
   $("#adminUsageGrid").innerHTML=models.length?models.map(m=>'<article class="admin-usage-model"><div class="quota-model-head"><div><span class="quota-model-label">'+adminEsc(t("adminUsageModel"))+'</span><h3>'+adminEsc(m.model)+'</h3></div><span class="quota-model-status">'+adminEsc(t("adminUsageTracked"))+'</span></div><div class="quota-periods">'+period("adminUsageMinute",m.minute,m.limits?.minute)+period("adminUsageDaily",m.daily,m.limits?.daily)+'</div></article>').join(""):'<p class="admin-usage-empty">'+adminEsc(t("adminUsageNoData"))+'</p>';
  }catch(e){$("#adminUsageGrid").innerHTML='<p class="admin-usage-error">'+adminEsc(e.message)+'</p>';}
  finally{adminBusy=false;}
 }
 
  let adminAnnouncements=[],announcementChanges=[],editingAnnouncement=null,announcementBusy=false,activePublicAnnouncement=null,publicAnnouncements=[],publicAnnouncementsLoaded=false;
  const announcementKinds={info:{tr:"Bilgilendirme",en:"Information",priority:1},announcement:{tr:"Duyuru",en:"Announcement",priority:2},release:{tr:"Yenilikler",en:"What’s new",priority:3},warning:{tr:"Uyarı",en:"Warning",priority:4}};
  function announcementPriority(kind){return announcementKinds[kind]?.priority||0;}
  function updateAnnouncementNewButtonState(){const button=$("#announcementNewButton");if(!button)return;const active=adminAnnouncements.some(x=>x.is_published);button.disabled=active;button.title=active?(lang==="tr"?"Yayında bir duyuru var. İkinci duyuru için önce mevcut duyuruyu sil.":"An announcement is already published. Delete it before creating another."): "";}
  const announcementText=(item,key)=>item?.[key+(lang==="tr"?"_tr":"_en")]||item?.[key+"_en"]||"";
  function announcementKindLabel(kind){return announcementKinds[kind]?.[lang]||kind;}
  function latestReleaseVersion(){
   const versions=adminAnnouncements.filter(x=>x.kind==="release").map(x=>String(x.body_tr||"").trim()).filter(x=>/^v?\d+\.\d+\.\d+$/.test(x));
   if(!versions.length)return "v1.0.0";
   return versions.sort((a,b)=>{const av=a.replace(/^v/,"").split(".").map(Number),bv=b.replace(/^v/,"").split(".").map(Number);for(let i=0;i<3;i++){if(av[i]!==bv[i])return bv[i]-av[i];}return 0;})[0];
  }
  function updateAnnouncementBodyMode(){
   const release=$("#announcementKind").value==="release",label=$("#announcementBodyLabel"),field=$("#announcementBodyTr"),help=$("#announcementBodyHelp");
   label.textContent=release?(lang==="tr"?"Site sürümü":"Site version"):(lang==="tr"?"Mesaj":"Message");
   field.rows=release?1:4;field.maxLength=release?20:2000;field.placeholder=release?latestReleaseVersion():"";
   help.textContent=release?(lang==="tr"?"Mevcut sürüm: "+latestReleaseVersion()+". Yeni sürüm numarasını buraya yaz. İlk sürüm v1.0.0.":"Current version: "+latestReleaseVersion()+". Enter the new version here. The first release is v1.0.0."):(lang==="tr"?"Yalnızca Türkçe yaz. İngilizce sürüm otomatik hazırlanır.":"Write in Turkish. The English version is generated automatically.");
  }
  function renderAnnouncementChanges(){
   const host=$("#announcementChangelogRows");host.replaceChildren();
   announcementChanges.forEach((entry,index)=>{
    const row=document.createElement("div");row.className="announcement-change-row";
    const impact=document.createElement("small");impact.className="announcement-version-impact impact-"+(entry.version_impact||"patch");impact.textContent=(lang==="tr"?"SÜRÜM ETKİSİ: ":"VERSION IMPACT: ")+({major:"MAJOR · 1.0.0",minor:"MINOR · 0.1.0",patch:"PATCH · 0.0.1"}[entry.version_impact||"patch"]);row.append(impact);
    [["title_tr","Güncelleme başlığı"],["description_tr","Açıklama"]].forEach(([key,label])=>{const wrap=document.createElement("label");wrap.textContent=label;const input=document.createElement(key==="description_tr"?"textarea":"input");if(input.tagName==="TEXTAREA")input.rows=2;input.value=entry[key]||"";input.maxLength=key==="description_tr"?500:160;input.addEventListener("input",()=>entry[key]=input.value);wrap.append(input);row.append(wrap);});
    const remove=document.createElement("button");remove.type="button";remove.className="admin-quiet";remove.textContent=lang==="tr"?"Maddeyi sil":"Remove item";remove.addEventListener("click",()=>{announcementChanges.splice(index,1);renderAnnouncementChanges();});row.append(remove);host.append(row);
   });
  }
  function resetAnnouncementEditor(){editingAnnouncement=null;announcementChanges=[];$("#announcementForm").reset();$("#announcementId").value="";$("#announcementEditor").hidden=true;$("#announcementChangelogSection").hidden=true;updateAnnouncementBodyMode();renderAnnouncementChanges();}
  function editAnnouncement(item=null){
   editingAnnouncement=item;announcementChanges=Array.isArray(item?.changelog)?item.changelog.map(x=>({...x})):[];$("#announcementForm").reset();
   $("#announcementId").value=item?.id||"";$("#announcementKind").value=item?.kind||"info";$("#announcementTitleTr").value=item?.title_tr||"";$("#announcementBodyTr").value=item?.body_tr||"";
   $("#announcementEditorTitle").textContent=item?(lang==="tr"?"Duyuruyu düzenle":"Edit announcement"):(lang==="tr"?"Yeni duyuru":"New announcement");$("#announcementChangelogSection").hidden=$("#announcementKind").value!=="release";updateAnnouncementBodyMode();$("#announcementEditor").hidden=false;renderAnnouncementChanges();
  }
  function renderAdminAnnouncements(){
   updateAnnouncementNewButtonState();
   const host=$("#announcementAdminList");if(!adminAnnouncements.length){host.textContent=lang==="tr"?"Henüz duyuru yok.":"No announcements yet.";return;}
   host.innerHTML=adminAnnouncements.map(item=>'<article class="announcement-admin-item"><div><span class="announcement-kind-pill kind-'+adminEsc(item.kind)+'">'+adminEsc(announcementKindLabel(item.kind))+'</span><strong>'+adminEsc(announcementText(item,"title"))+'</strong><small>'+adminEsc(item.is_published?(lang==="tr"?"Yayında":"Published"):(lang==="tr"?"Taslak":"Draft"))+' · '+adminEsc(adminDateTime(item.updated_at))+'</small></div><div class="announcement-admin-actions"><button type="button" data-announcement-edit="'+adminEsc(item.id)+'">'+(lang==="tr"?"Düzenle":"Edit")+'</button><button type="button" class="danger" data-announcement-delete="'+adminEsc(item.id)+'">'+(lang==="tr"?"Sil":"Delete")+'</button></div></article>').join("");
   host.querySelectorAll("[data-announcement-edit]").forEach(b=>b.addEventListener("click",()=>editAnnouncement(adminAnnouncements.find(x=>x.id===b.dataset.announcementEdit))));
   host.querySelectorAll("[data-announcement-delete]").forEach(b=>b.addEventListener("click",async()=>{const item=adminAnnouncements.find(x=>x.id===b.dataset.announcementDelete);if(!item||!await vantageAdminConfirm(lang==="tr"?"Bu duyuru kalıcı olarak silinsin mi?":"Permanently delete this announcement?"))return;try{await adminCall({action:"announcements-delete",id:item.id});await refreshAdminAnnouncements();await loadPublicAnnouncements();}catch(e){notify(e.message);}}));
  }
  async function refreshAdminAnnouncements(){if(!adminVerified||announcementBusy)return;announcementBusy=true;$("#announcementAdminList").textContent=lang==="tr"?"Duyurular yükleniyor...":"Loading announcements...";try{const d=await adminCall({action:"announcements-list"});adminAnnouncements=d.announcements||[];renderAdminAnnouncements();}catch(e){$("#announcementAdminList").textContent=e.message;}finally{announcementBusy=false;}}
  async function loadPublicAnnouncements(){
   if(!supabaseClient||document.body.classList.contains("maintenance-checking")||document.body.classList.contains("maintenance-active"))return;
   try{const {data,error}=await supabaseClient.from("site_announcements").select("id,kind,title_tr,title_en,body_tr,body_en,changelog,published_at,updated_at").eq("is_published",true).order("published_at",{ascending:false}).limit(1);if(error)throw error;publicAnnouncementsLoaded=true;publicAnnouncements=data||[];activePublicAnnouncement=publicAnnouncements[0]||null;$("#siteAnnouncementBar").hidden=!activePublicAnnouncement;if(activePublicAnnouncement){$("#siteAnnouncementBar").className="site-announcement-bar kind-"+activePublicAnnouncement.kind;$("#siteAnnouncementKind").textContent=announcementKindLabel(activePublicAnnouncement.kind);$("#siteAnnouncementTitle").textContent=announcementText(activePublicAnnouncement,"title");}}catch(e){$("#siteAnnouncementBar").hidden=true;debugLog("warn","announcements:load-error",{message:e.message});}
  }
  function openPublicAnnouncement(item){
   if(!item)return;$("#siteAnnouncementModalKind").textContent=announcementKindLabel(item.kind);$("#siteAnnouncementModalKind").className="announcement-kind-label kind-"+item.kind;$("#siteAnnouncementModalTitle").textContent=announcementText(item,"title");$("#siteAnnouncementModalBody").textContent=announcementText(item,"body");const host=$("#siteAnnouncementChangelog");host.replaceChildren();
   if(item.kind==="release"&&Array.isArray(item.changelog)&&item.changelog.length){const heading=document.createElement("h3");heading.className="icon-spark";heading.setAttribute("aria-label",lang==="tr"?"Güncellemeler":"Updates");host.append(heading);item.changelog.forEach(c=>{const article=document.createElement("article"),title=document.createElement("strong"),desc=document.createElement("p");title.textContent=announcementText(c,"title");desc.textContent=announcementText(c,"description");article.append(title,desc);host.append(article);});}
   $("#siteAnnouncementModal").hidden=false;document.body.classList.add("announcement-open");
  }
  function closePublicAnnouncement(){$("#siteAnnouncementModal").hidden=true;document.body.classList.remove("announcement-open");}
  $("#siteAnnouncementOpen").addEventListener("click",()=>openPublicAnnouncement(activePublicAnnouncement));$("#siteAnnouncementClose").addEventListener("click",closePublicAnnouncement);$("#siteAnnouncementModal").addEventListener("click",e=>{if(e.target.id==="siteAnnouncementModal")closePublicAnnouncement();});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#siteAnnouncementModal").hidden)closePublicAnnouncement();});
  $("#announcementNewButton").addEventListener("click",()=>{if(adminAnnouncements.some(x=>x.is_published)){notify(lang==="tr"?"Zaten yayında bir duyuru var. İkinci duyuru için önce mevcut duyuruyu silmelisin.":"An announcement is already published. Delete it before creating another.");return;}editAnnouncement();});$("#announcementCancelButton").addEventListener("click",resetAnnouncementEditor);$("#announcementCancelBottom").addEventListener("click",resetAnnouncementEditor);
  $("#announcementKind").addEventListener("change",()=>{$("#announcementChangelogSection").hidden=$("#announcementKind").value!=="release";updateAnnouncementBodyMode();});
  $("#announcementAddChangeButton").addEventListener("click",()=>{announcementChanges.push({id:crypto.randomUUID(),title_tr:"",description_tr:"",commit:"",version_impact:"patch"});renderAnnouncementChanges();});
  $("#announcementDetectButton").addEventListener("click",async()=>{const button=$("#announcementDetectButton");button.disabled=true;button.textContent=lang==="tr"?"Dosyalar inceleniyor...":"Reviewing files...";try{const result=await adminCall({action:"announcements-detect",announcementTitle:$("#announcementTitleTr").value.trim()});const items=Array.isArray(result.changelog)?result.changelog.filter(entry=>entry?.priority==="high"||entry?.priority==="normal"):[];if(!items.length){notify(lang==="tr"?"Son 24 saatte başlığa uygun bir dosya değişikliği bulunamadı.":"No relevant file changes were found in the last 24 hours.");return;}const knownSet=new Set(announcementChanges.map(x=>x.commit).filter(Boolean));items.forEach(entry=>{if(!knownSet.has(entry.commit)){announcementChanges.push({id:crypto.randomUUID(),commit:entry.commit,title_tr:entry.title_tr||"Güncelleme",description_tr:entry.description_tr||"",priority:entry.priority==="high"?"high":"normal",category:entry.category||"",version_impact:["major","minor","patch"].includes(entry.version_impact)?entry.version_impact:"patch"});knownSet.add(entry.commit);}});announcementChanges.sort((a,b)=>({high:0,normal:1,low:2}[a.priority]??1)-({high:0,normal:1,low:2}[b.priority]??1));renderAnnouncementChanges();notify(lang==="tr"?items.length+" dosya değişikliği bulundu. Maddeleri kontrol edip kaydedebilirsin.":items.length+" file-change groups found. Review the items before saving.");}catch(e){notify((lang==="tr"?"Dosya değişiklikleri incelenemedi: ":"Could not review file changes: ")+e.message);}finally{button.disabled=false;button.textContent=lang==="tr"?"Dosya değişikliklerini tara":"Scan file changes";}});
  $("#announcementForm").addEventListener("submit",async e=>{e.preventDefault();if(!adminVerified||announcementBusy)return;announcementBusy=true;$("#announcementSaveButton").disabled=true;try{const kind=$("#announcementKind").value;const isRelease=kind==="release";const versionInput=$("#announcementBodyTr").value.trim();const body_tr=isRelease?(versionInput||$("#announcementBodyTr").placeholder):versionInput;const changelog=isRelease?announcementChanges.map(x=>({...x,title_tr:String(x.title_tr||"").trim(),description_tr:String(x.description_tr||"").trim()})).filter(x=>x.title_tr&&x.description_tr):[];if(isRelease&&!/^v\d+\.\d+\.\d+$/.test(body_tr)){notify("Sürüm v1.2.3 biçiminde olmalı; başında v bulunmalı.");return;}if(isRelease&&!changelog.length){notify("Yenilik paylaşmak için en az bir güncelleme maddesi eklemelisin.");return;}const payload={id:$("#announcementId").value||undefined,kind,title_tr:$("#announcementTitleTr").value,body_tr,is_published:true,changelog,published_at:editingAnnouncement?.published_at||null};await adminCall({action:"announcements-save",announcement:payload});resetAnnouncementEditor();announcementBusy=false;await refreshAdminAnnouncements();await loadPublicAnnouncements();notify(lang==="tr"?"Duyuru kaydedildi.":"Announcement saved.");}catch(e){notify(e.message);}finally{announcementBusy=false;$("#announcementSaveButton").disabled=false;}});
  function hideAdmin(){stopAdminUsersAutoRefresh();document.body.classList.remove("admin-panel-open");adminPanel.hidden=true;if(adminPanelHome)adminPanelHome.insertBefore(adminPanel,adminPanelHomeNext&&adminPanelHomeNext.parentNode===adminPanelHome?adminPanelHomeNext:null);}
 $(".brand").addEventListener("click",e=>{if(!currentAuthUser)return;e.preventDefault();closeAccountDropdown();hideAdmin();window.scrollTo({top:0,behavior:"smooth"});});
  function askAdminAction(type,id){$("#adminInlineNotice")?.remove();adminTarget=adminUsers.find(u=>u.id===id);if(!adminTarget||adminTarget.is_admin)return;adminAction=type;const alreadyBanned=!!(adminTarget.banned_until&&new Date(adminTarget.banned_until)>new Date());$("#adminActionTitle").textContent=type==="kick"?(lang==="tr"?"Hesaptan at":"Kick account"):t(type==="ban"?(alreadyBanned?"adminChangeDuration":"adminBan"):type==="unban"?"adminUnban":"adminDelete");$("#adminActionDescription").textContent=type==="kick"?(lang==="tr"?"Kullanıcının mevcut oturumları kapatılacak. Yeniden giriş için KEY'ini kullanması gerekir.":"The user's active sessions will be revoked. They will need their KEY to sign in again."):t(type==="ban"?"adminBanConfirm":type==="unban"?"adminUnbanConfirm":"adminDeleteConfirm");const editing=type==="ban"&&alreadyBanned;$("#adminEditOptions").hidden=!editing;const durationOption=$("#adminChangeDuration"),reasonOption=$("#adminChangeReason");if(durationOption)durationOption.checked=!editing;if(reasonOption)reasonOption.checked=!editing;$("#adminDurationSection").hidden=type!=="ban"||(editing&&!(durationOption?.checked??false));$("#adminReasonSection").hidden=type!=="ban"||(editing&&!(reasonOption?.checked??false));$("#adminReasonInput").value=type==="ban"?(adminTarget.ban_reason||""):"";$("#adminDurationInput").value="";setAdminDurationPreset(24);$("#adminManualToggle").hidden=false;$("#adminActionModal").hidden=false;}
 function setAdminDurationPreset(hours){document.querySelectorAll(".admin-duration-choice").forEach(b=>b.classList.toggle("is-selected",Number(b.dataset.hours)===hours));document.querySelector("#adminDurationInput").hidden=true;document.querySelector("#adminManualToggle").classList.remove("is-active");}
 function parseAdminDuration(raw){const value=raw.trim().toLowerCase();if(!value)throw new Error(t("adminDurationInvalid"));const re=/(\d+)\s*(min|mo|m|d|h)/g;let match,total=0,last=0,seen=new Set();while((match=re.exec(value))){if(value.slice(last,match.index).trim())throw new Error(t("adminDurationInvalid"));const unit=match[2];if(seen.has(unit)||Number(match[1])<1)throw new Error(t("adminDurationInvalid"));seen.add(unit);total+=Number(match[1])*(unit==="mo"?43200:unit==="d"?1440:unit==="h"?60:1);last=re.lastIndex;}if(!seen.size||value.slice(last).trim()||!Number.isSafeInteger(total)||total>52560000)throw new Error(t("adminDurationInvalid"));return total;}
 function closeAdminModal(){$("#adminActionModal").hidden=true;adminTarget=null;adminAction=null;}
 adminButton.addEventListener("click",()=>adminPanel.hidden?showAdmin():hideAdmin());document.querySelectorAll("[data-admin-view]").forEach(b=>b.addEventListener("click",()=>setAdminView(b.dataset.adminView)));document.querySelector("#adminLogsRefresh").addEventListener("click",refreshAdminLogs);document.querySelector("#adminUsageRefresh").addEventListener("click",refreshAdminUsage);document.querySelector("#adminBackButton").addEventListener("click",hideAdmin);document.querySelector("#adminRefreshButton").addEventListener("click",refreshAdmin);document.querySelector("#adminMaintenanceToggle").addEventListener("click",toggleAdminMaintenance);document.querySelector("#adminMaintenanceRefresh").addEventListener("click",refreshAdminMaintenance);document.querySelector("#adminSearchInput").addEventListener("input",renderAdminUsers);
 $("#adminUsersBody").addEventListener("click",async e=>{
  const b=e.target.closest("[data-act]");if(b){askAdminAction(b.dataset.act,b.dataset.id);return;}
  const changeKey=e.target.closest("[data-user-key]");if(changeKey){
   const newKey=await vantageAdminKeyModal();if(!newKey)return;
   changeKey.disabled=true;try{
    const result=await keyAdminCall({action:"replace-user-key",userId:changeKey.dataset.userKey,newKey});
    $("#adminKeyCreatedText").value=(result.keys||[]).map(k=>k.key).join("\n")||newKey;$("#adminKeyCreated").hidden=false;
    setAdminView("keys");await refreshAdmin();notify(lang==="tr"?"KEY değiştirildi. Kullanıcının oturumu sonlandırıldı; yeniden giriş için yeni KEY gerekli.":"KEY replaced. The user's session was ended; the new KEY is required to sign in.");
   }catch(error){notify(error.message);}finally{changeKey.disabled=false;}return;
  }
  const grant=e.target.closest("[data-membership]");if(grant){
   const adjustment=await vantageAdminAdjustDurationModal();if(adjustment===null)return;
   const seconds=parseKeyDuration(adjustment.duration);if(!seconds)throw new Error(lang==="tr"?"Geçerli süre gir. Örn: 30d, 12h, 45m":"Enter a valid duration, e.g. 30d, 12h, 45m");
   const signedSeconds=adjustment.mode==="subtract"?-seconds:seconds;
   grant.disabled=true;try{const result=await keyAdminCall({action:"adjust-membership",userId:grant.dataset.membership,seconds:signedSeconds});notify((lang==="tr"?"Üyelik süresi güncellendi. Yeni bitiş: ":"Membership duration updated. New expiry: ")+adminDateTime(result.expiresAt));await refreshAdminKeys();await refreshAdmin();}catch(error){debugLog("warn","admin:membership-adjust-failed",{userId:grant.dataset.membership,message:error.message});notify(error.message);}finally{grant.disabled=false;}return;
  }
  const reset=e.target.closest("[data-device-reset]");if(reset){
   if(!await vantageAdminConfirm("Bu hesabın tüm aktif oturumları kapatılacak ve cihaz bağlantısı sıfırlanacak. Kullanıcı aynı KEY ile yeniden giriş yapabilecek. Devam edilsin mi?"))return;
   reset.disabled=true;try{await keyAdminCall({action:"reset-device",userId:reset.dataset.deviceReset});notify("Cihaz sıfırlandı ve mevcut oturumlar kapatıldı. Kullanıcı aynı KEY ile yeniden giriş yapabilir.");}catch(error){notify(error.message);}finally{reset.disabled=false;}
  }
 });
 $("#adminCancelButton").addEventListener("click",closeAdminModal);
  $("#adminChangeDuration").addEventListener("change",e=>{$("#adminDurationSection").hidden=!e.target.checked;});
  $("#adminChangeReason").addEventListener("change",e=>{$("#adminReasonSection").hidden=!e.target.checked;});

 document.querySelectorAll(".admin-duration-choice").forEach(b=>b.addEventListener("click",()=>{setAdminDurationPreset(Number(b.dataset.hours));}));
 document.querySelector("#adminManualToggle").addEventListener("click",()=>{const input=document.querySelector("#adminDurationInput");const opening=input.hidden;input.hidden=!opening;document.querySelector("#adminManualToggle").classList.toggle("is-active",opening);document.querySelectorAll(".admin-duration-choice").forEach(b=>b.classList.remove("is-selected"));if(opening)input.focus();});
 $("#adminActionForm").addEventListener("submit",async e=>{e.preventDefault();if(!adminTarget||!adminAction||adminBusy)return;const action=adminAction,user=adminTarget;adminBusy=true;$("#adminConfirmButton").disabled=true;try{const body={action,userId:user.id};if(action==="delete")body.confirm=true;if(action==="ban"){const editing=!!(user.banned_until&&new Date(user.banned_until)>new Date());const changeDuration=!editing||$("#adminChangeDuration").checked,changeReason=!editing||$("#adminChangeReason").checked;if(changeReason)body.reason=$("#adminReasonInput").value.trim();if(changeDuration){const selected=document.querySelector(".admin-duration-choice.is-selected");body.durationMinutes=selected?Number(selected.dataset.hours)*60:parseAdminDuration($("#adminDurationInput").value);if(!Number.isFinite(body.durationMinutes)||body.durationMinutes<1||body.durationMinutes>52560000)throw new Error(t("adminDurationInvalid"));}if(editing&&!changeDuration&&!changeReason)throw new Error(lang==="tr"?"En az bir değişiklik seç.":"Select at least one change.");}await adminCall(body);$("#adminActionModal").hidden=true;adminAction=null;adminTarget=null;notify(t("adminDone"));await refreshAdmin();}catch(err){notify(err.message);}finally{adminBusy=false;$("#adminConfirmButton").disabled=false;}});

 function updateAuthUI(user){
  if(window.__vantageBanLocked)return;
  currentAuthUser=user||null;
  personalitySelectionConfirmed=!!(user?.user_metadata?.vantage_personality_setup_done===true||user?.user_metadata?.vantage_personality_mode==="friendly"||user?.user_metadata?.vantage_personality_mode==="professional");
  const loggedIn=!!user;
  if(!loggedIn){adminVerified=false;adminUsers=[];adminButton.hidden=true;if(!adminPanel.hidden)hideAdmin();}else checkAdmin(user);
  document.querySelectorAll(".login-trigger, .register-trigger").forEach(el=>el.hidden=loggedIn);
  $("#accountWrap").hidden=!loggedIn;
  $("#signedInLabel").replaceChildren();if(loggedIn){const icon=document.createElement("span");icon.className="profile-icon";icon.textContent=(user.user_metadata?.username||"U").slice(0,1).toUpperCase();const copy=document.createElement("span");copy.className="profile-copy";const label=document.createElement("small");label.textContent=lang==="tr"?"PROFİL":"PROFILE";const username=document.createElement("strong");username.textContent=user.user_metadata?.username||Oyuncu;copy.append(label,username);const chevron=document.createElement("span");chevron.className="profile-chevron";chevron.className="profile-chevron icon-chevron";$("#signedInLabel").append(icon,copy,chevron);$("#signedInLabel").setAttribute("aria-label",(lang==="tr"?"Profil: ":"Profile: ")+(user.user_metadata?.username||""));}else $("#signedInLabel").removeAttribute("aria-label");
  $("#accountUsernameValue").textContent=loggedIn?(user.user_metadata?.username||"VANTAGE"):"";
  $("#newChatButton").hidden=!loggedIn;
  $(".history-heading").hidden=!loggedIn;
  $("#chatHistoryList").hidden=!loggedIn;
  if(!loggedIn){
   closeAccountDropdown();chatSessions=[];activeChatId=null;currentVideoChatId=null;
   renderChatHistory();renderActiveChat();setChatEnabled(false);
  }else{
   loadChatSessions();
   const accountMode=user.user_metadata?.vantage_personality_mode;
   selectedPersonalityMode=accountMode==="professional"?"professional":"friendly";
   try{localStorage.setItem(PERSONALITY_STORAGE_KEY,selectedPersonalityMode);}catch{}
   activeChatId=chatSessions.length?chatSessions[chatSessions.length-1].id:null;
   currentVideoChatId=activeChatId;renderChatHistory();renderActiveChat();
   if(activeChatId)activateChatSession(activeChatId);else setChatEnabled(false);
   showPersonalitySetupIfNeeded();
   setTimeout(()=>askToResumePendingAnalysis(user),350);
  }
  $("#logoutButton").hidden=true;
  if(!loggedIn){$("#personalitySetupModal").hidden=true;document.body.classList.remove("personality-setup-open");}
 }

 function openAccountDropdown(){
  const panel=$("#accountDropdown"),button=$("#signedInLabel");
  panel.hidden=!panel.hidden;button.setAttribute("aria-expanded",String(!panel.hidden));
  if(!panel.hidden)resetAccountEditor();
 }
 function closeAccountDropdown(){ $("#accountDropdown").hidden=true;$("#signedInLabel").setAttribute("aria-expanded","false");resetAccountEditor(); }
 function resetAccountEditor(){
  $("#usernameSection").hidden=false;
  $("#usernameEditForm").hidden=true;
  $("#accountMessage").textContent="";
  $("#editUsernameInput").value=currentAuthUser?.user_metadata?.username||"";

 }
 $("#signedInLabel").addEventListener("click",openAccountDropdown);
 $("#editUsernameButton").addEventListener("click",()=>{
  $("#usernameSection").hidden=true;
  $("#usernameEditForm").hidden=false;$("#editUsernameInput").focus();
 });
 document.querySelectorAll("[data-cancel-edit]").forEach(button=>button.addEventListener("click",resetAccountEditor));
 $("#usernameEditForm").addEventListener("submit",async e=>{
  e.preventDefault();if(!currentAuthUser||authBusy)return;
  const newUsername=$("#editUsernameInput").value.trim();
  if(!/^[A-Za-z0-9_]{3,20}$/.test(newUsername)){showAccountMessage(t("usernameInvalid"),true);return;}
  setAccountBusy(true);
  try{
   const {data,error}=await supabaseClient.functions.invoke("admin-users",{body:{action:"username-change",username:newUsername}});
   if(error){let detail=null;try{if(error.context?.clone)detail=await error.context.clone().json();}catch{}throw new Error(detail?.error||error.message);}
   if(data?.error)throw new Error(data.error);
   const {data:refreshData,error:refreshError}=await supabaseClient.auth.refreshSession();
   if(refreshError)throw refreshError;
   currentAuthUser=refreshData.user||data.user||currentAuthUser;updateAuthUI(currentAuthUser);closeAccountDropdown();notify(t("settingsSaved"));
  }catch(error){showAccountMessage(error.message||readableAuthError(error),true);}
  finally{setAccountBusy(false);}
 });
 function showAccountMessage(message,isError=false){const el=$("#accountMessage");el.textContent=message;el.style.color=isError?"#ff7777":"";}
 function setAccountBusy(busy){
  authBusy=busy;document.querySelectorAll(".account-edit-form button").forEach(button=>button.disabled=busy);
 }
 async function handleAuthSubmit(e){
  e.preventDefault();if(authBusy)return;
  if(!supabaseClient){showAuthMessage(t("authError"),true);return;}
  const accessKey=$("#authAccessKey").value.trim().toUpperCase();
  if(!/^VNT-(?:[A-F0-9]{8}-){3}[A-F0-9]{8}$/.test(accessKey)){showAuthMessage(lang==="tr"?"Geçerli bir VANTAGE KEY girmelisin.":"Enter a valid VANTAGE KEY.",true);return;}
  setAuthBusy(true);
  try{
   const result=await supabaseClient.functions.invoke("auth-gateway",{body:{action:"validate-key",accessKey}});
   if(result.error){let details=null;try{if(result.error.context?.clone)details=await result.error.context.clone().json();else if(result.error.context?.json)details=await result.error.context.json();}catch{}throw new Error(details?.error||readableAuthError(result.error));}
   if(!result.data?.valid)throw new Error(lang==="tr"?"KEY doğrulanamadı.":"KEY could not be verified.");
   pendingAccessKey=accessKey;pendingKeyUsed=result.data.used===true;pendingKeyUsername=String(result.data.username||"");
   authKeyValidated=true;
   $("#authModal").hidden=true;
   $("#usernameSetupTitle").textContent=lang==="tr"?"Devam et":"Continue";
   $("#usernameSetupDescription").textContent=pendingKeyUsed?(lang==="tr"?"Bu KEY mevcut hesabına bağlı. Aynı kullanıcı adıyla giriş yap.":"This KEY is linked to an existing account. Continue with its username."):(lang==="tr"?"KEY doğrulandı. Yeni bir hesap oluşturmak için kullanıcı adı seç.":"KEY verified. Choose a username for your new account.");
   $("#usernameSetupInput").value=pendingKeyUsed?pendingKeyUsername:"";
   $("#usernameSetupInput").readOnly=pendingKeyUsed;
   $("#usernameSetupMessage").textContent="";
   $("#usernameSetupModal").hidden=false;
   document.body.classList.add("modal-open");
   $("#usernameSetupInput").focus();
  }catch(error){showAuthMessage(error.message||t("authError"),true);}
  finally{setAuthBusy(false);}
 }
 $("#authForm").addEventListener("submit",handleAuthSubmit);
 async function handleUsernameSetupSubmit(e){
  e.preventDefault();if(authBusy)return;
  const username=$("#usernameSetupInput").value.trim();
  if(!pendingAccessKey){closeUsernameSetup();showAuthMessage(lang==="tr"?"KEY doğrulama süresi sona erdi. Yeniden dene.":"KEY verification expired. Please try again.",true);return;}
  if(!/^[A-Za-z0-9_]{3,20}$/.test(username)){showUsernameSetupMessage(t("usernameInvalid"),true);return;}
  if(!supabaseClient){showUsernameSetupMessage(t("authError"),true);return;}
  setUsernameSetupBusy(true);
  try{
   const deviceProof=await getVantageDeviceIdentity();
   const {data,error}=await supabaseClient.functions.invoke("auth-gateway",{body:{action:"access",username,accessKey:pendingAccessKey,...deviceProof}});
   if(error){
    let details=null;try{if(error.context?.clone)details=await error.context.clone().json();else if(error.context?.json)details=await error.context.json();}catch{}
    if(details?.code==="ACCOUNT_BANNED"){accountBanLoginBlocked=true;renderAccountBanScreen({type:"banned",bannedUntil:details?.banned_until||"",reason:details?.reason||""});closeUsernameSetup();}
    else if(details?.code==="IP_BANNED"){renderAccountBanScreen({type:"ip",bannedUntil:details.banned_until||"",reason:details.reason||""});closeUsernameSetup();refreshSiteStatus();}
    else if(details?.code==="USERNAME_TAKEN")showUsernameSetupMessage(lang==="tr"?"Bu kullanıcı adı mevcut. Lütfen başka bir kullanıcı adı seç.":"This username is already taken. Please choose another one.",true);
    else showUsernameSetupMessage(details?.error||readableAuthError(error),true);
    return;
   }
   if(!data?.session)throw new Error(lang==="tr"?"KEY ile oturum açılamadı.":"Could not create a KEY session.");
   const {data:sessionData,error:sessionError}=await supabaseClient.auth.setSession(data.session);
   if(sessionError)throw sessionError;
   rememberAccessSession(sessionData.session);
   const signedInUser=sessionData.user||data.user;pendingAuthUser=signedInUser;
   await refreshSiteStatus();if(accountBanActive){closeUsernameSetup();return;}
   updateAuthUI(signedInUser);
   if(document.body.classList.contains("maintenance-active")){showUsernameSetupMessage(lang==="tr"?"Bu hesap bakım sırasında siteye erişemez.":"This account cannot access the site during maintenance.",true);return;}
   closeUsernameSetup();notify(lang==="tr"?"Hesap oluşturuldu ve giriş yapıldı.":"Account created and signed in.");
  }catch(error){showUsernameSetupMessage(readableAuthError(error),true);}
  finally{setUsernameSetupBusy(false);}
 }
 $("#usernameSetupForm").addEventListener("submit",handleUsernameSetupSubmit);
 document.addEventListener("keydown",event=>{
  if(accountBanActive){event.preventDefault();event.stopImmediatePropagation();return;}
  if(!document.body.classList.contains("maintenance-active")||modal?.hidden===false)return;
  if(event.key.length!==1||!/[a-z0-9]/i.test(event.key))return;
  maintenanceAdminCodeBuffer=(maintenanceAdminCodeBuffer+event.key.toLowerCase()).slice(-"vantagebl4zadmin".length);
  if(maintenanceAdminCodeBuffer==="vantagebl4zadmin"){
   maintenanceAdminCodeBuffer="";
   openAuth("login");
  }
 });
 $("#maintenanceRetry").addEventListener("click",refreshSiteStatus);

 if(supabaseClient){
  supabaseClient.auth.getSession().then(({data})=>{
   if(data.session)rememberAccessSession(data.session);else rememberAccessSession(null);
   pendingAuthUser=data.session?.user||null;
   refreshSiteStatus();
  });
  supabaseClient.auth.onAuthStateChange((_event,session)=>{
   if(session)rememberAccessSession(session);else rememberAccessSession(null);
   pendingAuthUser=session?.user||null;
   // Defer network calls until the Auth lock has been released.
   setTimeout(()=>refreshSiteStatus(),0);
  });
  startMaintenanceRealtime();
  setInterval(()=>{if(lastAccessToken)refreshAccountBanStatus();},3000);
  setInterval(()=>{if(pendingAuthUser&&!accountBanActive)refreshSiteStatus();},60000);
 }
 let savedLanguage="en";try{const stored=localStorage.getItem("vantage_language");if(stored==="tr"||stored==="en")savedLanguage=stored;}catch{}setLanguage(savedLanguage);
 const restoredAccessLock=readPersistedAccessLock();
 // Keep the login gate hidden during Supabase session restoration. The access
 // check will show it only when there is genuinely no valid session.
 if(restoredAccessLock)renderAccountBanScreen(restoredAccessLock);else setAuthGateRequired(false);

})();
