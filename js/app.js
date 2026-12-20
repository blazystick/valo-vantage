(() => {
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const words={
 tr:{
  language:"Dil",analysisModeLabel:"Analiz modu",detailedMode:"Detaylı",detailedModeHint:"Daha fazla ayrıntı",quickMode:"Hızlı",quickModeHint:"Daha kısa sürer",title:"Maç analizi",intro:"Videonu yükle ve başlat.",chooseVideo:"Video seç",dropVideo:'Videoyu buraya sürükle veya <u>bilgisayarından seç</u>',fileTypes:"MP4, MOV veya WEBM · En fazla 2 GB",remove:"Kaldır",analyze:"Analizi başlat",setupNote:"Önce bir video seç.",videoReview:"Video",analysisPending:"Bekliyor",importantMoments:"Önemli anlar",momentsEmpty:"",noPins:"Henüz işaret yok.",reviewNotes:"Video notları",reviewDescription:"Önemli anlar burada görünür.",timelineLegendOpen:"Renk açıklaması",timelineLegendKicker:"ZAMAN ÇİZELGESİ",timelineLegendTitle:"Önem Seviyeleri",timelineLegendIntro:"Renk, o anın maçta ne kadar önemli olduğunu gösterir.",timelineLegendCritical:"Kritik",timelineLegendCriticalDesc:"Roundun sonucunu değiştirebilecek anlar.",timelineLegendHigh:"Yüksek",timelineLegendHighDesc:"Maça belirgin etki eden anlar.",timelineLegendMedium:"Orta",timelineLegendMediumDesc:"Oyuna etki eden ama roundu tek başına belirlemeyen anlar.",timelineLegendLow:"Düşük",timelineLegendLowDesc:"Küçük hatalar ve kısa notlar.",timelineLegendClose:"Kapat",coachChat:"Sohbet",coachEyebrow:"",friendlyMode:"Samimi",professionalMode:"Profesyonel",personalityRequired:"Önce sohbet tarzını seç.",personalitySetupTitle:"Nasıl konuşalım?",personalitySetupDescription:"Bir konuşma tarzı seç. İstediğinde değiştirebilirsin.",personalitySetupFriendly:"Samimi",personalitySetupProfessional:"Profesyonel",personalitySetupFriendlyHint:"Rahat ve doğal.",personalitySetupProfessionalHint:"Net ve taktik odaklı.",newChatLabel:"Yeni sohbet",coachSubtitle:"VALORANT OYUN KOÇUN",chatHistoryTitle:"Mesajlar",notConnected:"Gemini hazır",coachIntro:"Önce maç videonu yükle. Analiz tamamlandığında sorularını cevaplayabilirim.",analyzing:"Video analiz ediliyor...",readyToAnalyze:"Video hazır. Analizi başlatabilirsin.",analysisStarting:"Hazırlanıyor...",analysisProcessing:"Video inceleniyor...",analysisDurationNote:"Süre, video ve bağlantı hızına göre değişir.",analysisDone:"Bitti.",resumeAnalysisTitle:"Devam edelim mi?",resumeAnalysisDescription:"Önceki videon bu cihazda duruyor. Kaldığın yerden devam edilsin mi?",resumeAnalysisNo:"Hayır",resumeAnalysisYes:"Evet, devam et",analysisFailed:"Video açılamadı. Tekrar deneyebilirsin.",analysisTitle:"Maç notları",chatLocked:"Mesaj...",chatTimeout:"Yanıt zaman aşımına uğradı. Tekrar deneyebilirsin.",chatSending:"Yanıt hazırlanıyor...",chatLogin:"Sohbet için önce giriş yap.",chatError:"Mesaj gönderilemedi. Biraz sonra tekrar dene.",chatEmpty:"Bir mesaj yaz.",chatPlaceholder:"Mesaj...",send:"Gönder",disclaimer:"Riot Games ile bağlantısı olmayan topluluk projesi.",invalid:"Lütfen MP4, MOV veya WEBM video seç.",tooLarge:"Video, Gemini'nin teknik sınırı olan 2 GB'ı aşamaz.",capacityError:"Şu an yoğunluk var. Birkaç dakika sonra tekrar dene. Videon silinmedi.",memoryError:"Bellek yetersiz. Diğer sekmeleri kapatıp tekrar dene.",durationTooLong:"Video en fazla 60 dakika olabilir.",durationChecking:"Video bilgisi okunuyor. Birkaç saniye bekleyip tekrar dene.",largeVideoArchiveSkipped:"Analiz tamamlandı ancak video çok büyük olduğu için cihazına arşivlenmedi. Sohbetin ve analiz raporun kayıtlı.",localOnly:"Görüntüler cihazında hazırlanır. Yalnızca seçilen kareler gönderilir.",analysisUnavailable:"Video analizi şu an kullanılamıyor.",chatUnavailable:"Sohbet henüz etkin değil.",chooseAgain:"Başka video seç",login:"Giriş yap",register:"Kayıt ol",loginTitle:"Giriş yap",registerTitle:"Hesap oluştur",loginDescription:"Kullanıcı adını ve şifreni yaz.",registerDescription:"Yeni bir hesap aç.",username:"Kullanıcı adı",usernamePlaceholder:"Kullanıcı adını gir",password:"Şifre",passwordPlaceholder:"Şifreni gir",authNote:"E-posta adresi gerekmiyor. Kullanıcı adın ve şifrenle devam edebilirsin.",authUnavailable:"Giriş yapılamadı.",logout:"Çıkış yap",welcome:"Giriş başarılı",usernameInvalid:"Kullanıcı adı 3-20 karakter olmalı; yalnızca harf, rakam ve alt çizgi kullan.",usernameTaken:"Bu kullanıcı adı dolu. Başka bir tane dene.",invalidCredentials:"Kullanıcı adı veya şifre hatalı.",signupSuccess:"Hesap açıldı.",loginSuccess:"Giriş yapıldı.",logoutSuccess:"Çıkış yapıldı.",authError:"Olmadı. Bilgilerini kontrol et.",accountSettings:"Hesap",settingsDescription:"Kullanıcı adını ve şifreni buradan değiştir.",edit:"Düzenle",newUsername:"Yeni kullanıcı adı",oldPassword:"Eski şifre",repeatPassword:"Yeni şifre tekrarı",cancel:"İptal",save:"Kaydet",newPassword:"Yeni şifre",passwordOptional:"Değiştirmek istemiyorsan boş bırak",saveChanges:"Değişiklikleri kaydet",settingsHint:"Şifre alanını boş bırakırsan şifren değişmez.",settingsSaved:"Kaydedildi.",settingsNoChanges:"Önce bir değişiklik yap.",settingsUsernameError:"Kullanıcı adı 3-20 karakter olmalı; yalnızca harf, rakam ve alt çizgi kullan.",settingsEmailConfirm:"Kullanıcı adı değişikliği Supabase tarafında onay bekliyor. E-posta değişikliği onayını kapatman gerekiyor.",adminPanel:"Yönetim",adminTitle:"Yönetim paneli",adminSubtitle:"Hesapları ve erişimleri yönet.",adminRefresh:"Yenile",adminSearch:"Kullanıcı ara...",adminUsers:"Kullanıcılar",adminAnnouncements:"Duyurular",adminTotal:"Toplam hesap",adminBanned:"Banlı hesap",adminAdmins:"Yönetici",adminUsername:"Kullanıcı adı",adminCreated:"Kayıt tarihi",adminLastSeen:"Son giriş",adminStatus:"Durum",adminActions:"İşlemler",adminActive:"Aktif",adminBannedStatus:"Banlı",adminAdminStatus:"Admin",adminBan:"Banla",adminUnban:"Banı kaldır",adminChangeDuration:"Süreyi / Sebebi Değiştir",adminChangeDurationOnly:"Süreyi değiştir",adminChangeReasonOnly:"Sebebi değiştir",adminDelete:"Hesabı sil",adminDuration:"Ban süresi",adminManual:"Manuel ayarlama",adminOneDay:"1 gün",adminSevenDays:"7 gün",adminUnlimited:"Süresiz",adminDurationHelp:"m = dakika, mo = ay (30 gün), d = gün, h = saat. Örn: 1m 2d 15h veya 1mo",adminDurationInvalid:"Geçersiz süre. Örn: 1m 2d 15h veya 1ay",adminReason:"Sebep / not",adminReasonPlaceholder:"İşlem nedenini yaz...",adminCancel:"Vazgeç",adminApply:"Onayla",adminDeleteConfirm:"Bu hesabı kalıcı olarak silmek istediğine emin misin?",adminBanConfirm:"Bu kullanıcıya belirtilen süre boyunca ban uygulansın mı?",adminUnbanConfirm:"Bu kullanıcının banı kaldırılsın mı?",adminNoUsers:"Kullanıcı bulunamadı.",adminNever:"Hiç",adminDone:"İşlem tamamlandı.",adminAnalysisLogs:"Analiz logları",adminGeminiUsage:"Gemini kota takibi",adminUsageNote:"Başarılı VANTAGE isteklerine göre hesaplanır; Google canlı kotası değildir.",adminUsageLoading:"Kota verileri yükleniyor...",adminUsageDisclaimer:"Günlük sayaç son 24 saati kapsar. Limiti bilinmeyen modellerde kalan kota hesaplanamaz.",adminUsageMinute:"Dakikalık",adminUsageDaily:"Günlük (son 24 saat)",adminUsageUsed:"Kullanılan",adminUsageRemaining:"Kalan",adminUsageLimit:"Başlangıç limiti",adminUsageChat:"Sohbet",adminUsageAnalysis:"Video analizi",adminUsageUnknown:"Limit tanımlı değil",adminUsageModel:"MODEL",adminUsageTracked:"İzleniyor",adminUsageRequests:"istek",adminUsageConsumed:"kullanıldı",adminUsageMinuteHint:"Her 60 saniyelik pencere",adminUsageDailyHint:"Son 24 saat",adminUsageNoLimit:"Bu model için limit bilgisi girilmemiş.",adminUsageNoData:"Henüz izlenen model verisi yok.",adminLogDate:"Tarih",adminLogUser:"Kullanıcı",adminLogFile:"Video",adminLogStatus:"Durum",adminLogDuration:"Süre",adminLogDetails:"Detay",adminLogsEmpty:"Henüz analiz kaydı yok.",adminEndsAt:"Ban bitişi",adminReasonLabel:"Sebep",adminMultiAccount:"Çoklu hesap"
 },
 en:{
  language:"Language",analysisModeLabel:"Analysis mode",detailedMode:"Detailed",detailedModeHint:"More detail",quickMode:"Quick",quickModeHint:"Faster review",title:"Analyze your match",intro:"Upload a video and start.",chooseVideo:"Choose a video",dropVideo:'Drag a video here or <u>choose from your computer</u>',fileTypes:"MP4, MOV or WEBM · Up to 2 GB",remove:"Remove",analyze:"Start analysis",setupNote:"Choose a video first.",videoReview:"Video",analysisPending:"Waiting",importantMoments:"Key moments",momentsEmpty:"",noPins:"No markers yet.",reviewNotes:"Video notes",reviewDescription:"Key moments will appear here.",timelineLegendOpen:"Color guide",timelineLegendKicker:"TIMELINE",timelineLegendTitle:"Importance Levels",timelineLegendIntro:"The color shows how much that moment matters in the match.",timelineLegendCritical:"Critical",timelineLegendCriticalDesc:"Moments that can turn the round around.",timelineLegendHigh:"High",timelineLegendHighDesc:"Moments that have a clear impact on the round.",timelineLegendMedium:"Medium",timelineLegendMediumDesc:"Moments that matter but do not decide the round on their own.",timelineLegendLow:"Low",timelineLegendLowDesc:"Small mistakes and minor notes.",timelineLegendClose:"Close",coachChat:"Chat",coachEyebrow:"",friendlyMode:"Friendly",professionalMode:"Professional",personalityRequired:"Before starting the analysis, choose Friendly or Professional mode in the chat section.",personalitySetupTitle:"Choose a style",personalitySetupDescription:"Choose a conversation style. You can change it any time.",personalitySetupFriendly:"Casual",personalitySetupProfessional:"Focused",personalitySetupFriendlyHint:"Relaxed and natural.",personalitySetupProfessionalHint:"Clear and focused on tactics.",newChatLabel:"New chat",coachSubtitle:"YOUR VALORANT GAME COACH",chatHistoryTitle:"Messages",notConnected:"Gemini ready",coachIntro:"Upload your match video first. Once the analysis is complete, I can answer your questions.",analyzing:"Analysing video...",readyToAnalyze:"Video is ready. Start the analysis when you are ready.",analysisStarting:"Preparing...",analysisProcessing:"Reviewing video...",analysisDurationNote:"Time depends on video length and connection.",analysisDone:"Done.",resumeAnalysisTitle:"Continue?",resumeAnalysisDescription:"Your previous video is saved on this device. Pick up where you left off?",resumeAnalysisNo:"No",resumeAnalysisYes:"Yes, continue",analysisFailed:"Could not open the video. Try again.",analysisTitle:"Match notes",chatLocked:"Message...",chatTimeout:"The request timed out. Please try again.",chatSending:"Preparing a reply...",chatLogin:"Log in to use the chat.",chatError:"Your message could not be sent. Try again shortly.",chatEmpty:"Write a message.",chatPlaceholder:"Message...",send:"Send",disclaimer:"Community project, not affiliated with Riot Games.",invalid:"Choose an MP4, MOV or WEBM video.",tooLarge:"The video cannot exceed Gemini's technical limit of 2 GB.",capacityError:"Things are busy right now. Try again in a few minutes. Your video is safe.",memoryError:"Not enough memory. Close other tabs and try again.",durationTooLong:"The video must be 60 minutes or shorter.",durationChecking:"Video metadata is still loading. Wait a few seconds and try again.",largeVideoArchiveSkipped:"Analysis completed, but this video was too large to archive on this device. Your chat and analysis report are saved.",localOnly:"Frames are prepared on your device. Only selected frames are sent.",analysisUnavailable:"Video analysis is unavailable right now.",chatUnavailable:"Chat is currently unavailable.",chooseAgain:"Choose another video",login:"Log in",register:"Sign up",loginTitle:"Log in",registerTitle:"Create account",loginDescription:"Enter your username and password.",registerDescription:"Create your account.",username:"Username",usernamePlaceholder:"Enter your username",password:"Password",passwordPlaceholder:"Enter your password",authNote:"No email address is needed. Continue with a username and password.",authUnavailable:"Could not log in.",logout:"Log out",welcome:"Signed in",usernameInvalid:"Username must be 3-20 characters using letters, numbers or underscores.",usernameTaken:"That username is already taken. Choose another.",invalidCredentials:"Username or password is incorrect.",signupSuccess:"Account created.",loginSuccess:"Signed in.",logoutSuccess:"Signed out.",authError:"That didn't work. Check your details.",accountSettings:"Account",settingsDescription:"Change your username or password.",edit:"Edit",newUsername:"New username",oldPassword:"Current password",repeatPassword:"Repeat new password",cancel:"Cancel",save:"Save",newPassword:"New password",passwordOptional:"Leave blank to keep your current password",saveChanges:"Save changes",settingsHint:"Leave the password field blank to keep your current password.",settingsSaved:"Saved.",settingsNoChanges:"Make a change first.",settingsUsernameError:"Username must be 3-20 characters using letters, numbers or underscores.",settingsEmailConfirm:"The username change is awaiting Supabase confirmation. Email-change confirmation must be disabled.",adminPanel:"Admin",adminTitle:"Admin panel",adminSubtitle:"Manage accounts and access.",adminRefresh:"Refresh",adminSearch:"Search users...",adminUsers:"Users",adminAnnouncements:"Announcements",adminTotal:"Total accounts",adminBanned:"Banned",adminAdmins:"Admins",adminUsername:"Username",adminCreated:"Created",adminLastSeen:"Last sign-in",adminStatus:"Status",adminActions:"Actions",adminActive:"Active",adminBannedStatus:"Banned",adminAdminStatus:"Admin",adminBan:"Ban",adminUnban:"Unban",adminChangeDuration:"Change Duration / Reason",adminChangeDurationOnly:"Change duration",adminChangeReasonOnly:"Change reason",adminDelete:"Delete account",adminDuration:"Ban duration",adminManual:"Manual adjustment",adminOneDay:"1 day",adminSevenDays:"7 days",adminUnlimited:"Indefinite",adminDurationHelp:"m = minute, mo = month (30 days), d = day, h = hour. Example: 1m 2d 15h or 1mo",adminDurationInvalid:"Invalid duration. Example: 1m 2d 15h or 1ay",adminReason:"Reason / note",adminReasonPlaceholder:"Enter a reason...",adminCancel:"Cancel",adminApply:"Confirm",adminDeleteConfirm:"Permanently delete this account?",adminBanConfirm:"Apply a ban for the selected duration?",adminUnbanConfirm:"Remove this user's ban?",adminNoUsers:"No users found.",adminNever:"Never",adminDone:"Action completed.",adminAnalysisLogs:"Analysis Logs",adminGeminiUsage:"Gemini quota tracking",adminUsageNote:"Calculated from successful VANTAGE requests; not Google live quota.",adminUsageLoading:"Loading quota data...",adminUsageDisclaimer:"Daily counter covers the last 24 hours. Remaining quota cannot be calculated for models with unknown limits.",adminUsageMinute:"Per minute",adminUsageDaily:"Daily (last 24 hours)",adminUsageUsed:"Used",adminUsageRemaining:"Remaining",adminUsageLimit:"Starting limit",adminUsageChat:"Chat",adminUsageAnalysis:"Video analysis",adminUsageUnknown:"No limit set",adminUsageModel:"MODEL",adminUsageTracked:"TRACKED",adminUsageRequests:"requests",adminUsageConsumed:"used",adminUsageMinuteHint:"Each 60-second window",adminUsageDailyHint:"Last 24 hours",adminUsageNoLimit:"No limit information is configured for this model.",adminUsageNoData:"No tracked model data yet.",adminLogDate:"Date",adminLogUser:"User",adminLogFile:"Video",adminLogStatus:"Status",adminLogDuration:"Duration",adminLogDetails:"Details",adminLogsEmpty:"No analysis logs yet.",adminEndsAt:"Ban ends",adminReasonLabel:"Reason",adminMultiAccount:"Multiple accounts"
 }
 };
 let lang="en",url=null,timer,authMode="login",analysisMode="detailed";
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
  if(accountBanActive)renderAccountBanScreen(activeAccountBanData);
  const sendButton=$("#sendChatButton");if(sendButton)sendButton.setAttribute("aria-label",lang==="tr"?"Mesajı gönder":"Send message");
  const profileLabel=$("#signedInLabel .profile-copy small");if(profileLabel)profileLabel.textContent=lang==="tr"?"PROFİL":"PROFILE";
  if(input.files[0]){$("#uploadTitle").textContent=lang==="tr"?"Video seçildi":"Video selected";$("#uploadSubtitle").textContent=t("chooseAgain")}
  if(analysisBusy&&analysisInferenceStarted){$("#momentsStatus").textContent=t("analysisProcessing");$("#momentsStatus").hidden=false;}
  setAuthMode(authMode);
  if(!window.__vantageAccessVerified||window.__vantageBanLocked)return;
  if(typeof renderChatHistory==="function"){renderChatHistory();renderActiveChat();}
  const maintenanceTab=document.querySelector('[data-admin-view="maintenance"]');
  if(maintenanceTab)maintenanceTab.textContent=lang==="tr"?"Bakım":"Maintenance";
  $("#adminMaintenanceTitle").textContent=lang==="tr"?"Sunucu bakımı":"Server maintenance";
  $("#adminMaintenanceHint").textContent=lang==="tr"?"Bakım açıkken adminler hariç siteye erişim kapatılır.":"Only admins can access the site while maintenance is on.";
  $("#adminMaintenanceRefresh").textContent=lang==="tr"?"Durumu yenile":"Refresh status";
  $("#adminMaintenanceNote").textContent=lang==="tr"?"Bakım açıldığında kullanıcılar hesaplarından çıkarılmaz. Adminler siteyi ve yönetim panelini kullanmaya devam eder. Bakımı buradan kapatabilirsin.":"Users are not signed out when maintenance starts. Admins keep access to the site and control panel. You can end maintenance here.";
  if(adminVerified){renderAdminUsers();if(!$("#adminAnnouncementsView").hidden)renderAdminAnnouncements();if(!$("#adminMaintenanceView").hidden)refreshAdminMaintenance();}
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
  const targetTime=Math.max(0,segmentStart+(segmentEnd-segmentStart)*fraction);
  const duration=Math.max(1,Number(selectedVideoDuration||video.duration||segmentEnd||1));
  const overall=Math.max(0,Math.min(1,targetTime/duration));
  const fill=track.querySelector(".upload-progress-fill"),head=track.querySelector(".upload-progress-head");
  if(fill)fill.style.width=(overall*100)+"%";
  if(head)head.style.left=(overall*100)+"%";

  if(Number.isFinite(targetTime)&&Math.abs((video.currentTime||0)-targetTime)>0.2){try{video.currentTime=targetTime;}catch{}}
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
  const serverGranularity=Number(init.chunkGranularity)||minimumChunkSize;
  const connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
  const downlink=Number(connection?.downlink)||0,effectiveType=String(connection?.effectiveType||"").toLowerCase();
  const initialTarget=effectiveType==="2g"||effectiveType==="slow-2g"||downlink>0&&downlink<3?minimumChunkSize:downlink>=15?32*1024*1024:16*1024*1024;
  let chunkSize=Math.max(serverGranularity,Math.min(32*1024*1024,initialTarget));
  debugLog("info","upload:chunk-size",{effectiveType:effectiveType||"unknown",downlinkMbps:downlink||null,chunkSizeMB:Number((chunkSize/1048576).toFixed(1)),serverGranularityMB:Number((serverGranularity/1048576).toFixed(1))});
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
   const desiredChunk=throughputMBps>=8?32*1024*1024:throughputMBps>=2?16*1024*1024:8*1024*1024;
   chunkSize=Math.max(serverGranularity,Math.min(32*1024*1024,Math.ceil(desiredChunk/serverGranularity)*serverGranularity));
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

async function extractFrameIntelligence(file){
  const video=document.createElement("video");video.muted=true;video.playsInline=true;video.preload="auto";
  const objectUrl=URL.createObjectURL(file);video.src=objectUrl;
  const waitFor=(event)=>new Promise((resolve,reject)=>{const done=()=>{cleanup();resolve();},fail=()=>{cleanup();reject(new Error("Video kareleri okunamadı."));},cleanup=()=>{video.removeEventListener(event,done);video.removeEventListener("error",fail);};video.addEventListener(event,done,{once:true});video.addEventListener("error",fail,{once:true});});
  try{
   if(video.readyState<1)await waitFor("loadedmetadata");
   const duration=Number(video.duration)||selectedVideoDuration||0;
   if(!duration)throw new Error("Video süresi okunamadı.");
   const maxFrames=analysisMode==="quick"?48:72;
   const scanInterval=Math.max(analysisMode==="quick"?3:1.5,duration/600);
   const scanCount=Math.max(1,Math.ceil(duration/scanInterval));
   const binCount=Math.min(maxFrames,Math.max(1,Math.ceil(duration/Math.max(scanInterval,duration/maxFrames))));
   const bins=Array.from({length:binCount},()=>({time:0,score:-1}));
   const scanCanvas=document.createElement("canvas");scanCanvas.width=192;scanCanvas.height=108;
   const scanContext=scanCanvas.getContext("2d",{willReadFrequently:true});
   let previousPixels=null;
   for(let i=0;i<=scanCount;i++){
    if(activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
    const sec=Math.min(duration,i*scanInterval);
    if(Math.abs(video.currentTime-sec)>0.01){const seeked=waitFor("seeked");video.currentTime=sec;await seeked;}
    scanContext.drawImage(video,0,0,scanCanvas.width,scanCanvas.height);
    const pixels=scanContext.getImageData(0,0,scanCanvas.width,scanCanvas.height).data;
    let score=0;
    if(previousPixels){for(let p=0;p<pixels.length;p+=4)score+=Math.abs(pixels[p]-previousPixels[p])+Math.abs(pixels[p+1]-previousPixels[p+1])+Math.abs(pixels[p+2]-previousPixels[p+2]);score/=((pixels.length/4)*3*255);}
    previousPixels=new Uint8ClampedArray(pixels);
    const binIndex=Math.min(binCount-1,Math.floor(sec/Math.max(0.001,duration)*binCount));
    if(score>bins[binIndex].score)bins[binIndex]={time:sec,score};
    if(i%20===0||i===scanCount){const pct=Math.round((i+1)/(scanCount+1)*35);$("#analyzeButton").textContent=pct+"%";debugLog("info","frames:scan",{sample:i+1,total:scanCount+1,timestampSeconds:sec,visualChange:Number(score.toFixed(4))});}
   }
   const times=bins.map((bin,index)=>bin.score>=0?bin.time:duration*(index+0.5)/binCount).sort((a,b)=>a-b);
   const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d",{willReadFrequently:true});
   const frames=[];
   for(let i=0;i<times.length;i++){
    if(activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
    const sec=times[i];
    if(Math.abs(video.currentTime-sec)>0.01){const seeked=waitFor("seeked");video.currentTime=sec;await seeked;}
    const scale=Math.min(1,640/Math.max(1,video.videoWidth));canvas.width=Math.max(1,Math.round(video.videoWidth*scale));canvas.height=Math.max(1,Math.round(video.videoHeight*scale));
    ctx.drawImage(video,0,0,canvas.width,canvas.height);
    let dataUrl=canvas.toDataURL("image/jpeg",0.48);
    if(dataUrl.length>70000){const compactCanvas=document.createElement("canvas");compactCanvas.width=480;compactCanvas.height=Math.max(1,Math.round(480*canvas.height/canvas.width));const compactContext=compactCanvas.getContext("2d");compactContext.drawImage(canvas,0,0,compactCanvas.width,compactCanvas.height);dataUrl=compactCanvas.toDataURL("image/jpeg",0.34);if(dataUrl.length>70000){compactCanvas.width=360;compactCanvas.height=Math.max(1,Math.round(360*canvas.height/canvas.width));compactContext.drawImage(canvas,0,0,compactCanvas.width,compactCanvas.height);dataUrl=compactCanvas.toDataURL("image/jpeg",0.24);}}
    frames.push({timestampSeconds:Number(sec.toFixed(2)),image:dataUrl});
    const pct=35+Math.round((i+1)/times.length*65);$("#analyzeButton").textContent=pct+"%";
    if(i%8===0||i===times.length-1)debugLog("info","frames:extract",{frame:i+1,total:times.length,timestampSeconds:sec});
   }
   return frames;=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const words={
 tr:{
  language:"Dil",analysisModeLabel:"Analiz modu",detailedMode:"Detaylı",detailedModeHint:"Daha fazla ayrıntı",quickMode:"Hızlı",quickModeHint:"Daha kısa sürer",title:"Maç analizi",intro:"Videonu yükle ve başlat.",chooseVideo:"Video seç",dropVideo:'Videoyu buraya sürükle veya <u>bilgisayarından seç</u>',fileTypes:"MP4, MOV veya WEBM · En fazla 2 GB",remove:"Kaldır",analyze:"Analizi başlat",setupNote:"Önce bir video seç.",videoReview:"Video",analysisPending:"Bekliyor",importantMoments:"Önemli anlar",momentsEmpty:"",noPins:"Henüz işaret yok.",reviewNotes:"Video notları",reviewDescription:"Önemli anlar burada görünür.",timelineLegendOpen:"Renk açıklaması",timelineLegendKicker:"ZAMAN ÇİZELGESİ",timelineLegendTitle:"Önem Seviyeleri",timelineLegendIntro:"Renk, o anın maçta ne kadar önemli olduğunu gösterir.",timelineLegendCritical:"Kritik",timelineLegendCriticalDesc:"Roundun sonucunu değiştirebilecek anlar.",timelineLegendHigh:"Yüksek",timelineLegendHighDesc:"Maça belirgin etki eden anlar.",timelineLegendMedium:"Orta",timelineLegendMediumDesc:"Oyuna etki eden ama roundu tek başına belirlemeyen anlar.",timelineLegendLow:"Düşük",timelineLegendLowDesc:"Küçük hatalar ve kısa notlar.",timelineLegendClose:"Kapat",coachChat:"Sohbet",coachEyebrow:"",friendlyMode:"Samimi",professionalMode:"Profesyonel",personalityRequired:"Önce sohbet tarzını seç.",personalitySetupTitle:"Nasıl konuşalım?",personalitySetupDescription:"Bir konuşma tarzı seç. İstediğinde değiştirebilirsin.",personalitySetupFriendly:"Samimi",personalitySetupProfessional:"Profesyonel",personalitySetupFriendlyHint:"Rahat ve doğal.",personalitySetupProfessionalHint:"Net ve taktik odaklı.",newChatLabel:"Yeni sohbet",coachSubtitle:"VALORANT OYUN KOÇUN",chatHistoryTitle:"Mesajlar",notConnected:"Gemini hazır",coachIntro:"Önce maç videonu yükle. Analiz tamamlandığında sorularını cevaplayabilirim.",analyzing:"Video analiz ediliyor...",readyToAnalyze:"Video hazır. Analizi başlatabilirsin.",analysisStarting:"Hazırlanıyor...",analysisProcessing:"Video inceleniyor...",analysisDurationNote:"Süre, video ve bağlantı hızına göre değişir.",analysisDone:"Bitti.",resumeAnalysisTitle:"Devam edelim mi?",resumeAnalysisDescription:"Önceki videon bu cihazda duruyor. Kaldığın yerden devam edilsin mi?",resumeAnalysisNo:"Hayır",resumeAnalysisYes:"Evet, devam et",analysisFailed:"Video açılamadı. Tekrar deneyebilirsin.",analysisTitle:"Maç notları",chatLocked:"Mesaj...",chatTimeout:"Yanıt zaman aşımına uğradı. Tekrar deneyebilirsin.",chatSending:"Yanıt hazırlanıyor...",chatLogin:"Sohbet için önce giriş yap.",chatError:"Mesaj gönderilemedi. Biraz sonra tekrar dene.",chatEmpty:"Bir mesaj yaz.",chatPlaceholder:"Mesaj...",send:"Gönder",disclaimer:"Riot Games ile bağlantısı olmayan topluluk projesi.",invalid:"Lütfen MP4, MOV veya WEBM video seç.",tooLarge:"Video, Gemini'nin teknik sınırı olan 2 GB'ı aşamaz.",capacityError:"Şu an yoğunluk var. Birkaç dakika sonra tekrar dene. Videon silinmedi.",memoryError:"Bellek yetersiz. Diğer sekmeleri kapatıp tekrar dene.",durationTooLong:"Video en fazla 60 dakika olabilir.",durationChecking:"Video bilgisi okunuyor. Birkaç saniye bekleyip tekrar dene.",largeVideoArchiveSkipped:"Analiz tamamlandı ancak video çok büyük olduğu için cihazına arşivlenmedi. Sohbetin ve analiz raporun kayıtlı.",localOnly:"Görüntüler cihazında hazırlanır. Yalnızca seçilen kareler gönderilir.",analysisUnavailable:"Video analizi şu an kullanılamıyor.",chatUnavailable:"Sohbet henüz etkin değil.",chooseAgain:"Başka video seç",login:"Giriş yap",register:"Kayıt ol",loginTitle:"Giriş yap",registerTitle:"Hesap oluştur",loginDescription:"Kullanıcı adını ve şifreni yaz.",registerDescription:"Yeni bir hesap aç.",username:"Kullanıcı adı",usernamePlaceholder:"Kullanıcı adını gir",password:"Şifre",passwordPlaceholder:"Şifreni gir",authNote:"E-posta adresi gerekmiyor. Kullanıcı adın ve şifrenle devam edebilirsin.",authUnavailable:"Giriş yapılamadı.",logout:"Çıkış yap",welcome:"Giriş başarılı",usernameInvalid:"Kullanıcı adı 3-20 karakter olmalı; yalnızca harf, rakam ve alt çizgi kullan.",usernameTaken:"Bu kullanıcı adı dolu. Başka bir tane dene.",invalidCredentials:"Kullanıcı adı veya şifre hatalı.",signupSuccess:"Hesap açıldı.",loginSuccess:"Giriş yapıldı.",logoutSuccess:"Çıkış yapıldı.",authError:"Olmadı. Bilgilerini kontrol et.",accountSettings:"Hesap",settingsDescription:"Kullanıcı adını ve şifreni buradan değiştir.",edit:"Düzenle",newUsername:"Yeni kullanıcı adı",oldPassword:"Eski şifre",repeatPassword:"Yeni şifre tekrarı",cancel:"İptal",save:"Kaydet",newPassword:"Yeni şifre",passwordOptional:"Değiştirmek istemiyorsan boş bırak",saveChanges:"Değişiklikleri kaydet",settingsHint:"Şifre alanını boş bırakırsan şifren değişmez.",settingsSaved:"Kaydedildi.",settingsNoChanges:"Önce bir değişiklik yap.",settingsUsernameError:"Kullanıcı adı 3-20 karakter olmalı; yalnızca harf, rakam ve alt çizgi kullan.",settingsEmailConfirm:"Kullanıcı adı değişikliği Supabase tarafında onay bekliyor. E-posta değişikliği onayını kapatman gerekiyor.",adminPanel:"Yönetim",adminTitle:"Yönetim paneli",adminSubtitle:"Hesapları ve erişimleri yönet.",adminRefresh:"Yenile",adminSearch:"Kullanıcı ara...",adminUsers:"Kullanıcılar",adminAnnouncements:"Duyurular",adminTotal:"Toplam hesap",adminBanned:"Banlı hesap",adminAdmins:"Yönetici",adminUsername:"Kullanıcı adı",adminCreated:"Kayıt tarihi",adminLastSeen:"Son giriş",adminStatus:"Durum",adminActions:"İşlemler",adminActive:"Aktif",adminBannedStatus:"Banlı",adminAdminStatus:"Admin",adminBan:"Banla",adminUnban:"Banı kaldır",adminChangeDuration:"Süreyi / Sebebi Değiştir",adminChangeDurationOnly:"Süreyi değiştir",adminChangeReasonOnly:"Sebebi değiştir",adminDelete:"Hesabı sil",adminDuration:"Ban süresi",adminManual:"Manuel ayarlama",adminOneDay:"1 gün",adminSevenDays:"7 gün",adminUnlimited:"Süresiz",adminDurationHelp:"m = dakika, mo = ay (30 gün), d = gün, h = saat. Örn: 1m 2d 15h veya 1mo",adminDurationInvalid:"Geçersiz süre. Örn: 1m 2d 15h veya 1ay",adminReason:"Sebep / not",adminReasonPlaceholder:"İşlem nedenini yaz...",adminCancel:"Vazgeç",adminApply:"Onayla",adminDeleteConfirm:"Bu hesabı kalıcı olarak silmek istediğine emin misin?",adminBanConfirm:"Bu kullanıcıya belirtilen süre boyunca ban uygulansın mı?",adminUnbanConfirm:"Bu kullanıcının banı kaldırılsın mı?",adminNoUsers:"Kullanıcı bulunamadı.",adminNever:"Hiç",adminDone:"İşlem tamamlandı.",adminAnalysisLogs:"Analiz logları",adminGeminiUsage:"Gemini kota takibi",adminUsageNote:"Başarılı VANTAGE isteklerine göre hesaplanır; Google canlı kotası değildir.",adminUsageLoading:"Kota verileri yükleniyor...",adminUsageDisclaimer:"Günlük sayaç son 24 saati kapsar. Limiti bilinmeyen modellerde kalan kota hesaplanamaz.",adminUsageMinute:"Dakikalık",adminUsageDaily:"Günlük (son 24 saat)",adminUsageUsed:"Kullanılan",adminUsageRemaining:"Kalan",adminUsageLimit:"Başlangıç limiti",adminUsageChat:"Sohbet",adminUsageAnalysis:"Video analizi",adminUsageUnknown:"Limit tanımlı değil",adminUsageModel:"MODEL",adminUsageTracked:"İzleniyor",adminUsageRequests:"istek",adminUsageConsumed:"kullanıldı",adminUsageMinuteHint:"Her 60 saniyelik pencere",adminUsageDailyHint:"Son 24 saat",adminUsageNoLimit:"Bu model için limit bilgisi girilmemiş.",adminUsageNoData:"Henüz izlenen model verisi yok.",adminLogDate:"Tarih",adminLogUser:"Kullanıcı",adminLogFile:"Video",adminLogStatus:"Durum",adminLogDuration:"Süre",adminLogDetails:"Detay",adminLogsEmpty:"Henüz analiz kaydı yok.",adminEndsAt:"Ban bitişi",adminReasonLabel:"Sebep",adminMultiAccount:"Çoklu hesap"
 },
 en:{
  language:"Language",analysisModeLabel:"Analysis mode",detailedMode:"Detailed",detailedModeHint:"More detail",quickMode:"Quick",quickModeHint:"Faster review",title:"Analyze your match",intro:"Upload a video and start.",chooseVideo:"Choose a video",dropVideo:'Drag a video here or <u>choose from your computer</u>',fileTypes:"MP4, MOV or WEBM · Up to 2 GB",remove:"Remove",analyze:"Start analysis",setupNote:"Choose a video first.",videoReview:"Video",analysisPending:"Waiting",importantMoments:"Key moments",momentsEmpty:"",noPins:"No markers yet.",reviewNotes:"Video notes",reviewDescription:"Key moments will appear here.",timelineLegendOpen:"Color guide",timelineLegendKicker:"TIMELINE",timelineLegendTitle:"Importance Levels",timelineLegendIntro:"The color shows how much that moment matters in the match.",timelineLegendCritical:"Critical",timelineLegendCriticalDesc:"Moments that can turn the round around.",timelineLegendHigh:"High",timelineLegendHighDesc:"Moments that have a clear impact on the round.",timelineLegendMedium:"Medium",timelineLegendMediumDesc:"Moments that matter but do not decide the round on their own.",timelineLegendLow:"Low",timelineLegendLowDesc:"Small mistakes and minor notes.",timelineLegendClose:"Close",coachChat:"Chat",coachEyebrow:"",friendlyMode:"Friendly",professionalMode:"Professional",personalityRequired:"Before starting the analysis, choose Friendly or Professional mode in the chat section.",personalitySetupTitle:"Choose a style",personalitySetupDescription:"Choose a conversation style. You can change it any time.",personalitySetupFriendly:"Casual",personalitySetupProfessional:"Focused",personalitySetupFriendlyHint:"Relaxed and natural.",personalitySetupProfessionalHint:"Clear and focused on tactics.",newChatLabel:"New chat",coachSubtitle:"YOUR VALORANT GAME COACH",chatHistoryTitle:"Messages",notConnected:"Gemini ready",coachIntro:"Upload your match video first. Once the analysis is complete, I can answer your questions.",analyzing:"Analysing video...",readyToAnalyze:"Video is ready. Start the analysis when you are ready.",analysisStarting:"Preparing...",analysisProcessing:"Reviewing video...",analysisDurationNote:"Time depends on video length and connection.",analysisDone:"Done.",resumeAnalysisTitle:"Continue?",resumeAnalysisDescription:"Your previous video is saved on this device. Pick up where you left off?",resumeAnalysisNo:"No",resumeAnalysisYes:"Yes, continue",analysisFailed:"Could not open the video. Try again.",analysisTitle:"Match notes",chatLocked:"Message...",chatTimeout:"The request timed out. Please try again.",chatSending:"Preparing a reply...",chatLogin:"Log in to use the chat.",chatError:"Your message could not be sent. Try again shortly.",chatEmpty:"Write a message.",chatPlaceholder:"Message...",send:"Send",disclaimer:"Community project, not affiliated with Riot Games.",invalid:"Choose an MP4, MOV or WEBM video.",tooLarge:"The video cannot exceed Gemini's technical limit of 2 GB.",capacityError:"Things are busy right now. Try again in a few minutes. Your video is safe.",memoryError:"Not enough memory. Close other tabs and try again.",durationTooLong:"The video must be 60 minutes or shorter.",durationChecking:"Video metadata is still loading. Wait a few seconds and try again.",largeVideoArchiveSkipped:"Analysis completed, but this video was too large to archive on this device. Your chat and analysis report are saved.",localOnly:"Frames are prepared on your device. Only selected frames are sent.",analysisUnavailable:"Video analysis is unavailable right now.",chatUnavailable:"Chat is currently unavailable.",chooseAgain:"Choose another video",login:"Log in",register:"Sign up",loginTitle:"Log in",registerTitle:"Create account",loginDescription:"Enter your username and password.",registerDescription:"Create your account.",username:"Username",usernamePlaceholder:"Enter your username",password:"Password",passwordPlaceholder:"Enter your password",authNote:"No email address is needed. Continue with a username and password.",authUnavailable:"Could not log in.",logout:"Log out",welcome:"Signed in",usernameInvalid:"Username must be 3-20 characters using letters, numbers or underscores.",usernameTaken:"That username is already taken. Choose another.",invalidCredentials:"Username or password is incorrect.",signupSuccess:"Account created.",loginSuccess:"Signed in.",logoutSuccess:"Signed out.",authError:"That didn't work. Check your details.",accountSettings:"Account",settingsDescription:"Change your username or password.",edit:"Edit",newUsername:"New username",oldPassword:"Current password",repeatPassword:"Repeat new password",cancel:"Cancel",save:"Save",newPassword:"New password",passwordOptional:"Leave blank to keep your current password",saveChanges:"Save changes",settingsHint:"Leave the password field blank to keep your current password.",settingsSaved:"Saved.",settingsNoChanges:"Make a change first.",settingsUsernameError:"Username must be 3-20 characters using letters, numbers or underscores.",settingsEmailConfirm:"The username change is awaiting Supabase confirmation. Email-change confirmation must be disabled.",adminPanel:"Admin",adminTitle:"Admin panel",adminSubtitle:"Manage accounts and access.",adminRefresh:"Refresh",adminSearch:"Search users...",adminUsers:"Users",adminAnnouncements:"Announcements",adminTotal:"Total accounts",adminBanned:"Banned",adminAdmins:"Admins",adminUsername:"Username",adminCreated:"Created",adminLastSeen:"Last sign-in",adminStatus:"Status",adminActions:"Actions",adminActive:"Active",adminBannedStatus:"Banned",adminAdminStatus:"Admin",adminBan:"Ban",adminUnban:"Unban",adminChangeDuration:"Change Duration / Reason",adminChangeDurationOnly:"Change duration",adminChangeReasonOnly:"Change reason",adminDelete:"Delete account",adminDuration:"Ban duration",adminManual:"Manual adjustment",adminOneDay:"1 day",adminSevenDays:"7 days",adminUnlimited:"Indefinite",adminDurationHelp:"m = minute, mo = month (30 days), d = day, h = hour. Example: 1m 2d 15h or 1mo",adminDurationInvalid:"Invalid duration. Example: 1m 2d 15h or 1ay",adminReason:"Reason / note",adminReasonPlaceholder:"Enter a reason...",adminCancel:"Cancel",adminApply:"Confirm",adminDeleteConfirm:"Permanently delete this account?",adminBanConfirm:"Apply a ban for the selected duration?",adminUnbanConfirm:"Remove this user's ban?",adminNoUsers:"No users found.",adminNever:"Never",adminDone:"Action completed.",adminAnalysisLogs:"Analysis Logs",adminGeminiUsage:"Gemini quota tracking",adminUsageNote:"Calculated from successful VANTAGE requests; not Google live quota.",adminUsageLoading:"Loading quota data...",adminUsageDisclaimer:"Daily counter covers the last 24 hours. Remaining quota cannot be calculated for models with unknown limits.",adminUsageMinute:"Per minute",adminUsageDaily:"Daily (last 24 hours)",adminUsageUsed:"Used",adminUsageRemaining:"Remaining",adminUsageLimit:"Starting limit",adminUsageChat:"Chat",adminUsageAnalysis:"Video analysis",adminUsageUnknown:"No limit set",adminUsageModel:"MODEL",adminUsageTracked:"TRACKED",adminUsageRequests:"requests",adminUsageConsumed:"used",adminUsageMinuteHint:"Each 60-second window",adminUsageDailyHint:"Last 24 hours",adminUsageNoLimit:"No limit information is configured for this model.",adminUsageNoData:"No tracked model data yet.",adminLogDate:"Date",adminLogUser:"User",adminLogFile:"Video",adminLogStatus:"Status",adminLogDuration:"Duration",adminLogDetails:"Details",adminLogsEmpty:"No analysis logs yet.",adminEndsAt:"Ban ends",adminReasonLabel:"Reason",adminMultiAccount:"Multiple accounts"
 }
 };
 let lang="en",url=null,timer,authMode="login",analysisMode="detailed";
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
  if(accountBanActive)renderAccountBanScreen(activeAccountBanData);
  const sendButton=$("#sendChatButton");if(sendButton)sendButton.setAttribute("aria-label",lang==="tr"?"Mesajı gönder":"Send message");
  const profileLabel=$("#signedInLabel .profile-copy small");if(profileLabel)profileLabel.textContent=lang==="tr"?"PROFİL":"PROFILE";
  if(input.files[0]){$("#uploadTitle").textContent=lang==="tr"?"Video seçildi":"Video selected";$("#uploadSubtitle").textContent=t("chooseAgain")}
  if(analysisBusy&&analysisInferenceStarted){$("#momentsStatus").textContent=t("analysisProcessing");$("#momentsStatus").hidden=false;}
  setAuthMode(authMode);
  if(!window.__vantageAccessVerified||window.__vantageBanLocked)return;
  if(typeof renderChatHistory==="function"){renderChatHistory();renderActiveChat();}
  const maintenanceTab=document.querySelector('[data-admin-view="maintenance"]');
  if(maintenanceTab)maintenanceTab.textContent=lang==="tr"?"Bakım":"Maintenance";
  $("#adminMaintenanceTitle").textContent=lang==="tr"?"Sunucu bakımı":"Server maintenance";
  $("#adminMaintenanceHint").textContent=lang==="tr"?"Bakım açıkken adminler hariç siteye erişim kapatılır.":"Only admins can access the site while maintenance is on.";
  $("#adminMaintenanceRefresh").textContent=lang==="tr"?"Durumu yenile":"Refresh status";
  $("#adminMaintenanceNote").textContent=lang==="tr"?"Bakım açıldığında kullanıcılar hesaplarından çıkarılmaz. Adminler siteyi ve yönetim panelini kullanmaya devam eder. Bakımı buradan kapatabilirsin.":"Users are not signed out when maintenance starts. Admins keep access to the site and control panel. You can end maintenance here.";
  if(adminVerified){renderAdminUsers();if(!$("#adminAnnouncementsView").hidden)renderAdminAnnouncements();if(!$("#adminMaintenanceView").hidden)refreshAdminMaintenance();}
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
  const targetTime=Math.max(0,segmentStart+(segmentEnd-segmentStart)*fraction);
  const duration=Math.max(1,Number(selectedVideoDuration||video.duration||segmentEnd||1));
  const overall=Math.max(0,Math.min(1,targetTime/duration));
  const fill=track.querySelector(".upload-progress-fill"),head=track.querySelector(".upload-progress-head");
  if(fill)fill.style.width=(overall*100)+"%";
  if(head)head.style.left=(overall*100)+"%";

  if(Number.isFinite(targetTime)&&Math.abs((video.currentTime||0)-targetTime)>0.2){try{video.currentTime=targetTime;}catch{}}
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
  const serverGranularity=Number(init.chunkGranularity)||minimumChunkSize;
  const connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
  const downlink=Number(connection?.downlink)||0,effectiveType=String(connection?.effectiveType||"").toLowerCase();
  const initialTarget=effectiveType==="2g"||effectiveType==="slow-2g"||downlink>0&&downlink<3?minimumChunkSize:downlink>=15?32*1024*1024:16*1024*1024;
  let chunkSize=Math.max(serverGranularity,Math.min(32*1024*1024,initialTarget));
  debugLog("info","upload:chunk-size",{effectiveType:effectiveType||"unknown",downlinkMbps:downlink||null,chunkSizeMB:Number((chunkSize/1048576).toFixed(1)),serverGranularityMB:Number((serverGranularity/1048576).toFixed(1))});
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
   const desiredChunk=throughputMBps>=8?32*1024*1024:throughputMBps>=2?16*1024*1024:8*1024*1024;
   chunkSize=Math.max(serverGranularity,Math.min(32*1024*1024,Math.ceil(desiredChunk/serverGranularity)*serverGranularity));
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

async function extractFrameIntelligence(file){
  const video=document.createElement("video");video.muted=true;video.playsInline=true;video.preload="auto";
  const objectUrl=URL.createObjectURL(file);video.src=objectUrl;
  const waitFor=(event)=>new Promise((resolve,reject)=>{const done=()=>{cleanup();resolve();},fail=()=>{cleanup();reject(new Error("Video kareleri okunamadı."));},cleanup=()=>{video.removeEventListener(event,done);video.removeEventListener("error",fail);};video.addEventListener(event,done,{once:true});video.addEventListener("error",fail,{once:true});});
  try{
   if(video.readyState<1)await waitFor("loadedmetadata");
   const duration=Number(video.duration)||selectedVideoDuration||0;
   if(!duration)throw new Error("Video süresi okunamadı.");
   const baseInterval=analysisMode==="quick"?1:0.67,maxFrames=analysisMode==="quick"?48:72;
   const desiredCount=Math.max(2,Math.ceil(duration/baseInterval)+1),sampleCount=Math.min(maxFrames,desiredCount);
   const times=Array.from({length:sampleCount},(_,index)=>duration*index/Math.max(1,sampleCount-1));
   const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d",{willReadFrequently:true});
   const frames=[];
   for(let i=0;i<times.length;i++){
    if(activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
    const sec=times[i];
    if(Math.abs(video.currentTime-sec)>0.01){const seeked=waitFor("seeked");video.currentTime=sec;await seeked;}
    const scale=Math.min(1,640/Math.max(1,video.videoWidth));canvas.width=Math.max(1,Math.round(video.videoWidth*scale));canvas.height=Math.max(1,Math.round(video.videoHeight*scale));
    ctx.drawImage(video,0,0,canvas.width,canvas.height);
     let dataUrl=canvas.toDataURL("image/jpeg",0.48);
     if(dataUrl.length>70000){const compactCanvas=document.createElement("canvas");compactCanvas.width=480;compactCanvas.height=Math.max(1,Math.round(480*canvas.height/canvas.width));const compactContext=compactCanvas.getContext("2d");compactContext.drawImage(canvas,0,0,compactCanvas.width,compactCanvas.height);dataUrl=compactCanvas.toDataURL("image/jpeg",0.34);if(dataUrl.length>70000){compactCanvas.width=360;compactCanvas.height=Math.max(1,Math.round(360*canvas.height/canvas.width));compactContext.drawImage(canvas,0,0,compactCanvas.width,compactCanvas.height);dataUrl=compactCanvas.toDataURL("image/jpeg",0.24);}}
     frames.push({timestampSeconds:Number(sec.toFixed(2)),image:dataUrl});
     if(i%8===0||i===times.length-1){const pct=Math.round((i+1)/times.length*100);$("#analyzeButton").textContent=pct+"%";debugLog("info","frames:extract",{frame:i+1,total:times.length,timestampSeconds:sec});}
   }
   return frames;
  }finally{video.removeAttribute("src");video.load();URL.revokeObjectURL(objectUrl);}
 }
 async function uploadAndAnalyzeVideoSegments(file,pendingRecord=null){
   const started=Date.now();
  const frames=Array.isArray(pendingRecord?.frames)&&pendingRecord.frames.length?pendingRecord.frames:await extractFrameIntelligence(file);
  await savePendingAnalysis(file,activeAnalysisIdempotencyKey,analysisMode,frames,pendingRecord?.analysisLogId||null);
  if(activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
  $("#momentsStatus").textContent=lang==="tr"?"Video genel maç akışı için Gemini'ye yükleniyor...":"Uploading video for full-match context...";
  $("#momentsStatus").hidden=false;
  const payloadFrames=frames.map(({timestampSeconds,image})=>({timestampSeconds,image}));
  let activeFile=null;
  try{
   const uploadedFile=await uploadVideoToGemini(file);
   if(activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
   activeFile=await waitForGeminiVideo(uploadedFile);
   if(activeAnalysisController?.signal.aborted)throw new DOMException("Cancelled","AbortError");
   geminiVideoFile=activeFile;
  }catch(videoError){
   if(activeAnalysisController?.signal.aborted||videoError?.name==="AbortError")throw new DOMException("Cancelled","AbortError");
   geminiVideoFile=null;
   debugLog("warn","analysis:hybrid-video-fallback",{message:videoError?.message||String(videoError),fallback:"selected-keyframes"});
   $("#momentsStatus").textContent=lang==="tr"?"Video yüklenemedi; seçilen karelerle analiz sürüyor...":"Video upload unavailable; continuing with selected keyframes...";
   analysisInferenceStarted=true;
   const fallback=await callAiCoach({action:"analyze-frames",language:lang,analysisMode,frameImages:payloadFrames,idempotencyKey:activeAnalysisIdempotencyKey,videoDurationSeconds:selectedVideoDuration},148000);
   if(!fallback?.analysis)throw new Error("Video yüklemesi başarısız oldu ve kare analizi sonuç döndürmedi.");
   fallback.analysis.frameIntelligence={sampledFrames:frames.length,method:"selected-keyframes-fallback",videoUploadedToGemini:false,videoFps:null};
   return {analysis:fallback.analysis};
  }
  analysisInferenceStarted=true;
  $("#momentsStatus").textContent=lang==="tr"?"Maçın tamamı ve seçilen önemli kareler birlikte inceleniyor...":"Reviewing the full match and selected keyframes together...";
  const result=await callAiCoach({action:"analyze-video",language:lang,analysisMode,fileUri:activeFile.uri,mimeType:activeFile.mimeType||file.type||"video/mp4",videoFps:1,frameImages:payloadFrames,idempotencyKey:activeAnalysisIdempotencyKey,videoDurationSeconds:selectedVideoDuration},148000);
  if(!result?.analysis)throw new Error("Hibrit maç analizi sonuç döndürmedi.");
  const merged=result.analysis;
  merged.frameIntelligence={sampledFrames:frames.length,method:"hybrid-video-1fps-plus-keyframes",videoUploadedToGemini:true,videoFps:1};
  debugLog("info","analysis:hybrid-complete",{elapsedMs:Date.now()-started,videoFps:1,sampledKeyframes:frames.length,videoFileName:activeFile.name||null});
  return {analysis:merged};
 }
 async function waitForGeminiVideo(file){
  const started=Date.now();debugLog("info","gemini:processing",{fileName:file.name,maxAttempts:100,initialPollIntervalMs:1500});
  for(let attempt=0;attempt<100;attempt++){
   const result=await callAiCoach({action:"file-status",name:file.name},30000),current=result.file||{};
   debugLog("info","gemini:status",{attempt:attempt+1,state:current.state||"unknown",elapsedMs:Date.now()-started});
   if(current.state==="ACTIVE"){debugLog("info","gemini:ready",{elapsedMs:Date.now()-started});return current;}
   if(current.state==="FAILED"){
    const detail=current.error?.message||current.error?.details||"Gemini dosyayı işleyemedi.";
    debugLog("error","gemini:failed",current);
    throw new Error("Gemini video dosyasını işleyemedi: "+detail);
   }
   $("#analyzeButton").textContent="100%";
   await new Promise(resolve=>setTimeout(resolve,attempt<10?1500:attempt<30?2500:4000));
  }
  throw new Error("Gemini videoyu hazırlamak için bekledi ancak işlem tamamlanmadı. Biraz sonra tekrar deneyebilirsin.");
 }
 async function startVideoAnalysis(file,pendingRecord=null){
  if(analysisBusy||analysisReady)return;
  if(!Number.isFinite(selectedVideoDuration)){notify(t("durationChecking"));return;}
  if(selectedVideoDuration>60*60){notify(t("durationTooLong"));$("#setupNote").textContent=t("durationTooLong");$("#setupNote").hidden=false;return;}
  if(!currentAuthUser){notify(t("chatLogin"));openAuth("login");$("#setupNote").textContent=t("chatLogin");$("#setupNote").hidden=false;$("#analyzeButton").textContent=t("analyze");return;}
  if(!personalitySelectionConfirmed){$(".chat-card")?.scrollIntoView({behavior:"smooth",block:"center"});$("#coachPersonalitySwitch")?.classList.add("needs-selection");$("#setupNote").textContent=t("personalityRequired");$("#setupNote").hidden=false;notify(t("personalityRequired"));return;}
  let analysisLogId=pendingRecord?.analysisLogId||null;
  const analysisStarted=Date.now();activeAnalysisIdempotencyKey=pendingRecord?.idempotencyKey||crypto.randomUUID();if(file.size>450*1024*1024){await deletePendingAnalysis();notify(lang==="tr"?"Bu video 450 MB üzeri olduğu için yenileme sonrası devam kaydı cihazda saklanamayacak. Analiz normal şekilde yapılacak.":"This video is over 450 MB, so a local resume copy cannot be saved. Analysis will continue normally.");}else await savePendingAnalysis(file,activeAnalysisIdempotencyKey,analysisMode,pendingRecord?.frames||null,analysisLogId);debugLog("info","analysis:start",{fileName:file.name,fileSizeBytes:file.size,userId:currentAuthUser?.id||null,resuming:!!pendingRecord});
  const writeAnalysisLog=async(status,errorMessage="")=>{try{if(!supabaseClient)return;const {data,error}=await supabaseClient.functions.invoke("analysis-log",{body:{status,log_id:analysisLogId,file_name:String(file.name||"").slice(0,255),file_size_bytes:file.size,video_duration_seconds:Number(selectedVideoDuration)||null,duration_seconds:Math.round((Date.now()-analysisStarted)/1000),error_message:errorMessage?String(errorMessage).slice(0,1000):null,details:{mime_type:file.type||null}}});if(error)throw error;if(data?.id)analysisLogId=data.id;}catch(logError){debugLog("warn","analysis-log:error",{message:logError?.message||String(logError)});}};
  analysisBusy=true;analysisInferenceStarted=false;activeAnalysisController=new AbortController();await writeAnalysisLog("processing");if(analysisLogId&&file.size<=450*1024*1024)await savePendingAnalysis(file,activeAnalysisIdempotencyKey,analysisMode,pendingRecord?.frames||null,analysisLogId);$("#analysisModeWrap").hidden=true;$("#videoPreview").pause();syncVideoControls();beginUploadTimeline();$("#momentsStatus").hidden=true;$("#analyzeButton").disabled=true;$("#analyzeButton").textContent=t("analysisStarting");$("#setupNote").textContent=t("analysisDurationNote");$("#setupNote").hidden=true;$("#analyzeButton").classList.add("is-loading");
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
  (Array.isArray(result.combatEncounters)?result.combatEncounters:[]).forEach((event,index)=>events.push({sec:Number(event.timestampSeconds)||0,startSec:Number(event.startSeconds),endSec:Number(event.endSeconds),title:event.title||("Çatışma "+(index+1)),importance:event.importance,kind:"combat"}));
  (Array.isArray(result.mistakes)?result.mistakes:[]).forEach((event,index)=>events.push({sec:Number(event.timestampSeconds)||0,startSec:Number(event.startSeconds),endSec:Number(event.endSeconds),title:event.title||("Hata "+(index+1)),importance:event.importance,kind:"mistake"}));
  (Array.isArray(result.rounds)?result.rounds:[]).forEach(round=>events.push({sec:Number(round.startSeconds)||0,startSec:Number(round.startSeconds),endSec:Number(round.endSeconds),title:"Round "+round.number,importance:"low",kind:"round"}));
  const duration=Math.max(1,$("#videoPreview").duration||1);
  const placed=[];
  const priority=event=>event.kind==="mistake"?4:event.kind==="combat"?3:1;
  const clustered=[];
  events.filter(event=>Number.isFinite(event.sec)&&event.sec>=0).sort((a,b)=>a.sec-b.sec).forEach(event=>{
   const near=clustered.find(item=>Math.abs(item.sec-event.sec)<12);
   if(!near){clustered.push({...event,clusterCount:1});return;}
   if(priority(event)>priority(near)){
    near.sec=event.sec;near.startSec=event.startSec;near.endSec=event.endSec;near.title=event.title;near.importance=event.importance;near.kind=event.kind;
   }
   near.clusterCount++;
   near.startSec=Math.min(Number.isFinite(near.startSec)?near.startSec:near.sec,Number.isFinite(event.startSec)?event.startSec:event.sec);
   near.endSec=Math.max(Number.isFinite(near.endSec)?near.endSec:near.sec,Number.isFinite(event.endSec)?event.endSec:event.sec);
  });
  clustered.sort((a,b)=>a.sec-b.sec).forEach((event)=>{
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
   const timeRange=formatClock(start)+" – "+formatClock(end),eventLabel=event.title+(event.clusterCount>1?" · +"+(event.clusterCount-1):"");range.title=timeRange+" — "+eventLabel;range.setAttribute("aria-label",timeRange+" — "+eventLabel);
   const rangeLabel=document.createElement("span");rangeLabel.className="timeline-range-label";rangeLabel.textContent=event.title;range.append(rangeLabel);
   range.addEventListener("click",()=>{activeTimelineEnd=end;seekVideoTo(start);$("#videoPreview").play().catch(()=>{});});track.append(range);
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
  const ready=!!enabled&&!!currentAuthUser&&!!activeChatId&&!chatBusy;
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
 let chatSessions=[];let activeChatId=null;let chatBusy=false;let currentVideoChatId=null;

 const VIDEO_DB_NAME="vantage-local-videos",VIDEO_DB_VERSION=4,VIDEO_STORE="archives",PENDING_STORE="pending-analysis";
 function openVideoDb(){
  return new Promise((resolve,reject)=>{
   if(!("indexedDB" in window)){reject(new Error("Bu tarayıcı yerel video depolamasını desteklemiyor."));return;}
   const request=indexedDB.open(VIDEO_DB_NAME,VIDEO_DB_VERSION);
   request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains(VIDEO_STORE))db.createObjectStore(VIDEO_STORE,{keyPath:"id"});if(!db.objectStoreNames.contains(PENDING_STORE))db.createObjectStore(PENDING_STORE,{keyPath:"id"});if(db.objectStoreNames.contains("analysis-cache"))db.deleteObjectStore("analysis-cache");};
   request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error||new Error("Yerel video deposu açılamadı."));
  });
 }
 async function savePendingAnalysis(file,key,mode,frames=null,analysisLogId=null){
  if(!currentAuthUser||file.size>450*1024*1024)return false;
  try{const db=await openVideoDb(),id=currentAuthUser.id;await new Promise((resolve,reject)=>{const tx=db.transaction(PENDING_STORE,"readwrite"),store=tx.objectStore(PENDING_STORE),get=store.get(id);get.onsuccess=()=>{const previous=get.result||{};store.put({id,userId:id,fileBlob:file,fileName:file.name,mimeType:file.type||"video/mp4",fileSize:file.size,idempotencyKey:key,analysisMode:mode,videoDurationSeconds:selectedVideoDuration,frames:frames||null,analysisLogId:analysisLogId||previous.analysisLogId||null,updatedAt:Date.now()});};tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||new Error("Local resume save failed"));tx.onabort=()=>reject(tx.error||new Error("Local resume save aborted"));});db.close();return true;}catch(error){debugLog("warn","resume:save-error",{message:error?.message||String(error)});return false;}
 }
 async function getPendingAnalysis(userId){
  try{const db=await openVideoDb(),record=await new Promise((resolve,reject)=>{const request=db.transaction(PENDING_STORE,"readonly").objectStore(PENDING_STORE).get(userId);request.onsuccess=()=>resolve(request.result||null);request.onerror=()=>reject(request.error);});db.close();return record&&record.userId===userId?record:null;}catch(error){debugLog("warn","resume:read-error",{message:error?.message||String(error)});return null;}
 }
 async function deletePendingAnalysis(userId=currentAuthUser?.id){
  if(!userId)return;try{const db=await openVideoDb();await new Promise((resolve,reject)=>{const tx=db.transaction(PENDING_STORE,"readwrite");tx.objectStore(PENDING_STORE).delete(userId);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});db.close();}catch(error){debugLog("warn","resume:delete-error",{message:error?.message||String(error)});}
 }
 async function askToResumePendingAnalysis(user){
  if(!user?.id||analysisBusy||pendingResumePromptActive)return;
  pendingResumePromptActive=true;
  const pending=await getPendingAnalysis(user.id);
  if(!pending?.fileBlob||!pending.idempotencyKey){pendingResumePromptActive=false;return;}
  let completedKey=null;try{completedKey=localStorage.getItem("vantage_completed_analysis_"+user.id);}catch{}
  if(completedKey===pending.idempotencyKey){await deletePendingAnalysis(user.id);pendingResumePromptActive=false;return;}
  const PENDING_ANALYSIS_TTL_MS=30*60*1000;
  const pendingAgeMs=Date.now()-Number(pending.updatedAt||pending.createdAt||0);
  if(!Number.isFinite(pendingAgeMs)||pendingAgeMs>=PENDING_ANALYSIS_TTL_MS){
   try{
    const {error}=await supabaseClient.rpc("expire_stale_ai_request",{p_key:pending.idempotencyKey});
    if(error)debugLog("warn","resume:expire-error",{message:error.message});
   }catch(error){debugLog("warn","resume:cleanup-error",{message:error?.message||String(error)});}
   await deletePendingAnalysis(user.id);
   pendingResumePromptActive=false;
   debugLog("info","resume:expired",{ageMinutes:Math.round(pendingAgeMs/60000),userId:user.id});
   return;
  }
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
   try{const {error}=await supabaseClient.rpc("expire_stale_ai_request",{p_key:pending.idempotencyKey});if(error)debugLog("warn","resume:unlock-error",{message:error.message});}catch(error){debugLog("warn","resume:unlock-error",{message:error?.message||String(error)});}
   await deletePendingAnalysis(user.id);pendingResumePromptActive=false;
   debugLog("info","resume:declined");return;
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
 const VIDEO_RETENTION_MS=7*24*60*60*1000;
 async function cleanupExpiredVideoArchives(){
  try{
   const db=await openVideoDb(),now=Date.now();
   await new Promise((resolve,reject)=>{
    const tx=db.transaction(VIDEO_STORE,"readwrite"),store=tx.objectStore(VIDEO_STORE),request=store.getAll();
    request.onsuccess=()=>{
     for(const record of request.result||[]){
      const savedAt=Number(record.savedAt)||0;
      if(!savedAt||now-savedAt>=VIDEO_RETENTION_MS)store.delete(record.id);
     }
    };
    request.onerror=()=>reject(request.error);
    tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||new Error("Süre dolmuş videolar temizlenemedi."));
   });
   db.close();
   debugLog("info","local-cleanup:done",{retentionDays:7});
  }catch(error){debugLog("warn","local-cleanup:error",{message:error?.message||String(error)});}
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
  document.querySelectorAll("[data-personality]").forEach(button=>{const active=button.dataset.personality===mode;button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active));button.disabled=!!session&&chatBusy;});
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
  const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
  const nodes=[];let node;
  while((node=walker.nextNode())){if(node.nodeValue)nodes.push({node,text:node.nodeValue});}
  nodes.forEach(item=>item.node.nodeValue="");
  const total=nodes.reduce((sum,item)=>sum+item.text.length,0);
  let shown=0;
  while(shown<total){
   const cursor=shown;
   let remaining=Math.min(1+Math.floor(Math.random()*3),total-shown);
   let nextText="";
   for(const item of nodes){
    const length=item.text.length;
    if(shown>=length){shown-=length;continue;}
    const take=Math.min(remaining,length-shown);
    const part=item.text.slice(shown,shown+take);
    item.node.nodeValue+=part;
    nextText+=part;
    remaining-=take;
    shown=0;
    if(remaining<=0)break;
   }
   shown=cursor+nextText.length;
   element.querySelectorAll("li").forEach(item=>item.classList.toggle("has-typed-content",!!item.textContent.trim()));
   const last=nextText.slice(-1);
   let delay=18+Math.random()*34;
   if(/[.!?…]/.test(last))delay+=110+Math.random()*150;
   else if(/[,;:]/.test(last))delay+=55+Math.random()*85;
   else if(/\n/.test(last))delay+=70+Math.random()*100;
   else if(/\s/.test(last))delay+=Math.random()*22;
   await new Promise(resolve=>setTimeout(resolve,delay));
  }
  element.querySelectorAll("li").forEach(item=>item.classList.add("has-typed-content"));
  element.classList.remove("is-typing");
 }
 function addChatMessage(role,message,save=true,showVideoSource=false,animate=false){
  $("#chatMessages").querySelectorAll(".chat-empty").forEach(node=>node.remove());
  const row=document.createElement("div");row.className=role==="user"?"coach-message user-message":"coach-message";
  if(showVideoSource&&role==="model"){const session=activeChat();if(session?.videoName){const source=document.createElement("a");source.className="chat-video-source-link";source.href="#reviewCard";source.textContent=(lang==="tr"?"VİDEO: ":"VIDEO: ")+session.videoName;source.title=lang==="tr"?"Bu sohbetin bağlı olduğu videoya git":"Jump to the video linked to this chat";source.addEventListener("click",event=>{event.preventDefault();openArchivedVideo(session.id);});row.append(source);}}
  const avatar=document.createElement("div");avatar.className="coach-avatar";avatar.textContent=role==="user"?"S":"C";
  const body=document.createElement("div");body.className="message-body";
  const name=document.createElement("strong");name.textContent=role==="user"?(currentAuthUser?.user_metadata?.username||"Sen"):"Vantage AI Coach";
  const content=document.createElement("div");content.className="rich-message";content.innerHTML=animate?"":renderMarkdown(message);
  body.append(name,content);row.append(avatar,body);$("#chatMessages").append(row);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight;
  if(save){const session=activeChat();if(session){session.messages.push({role,text:message,at:new Date().toISOString()});saveChatSessions();}}
  if(animate)animateCoachText(content,message);
  return content;
 }
 function renderActiveChat(){
  const box=$("#chatMessages");box.replaceChildren();const session=activeChat();renderPersonalityMode();
  if(!session){const empty=document.createElement("div");empty.className="chat-empty";empty.textContent=lang==="tr"?"Bir şey sormak için mesaj yaz.":"Write a message to get started.";box.append(empty);return;}
  if(!session.messages.length){if(session.analysis)return;const empty=document.createElement("div");empty.className="chat-empty";const p=document.createElement("p");p.textContent=lang==="tr"?"Bir şey sormak için mesaj yaz.":"Write a message to get started.";empty.append(p);box.append(empty);return;}
  session.messages.forEach((m,index)=>addChatMessage(m.role,m.text,false,index===0&&m.role==="model"&&!!session.videoName));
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
   if(!chatInput.disabled&&!chatBusy)$("#chatForm").requestSubmit();
  }
 });
 chatInput.addEventListener("input",()=>resizeChatInput(chatInput));
 resizeChatInput(chatInput);
 async function sendCoachMessage(e){
  e.preventDefault();const field=$("#chatInput"),message=field.value.trim();if(!message){notify(t("chatEmpty"));return;}
  if(!currentAuthUser){notify(t("chatLogin"));openAuth("login");return;}
  if(chatBusy)return;
  let session=activeChat();
  if(!session){const id=createChatSession(lang==="tr"?"Yeni sohbet":"New chat");session=chatSessions.find(item=>item.id===id);}
  if(!session){notify(t("chatError"));return;}
  currentVideoChatId=session.id;
  const hasAnalysisTitle=/^(Maç analizi|Match review)\s*[·-]\s*/.test(session.title||"");
  const chatMessages=session.messages.filter((item,index)=>!(index===0&&item.role==="model"&&(!!session.videoName||hasAnalysisTitle)));
  const history=chatMessages.slice(-12).map(m=>({role:m.role==="model"?"model":"user",text:m.text}));
  const isFirstMessage=history.length===0&&!session.analysis&&!session.videoName&&(["Yeni sohbet","New chat","Sohbet"].includes(session.title||"")||hasAnalysisTitle);
  const analysis=session.analysis&&typeof session.analysis==="object"?session.analysis:{};
  const attachedVideoUri=geminiVideoFile?.uri||"";
  chatBusy=true;field.value="";resizeChatInput(field);field.disabled=true;$("#chatForm button").disabled=true;addChatMessage("user",message);
  const pending=addChatMessage("model",lang==="tr"?"Vantage AI Coach yanıt hazırlıyor...":"Vantage AI Coach is preparing a reply...",false);
  try{
   debugLog("info","chat:request",{questionLength:message.length,historyCount:history.length,videoAttached:!!geminiVideoFile?.uri});const chatStarted=Date.now();
   const result=await callAiCoach({action:"chat",language:lang,analysis,fileUri:attachedVideoUri,mimeType:geminiVideoFile?.mimeType||"video/mp4",history,question:message,personalityMode:session.personalityMode==="professional"?"professional":"friendly"},140000);
   const reply=result.text||"";if(!reply)throw new Error("Gemini boş yanıt döndürdü.");
   if(isFirstMessage&&typeof result.title==="string"){
    const smartTitle=result.title.replace(/[\r\n]+/g," ").replace(/\s+/g," ").trim().slice(0,48);
    if(smartTitle){session.title=smartTitle;renderChatHistory();}
   }
   debugLog("info","chat:response",{elapsedMs:Date.now()-chatStarted,replyLength:reply.length});
   await animateCoachText(pending,reply);session.messages.push({role:"model",text:reply,at:new Date().toISOString()});saveChatSessions();
  }catch(error){pending.textContent=t("chatError")+" "+String(error?.message||"");field.value=message;resizeChatInput(field);debugLog("error","chat:error",describeError(error));}
  finally{chatBusy=false;setChatEnabled(true);field.focus();}
 }
 $("#chatForm").addEventListener("submit",sendCoachMessage);

 function setAuthMode(mode){
  authMode=mode==="register"?"register":"login";
  const registering=authMode==="register";
  $("#authTitle").textContent=t(registering?"registerTitle":"loginTitle");
  $("#authDescription").textContent=t(registering?"registerDescription":"loginDescription");
  $("#authSubmit").textContent=t(registering?"register":"login");
  $("#authPassword").autocomplete=registering?"new-password":"current-password";
  document.querySelectorAll("[data-auth-tab]").forEach(tab=>tab.classList.toggle("active",tab.dataset.authTab===authMode));
 }
 function openAuth(mode){setAuthMode(mode);const message=$("#authMessage");if(message){message.textContent="";message.style.color="";}modal.hidden=false;document.body.classList.add("modal-open");$("#authUsername").focus()}
 function closeAuth(){modal.hidden=true;document.body.classList.remove("modal-open")}
 document.querySelectorAll("[data-open-auth]").forEach(button=>button.addEventListener("click",()=>openAuth(button.dataset.openAuth)));
 document.querySelectorAll("[data-auth-tab]").forEach(button=>button.addEventListener("click",()=>setAuthMode(button.dataset.authTab)));
 $("#closeAuth").addEventListener("click",closeAuth);
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAccountDropdown()});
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

 let adminUsers=[],adminVerified=false,adminBusy=false,adminTarget=null,adminAction=null,adminLogs=[],adminMaintenanceEnabled=false,adminMaintenanceBusy=false,maintenanceStatusKnown=false,accountBanActive=false,accountBanLoginBlocked=false,activeAccountBanData=null,maintenanceStatusBusy=false,maintenanceStatusPending=false,maintenanceAdminCodeBuffer="",pendingAuthUser=null,accessUiInitialized=false,renderedAuthUserId=null;
 window.__vantageAccessVerified=false;window.__vantageBanLocked=false;
 const adminButton=$("#adminPanelButton"),adminPanel=$("#adminPanel");
 const adminEsc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const adminDate=v=>v?new Date(v).toLocaleDateString(lang==="tr"?"tr-TR":"en-US") :t("adminNever");
 const adminDateTime=v=>v?new Date(v).toLocaleString(lang==="tr"?"tr-TR":"en-US") :t("adminNever");
  const adminRemaining=v=>{if(!v)return t("adminNever");const ms=new Date(v).getTime()-Date.now();if(ms<=0)return lang==="tr"?"Süresi doldu":"Expired";if(ms>50*365.25*86400000)return lang==="tr"?"Süresiz":"Indefinite";let s=Math.floor(ms/1000),d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);const parts=[];if(d)parts.push(lang==="tr"?d+" gün":d+"d");if(h)parts.push(lang==="tr"?h+" saat":h+"h");if(!d&&!h&&m)parts.push(lang==="tr"?m+" dakika":m+"m");return parts.slice(0,2).join(" ")|| (lang==="tr"?"1 dakikadan az":"Less than 1 minute")};
 async function adminCall(body){const {data,error}=await supabaseClient.functions.invoke("admin-users",{body});if(error){let detail=error.message||"Request failed";try{const context=error.context;if(context?.clone){const payload=await context.clone().json().catch(()=>null);if(payload?.error)detail=payload.error;}}catch{}throw new Error(detail);}if(data?.error)throw new Error(data.error);return data||{};}
 function renderAccountBanScreen(ban){
  activeAccountBanData=ban||null;
  accountBanActive=!!ban;
  window.__vantageBanLocked=accountBanActive;
  document.body.classList.toggle("account-banned",accountBanActive);
  $("#accountBanScreen").hidden=!accountBanActive;
  if(!accountBanActive)return;
  document.body.classList.remove("maintenance-checking","maintenance-active");
  $("#maintenanceScreen").hidden=true;
  const ipBan=ban.type==="ip";
  $("#accountBanStatus").textContent=ipBan?(lang==="tr"?"AĞ ERİŞİMİ ENGELLENDİ":"NETWORK ACCESS BLOCKED"):(lang==="tr"?"HESAP ERİŞİMİ ENGELLENDİ":"ACCOUNT ACCESS RESTRICTED");
  $("#accountBanTitle").textContent=ipBan?(lang==="tr"?"Bu IP adresi banlandı":"This IP address is banned"):(lang==="tr"?"Hesabın banlandı":"Your account is banned");
  $("#accountBanMessage").textContent=ipBan?(lang==="tr"?"Bu internet bağlantısından VANTAGE'a erişemezsin. Ban kaldırılana veya süresi dolana kadar erişim kapalı kalır.":"This network connection cannot access VANTAGE until the ban is lifted or expires."):(lang==="tr"?"Bu hesapla VANTAGE'a erişemezsin. Ban kaldırılana veya süresi dolana kadar siteye giriş yapamazsın.":"This account cannot access VANTAGE until the ban is lifted or expires.");
  $("#accountBanReasonLabel").textContent=lang==="tr"?"Sebep":"Reason";
  $("#accountBanReason").textContent=ban.reason|| (lang==="tr"?"Belirtilmedi":"Not specified");
  $("#accountBanUntilLabel").textContent=lang==="tr"?"Bitiş":"Ends";
  $("#accountBanUntil").textContent=ban.bannedUntil?new Date(ban.bannedUntil).toLocaleString(lang==="tr"?"tr-TR":"en-US"):(lang==="tr"?"Süresiz":"Indefinite");
 }
 async function refreshSiteStatus(){
  if(!supabaseClient){document.body.classList.add("maintenance-checking");$("#maintenanceScreen").hidden=false;return;}
  if(maintenanceStatusBusy){maintenanceStatusPending=true;return;}
  maintenanceStatusBusy=true;
  try{
   const {data,error}=await supabaseClient.functions.invoke("site-status",{body:{}});
   if(error)throw error;
   if(typeof data?.maintenanceEnabled!=="boolean")throw new Error("Site access response was invalid.");
   maintenanceStatusKnown=true;
   const detectedBan=data.accountBan?{...data.accountBan,type:"account"}:data.ipBan?{...data.ipBan,type:"ip"}:null;
   if(detectedBan){accountBanLoginBlocked=false;accessUiInitialized=false;renderAccountBanScreen(detectedBan);return;}
   if(accountBanLoginBlocked){
    const blockedUntil=Date.parse(activeAccountBanData?.bannedUntil||"");
    if(Number.isFinite(blockedUntil)&&blockedUntil<=Date.now()){accountBanLoginBlocked=false;renderAccountBanScreen(null);}
    else{renderAccountBanScreen(activeAccountBanData||{reason:"",bannedUntil:""});return;}
   }
   renderAccountBanScreen(null);
   window.__vantageAccessVerified=true;
   document.body.classList.remove("maintenance-checking");
   const blocked=data.maintenanceEnabled&&!data.isAdmin;
   document.body.classList.toggle("maintenance-active",blocked);
   $("#maintenanceScreen").hidden=!blocked;
   $("#maintenanceTitle").textContent=blocked?(lang==="tr"?"Sunucu bakımda":"Server maintenance"):(lang==="tr"?"Bağlantı kontrol ediliyor":"Checking connection");
   $("#maintenanceMessage").textContent=blocked?(lang==="tr"?"Şu anda siteye erişilemiyor. Bakım tamamlandığında tekrar açılacak. Hesabından çıkış yapılmadı.":"The site is temporarily unavailable. It will return when maintenance is complete. You have not been signed out."):(lang==="tr"?"Sunucuya erişim açık.":"The site is available.");
   $("#maintenanceStatus").textContent=blocked?(lang==="tr"?"BAKIM ÇALIŞMASI SÜRÜYOR":"MAINTENANCE IN PROGRESS"):"";
   $("#maintenanceRetry").textContent=lang==="tr"?"Tekrar dene":"Try again";
   const registerTab=document.querySelector('[data-auth-tab="register"]');if(registerTab)registerTab.hidden=blocked;
   if(!blocked&&!publicAnnouncementsLoaded)loadPublicAnnouncements();
   const nextAuthUserId=pendingAuthUser?.id||null;
   if(!accessUiInitialized||renderedAuthUserId!==nextAuthUserId){
    accessUiInitialized=true;renderedAuthUserId=nextAuthUserId;updateAuthUI(pendingAuthUser);
   }
  }catch(error){
   debugLog("warn","maintenance:status-unavailable",{message:error?.message||String(error)});
   window.__vantageAccessVerified=false;
   if(!accountBanActive){
    document.body.classList.add("maintenance-checking");$("#maintenanceScreen").hidden=false;
    $("#maintenanceTitle").textContent=lang==="tr"?"Bağlantı kurulamadı":"Could not verify connection";
    $("#maintenanceMessage").textContent=lang==="tr"?"Hesap ve site erişimi doğrulanamadı. Güvenlik için içerik kapalı tutuluyor. Tekrar deneyebilirsin.":"Account and site access could not be verified. The page stays unavailable until the check succeeds.";
    $("#maintenanceStatus").textContent=lang==="tr"?"ERİŞİM DOĞRULANAMIYOR":"ACCESS CHECK UNAVAILABLE";
    $("#maintenanceRetry").textContent=lang==="tr"?"Tekrar dene":"Try again";
   }
  }finally{maintenanceStatusBusy=false;if(maintenanceStatusPending){maintenanceStatusPending=false;setTimeout(refreshSiteStatus,0);}}
 }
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
  if(!window.confirm(question))return;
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
 async function checkAdmin(user){adminVerified=false;adminButton.hidden=true;if(!user)return;try{const check=await adminCall({action:"check"});if(currentAuthUser?.id!==user.id||!check?.isAdmin)return;adminVerified=true;adminButton.hidden=false;}catch(error){debugLog("warn","admin:permission-error",{message:error?.message||String(error)});}}
 function renderAdminUsers(){
  const q=$("#adminSearchInput").value.trim().toLowerCase(),rows=adminUsers.filter(u=>(u.username+" "+u.id).toLowerCase().includes(q));
  $("#adminTotalCount").textContent=adminUsers.length;$("#adminBannedCount").textContent=adminUsers.filter(u=>u.banned_until&&new Date(u.banned_until)>new Date()).length;$("#adminCount").textContent=adminUsers.filter(u=>u.is_admin).length;
  $("#adminUsersBody").innerHTML=rows.map(u=>{
   const banned=u.banned_until&&new Date(u.banned_until)>new Date(),status=u.is_admin?t("adminAdminStatus"):banned?t("adminBannedStatus"):t("adminActive");
   const action=u.is_admin?"<span>—</span>":(banned?'<button data-act="ban" data-id="'+adminEsc(u.id)+'">'+t("adminChangeDuration")+'</button><button data-act="unban" data-id="'+adminEsc(u.id)+'">'+t("adminUnban")+'</button>':'<button data-act="ban" data-id="'+adminEsc(u.id)+'">'+t("adminBan")+'</button>')+'<button class="danger" data-act="delete" data-id="'+adminEsc(u.id)+'">'+t("adminDelete")+'</button>';
   const expiry=banned?'<small class="admin-ban-meta">'+t("adminEndsAt")+': '+adminEsc(adminRemaining(u.banned_until))+'</small>':"";
   const reason=banned&&u.ban_reason?'<small class="admin-ban-meta">'+t("adminReasonLabel")+': '+adminEsc(u.ban_reason)+'</small>':"";
   const multi=u.is_multi_account?'<small class="admin-ban-meta">'+t("adminMultiAccount")+'</small>':"";
   return '<tr><td><b>'+adminEsc(u.username)+'</b><small>'+adminEsc(u.id)+'</small></td><td>'+adminDate(u.created_at)+'</td><td>'+adminDate(u.last_sign_in_at)+'</td><td><span class="admin-pill '+(u.is_admin?"role":banned?"banned":"")+'">'+status+'</span>'+multi+expiry+reason+'</td><td><div class="admin-actions">'+action+'</div></td></tr>';
  }).join("");$("#adminEmpty").hidden=rows.length>0;
 }
 async function refreshAdmin(){if(!adminVerified||adminBusy)return;adminBusy=true;try{const d=await adminCall({action:"list",page:1,perPage:100});adminUsers=d.users||[];renderAdminUsers();}catch(e){notify(e.message);}finally{adminBusy=false;}}
 let adminLogsPollTimer=null;
 async function refreshAdminLogs(){
  if(!adminVerified||adminBusy)return;adminBusy=true;
  try{
   const d=await adminCall({action:"analysis-logs",limit:100});const cutoff=Date.now()-24*60*60*1000;adminLogs=(d.logs||[]).filter(log=>{const createdAt=Date.parse(log.created_at);return Number.isFinite(createdAt)&&createdAt>=cutoff;});
   $("#adminLogsBody").innerHTML=adminLogs.map(log=>{const statusMap={processing:{label:"PROCESSING",className:"processing"},success:{label:"SUCCESS",className:"success"},failed:{label:"FAILED",className:"banned"},declined:{label:"DECLINED",className:"declined"}};const status=statusMap[log.status]||{label:String(log.status||"UNKNOWN").toUpperCase(),className:""};return '<tr><td>'+adminEsc(adminDateTime(log.created_at))+'</td><td>'+adminEsc(log.username||"—")+'</td><td><span class="admin-log-filename" title="'+adminEsc(log.file_name||"")+'">'+adminEsc(log.file_name||"—")+'</span></td><td><span class="admin-pill '+status.className+'">'+adminEsc(status.label)+'</span></td><td>'+adminEsc(log.duration_seconds!=null?Math.round(log.duration_seconds)+"s":"—")+'</td><td><small>'+adminEsc(log.error_message||"—")+'</small></td></tr>';}).join("");
   $("#adminLogsEmpty").hidden=adminLogs.length>0;
  }catch(e){notify(e.message);$("#adminLogsBody").replaceChildren();$("#adminLogsEmpty").hidden=false;}
  finally{adminBusy=false;}
 }
 async function showAdmin(){const user=currentAuthUser;if(!user||!supabaseClient)return;adminButton.disabled=true;try{const check=await adminCall({action:"check"});if(currentAuthUser?.id!==user.id||check?.isAdmin!==true){adminVerified=false;adminPanel.hidden=true;adminButton.hidden=true;return;}adminVerified=true;closeAccountDropdown();$(".intro").hidden=true;$(".upload-card").hidden=true;$("#reviewCard").hidden=true;$(".chat-card").hidden=true;$("main.page-wrap>footer").hidden=true;adminPanel.hidden=false;$("#adminUsersView").hidden=false;$("#adminLogsView").hidden=true;$("#adminUsageView").hidden=true;$("#adminAnnouncementsView").hidden=true;$("#adminMaintenanceView").hidden=true;renderAdminUsers();refreshAdmin();window.scrollTo(0,0);}catch(error){adminVerified=false;adminPanel.hidden=true;adminButton.hidden=true;debugLog("warn","admin:open-denied",{message:error?.message||String(error)});}finally{adminButton.disabled=false;}}
 function setAdminView(view){
  $("#adminUsersView").hidden=view!=="users";
  $("#adminLogsView").hidden=view!=="logs";
  $("#adminUsageView").hidden=view!=="usage";$("#adminAnnouncementsView").hidden=view!=="announcements";$("#adminMaintenanceView").hidden=view!=="maintenance";
  document.querySelectorAll("[data-admin-view]").forEach(b=>b.classList.toggle("is-active",b.dataset.adminView===view));
  if(adminLogsPollTimer){clearInterval(adminLogsPollTimer);adminLogsPollTimer=null;}
  if(view==="logs"){refreshAdminLogs();adminLogsPollTimer=setInterval(()=>{if(adminVerified&&!$("#adminLogsView").hidden)refreshAdminLogs();},5000);}
  if(view==="usage")refreshAdminUsage();if(view==="announcements")refreshAdminAnnouncements();if(view==="maintenance")refreshAdminMaintenance();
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
   host.querySelectorAll("[data-announcement-delete]").forEach(b=>b.addEventListener("click",async()=>{const item=adminAnnouncements.find(x=>x.id===b.dataset.announcementDelete);if(!item||!confirm(lang==="tr"?"Bu duyuru kalıcı olarak silinsin mi?":"Permanently delete this announcement?"))return;try{await adminCall({action:"announcements-delete",id:item.id});await refreshAdminAnnouncements();await loadPublicAnnouncements();}catch(e){notify(e.message);}}));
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
  $("#announcementAddChangeButton").addEventListener("click",()=>{announcementChanges.push({id:crypto.randomUUID(),title_tr:"",description_tr:"",commit:""});renderAnnouncementChanges();});
  $("#announcementDetectButton").addEventListener("click",async()=>{const button=$("#announcementDetectButton");button.disabled=true;button.textContent=lang==="tr"?"Dosyalar inceleniyor...":"Reviewing files...";try{const result=await adminCall({action:"announcements-detect",announcementTitle:$("#announcementTitleTr").value.trim()});const items=Array.isArray(result.changelog)?result.changelog.filter(entry=>entry?.priority==="high"||entry?.priority==="normal"):[];if(!items.length){notify(lang==="tr"?"Son 24 saatte başlığa uygun bir dosya değişikliği bulunamadı.":"No relevant file changes were found in the last 24 hours.");return;}const knownSet=new Set(announcementChanges.map(x=>x.commit).filter(Boolean));items.forEach(entry=>{if(!knownSet.has(entry.commit)){announcementChanges.push({id:crypto.randomUUID(),commit:entry.commit,title_tr:entry.title_tr||"Güncelleme",description_tr:entry.description_tr||"",priority:entry.priority==="high"?"high":"normal",category:entry.category||""});knownSet.add(entry.commit);}});announcementChanges.sort((a,b)=>({high:0,normal:1,low:2}[a.priority]??1)-({high:0,normal:1,low:2}[b.priority]??1));renderAnnouncementChanges();notify(lang==="tr"?items.length+" dosya değişikliği bulundu. Maddeleri kontrol edip kaydedebilirsin.":items.length+" file-change groups found. Review the items before saving.");}catch(e){notify((lang==="tr"?"Dosya değişiklikleri incelenemedi: ":"Could not review file changes: ")+e.message);}finally{button.disabled=false;button.textContent=lang==="tr"?"Dosya değişikliklerini tara":"Scan file changes";}});
  $("#announcementForm").addEventListener("submit",async e=>{e.preventDefault();if(!adminVerified||announcementBusy)return;announcementBusy=true;$("#announcementSaveButton").disabled=true;try{const kind=$("#announcementKind").value;const isRelease=kind==="release";const versionInput=$("#announcementBodyTr").value.trim();const body_tr=isRelease?(versionInput||$("#announcementBodyTr").placeholder):versionInput;const changelog=isRelease?announcementChanges.map(x=>({...x,title_tr:String(x.title_tr||"").trim(),description_tr:String(x.description_tr||"").trim()})).filter(x=>x.title_tr&&x.description_tr):[];if(isRelease&&!/^v\d+\.\d+\.\d+$/.test(body_tr)){notify("Sürüm v1.2.3 biçiminde olmalı; başında v bulunmalı.");return;}if(isRelease&&!changelog.length){notify("Yenilik paylaşmak için en az bir güncelleme maddesi eklemelisin.");return;}const payload={id:$("#announcementId").value||undefined,kind,title_tr:$("#announcementTitleTr").value,body_tr,is_published:true,changelog,published_at:editingAnnouncement?.published_at||null};await adminCall({action:"announcements-save",announcement:payload});resetAnnouncementEditor();announcementBusy=false;await refreshAdminAnnouncements();await loadPublicAnnouncements();notify(lang==="tr"?"Duyuru kaydedildi.":"Announcement saved.");}catch(e){notify(e.message);}finally{announcementBusy=false;$("#announcementSaveButton").disabled=false;}});
  function hideAdmin(){adminPanel.hidden=true;$(".intro").hidden=false;$(".upload-card").hidden=false;$(".chat-card").hidden=false;$("main.page-wrap>footer").hidden=false;if($("#videoPreview").src)$("#reviewCard").hidden=false;}
 $(".brand").addEventListener("click",e=>{if(!currentAuthUser)return;e.preventDefault();closeAccountDropdown();hideAdmin();window.scrollTo({top:0,behavior:"smooth"});});
  function askAdminAction(type,id){$("#adminInlineNotice")?.remove();adminTarget=adminUsers.find(u=>u.id===id);if(!adminTarget||adminTarget.is_admin)return;adminAction=type;const alreadyBanned=!!(adminTarget.banned_until&&new Date(adminTarget.banned_until)>new Date());$("#adminActionTitle").textContent=t(type==="ban"?(alreadyBanned?"adminChangeDuration":"adminBan"):type==="unban"?"adminUnban":"adminDelete");$("#adminActionDescription").textContent=t(type==="ban"?"adminBanConfirm":type==="unban"?"adminUnbanConfirm":"adminDeleteConfirm");const editing=type==="ban"&&alreadyBanned;$("#adminEditOptions").hidden=!editing;const durationOption=$("#adminChangeDuration"),reasonOption=$("#adminChangeReason");if(durationOption)durationOption.checked=!editing;if(reasonOption)reasonOption.checked=!editing;$("#adminDurationSection").hidden=type!=="ban"||(editing&&!(durationOption?.checked??false));$("#adminReasonSection").hidden=type!=="ban"||(editing&&!(reasonOption?.checked??false));$("#adminReasonInput").value=type==="ban"?(adminTarget.ban_reason||""):"";$("#adminDurationInput").value="";setAdminDurationPreset("24");$("#adminManualToggle").hidden=false;$("#adminActionModal").hidden=false;}
 function setAdminDurationPreset(hours){document.querySelectorAll(".admin-duration-choice").forEach(b=>b.classList.toggle("is-selected",Number(b.dataset.hours)===hours));document.querySelector("#adminDurationInput").hidden=true;document.querySelector("#adminManualToggle").classList.remove("is-active");}
 function parseAdminDuration(raw){const value=raw.trim().toLowerCase();if(!value)throw new Error(t("adminDurationInvalid"));const re=/(\d+)\s*(mo|m|d|h)/g;let match,total=0,last=0,seen=new Set();while((match=re.exec(value))){if(value.slice(last,match.index).trim())throw new Error(t("adminDurationInvalid"));const unit=match[2];if(seen.has(unit)||Number(match[1])<1)throw new Error(t("adminDurationInvalid"));seen.add(unit);total+=Number(match[1])*(unit==="mo"?43200:unit==="d"?1440:unit==="h"?60:1);last=re.lastIndex;}if(!seen.size||value.slice(last).trim()||!Number.isSafeInteger(total)||total>52560000)throw new Error(t("adminDurationInvalid"));return total;}
 function closeAdminModal(){$("#adminActionModal").hidden=true;adminTarget=null;adminAction=null;}
 adminButton.addEventListener("click",showAdmin);document.querySelectorAll("[data-admin-view]").forEach(b=>b.addEventListener("click",()=>setAdminView(b.dataset.adminView)));document.querySelector("#adminLogsRefresh").addEventListener("click",refreshAdminLogs);document.querySelector("#adminUsageRefresh").addEventListener("click",refreshAdminUsage);document.querySelector("#adminBackButton").addEventListener("click",hideAdmin);document.querySelector("#adminRefreshButton").addEventListener("click",refreshAdmin);document.querySelector("#adminMaintenanceToggle").addEventListener("click",toggleAdminMaintenance);document.querySelector("#adminMaintenanceRefresh").addEventListener("click",refreshAdminMaintenance);document.querySelector("#adminSearchInput").addEventListener("input",renderAdminUsers);
 $("#adminUsersBody").addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(b)askAdminAction(b.dataset.act,b.dataset.id);});
 $("#adminCancelButton").addEventListener("click",closeAdminModal);
  $("#adminChangeDuration").addEventListener("change",e=>{$("#adminDurationSection").hidden=!e.target.checked;});
  $("#adminChangeReason").addEventListener("change",e=>{$("#adminReasonSection").hidden=!e.target.checked;});

 document.querySelectorAll(".admin-duration-choice").forEach(b=>b.addEventListener("click",()=>{setAdminDurationPreset(Number(b.dataset.hours));}));
 document.querySelector("#adminManualToggle").addEventListener("click",()=>{const input=document.querySelector("#adminDurationInput");const opening=input.hidden;input.hidden=!opening;document.querySelector("#adminManualToggle").classList.toggle("is-active",opening);document.querySelectorAll(".admin-duration-choice").forEach(b=>b.classList.remove("is-selected"));if(opening)input.focus();});
 $("#adminActionForm").addEventListener("submit",async e=>{e.preventDefault();if(!adminTarget||!adminAction||adminBusy)return;const action=adminAction,user=adminTarget;adminBusy=true;$("#adminConfirmButton").disabled=true;try{const body={action,userId:user.id};if(action==="ban"){const editing=!!(user.banned_until&&new Date(user.banned_until)>new Date());const changeDuration=!editing||$("#adminChangeDuration").checked,changeReason=!editing||$("#adminChangeReason").checked;if(changeReason)body.reason=$("#adminReasonInput").value.trim();if(changeDuration){const selected=document.querySelector(".admin-duration-choice.is-selected");body.durationMinutes=selected?Number(selected.dataset.hours)*60:parseAdminDuration($("#adminDurationInput").value);if(!Number.isFinite(body.durationMinutes)||body.durationMinutes<1||body.durationMinutes>52560000)throw new Error(t("adminDurationInvalid"));}if(editing&&!changeDuration&&!changeReason)throw new Error(lang==="tr"?"En az bir değişiklik seç.":"Select at least one change.");}if(action==="delete")body.confirm=true;await adminCall(body);closeAdminModal();notify(t("adminDone"));}catch(err){notify(err.message);}finally{adminBusy=false;$("#adminConfirmButton").disabled=false;await refreshAdmin();}});

 function updateAuthUI(user){
  if(!window.__vantageAccessVerified||window.__vantageBanLocked)return;
  currentAuthUser=user||null;
  personalitySelectionConfirmed=!!(user?.user_metadata?.vantage_personality_setup_done===true||user?.user_metadata?.vantage_personality_mode==="friendly"||user?.user_metadata?.vantage_personality_mode==="professional");
  const loggedIn=!!user;
  if(!loggedIn){adminVerified=false;adminUsers=[];adminButton.hidden=true;if(!adminPanel.hidden)hideAdmin();}else checkAdmin(user);
  document.querySelectorAll(".login-trigger, .register-trigger").forEach(el=>el.hidden=loggedIn);
  $("#accountWrap").hidden=!loggedIn;
  $("#signedInLabel").replaceChildren();if(loggedIn){const icon=document.createElement("span");icon.className="profile-icon";icon.textContent=(user.user_metadata?.username||"U").slice(0,1).toUpperCase();const copy=document.createElement("span");copy.className="profile-copy";const label=document.createElement("small");label.textContent=lang==="tr"?"PROFİL":"PROFILE";const username=document.createElement("strong");username.textContent=user.user_metadata?.username||"Oyuncu";copy.append(label,username);const chevron=document.createElement("span");chevron.className="profile-chevron";chevron.className="profile-chevron icon-chevron";$("#signedInLabel").append(icon,copy,chevron);$("#signedInLabel").setAttribute("aria-label",(lang==="tr"?"Profil: ":"Profile: ")+(user.user_metadata?.username||""));}else $("#signedInLabel").removeAttribute("aria-label");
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
  $("#logoutButton").hidden=!loggedIn;
  if(!loggedIn){$("#personalitySetupModal").hidden=true;document.body.classList.remove("personality-setup-open");}
 }

 function openAccountDropdown(){
  const panel=$("#accountDropdown"),button=$("#signedInLabel");
  panel.hidden=!panel.hidden;button.setAttribute("aria-expanded",String(!panel.hidden));
  if(!panel.hidden)resetAccountEditor();
 }
 function closeAccountDropdown(){ $("#accountDropdown").hidden=true;$("#signedInLabel").setAttribute("aria-expanded","false");resetAccountEditor(); }
 function resetAccountEditor(){
  $("#usernameSection").hidden=false;$("#passwordSection").hidden=false;
  $("#usernameEditForm").hidden=true;$("#passwordEditForm").hidden=true;
  $("#accountMessage").textContent="";
  $("#editUsernameInput").value=currentAuthUser?.user_metadata?.username||"";
  $("#oldPasswordInput").value="";$("#newPasswordInput").value="";$("#repeatPasswordInput").value="";$("#usernameChangePassword").value="";
 }
 $("#signedInLabel").addEventListener("click",openAccountDropdown);
 $("#editUsernameButton").addEventListener("click",()=>{
  $("#usernameSection").hidden=true;$("#passwordSection").hidden=true;
  $("#usernameEditForm").hidden=false;$("#editUsernameInput").focus();
 });
 $("#editPasswordButton").addEventListener("click",()=>{
  $("#usernameSection").hidden=true;$("#passwordSection").hidden=true;
  $("#passwordEditForm").hidden=false;$("#oldPasswordInput").focus();
 });
 document.querySelectorAll("[data-cancel-edit]").forEach(button=>button.addEventListener("click",resetAccountEditor));
 $("#usernameEditForm").addEventListener("submit",async e=>{
  e.preventDefault();if(!currentAuthUser||authBusy)return;
  const oldUsername=currentAuthUser.user_metadata?.username||"";
  const newUsername=$("#editUsernameInput").value.trim();
  if(!/^[A-Za-z0-9_]{3,20}$/.test(newUsername)){showAccountMessage(t("usernameInvalid"),true);return;}
  if(newUsername.toLowerCase()===oldUsername.toLowerCase()){resetAccountEditor();return;}
  const currentPassword=$("#usernameChangePassword").value;
  if(!currentPassword){showAccountMessage(lang==="tr"?"Devam etmek için mevcut şifreni gir.":"Enter your current password to continue.",true);return;}
  if(newUsername.toLowerCase()===currentPassword.toLowerCase()){showAccountMessage(lang==="tr"?"Kullanıcı adı ve şifre aynı olamaz.":"Username and password cannot be the same.",true);return;}
  setAccountBusy(true);
  try{
   const {error:verifyError}=await supabaseClient.auth.signInWithPassword({email:currentAuthUser.email,password:currentPassword});
   if(verifyError){showAccountMessage(lang==="tr"?"Mevcut şifre hatalı.":"Current password is incorrect.",true);return;}
   const {data:profileData,error:profileError}=await supabaseClient.from("profiles").update({username:newUsername}).eq("id",currentAuthUser.id).select("id");
   if(profileError)throw profileError;
   if(!profileData?.length)throw new Error("Profile update was not permitted.");
   const {data,error}=await supabaseClient.auth.updateUser({email:internalAuthEmail(newUsername),data:{username:newUsername}});
   if(error){await supabaseClient.from("profiles").update({username:oldUsername}).eq("id",currentAuthUser.id);throw error;}
   if(data.user?.email!==internalAuthEmail(newUsername)){showAccountMessage(t("settingsEmailConfirm"),true);return;}
   currentAuthUser=data.user;updateAuthUI(currentAuthUser);closeAccountDropdown();notify(t("settingsSaved"));
  }catch(error){showAccountMessage(readableAuthError(error),true);}
  finally{setAccountBusy(false);}
 });
 $("#passwordEditForm").addEventListener("submit",async e=>{
  e.preventDefault();if(!currentAuthUser||authBusy)return;
  const oldPassword=$("#oldPasswordInput").value,newPassword=$("#newPasswordInput").value,repeat=$("#repeatPasswordInput").value;
  if(newPassword.length<6){showAccountMessage(lang==="tr"?"Yeni şifre en az 6 karakter olmalı.":"New password must be at least 6 characters.",true);return;}
  if(newPassword.toLowerCase()===(currentAuthUser.user_metadata?.username||"").toLowerCase()){showAccountMessage(lang==="tr"?"Kullanıcı adı ve şifre aynı olamaz.":"Username and password cannot be the same.",true);return;}
  if(newPassword!==repeat){showAccountMessage(lang==="tr"?"Yeni şifreler eşleşmiyor.":"The new passwords do not match.",true);return;}
  setAccountBusy(true);
  try{
   const {error:verifyError}=await supabaseClient.auth.signInWithPassword({email:currentAuthUser.email,password:oldPassword});
   if(verifyError){showAccountMessage(lang==="tr"?"Eski şifre hatalı.":"Current password is incorrect.",true);return;}
   const {data,error}=await supabaseClient.auth.updateUser({password:newPassword});
   if(error)throw error;
   currentAuthUser=data.user||currentAuthUser;closeAccountDropdown();notify(t("settingsSaved"));
  }catch(error){showAccountMessage(readableAuthError(error),true);}
  finally{setAccountBusy(false);}
 });
 function showAccountMessage(message,isError=false){const el=$("#accountMessage");el.textContent=message;el.style.color=isError?"#ff7777":"";}
 function setAccountBusy(busy){
  authBusy=busy;document.querySelectorAll(".account-edit-form button").forEach(button=>button.disabled=busy);
 }
 async function handleAuthSubmit(e){
  e.preventDefault();
  if(authBusy)return;
  if(!supabaseClient){showAuthMessage(t("authError"),true);return}
  const username=$("#authUsername").value.trim();
  const password=$("#authPassword").value;
  if(!/^[A-Za-z0-9_]{3,20}$/.test(username)){showAuthMessage(t("usernameInvalid"),true);return}
  if(authMode==="register"&&username.toLowerCase()===password.toLowerCase()){showAuthMessage(lang==="tr"?"Kullanıcı adı ve şifre aynı olamaz.":"Username and password cannot be the same.",true);return}
  setAuthBusy(true);
  try{
   const action=authMode==="register"?"register":"login";
  if(action==="register"&&document.body.classList.contains("maintenance-active")){showAuthMessage(lang==="tr"?"Bakım sırasında yeni hesap açılamaz.":"New accounts cannot be created during maintenance.",true);setAuthBusy(false);return;}
   const {data,error}=await supabaseClient.functions.invoke("auth-gateway",{
    body:{action,username,email:internalAuthEmail(username),password}
   });

   if(error){
    let details=null;
    try{if(error.context?.clone)details=await error.context.clone().json();else if(error.context?.json)details=await error.context.json();}catch{}
    if(details?.code==="ACCOUNT_BANNED"){
     accountBanLoginBlocked=true;
     renderAccountBanScreen({bannedUntil:details?.banned_until||"",reason:details?.reason||""});
     closeAuth();
    }else if(details?.code==="IP_BANNED"){
     renderAccountBanScreen({type:"ip",bannedUntil:details.banned_until||"",reason:details.reason||""});
     closeAuth();
     refreshSiteStatus();
    }else if(/invalid.*login|invalid.*credentials|user not found/i.test(details?.error||error.message||"")){
     showAuthMessage(t("invalidCredentials"),true);
    }else{
     showAuthMessage(details?.error||readableAuthError(error),true);
    }
    return;
   }
   if(data?.session){
    document.body.classList.add("maintenance-checking");
    $("#maintenanceScreen").hidden=false;
    const {data:sessionData,error:sessionError}=await supabaseClient.auth.setSession(data.session);
    if(sessionError)throw sessionError;
    const signedInUser=sessionData.user||data.user;
    pendingAuthUser=signedInUser;
    await refreshSiteStatus();
    if(accountBanActive){closeAuth();return;}
    updateAuthUI(signedInUser);
    if(document.body.classList.contains("maintenance-checking")){
     showAuthMessage(lang==="tr"?"Hesap erişimi doğrulanamadı. Güvenlik için site kilitli tutuluyor. Tekrar dene.":"Account access could not be verified. The site remains locked for security. Please retry.",true);
     return;
    }
    if(document.body.classList.contains("maintenance-active")){
     showAuthMessage(lang==="tr"?"Bu hesap bakım sırasında siteye erişemez.":"This account cannot access the site during maintenance.",true);
     return;
    }
    closeAuth();notify(action==="register"?t("signupSuccess"):t("loginSuccess"));
   }else if(action==="register"){
    showAuthMessage(lang==="tr"?"Kayıt alındı ancak oturum açılamadı. Supabase'de e-posta doğrulamasının kapalı olduğunu kontrol et.":"Account created, but no session was returned. Check that email confirmation is disabled in Supabase.",true);
   }else{
    showAuthMessage(t("invalidCredentials"),true);
   }
  }catch(error){showAuthMessage(readableAuthError(error),true)}
  finally{setAuthBusy(false)}
 }
 $("#authForm").addEventListener("submit",handleAuthSubmit);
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
 $("#logoutButton").addEventListener("click",async()=>{
  const button=$("#logoutButton");
  if(!supabaseClient||button.disabled)return;
  button.disabled=true;
  try{
   const {error}=await supabaseClient.auth.signOut();
   if(error)throw error;
   updateAuthUI(null);notify(t("logoutSuccess"));
  }catch(error){debugLog("error","auth:logout-error",describeError(error));notify(t("authError"));}
  finally{button.disabled=false;}
 });
 if(supabaseClient){
  supabaseClient.auth.getSession().then(({data})=>{pendingAuthUser=data.session?.user||null;refreshSiteStatus();});
  supabaseClient.auth.onAuthStateChange((_event,session)=>{pendingAuthUser=session?.user||null;refreshSiteStatus();});
  maintenanceStatusPollTimer=setInterval(refreshSiteStatus,5000);
 }
 let savedLanguage="en";try{const stored=localStorage.getItem("vantage_language");if(stored==="tr"||stored==="en")savedLanguage=stored;}catch{}setLanguage(savedLanguage);

})();
