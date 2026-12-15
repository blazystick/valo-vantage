(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const videoInput=$("#videoInput"), uploadZone=$("#uploadZone"), fileRow=$("#fileRow");
  const modal=$("#authModal"), toast=$("#toast");
  let objectUrl=null, toastTimer;
  function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),3000)}
  function selectFile(file){
    if(!file)return;
    const valid=["video/mp4","video/webm","video/quicktime"].includes(file.type)||/\.(mp4|webm|mov)$/i.test(file.name);
    if(!valid){notify("Please choose an MP4, MOV or WEBM video.");videoInput.value="";return}
    if(file.size>500*1024*1024){notify("The video must be smaller than 500 MB.");videoInput.value="";return}
    if(objectUrl)URL.revokeObjectURL(objectUrl);
    objectUrl=URL.createObjectURL(file);
    $("#fileName").textContent=file.name;
    $("#uploadTitle").textContent="Video selected";
    $("#uploadSubtitle").textContent="Choose another video by clicking here.";
    fileRow.hidden=false;
    $("#analyzeButton").disabled=false;
    $("#setupNote").textContent="Your video is only loaded locally. AI analysis is not connected yet.";
    $("#reviewCard").hidden=false;
    $("#videoPreview").src=objectUrl;
    $("#reviewCard").scrollIntoView({behavior:"smooth",block:"nearest"});
  }
  videoInput.addEventListener("change",()=>selectFile(videoInput.files[0]));
  ["dragenter","dragover"].forEach(type=>uploadZone.addEventListener(type,e=>{e.preventDefault();uploadZone.classList.add("dragover")}));
  ["dragleave","drop"].forEach(type=>uploadZone.addEventListener(type,e=>{e.preventDefault();uploadZone.classList.remove("dragover")}));
  uploadZone.addEventListener("drop",e=>selectFile(e.dataTransfer.files[0]));
  $("#removeFile").addEventListener("click",()=>{
    videoInput.value="";fileRow.hidden=true;$("#uploadTitle").textContent="Choose your match video";$("#uploadSubtitle").innerHTML='Drag a file here or <u>browse your computer</u>';
    $("#analyzeButton").disabled=true;$("#setupNote").textContent="Video analysis will be enabled after the Gemini and Supabase setup.";
    $("#reviewCard").hidden=true;$("#videoPreview").removeAttribute("src");if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl=null;
  });
  $("#analyzeButton").addEventListener("click",()=>notify("Analysis is not connected yet. We'll enable this after setting up Gemini and Supabase."));
  $("#chatForm").addEventListener("submit",e=>{e.preventDefault();const input=$("#chatInput");if(!input.value.trim())return;notify("AI chat is not connected yet. Your message has not been sent.");});
  $("#signInButton").addEventListener("click",()=>{modal.hidden=false;document.body.style.overflow="hidden";$("#emailInput").focus()});
  function closeModal(){modal.hidden=true;document.body.style.overflow=""}
  $("#closeModal").addEventListener("click",closeModal);
  modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeModal()});
  $$(".auth-tab").forEach(tab=>tab.addEventListener("click",()=>{
    $$(".auth-tab").forEach(t=>t.classList.toggle("active",t===tab));
    const signup=tab.dataset.auth==="signup";
    $("#authTitle").textContent=signup?"Create your account.":"Welcome back.";
    $("#authDescription").textContent=signup?"Create an account to keep your reviews in one place.":"Sign in to access your saved reviews.";
    $("#authSubmit").textContent=signup?"Create account":"Continue";
    $("#authFeedback").textContent="Account access is not connected yet.";
  }));
  $("#authForm").addEventListener("submit",e=>{e.preventDefault();$("#authFeedback").textContent="Supabase authentication will be added in the next setup stage."});
})();