(() => {
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const words={
 tr:{
  language:"Dil",title:"Maçını analiz et",intro:"Oyun videonu yükle. Analizden sonra önemli anları ve geliştirebileceğin noktaları burada gör.",chooseVideo:"Video seç",dropVideo:'Videoyu buraya sürükle veya <u>bilgisayarından seç</u>',fileTypes:"MP4, MOV veya WEBM · En fazla 500 MB",remove:"Kaldır",analyze:"Analiz et",setupNote:"Analiz özelliği henüz hazır değil.",videoReview:"Video",analysisPending:"Analiz henüz yapılmadı",importantMoments:"Önemli anlar",momentsEmpty:"Analizden sonra zamanlar burada görünecek.",noPins:"Henüz işaretlenmiş an yok.",reviewNotes:"Video notları",reviewDescription:"Analiz tamamlandığında önemli anlar zaman çizelgesinde işaretlenecek. Bir işarete tıklayarak o ana gidebileceksin.",coachChat:"Yapay zekâ sohbeti",notConnected:"Bağlı değil",coachIntro:"Maçın ve oyunla ilgili sorularını burada sorabileceksin. Sohbet henüz etkin değil.",chatPlaceholder:"Oyunla ilgili bir soru yaz...",send:"Gönder",disclaimer:"Riot Games ile bağlantısı olmayan topluluk projesi.",invalid:"Lütfen MP4, MOV veya WEBM video seç.",tooLarge:"Video 500 MB'dan küçük olmalı.",localOnly:"Video şu anda yalnızca tarayıcında açılıyor.",analysisUnavailable:"Video analizi henüz etkin değil.",chatUnavailable:"Sohbet henüz etkin değil.",chooseAgain:"Başka video seç",login:"Giriş yap",register:"Kayıt ol",loginTitle:"Hesabına giriş yap",registerTitle:"Yeni hesap oluştur",loginDescription:"Devam etmek için bilgilerini gir.",registerDescription:"VANTAGE hesabını oluştur.",username:"Kullanıcı adı",usernamePlaceholder:"Kullanıcı adını gir",password:"Şifre",passwordPlaceholder:"Şifreni gir",authNote:"Hesap işlemleri henüz etkin değil. Supabase bağlantısı daha sonra eklenecek.",authUnavailable:"Giriş ve kayıt özelliği henüz etkin değil."
 },
 en:{
  language:"Language",title:"Analyze your match",intro:"Upload your gameplay video. After analysis, you'll see key moments and areas to improve here.",chooseVideo:"Choose a video",dropVideo:'Drag a video here or <u>choose from your computer</u>',fileTypes:"MP4, MOV or WEBM · Up to 500 MB",remove:"Remove",analyze:"Analyze",setupNote:"Video analysis is not available yet.",videoReview:"Video",analysisPending:"Not analysed yet",importantMoments:"Key moments",momentsEmpty:"Timestamps will appear here after analysis.",noPins:"No moments marked yet.",reviewNotes:"Video notes",reviewDescription:"After analysis, key moments will be marked on the timeline. Select a marker to jump to that moment.",coachChat:"AI chat",notConnected:"Not connected",coachIntro:"You'll be able to ask questions about your match and gameplay here. Chat is not active yet.",chatPlaceholder:"Ask a question about your gameplay...",send:"Send",disclaimer:"Community project, not affiliated with Riot Games.",invalid:"Choose an MP4, MOV or WEBM video.",tooLarge:"The video must be smaller than 500 MB.",localOnly:"The video is currently available only in this browser.",analysisUnavailable:"Video analysis is not active yet.",chatUnavailable:"Chat is not active yet.",chooseAgain:"Choose another video",login:"Log in",register:"Sign up",loginTitle:"Log in to your account",registerTitle:"Create a new account",loginDescription:"Enter your details to continue.",registerDescription:"Create your VANTAGE account.",username:"Username",usernamePlaceholder:"Enter your username",password:"Password",passwordPlaceholder:"Enter your password",authNote:"Account features are not active yet. Supabase will be connected later.",authUnavailable:"Login and sign-up are not active yet."
 }
 };
 let lang="tr",url=null,timer,authMode="login";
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
 function openAuth(mode){setAuthMode(mode);modal.hidden=false;document.body.classList.add("modal-open");$("#authUsername").focus()}
 function closeAuth(){modal.hidden=true;document.body.classList.remove("modal-open")}
 $$("[data-open-auth]").forEach(button=>button.addEventListener("click",()=>openAuth(button.dataset.openAuth)));
 $$("[data-auth-tab]").forEach(button=>button.addEventListener("click",()=>setAuthMode(button.dataset.authTab)));
 $("#closeAuth").addEventListener("click",closeAuth);
 modal.addEventListener("click",e=>{if(e.target===modal)closeAuth()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeAuth()});
 $("#authForm").addEventListener("submit",e=>{e.preventDefault();notify(t("authUnavailable"))});
 setLanguage("tr");
})();