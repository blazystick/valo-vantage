(() => {
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const words={
 tr:{
  language:"Dil",title:"Maç analizi",intro:"Maç kaydını yükle, analizini başlat.",chooseVideo:"Video seç",dropVideo:'Videoyu buraya sürükle veya <u>bilgisayarından seç</u>',fileTypes:"MP4, MOV veya WEBM · En fazla 500 MB",remove:"Kaldır",analyze:"Analizi başlat",setupNote:"Video seçtikten sonra analizi başlat.",videoReview:"Video",analysisPending:"Analiz yapılmadı",importantMoments:"Önemli anlar",momentsEmpty:"Analiz sonrası zaman damgaları listelenecek.",noPins:"İşaretlenmiş an yok.",reviewNotes:"Video notları",reviewDescription:"Önemli anlar, analiz tamamlandığında zaman çizelgesinde işaretlenir.",coachChat:"Özel koçun ile sohbet et",notConnected:"Yerel analiz",coachIntro:"Önce maç videonu yükle. Analiz tamamlandığında sorularını cevaplayabilirim.",analyzing:"Video analiz ediliyor...",readyToAnalyze:"Video hazır. Analizi başlatabilirsin.",analysisStarting:"Video karelere ayrılıyor...",analysisProcessing:"Tarayıcı videoyu inceliyor...",analysisDone:"Analiz tamamlandı.",analysisFailed:"Video analiz edilemedi. Videoyu kontrol edip tekrar dene.",analysisTitle:"Görüntüden öne çıkan bulgular",chatLocked:"Sohbet için önce bir maç videosu yükleyip analiz etmelisin.",chatTimeout:"Yanıt zaman aşımına uğradı. Tekrar deneyebilirsin.",chatSending:"Yanıt hazırlanıyor...",chatLogin:"Sohbet için önce giriş yap.",chatError:"Mesaj gönderilemedi. Biraz sonra tekrar dene.",chatEmpty:"Bir mesaj yaz.",chatPlaceholder:"Oyunla ilgili bir soru yaz...",send:"Gönder",disclaimer:"Riot Games ile bağlantısı olmayan topluluk projesi.",invalid:"Lütfen MP4, MOV veya WEBM video seç.",tooLarge:"Video 500 MB'dan küçük olmalı.",localOnly:"Video şu anda yalnızca tarayıcında açılıyor.",analysisUnavailable:"Video analizi henüz etkin değil.",chatUnavailable:"Sohbet henüz etkin değil.",chooseAgain:"Başka video seç",login:"Giriş yap",register:"Kayıt ol",loginTitle:"Hesabına giriş yap",registerTitle:"Yeni hesap oluştur",loginDescription:"Kullanıcı adı ve şifreni gir.",registerDescription:"Yeni hesabını oluştur.",username:"Kullanıcı adı",usernamePlaceholder:"Kullanıcı adını gir",password:"Şifre",passwordPlaceholder:"Şifreni gir",authNote:"E-posta adresi gerekmiyor. Kullanıcı adın ve şifrenle devam edebilirsin.",authUnavailable:"Giriş veya kayıt başarısız oldu.",logout:"Çıkış yap",welcome:"Hoş geldin",usernameInvalid:"Kullanıcı adı 3-20 karakter olmalı; yalnızca harf, rakam ve alt çizgi kullan.",usernameTaken:"Bu kullanıcı adı alınmış. Başka bir kullanıcı adı dene.",invalidCredentials:"Kullanıcı adı veya şifre hatalı.",signupSuccess:"Hesabın oluşturuldu.",loginSuccess:"Giriş yaptın.",logoutSuccess:"Çıkış yaptın.",authError:"İşlem tamamlanamadı. Bilgilerini kontrol edip tekrar dene.",accountSettings:"Hesap ayarları",settingsDescription:"Kullanıcı adını veya şifreni buradan değiştirebilirsin.",edit:"Düzenle",newUsername:"Yeni kullanıcı adı",oldPassword:"Eski şifre",repeatPassword:"Yeni şifre tekrarı",cancel:"İptal",save:"Kaydet",newPassword:"Yeni şifre",passwordOptional:"Değiştirmek istemiyorsan boş bırak",saveChanges:"Değişiklikleri kaydet",settingsHint:"Şifre alanını boş bırakırsan şifren değişmez.",settingsSaved:"Hesap bilgilerin güncellendi.",settingsNoChanges:"Değiştirmek istediğin bir bilgi gir.",settingsUsernameError:"Kullanıcı adı 3-20 karakter olmalı; yalnızca harf, rakam ve alt çizgi kullan.",settingsEmailConfirm:"Kullanıcı adı değişikliği Supabase tarafında onay bekliyor. E-posta değişikliği onayını kapatman gerekiyor."
 },
 en:{
  language:"Language",title:"Analyze your match",intro:"Upload your gameplay video. After analysis, you'll see key moments and areas to improve here.",chooseVideo:"Choose a video",dropVideo:'Drag a video here or <u>choose from your computer</u>',fileTypes:"MP4, MOV or WEBM · Up to 500 MB",remove:"Remove",analyze:"Start analysis",setupNote:"Select a video, then start the analysis.",videoReview:"Video",analysisPending:"Not analysed",importantMoments:"Key moments",momentsEmpty:"Timestamps will be listed after analysis.",noPins:"No marked moments.",reviewNotes:"Video notes",reviewDescription:"Key moments will be marked on the timeline after analysis.",coachChat:"Chat with your personal coach",notConnected:"Local analysis",coachIntro:"Upload your match video first. Once the analysis is complete, I can answer your questions.",analyzing:"Analysing video...",readyToAnalyze:"Video is ready. Start the analysis when you are ready.",analysisStarting:"Extracting video frames...",analysisProcessing:"The browser is analysing the video...",analysisDone:"Analysis complete.",analysisFailed:"The video could not be analysed. Check the video and try again.",analysisTitle:"Notable visual findings",chatLocked:"Upload and analyse a match video before using the chat.",chatTimeout:"The request timed out. Please try again.",chatSending:"Preparing a reply...",chatLogin:"Log in to use the chat.",chatError:"Your message could not be sent. Try again shortly.",chatEmpty:"Write a message.",chatPlaceholder:"Ask a question about your gameplay...",send:"Send",disclaimer:"Community project, not affiliated with Riot Games.",invalid:"Choose an MP4, MOV or WEBM video.",tooLarge:"The video must be smaller than 500 MB.",localOnly:"The video is currently available only in this browser.",analysisUnavailable:"Video analysis is currently unavailable.",chatUnavailable:"Chat is currently unavailable.",chooseAgain:"Choose another video",login:"Log in",register:"Sign up",loginTitle:"Log in to your account",registerTitle:"Create a new account",loginDescription:"Enter your username and password.",registerDescription:"Create your account.",username:"Username",usernamePlaceholder:"Enter your username",password:"Password",passwordPlaceholder:"Enter your password",authNote:"No email address is needed. Continue with a username and password.",authUnavailable:"Login or sign-up failed.",logout:"Log out",welcome:"Welcome",usernameInvalid:"Username must be 3-20 characters using letters, numbers or underscores.",usernameTaken:"That username is already taken. Choose another.",invalidCredentials:"Username or password is incorrect.",signupSuccess:"Your account has been created.",loginSuccess:"You are logged in.",logoutSuccess:"You are logged out.",authError:"Could not complete the request. Check your details and try again.",accountSettings:"Account settings",settingsDescription:"Change your username or password here.",edit:"Edit",newUsername:"New username",oldPassword:"Current password",repeatPassword:"Repeat new password",cancel:"Cancel",save:"Save",newPassword:"New password",passwordOptional:"Leave blank to keep your current password",saveChanges:"Save changes",settingsHint:"Leave the password field blank to keep your current password.",settingsSaved:"Your account details have been updated.",settingsNoChanges:"Enter at least one change.",settingsUsernameError:"Username must be 3-20 characters using letters, numbers or underscores.",settingsEmailConfirm:"The username change is awaiting Supabase confirmation. Email-change confirmation must be disabled."
 }
 };
 let lang="tr",url=null,timer,authMode="login";
 const SUPABASE_URL="https://edrkaqeeqmnohhawtzwo.supabase.co";
 const SUPABASE_PUBLISHABLE_KEY="sb_publishable_V66d-kux5iX-Og9gbOKZwg_uUTi77QC";
 const supabaseClient=window.supabase?.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
 let authBusy=false,currentAuthUser=null,analysisContext="",analysisReady=false,analysisBusy=false,latestAnalysisResult=null,aiEnrichmentStarted=false;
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
  $("#fileRow").hidden=false;$("#analyzeButton").disabled=false;$("#analyzeButton").textContent=t("analyze");$("#setupNote").textContent=t("readyToAnalyze");
  $("#reviewCard").hidden=false;$("#videoPreview").src=url;$("#analysisResults").hidden=true;$("#analysisResults").textContent="";$("#timelineTrack").innerHTML="<span class=\"timeline-empty\">"+t("analyzing")+"</span>";analysisContext="";analysisReady=false;latestAnalysisResult=null;aiEnrichmentStarted=false;setChatEnabled(false);$("#reviewCard").scrollIntoView({behavior:"smooth",block:"nearest"});
 }
 function buildFeedbackBank(){
  const openings=["Bu bölümde","Bu zaman aralığında","Kayıtta görünen bu kısımda","Bu görüntü dizisinde","Maç kaydının bu noktasında","İncelenen kesitte","Bu örnekte","Bu sahnede","Bu bölümün genelinde","Buradaki oynanışta"];
  const causes=["kamera hareketi oldukça sert","görüntü merkezindeki değişim belirgin","nişangâh çevresindeki görüntü sık değişiyor","görüntü hareketi kısa aralıklarla yükseliyor","merkez bölgedeki hareket dış bölgelere göre yoğun","kamera kontrolü tutarlı görünmüyor","görüntüde ani yön değişimleri öne çıkıyor","merkez çevresindeki görsel istikrar düşük","hareket yoğunluğu uzun süre yüksek kalıyor","görüntü geçişleri oldukça keskin"];
  const actions=["daha kontrollü fare hareketleriyle oyna ve küçük düzeltmeleri tercih et","nişangâhını mümkün olduğunca sabit bir hatta tutmaya çalış","ani büyük dönüşler yerine kontrollü ve kısa düzeltmeler yap","fare hassasiyetini ve el hareketlerinin tutarlılığını gözden geçir","hedef ararken ekranı gereksiz yere taramamaya çalış","önce görüşünü sabitle, ardından küçük düzeltmeler uygula","aynı hassasiyetle kontrollü takip çalışmaları yap","kısa ve düzenli aim antrenmanlarıyla bu hareketi azaltmayı dene","gereksiz kamera hareketlerini azaltıp daha sakin oynamayı dene","bu bölümü tekrar izleyerek fare hareketinin neden hızlandığını kontrol et"];
  const bank=[];
  for(const opening of openings) for(const cause of causes) for(const action of actions) for(let n=0;n<3;n++){
   bank.push({title:["Kamera kontrolü","Nişangâh istikrarı","Ani fare hareketleri"][n],explanation:opening+" "+cause+". Bu tek başına bir oyun hatasını kanıtlamaz; ancak kontrol tutarlılığını geliştirmek için incelenmeye değer. Öneri: "+action+"."});
  }
  return bank;
 }
 const feedbackBank=buildFeedbackBank();
 function formatClock(seconds){
  const s=Math.max(0,Math.floor(seconds));
  return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
 }
 async function runLocalVideoAnalysis(file){
  const video=document.createElement("video"),objectUrl=URL.createObjectURL(file);
  video.preload="auto";video.muted=true;video.playsInline=true;video.src=objectUrl;
  try{
   await new Promise((resolve,reject)=>{
    const timeout=setTimeout(()=>reject(new Error("Video bilgileri okunamadı.")),25000);
    video.onloadedmetadata=()=>{clearTimeout(timeout);resolve();};
    video.onerror=()=>{clearTimeout(timeout);reject(new Error("Video açılamadı. MP4 veya WEBM formatında tekrar dene."));};
   });
   const duration=video.duration;
   if(!Number.isFinite(duration)||duration<=0)throw new Error("Video süresi okunamadı.");
   await new Promise((resolve,reject)=>{
    if(video.readyState>=2){resolve();return;}
    const timeout=setTimeout(()=>reject(new Error("Video ilk karesi yüklenemedi.")),20000);
    video.onloadeddata=()=>{clearTimeout(timeout);resolve();};
    video.onerror=()=>{clearTimeout(timeout);reject(new Error("Video karesi okunamadı."));};
   });
   const interval=duration>600?duration/1200:0.5;
   const frameCount=Math.max(2,Math.min(1200,Math.ceil(duration/interval)));
   const canvas=document.createElement("canvas");canvas.width=160;canvas.height=90;
   const ctx=canvas.getContext("2d",{willReadFrequently:true,alpha:false});
   if(!ctx)throw new Error("Tarayıcı görüntü analizini başlatamadı.");
   let previous=null,totalMotion=0,totalCenterMotion=0,peakMotion=0,peakCenter=0,highMotionFrames=0;
   const samples=[];
   for(let i=0;i<frameCount;i++){
    const seconds=Math.min(duration-0.02,i*interval);
    if(Math.abs(video.currentTime-seconds)>0.015){
     await new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>reject(new Error("Video kareleri okunurken zaman aşımı oluştu.")),10000);
      video.onseeked=()=>{clearTimeout(timeout);resolve();};
      video.onerror=()=>{clearTimeout(timeout);reject(new Error("Video karesi okunamadı."));};
      video.currentTime=seconds;
     });
    }
    ctx.drawImage(video,0,0,160,90);
    const pixels=ctx.getImageData(0,0,160,90).data;
    if(previous){
     let all=0,allCount=0,center=0,centerCount=0;
     for(let y=0;y<90;y+=2)for(let x=0;x<160;x+=2){
      const p=(y*160+x)*4,delta=(Math.abs(pixels[p]-previous[p])+Math.abs(pixels[p+1]-previous[p+1])+Math.abs(pixels[p+2]-previous[p+2]))/3;
      all+=delta;allCount++;
      if(x>=64&&x<96&&y>=29&&y<61){center+=delta;centerCount++;}
     }
     const motion=all/allCount,centerMotion=center/Math.max(1,centerCount);
     totalMotion+=motion;totalCenterMotion+=centerMotion;
     peakMotion=Math.max(peakMotion,motion);peakCenter=Math.max(peakCenter,centerMotion);
     if(motion>22)highMotionFrames++;
     samples.push({seconds,motion,centerMotion});
    }else samples.push({seconds,motion:0,centerMotion:0});
    previous=new Uint8ClampedArray(pixels);
    if(i%Math.max(1,Math.floor(frameCount/40))===0){
     const progress=Math.min(99,Math.round((i+1)/frameCount*100));
     $("#setupNote").textContent=(lang==="tr"?"Yapay zekâsız görüntü analizi: ":"AI-free visual analysis: ")+progress+"% · "+(i+1)+"/"+frameCount;
    }
   }
   if(samples.length<2)throw new Error("Analiz için yeterli video karesi bulunamadı.");
   const avgMotion=totalMotion/Math.max(1,samples.length-1),avgCenter=totalCenterMotion/Math.max(1,samples.length-1);
   const sorted=[...samples.slice(1)].sort((a,b)=>(b.motion+b.centerMotion*0.7)-(a.motion+a.centerMotion*0.7));
   const candidates=[];
   const addCandidate=(type,measured,baseline,sample)=>{
    if(measured<type.threshold||candidates.some(c=>Math.abs(c.seconds-sample.seconds)<8))return;
    const pool=feedbackBank.filter(x=>x.title===type.title);
    const score=measured/Math.max(1,baseline);
    const seed=Math.floor(sample.seconds*7+score*13)%pool.length;
    const chosen=pool[seed];
    candidates.push({title:chosen.title,seconds:sample.seconds,timestamp:formatClock(sample.seconds),explanation:chosen.explanation,score});
   };
   const maxSample=sorted[0]||samples[0];
   addCandidate({title:"Kamera kontrolü",threshold:Math.max(18,avgMotion*1.55)},maxSample.motion,avgMotion,maxSample);
   addCandidate({title:"Nişangâh istikrarı",threshold:Math.max(13,avgCenter*1.45)},maxSample.centerMotion,avgCenter,maxSample);
   for(const sample of sorted){
    addCandidate({title:"Ani fare hareketleri",threshold:Math.max(24,avgMotion*1.8)},sample.motion,avgMotion,sample);
    addCandidate({title:"Nişangâh istikrarı",threshold:Math.max(18,avgCenter*1.8)},sample.centerMotion,avgCenter,sample);
    if(candidates.length>=8)break;
   }
   const mistakes=candidates.sort((a,b)=>b.score-a.score).slice(0,3).map(({score,...item})=>item);
   if(!mistakes.length){
    const sample=sorted[0]||samples[Math.floor(samples.length/2)];
    const pool=feedbackBank.filter(x=>x.title==="Kamera kontrolü");
    const chosen=pool[Math.floor(sample.seconds*11)%pool.length];
    mistakes.push({title:"Genel görüntü kontrolü",seconds:sample.seconds,timestamp:formatClock(sample.seconds),explanation:"Kayıtta belirgin ve güvenilir bir hata otomatik olarak doğrulanamadı. "+chosen.explanation});
   }
   return {mistakes,duration,framesAnalyzed:frameCount,metrics:{averageMotion:Number(avgMotion.toFixed(2)),averageCenterMotion:Number(avgCenter.toFixed(2)),highMotionRatio:Number((highMotionFrames/Math.max(1,samples.length-1)).toFixed(3)),peakMotion:Number(peakMotion.toFixed(2)),peakCenter:Number(peakCenter.toFixed(2))}};
  }finally{video.removeAttribute("src");video.load();URL.revokeObjectURL(objectUrl);}
 }
 function maxMotionBase(value){return Math.max(1,value);}
 async function startVideoAnalysis(file){
  if(analysisBusy||analysisReady)return;
  analysisBusy=true;$("#analyzeButton").disabled=true;$("#analyzeButton").textContent=lang==="tr"?"Yerel analiz başlıyor...":"Starting local analysis...";$("#setupNote").textContent=lang==="tr"?"Video tarayıcıda inceleniyor...":"Analysing video in your browser...";$("#analyzeButton").classList.add("is-loading");
  try{
   const result=await runLocalVideoAnalysis(file);
   renderAnalysis(result.mistakes||[]);
   analysisContext=(result.mistakes||[]).map((m,i)=>(i+1)+". "+m.title+" ("+m.timestamp+") — "+m.explanation).join("\n");
   analysisContext+="\nAnaliz yöntemi: yapay zekâsız, örneklenmiş kareler arası piksel farkı. Kare: "+result.framesAnalyzed+". Ortalama hareket: "+result.metrics.averageMotion+".";
   analysisReady=true;setChatEnabled(true);$("#setupNote").textContent=(lang==="tr"?"Yerel analiz tamamlandı · ":"Local analysis complete · ")+result.framesAnalyzed+" kare";$("#analyzeButton").textContent=lang==="tr"?"Analiz tamamlandı":"Analysis complete";
   latestAnalysisResult=result;startAiEnrichment(result);
  }catch(error){
   console.error("VANTAGE local analysis error:",error);
   const message=String(error.message||t("analysisFailed"));
    $("#setupNote").textContent=message;$("#analyzeButton").textContent=t("analyze");$("#timelineTrack").innerHTML="<span class=\"timeline-empty\">"+t("analysisFailed")+"</span>";
   notify(message);
  }finally{analysisBusy=false;$("#analyzeButton").disabled=analysisReady;$("#analyzeButton").classList.remove("is-loading");if(!analysisReady)$("#analyzeButton").textContent=t("analyze");}
 }
  function setChatEnabled(enabled){
  $("#chatInput").disabled=!enabled;$("#chatForm button").disabled=!enabled;
  $("#chatInput").placeholder=enabled?t("chatPlaceholder"):t("chatLocked");
 }
 async function callAiCoach(payload){
  if(!supabaseClient)throw new Error("Supabase bağlantısı başlatılamadı.");
  const invoke=supabaseClient.functions.invoke("ai-coach",{body:payload});
  let timer;
  try{
   const result=await Promise.race([invoke,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error("AI isteği 75 saniyede yanıt vermedi. Edge Function dağıtımını ve Gemini API bağlantısını kontrol et.")),75000);})]);
   const {data,error}=result;
   if(error){
    let detail=error.message||"Bilinmeyen Edge Function hatası.";
    if(error.context&&typeof error.context.json==="function"){
     try{const body=await error.context.json();detail=body.error||body.message||detail;}catch{}
    }
    throw new Error(detail);
   }
   if(!data?.text)throw new Error(data?.error||"Gemini boş yanıt döndürdü.");
   return data.text;
  }finally{clearTimeout(timer);}
 }
 function startAiEnrichment(result){
  if(!currentAuthUser||aiEnrichmentStarted||!result)return;
  aiEnrichmentStarted=true;requestAiEnrichment(result).catch(error=>console.warn("VANTAGE AI enrichment unavailable:",error));
 }
 async function requestAiEnrichment(result){
  const box=$("#analysisResults");
  const card=document.createElement("article");card.className="ai-coach-card";
  const heading=document.createElement("h3");heading.textContent=lang==="tr"?"AI koç değerlendirmesi":"AI coach review";
  const paragraph=document.createElement("p");paragraph.textContent=lang==="tr"?"Yapay zekâ bulguları yorumluyor...":"AI is reviewing the findings...";
  card.append(heading,paragraph);box.append(card);
  try{
   const text=await callAiCoach({action:"enrich",language:lang,findings:result.mistakes||[],metrics:result.metrics||{},context:analysisContext});
   paragraph.textContent=text;
   analysisContext+="\nAI koç değerlendirmesi: "+text;
  }catch(error){
   const detail=String(error?.message||error||"Unknown error").slice(0,260);
   paragraph.textContent=(lang==="tr"?"AI yanıtı alınamadı: ":"AI response failed: ")+detail;
   console.error("VANTAGE AI enrichment error:",error);
  }
 }
 function renderAnalysis(mistakes){
  const box=$("#analysisResults");box.hidden=false;box.replaceChildren();
  const heading=document.createElement("h3");heading.textContent=t("analysisTitle");box.append(heading);
  const track=$("#timelineTrack");track.replaceChildren();
  if(!mistakes.length){const empty=document.createElement("p");empty.textContent=t("analysisFailed");box.append(empty);return;}
  mistakes.slice(0,3).forEach((mistake,index)=>{
   const card=document.createElement("article");card.className="mistake-card";
   const title=document.createElement("strong");title.textContent=(index+1)+". "+mistake.title;
   const time=document.createElement("button");time.type="button";time.className="mistake-time";time.textContent=mistake.timestamp;time.addEventListener("click",()=>{const seconds=Number(mistake.seconds)||0;$("#videoPreview").currentTime=seconds;$("#videoPreview").play().catch(()=>{});});
   const reason=document.createElement("p");reason.textContent=mistake.explanation;
   card.append(title,time,reason);box.append(card);
   const pin=document.createElement("button");pin.type="button";pin.className="timeline-pin";pin.style.left=Math.max(0,Math.min(100,(Number(mistake.seconds)/Math.max(1,$("#videoPreview").duration||1))*100))+"%";pin.title=mistake.timestamp+" — "+mistake.title;pin.addEventListener("click",()=>{$("#videoPreview").currentTime=Number(mistake.seconds)||0;$("#videoPreview").play().catch(()=>{});});track.append(pin);
  });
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
  $("#analyzeButton").disabled=true;$("#analyzeButton").textContent=t("analyze");$("#setupNote").textContent=t("setupNote");$("#reviewCard").hidden=true;$("#videoPreview").removeAttribute("src");$("#analysisResults").hidden=true;$("#timelineTrack").innerHTML="<span class=\"timeline-empty\">"+t("noPins")+"</span>";analysisContext="";analysisReady=false;latestAnalysisResult=null;aiEnrichmentStarted=false;setChatEnabled(false);chatHistory.length=0;
  if(url)URL.revokeObjectURL(url);url=null;
 });
 $("#analyzeButton").addEventListener("click",()=>{if(input.files[0]&&!analysisBusy&&!analysisReady)startVideoAnalysis(input.files[0]);});
 const chatHistory=[];
 let chatBusy=false;
 function addChatMessage(role,message){
  const row=document.createElement("div");
  row.className=role==="user"?"coach-message user-message":"coach-message";
  const avatar=document.createElement("div");avatar.className="coach-avatar";avatar.textContent=role==="user"?"S":"V";
  const body=document.createElement("div");body.className="message-body";
  const name=document.createElement("strong");name.textContent=role==="user"?(currentAuthUser?.user_metadata?.username||"Sen"):"Vantage";
  const paragraph=document.createElement("p");paragraph.textContent=message;
  body.append(name,paragraph);row.append(avatar,body);$("#chatMessages").append(row);
  $("#chatMessages").scrollTop=$("#chatMessages").scrollHeight;
  return paragraph;
 }
 async function sendCoachMessage(e){
  e.preventDefault();
  const field=$("#chatInput"),message=field.value.trim();
  if(!message){notify(t("chatEmpty"));return}
  if(!currentAuthUser){notify(t("chatLogin"));openAuth("login");return}
  if(!analysisReady){notify(t("chatLocked"));return}
  if(chatBusy)return;
  chatBusy=true;field.value="";field.disabled=true;$("#chatForm button").disabled=true;
  addChatMessage("user",message);chatHistory.push({role:"user",text:message});
  const pending=addChatMessage("model",lang==="tr"?"Hazır analiz notlarına göre yanıt hazırlanıyor...":"Preparing a reply from the local analysis...");
  try{
   let reply;
   try{
    reply=await callAiCoach({action:"chat",language:lang,context:analysisContext,question:message});
   }catch(aiError){
    console.warn("VANTAGE AI chat unavailable; using local fallback:",aiError);

   const items=analysisContext.split("\\n").filter(Boolean);
   let reply;
   if(/crosshair|nişang|aim|hedef|flick|fare|mouse/.test(lower)){
    reply=lang==="tr"?"Nişangâh ve fare kontrolü hakkında: "+(items.find(x=>/nişang|kamera|fare/i.test(x))||items[0]||"Bu konuda yeterli görsel veri yok."):"About aim and mouse control: "+(items.find(x=>/crosshair|camera|mouse/i.test(x))||items[0]||"There is not enough visual data for a firm conclusion.");
   }else if(/hareket|motion|kamera|dönüş|turn/.test(lower)){
    reply=lang==="tr"?"Kamera hareketi hakkında: "+(items.find(x=>/kamera|hareket/i.test(x))||items[0]||"Bu konuda yeterli görsel veri yok."):"About camera movement: "+(items.find(x=>/camera|movement/i.test(x))||items[0]||"There is not enough visual data for a firm conclusion.");
   }else{
    const pick=items.length?items[Math.abs(message.split("").reduce((n,c)=>n+c.charCodeAt(0),0))%items.length]:"Analiz sonucu bulunamadı.";
    reply=lang==="tr"?"Bu analizdeki hazır notlardan en ilgili olanı: "+pick+"\n\nNot: Bu sistem yalnızca kareler arasındaki görüntü değişimini ölçer; düşmanları, mermileri veya oyun kararlarını doğrudan tanımaz.":"The closest prepared note from this analysis: "+pick+"\n\nNote: This system measures visual changes between frames; it does not directly recognize enemies, bullets, or gameplay decisions.";
   }

   }
   pending.textContent=reply;chatHistory.push({role:"model",text:reply});
  }catch(error){
   if(chatHistory[chatHistory.length-1]?.role==="user")chatHistory.pop();
   pending.textContent=t("chatError");console.error("VANTAGE local coach error:",error);
  }finally{
   chatBusy=false;field.disabled=false;$("#chatForm button").disabled=false;field.focus();
  }
 }
 $("#chatForm").addEventListener("submit",sendCoachMessage);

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
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeAuth();if(e.key==="Escape")closeAccountDropdown()});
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
  $("#accountWrap").hidden=!loggedIn;
  $("#signedInLabel").textContent=loggedIn?(user.user_metadata?.username||"VANTAGE"):"";
  $("#accountUsernameValue").textContent=loggedIn?(user.user_metadata?.username||"VANTAGE"):"";
  if(!loggedIn){closeAccountDropdown();setChatEnabled(false);}
  else if(analysisReady&&latestAnalysisResult)startAiEnrichment(latestAnalysisResult);
  $("#logoutButton").hidden=!loggedIn;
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
  $("#oldPasswordInput").value="";$("#newPasswordInput").value="";$("#repeatPasswordInput").value="";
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
 $$("[data-cancel-edit]").forEach(button=>button.addEventListener("click",resetAccountEditor));
 $("#usernameEditForm").addEventListener("submit",async e=>{
  e.preventDefault();if(!currentAuthUser||authBusy)return;
  const oldUsername=currentAuthUser.user_metadata?.username||"";
  const newUsername=$("#editUsernameInput").value.trim();
  if(!/^[A-Za-z0-9_]{3,20}$/.test(newUsername)){showAccountMessage(t("usernameInvalid"),true);return;}
  if(newUsername.toLowerCase()===oldUsername.toLowerCase()){resetAccountEditor();return;}
  setAccountBusy(true);
  try{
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
  authBusy=busy;$$(".account-edit-form button").forEach(button=>button.disabled=busy);
 }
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