(() => {
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const words={
 tr:{
  language:"Dil",title:"Maçını analiz et",intro:"Oyun videonu yükle. Analizden sonra önemli anları ve geliştirebileceğin noktaları burada gör.",chooseVideo:"Video seç",dropVideo:'Videoyu buraya sürükle veya <u>bilgisayarından seç</u>',fileTypes:"MP4, MOV veya WEBM · En fazla 500 MB",remove:"Kaldır",analyze:"Analiz et",setupNote:"Analiz özelliği henüz hazır değil.",videoReview:"Video",analysisPending:"Analiz henüz yapılmadı",importantMoments:"Önemli anlar",momentsEmpty:"Analizden sonra zamanlar burada görünecek.",noPins:"Henüz işaretlenmiş an yok.",reviewNotes:"Video notları",reviewDescription:"Analiz tamamlandığında önemli anlar zaman çizelgesinde işaretlenecek. Bir işarete tıklayarak o ana gidebileceksin.",coachChat:"Yapay zekâ sohbeti",notConnected:"Bağlı değil",coachIntro:"Maçın ve oyunla ilgili sorularını burada sorabileceksin. Sohbet henüz etkin değil.",chatPlaceholder:"Oyunla ilgili bir soru yaz...",send:"Gönder",disclaimer:"Riot Games ile bağlantısı olmayan topluluk projesi.",invalid:"Lütfen MP4, MOV veya WEBM video seç.",tooLarge:"Video 500 MB'dan küçük olmalı.",localOnly:"Video şu anda yalnızca tarayıcında açılıyor.",analysisUnavailable:"Video analizi henüz etkin değil.",chatUnavailable:"Sohbet henüz etkin değil.",chooseAgain:"Başka video seç",login:"Giriş yap",register:"Kayıt ol",loginTitle:"Hesabına giriş yap",registerTitle:"Yeni hesap oluştur",loginDescription:"Devam etmek için bilgilerini gir.",registerDescription:"VANTAGE hesabını oluştur.",username:"Kullanıcı adı",usernamePlaceholder:"Kullanıcı adını gir",password:"Şifre",passwordPlaceholder:"Şifreni gir",authNote:"E-posta adresi gerekmiyor. Kullanıcı adın ve şifrenle devam edebilirsin.",authUnavailable:"Giriş veya kayıt başarısız oldu.",logout:"Çıkış yap",welcome:"Hoş geldin",usernameInvalid:"Kullanıcı adı 3-20 karakter olmalı; yalnızca harf, rakam ve alt çizgi kullan.",usernameTaken:"Bu kullanıcı adı alınmış. Başka bir kullanıcı adı dene.",invalidCredentials:"Kullanıcı adı veya şifre hatalı.",signupSuccess:"Hesabın oluşturuldu.",loginSuccess:"Giriş yaptın.",logoutSuccess:"Çıkış yaptın.",authError:"İşlem tamamlanamadı. Bilgilerini kontrol edip tekrar dene.",accountSettings:"Hesap ayarları",settingsDescription:"Kullanıcı adını veya şifreni buradan değiştirebilirsin.",newPassword:"Yeni şifre",passwordOptional:"Değiştirmek istemiyorsan boş bırak",saveChanges:"Değişiklikleri kaydet",settingsHint:"Şifre alanını boş bırakırsan şifren değişmez.",settingsSaved:"Hesap bilgilerin güncellendi.",settingsNoChanges:"Değiştirmek istediğin bir bilgi gir.",settingsUsernameError:"Kullanıcı adı 3-20 karakter olmalı; yalnızca harf, rakam ve alt çizgi kullan.",settingsEmailConfirm:"Kullanıcı adı değişikliği Supabase tarafında onay bekliyor. E-posta değişikliği onayını kapatman gerekiyor."
 },
 en:{
  language:"Language",title:"Analyze your match",intro:"Upload your gameplay video. After analysis, you'll see key moments and areas to improve here.",chooseVideo:"Choose a video",dropVideo:'Drag a video here or <u>choose from your computer</u>',fileTypes:"MP4, MOV or WEBM · Up to 500 MB",remove:"Remove",analyze:"Analyze",setupNote:"Video analysis is not available yet.",videoReview:"Video",analysisPending:"Not analysed yet",importantMoments:"Key moments",momentsEmpty:"Timestamps will appear here after analysis.",noPins:"No moments marked yet.",reviewNotes:"Video notes",reviewDescription:"After analysis, key moments will be marked on the timeline. Select a marker to jump to that moment.",coachChat:"AI chat",notConnected:"Not connected",coachIntro:"You'll be able to ask questions about your match and gameplay here. Chat is not active yet.",chatPlaceholder:"Ask a question about your gameplay...",send:"Send",disclaimer:"Community project, not affiliated with Riot Games.",invalid:"Choose an MP4, MOV or WEBM video.",tooLarge:"The video must be smaller than 500 MB.",localOnly:"The video is currently available only in this browser.",analysisUnavailable:"Video analysis is not active yet.",chatUnavailable:"Chat is not active yet.",chooseAgain:"Choose another video",login:"Log in",register:"Sign up",loginTitle:"Log in to your account",registerTitle:"Create a new account",loginDescription:"Enter your details to continue.",registerDescription:"Create your VANTAGE account.",username:"Username",usernamePlaceholder:"Enter your username",password:"Password",passwordPlaceholder:"Enter your password",authNote:"No email address is needed. Continue with a username and password.",authUnavailable:"Login or sign-up failed.",logout:"Log out",welcome:"Welcome",usernameInvalid:"Username must be 3-20 characters using letters, numbers or underscores.",usernameTaken:"That username is already taken. Choose another.",invalidCredentials:"Username or password is incorrect.",signupSuccess:"Your account has been created.",loginSuccess:"You are logged in.",logoutSuccess:"You are logged out.",authError:"Could not complete the request. Check your details and try again.",accountSettings:"Account settings",settingsDescription:"Change your username or password here.",newPassword:"New password",passwordOptional:"Leave blank to keep your current password",saveChanges:"Save changes",settingsHint:"Leave the password field blank to keep your current password.",settingsSaved:"Your account details have been updated.",settingsNoChanges:"Enter at least one change.",settingsUsernameError:"Username must be 3-20 characters using letters, numbers or underscores.",settingsEmailConfirm:"The username change is awaiting Supabase confirmation. Email-change confirmation must be disabled."
 }
 };
 let lang="tr",url=null,timer,authMode="login";
 const SUPABASE_URL="https://edrkaqeeqmnohhawtzwo.supabase.co";
 const SUPABASE_PUBLISHABLE_KEY="sb_publishable_V66d-kux5iX-Og9gbOKZwg_uUTi77QC";
 const supabaseClient=window.supabase?.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
 let authBusy=false,currentAuthUser=null;
 const input=$("#videoInput"),zone=$("#uploadZone"),toast=$("#toast"),modal=$("#authModal");
 const t=k=>words[lang][k]||k;
 function notify(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),2800)}
 function setLanguage(value){
  lang=value==="en"?"en":"tr";document.documentElement.lang=lang;document.title=lang==="tr"?"VANTAGE — Maç Analizi":"VANTAGE — Match Review";
  $$("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  $$("[data-i18n-html]").forEach(el=>el.innerHTML=t(el.dataset.i18nHtml));
  $$("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
  $("#languageSelect").value=lang;
  if(input.files[0]){$("#uploadTitle").textContent=lang==="tr"?"Video seçildi":"Video selected";$("#uploadSubtitle").textContent=t("chooseAgain")}
  setAuthMode(authMode);
 }
 $("#languageSelect").addEventListener("change",e=>setLanguage(e.target.value));
 function choose(file){
  if(!file)return;
  const valid=["video/mp4","video/webm","video/quicktime"].includes(file.type)||/\.(mp4|webm|mov)$/i.test(file.name);
  if(!valid){notify(t("invalid"));input.value="";return}
  if(file.size>500*1024*1024){notify(t("tooLarge"));input.value="";return}
  if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(file);
  $("#fileName").textContent=file.name;$("#uploadTitle").textContent=lang==="tr"?"Video seçildi":"Video selected";$("#uploadSubtitle").textContent=t("chooseAgain");
  $("#fileRow").hidden=false;$("#analyzeButton").disabled=false;$("#setupNote").textContent=t("localOnly");
  $("#reviewCard").hidden=false;$("#videoPreview").src=url;$("#reviewCard").scrollIntoView({behavior:"smooth",block:"nearest"});
 }
 input.addEventListener("change",()=>choose(input.files[0]));
 ["dragenter","dragover"].forEach(type=>zone.addEventListener(type,e=>{e.preventDefault();zone.classList.add("dragover")}));
 ["dragleave","drop"].forEach(type=>zone.addEventListener(type,e=>{e.preventDefault();zone.classList.remove("dragover")}));
 zone.addEventListener("drop",e=>choose(e.dataTransfer.files[0]));
 $("#removeFile").addEventListener("click",()=>{
  input.value="";$("#fileRow").hidden=true;$("#uploadTitle").textContent=t("chooseVideo");$("#uploadSubtitle").innerHTML=t("dropVideo");
  $("#analyzeButton").disabled=true;$("#setupNote").textContent=t("setupNote");$("#reviewCard").hidden=true;$("#videoPreview").removeAttribute("src");
  if(url)URL.revokeObjectURL(url);url=null;
 });
 $("#analyzeButton").addEventListener("click",()=>notify(t("analysisUnavailable")));
 $("#chatForm").addEventListener("submit",e=>{e.preventDefault();const field=$("#chatInput");if(!field.value.trim())return;notify(t("chatUnavailable"));field.value=""});

 function setAuthMode(mode){
  authMode=mode==="register"?"register":"login";
  const registering=authMode==="register";
  $("#authTitle").textContent=t(registering?"registerTitle":"loginTitle");
  $("#authDescription").textContent=t(registering?"registerDescription":"loginDescription");
  $("#authSubmit").textContent=t(registering?"register":"login");
  $("#authPassword").autocomplete=registering?"new-password":"current-password";
  $$("[data-auth-tab]").forEach(tab=>tab.classList.toggle("active",tab.dataset.authTab===authMode));
 }
 function openAuth(mode){setAuthMode(mode);$("#authMessage").textContent=t("authNote");modal.hidden=false;document.body.classList.add("modal-open");$("#authUsername").focus()}
 function closeAuth(){modal.hidden=true;document.body.classList.remove("modal-open")}
 $$("[data-open-auth]").forEach(button=>button.addEventListener("click",()=>openAuth(button.dataset.openAuth)));
 $$("[data-auth-tab]").forEach(button=>button.addEventListener("click",()=>setAuthMode(button.dataset.authTab)));
 $("#closeAuth").addEventListener("click",closeAuth);
 modal.addEventListener("click",e=>{if(e.target===modal)closeAuth()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeAuth()});
 function internalAuthEmail(username){return username.toLowerCase()+"@users.vantage.invalid"}
 function setAuthBusy(busy){
  authBusy=busy;$("#authSubmit").disabled=busy;$("#authSubmit").textContent=busy?(lang==="tr"?"Bekle...":"Please wait..."):t(authMode);
 }
 function showAuthMessage(message,isError=false){
  const el=$("#authMessage");el.textContent=message;el.style.color=isError?"#ff7777":"";
 }
 function readableAuthError(error){
  const raw=String(error?.message||error?.error_description||error||"Unknown error");
  console.error("VANTAGE auth error:",error);
  if(/already|registered|duplicate|unique/i.test(raw))return t("usernameTaken");
  if(/invalid.*email|email.*invalid/i.test(raw))return lang==="tr"?"Supabase dahili giriş adresini kabul etmedi. Giriş ayarlarını kontrol et.":"Supabase rejected the internal sign-in address. Check Auth settings.";
  if(/password.*(short|weak)|weak.*password/i.test(raw))return lang==="tr"?"Şifre çok kısa veya güvenlik koşullarını karşılamıyor.":"Password is too short or does not meet security requirements.";
  return (lang==="tr"?"Supabase hatası: ":"Supabase error: ")+raw;
 }
 function updateAuthUI(user){
  currentAuthUser=user||null;
  const loggedIn=!!user;
  $$(".login-trigger, .register-trigger").forEach(el=>el.hidden=loggedIn);
  $("#signedInLabel").hidden=!loggedIn;
  $("#signedInLabel").textContent=loggedIn?(user.user_metadata?.username||"VANTAGE"):"";
  $("#accountSettingsButton").hidden=!loggedIn;
  $("#logoutButton").hidden=!loggedIn;
 }

 function openSettings(){
  if(!currentAuthUser)return;
  $("#settingsUsername").value=currentAuthUser.user_metadata?.username||"";
  $("#settingsPassword").value="";
  $("#settingsMessage").textContent=t("settingsHint");
  $("#settingsMessage").style.color="";
  $("#settingsModal").hidden=false;
  document.body.classList.add("modal-open");
  $("#settingsUsername").focus();
 }
 function closeSettings(){
  $("#settingsModal").hidden=true;
  document.body.classList.remove("modal-open");
 }
 $("#accountSettingsButton").addEventListener("click",openSettings);
 $("#closeSettings").addEventListener("click",closeSettings);
 $("#settingsModal").addEventListener("click",e=>{if(e.target===$("#settingsModal"))closeSettings()});
 $("#settingsForm").addEventListener("submit",async e=>{
  e.preventDefault();
  if(!currentAuthUser||authBusy)return;
  const oldUsername=currentAuthUser.user_metadata?.username||"";
  const newUsername=$("#settingsUsername").value.trim();
  const newPassword=$("#settingsPassword").value;
  if(!/^[A-Za-z0-9_]{3,20}$/.test(newUsername)){
   $("#settingsMessage").textContent=t("settingsUsernameError");$("#settingsMessage").style.color="#ff7777";return;
  }
  const usernameChanged=newUsername.toLowerCase()!==oldUsername.toLowerCase();
  if(!usernameChanged&&!newPassword){$("#settingsMessage").textContent=t("settingsNoChanges");$("#settingsMessage").style.color="#ff7777";return;}
  if(newPassword&&newPassword.length<6){$("#settingsMessage").textContent=lang==="tr"?"Yeni şifre en az 6 karakter olmalı.":"New password must be at least 6 characters.";$("#settingsMessage").style.color="#ff7777";return;}
  authBusy=true;$("#settingsSubmit").disabled=true;$("#settingsSubmit").textContent=lang==="tr"?"Kaydediliyor...":"Saving...";
  try{
   if(usernameChanged){
    const {data:profileData,error:profileError}=await supabaseClient.from("profiles").update({username:newUsername}).eq("id",currentAuthUser.id).select("id");
    if(profileError)throw profileError;
    if(!profileData?.length)throw new Error("Profile update was not permitted.");
    const {data:authData,error:authError}=await supabaseClient.auth.updateUser({email:internalAuthEmail(newUsername),data:{username:newUsername}});
    if(authError){
     await supabaseClient.from("profiles").update({username:oldUsername}).eq("id",currentAuthUser.id);
     throw authError;
    }
    if(authData.user?.email!==internalAuthEmail(newUsername)){
     $("#settingsMessage").textContent=t("settingsEmailConfirm");$("#settingsMessage").style.color="#ff7777";return;
    }
    currentAuthUser=authData.user;
   }
   if(newPassword){
    const {data:passwordData,error:passwordError}=await supabaseClient.auth.updateUser({password:newPassword});
    if(passwordError)throw passwordError;
    currentAuthUser=passwordData.user||currentAuthUser;
   }
   updateAuthUI(currentAuthUser);closeSettings();notify(t("settingsSaved"));
  }catch(error){
   $("#settingsMessage").textContent=readableAuthError(error);$("#settingsMessage").style.color="#ff7777";
  }finally{
   authBusy=false;$("#settingsSubmit").disabled=false;$("#settingsSubmit").textContent=t("saveChanges");
  }
 });

 async function handleAuthSubmit(e){
  e.preventDefault();
  if(authBusy)return;
  if(!supabaseClient){showAuthMessage(t("authError"),true);return}
  const username=$("#authUsername").value.trim();
  const password=$("#authPassword").value;
  if(!/^[A-Za-z0-9_]{3,20}$/.test(username)){showAuthMessage(t("usernameInvalid"),true);return}
  setAuthBusy(true);
  try{
   let result;
   if(authMode==="register"){
    result=await supabaseClient.auth.signUp({
     email:internalAuthEmail(username),
     password,
     options:{data:{username}}
    });
    if(result.error){
     const msg=result.error.message||"";
     showAuthMessage(readableAuthError(result.error),true);
     return;
    }
    if(result.data.session){
     updateAuthUI(result.data.user);closeAuth();notify(t("signupSuccess"));
    }else{
     showAuthMessage(lang==="tr"?"Kayıt alındı ancak oturum açılamadı. Supabase'de e-posta doğrulamasının kapalı olduğunu kontrol et.":"Account created, but no session was returned. Check that email confirmation is disabled in Supabase.",true);
    }
   }else{
    result=await supabaseClient.auth.signInWithPassword({email:internalAuthEmail(username),password});
    if(result.error){showAuthMessage(/invalid.*login|invalid.*credentials|user not found/i.test(result.error.message||"")?t("invalidCredentials"):readableAuthError(result.error),true);return}
    updateAuthUI(result.data.user);closeAuth();notify(t("loginSuccess"));
   }
  }catch(error){showAuthMessage(readableAuthError(error),true)}
  finally{setAuthBusy(false)}
 }
 $("#authForm").addEventListener("submit",handleAuthSubmit);
 $("#logoutButton").addEventListener("click",async()=>{
  if(!supabaseClient)return;
  const {error}=await supabaseClient.auth.signOut();
  if(error){notify(t("authError"));return}
  updateAuthUI(null);notify(t("logoutSuccess"));
 });
 if(supabaseClient){
  supabaseClient.auth.getSession().then(({data})=>updateAuthUI(data.session?.user||null));
  supabaseClient.auth.onAuthStateChange((_event,session)=>updateAuthUI(session?.user||null));
 }
 setLanguage("tr");
})();