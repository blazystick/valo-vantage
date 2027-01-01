(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const categorySwitch = $("#analysisCategorySwitch");
  const frame = $("#vrfViewerFrame");
  const fileInput = $("#vrfFileInput");
  const uploadZone = $("#vrfUploadZone");
  const fileRow = $("#vrfFileRow");
  const removeFileButton = $("#vrfRemoveFileButton");
  const fileDropZone = uploadZone;
  const selectedFileLabel = $("#vrfSelectedFile");
  const toolbar = $("#vrfLabToolbar");
  const status = $("#vrfLabStatus");
  const analyzeButton = $("#vrfAnalyzeButton");
  const startButton = $("#vrfVideoStart");
  const stopButton = $("#vrfVideoStop");
  const resultBox = $("#vrfAnalysisResult");
  const resultText = $("#vrfAnalysisText");
  if (!categorySwitch || !frame || !status || !analyzeButton || !startButton || !stopButton || !fileInput || !uploadZone || !fileRow || !toolbar) return;
  const strings = {
    tr:{video:"Video analizi",vrf:"VRF analizi",title:"VRF maç analizi",analyze:"Analizi başlat",analyzing:"Maç verileri inceleniyor…",selectPlayer:"OYUNCU SEÇİLMEDİ — Analiz başlamadı. Önce VRF View içindeki kendi oyuncu kartına sağ tıkla. Kartın çevresinde sarı kenarlık görünmeli.",selected:"Seçilen oyuncu",ready:"VRF dosyası çözümlendi. Analizi başlatabilirsin.",loading:"Görüntüleyici yükleniyor…",record:"Video kaydını başlat",stop:"Kaydı bitir ve indir",recording:"Kayıt sürüyor. Oynatma tamamlanınca kaydı bitir.",saved:"Video kaydı indirildi.",notReady:"Önce görüntüleyicide bir .vrf dosyası aç.",failed:"Analiz başlatılamadı.",noBridge:"Analiz bağlantısı hazır değil. Sayfayı yenileyip tekrar dene.",unsupported:"Bu tarayıcı video kaydını desteklemiyor."},
    en:{video:"Video analysis",vrf:"VRF analysis",title:"VRF match analysis",analyze:"Start analysis",analyzing:"Reviewing match data…",selectPlayer:"NO PLAYER SELECTED — Analysis has not started. Right-click your own player card in VRF View. A yellow border should appear around it.",selected:"Selected player",ready:"VRF file decoded. You can start the analysis.",loading:"Loading replay viewer…",record:"Start video recording",stop:"Stop and download",recording:"Recording. Stop the recording when playback is finished.",saved:"Video recording downloaded.",notReady:"Open a .vrf file in the viewer first.",failed:"Could not start the analysis.",noBridge:"The analysis connection is not ready. Refresh and try again.",unsupported:"This browser does not support video recording."}
  };
  let language="en",loaded=false,bundle=null,selectedPlayerId=null,riotNames={},recorder=null,chunks=[],stream=null,outputCanvas=null,outputContext=null,animationFrame=0,pendingFile=null;
  window.VantageSeekVRFRange=(roundNumber,startSeconds,endSeconds,expectedMap,expectedRoundCount)=>{
    if(!bundle||!loaded){status.hidden=false;status.textContent=language==="tr"?"Önce bu maça ait VRF dosyasını aç.":"Open the matching VRF replay first.";return false;}
    const mapName=bundle.map?.name||"unknown";
    if((expectedMap&&expectedMap!==mapName)||Number(expectedRoundCount)!==(bundle.rounds||[]).length){status.hidden=false;status.textContent=language==="tr"?"Bu zaman bağlantısı açık olan VRF maçıyla eşleşmiyor.":"This timestamp link does not match the currently loaded VRF replay.";return false;}
    const round=bundle.rounds.find(item=>Number(item.number)===Number(roundNumber));
    if(!round){status.hidden=false;status.textContent=language==="tr"?"İstenen round bu kayıtta bulunamadı.":"The requested round is not present in this replay.";return false;}
    const startMs=Number(round.start)+Math.max(0,Number(startSeconds)||0)*1000;
    const endMs=Number(round.start)+Math.max(Number(startSeconds)||0,Number(endSeconds)||0)*1000;
    frame.contentWindow?.postMessage({type:"vantage-vrf-seek-range",roundNumber:Number(roundNumber),startMs,endMs},location.origin);
    return true;
  };
  function setLanguage(value){
    language=value==="tr"?"tr":"en";const t=strings[language];
    $('[data-category="video"]',categorySwitch).textContent=t.video;
    $('[data-category="vrf"]',categorySwitch).textContent=t.vrf;
    $("#vrfUploadTitle").textContent=language==="tr"?"VRF dosyası seç":"Choose VRF file";
    $("#vrfUploadSubtitle").innerHTML=language==="tr"?"VRF dosyanı buraya sürükle veya <u>bilgisayarından seç</u>":"Drag your VRF file here or <u>choose from your computer</u>";
    analyzeButton.textContent=t.analyze;startButton.textContent=t.record;stopButton.textContent=t.stop;
    if(!recorder||recorder.state!=="recording")status.textContent=loaded?(bundle?t.ready:t.notReady):t.loading;
  }
  function loadViewer(){if(frame.getAttribute("src"))return;frame.src=new URL("vrf-viewer/index.html?assets=on&build=20270102-draw-rebuild-15&lang="+language,document.baseURI).href;status.hidden=false;status.textContent=strings[language].loading;}
  function setCategory(category){
    const isVrf=category==="vrf";document.body.classList.toggle("vrf-lab-mode",isVrf);
    for(const button of categorySwitch.querySelectorAll("button")){const active=button.dataset.category===category;button.classList.toggle("is-active",active);button.setAttribute("aria-pressed",String(active));}
    if(!isVrf&&recorder?.state==="recording")stopRecording();
  }
  categorySwitch.addEventListener("click",event=>{const button=event.target.closest("button[data-category]");if(button)setCategory(button.dataset.category);});
  const languageSelect=$("#languageSelect");if(languageSelect)languageSelect.addEventListener("change",()=>setLanguage(languageSelect.value));
  setLanguage(languageSelect?.value||document.documentElement.lang||"en");
  function acceptVrfFile(file){
    if(!file)return;
    if(!/\.vrf$/i.test(file.name)){status.hidden=false;status.textContent=language==="tr"?"Lütfen .vrf uzantılı bir dosya seç.":"Choose a .vrf replay file.";return;}
    if(!file.size||file.size>64*1024*1024){status.hidden=false;status.textContent=language==="tr"?"Dosya boş veya 64 MB sınırını aşıyor.":"The file is empty or larger than 64 MB.";return;}
    pendingFile=file;bundle=null;selectedPlayerId=null;riotNames={};analyzeButton.disabled=true;toolbar.hidden=true;frame.hidden=false;
    if(selectedFileLabel){selectedFileLabel.hidden=false;selectedFileLabel.textContent=file.name+" · "+(file.size/1024/1024).toFixed(1)+" MB";}
    fileRow.hidden=false;fileDropZone.classList.remove("is-dragover");
    status.hidden=false;status.textContent=strings[language].loading;
    loadViewer();
    if(loaded)void handoffFile();
  }
  fileInput.addEventListener("change",()=>acceptVrfFile(fileInput.files?.[0]));
  removeFileButton?.addEventListener("click",()=>{pendingFile=null;bundle=null;selectedPlayerId=null;fileInput.value="";fileRow.hidden=true;selectedFileLabel.textContent="";frame.hidden=true;analyzeButton.disabled=true;toolbar.hidden=true;status.hidden=true;});
  for(const eventName of ["dragenter","dragover"]){
    fileDropZone.addEventListener(eventName,event=>{event.preventDefault();event.stopPropagation();fileDropZone.classList.add("is-dragover");if(event.dataTransfer)event.dataTransfer.dropEffect="copy";});
  }
  for(const eventName of ["dragleave","dragend"]){
    fileDropZone.addEventListener(eventName,event=>{event.preventDefault();if(eventName==="dragend"||!fileDropZone.contains(event.relatedTarget))fileDropZone.classList.remove("is-dragover");});
  }
  fileDropZone.addEventListener("drop",event=>{
    event.preventDefault();event.stopPropagation();fileDropZone.classList.remove("is-dragover");
    const file=event.dataTransfer?.files?.[0];if(file)acceptVrfFile(file);
  });
  async function handoffFile(){
    if(!pendingFile||!loaded)return;
    try{
      const child=frame.contentWindow;
      const picker=child?.document?.getElementById("file");
      if(!child||!picker)throw new Error("Viewer file picker is unavailable.");
      // Recreate the selected file in the iframe realm so its Blob/File checks pass.
      const sourceFile=pendingFile;
      const bytes=await sourceFile.arrayBuffer();
      if(pendingFile!==sourceFile)return;
      const localFile=new child.File([bytes],sourceFile.name,{type:sourceFile.type||"application/octet-stream",lastModified:sourceFile.lastModified});
      const transfer=new child.DataTransfer();transfer.items.add(localFile);picker.files=transfer.files;
      picker.dispatchEvent(new child.Event("change",{bubbles:true}));
      pendingFile=null;
      fileDropZone.hidden=false;
    }catch(error){status.hidden=false;status.textContent=language==="tr"?"Dosya görüntüleyiciye aktarılamadı. Tekrar seçmeyi dene.":"Could not pass the file to the viewer. Please select it again.";console.error("[VANTAGE] VRF file handoff failed",error);}
  }
  frame.addEventListener("load",()=>{
    loaded=true;
    const viewer=frame.contentWindow;
    viewer?.addEventListener("dragover",event=>{if(document.body.classList.contains("vrf-lab-mode")&&event.dataTransfer?.types?.includes("Files"))event.preventDefault();});
    viewer?.addEventListener("drop",event=>{
      if(!document.body.classList.contains("vrf-lab-mode")||!event.dataTransfer?.files?.length)return;
      event.preventDefault();event.stopPropagation();
      viewer.parent.postMessage({type:"vantage-vrf-file-drop",file:event.dataTransfer.files[0]},location.origin);
    });
    if(pendingFile)void handoffFile();else if(!bundle)status.textContent=strings[language].notReady;
  });
  frame.addEventListener("error",()=>{status.textContent=strings[language].notReady;});
  function renderPlayerSelection(){
    selectedPlayerId=null;
    frame.contentDocument?.querySelectorAll(".players .player").forEach(card=>{
      delete card.dataset.vantageCoachSelected;
      card.classList.remove("vantage-coach-selected");
      card.setAttribute("aria-pressed","false");
    });
    analyzeButton.disabled=!(bundle?.players?.length);
    toolbar.hidden=true;
  }
  // VANTAGE_DRAW_PARENT_BRIDGE_20270102
  let drawButtonRect = null;
  let drawBridgeLast = 0;
  window.addEventListener("message", event => {
    if (event.source !== frame.contentWindow || event.origin !== location.origin) return;
    if (event.data?.type !== "vantage-vrf-draw-rect") return;
    const r = event.data.rect;
    drawButtonRect = r && [r.x,r.y,r.width,r.height].every(Number.isFinite) ? r : null;
  });
  document.addEventListener("pointerup", event => {
    if (!document.body.classList.contains("vrf-lab-mode") || !drawButtonRect) return;
    const fr = frame.getBoundingClientRect();
    if (event.clientX < fr.left || event.clientX > fr.right || event.clientY < fr.top || event.clientY > fr.bottom) return;
    const x = event.clientX - fr.left, y = event.clientY - fr.top, r = drawButtonRect;
    if (x < r.x || x > r.x + r.width || y < r.y || y > r.y + r.height) return;
    const now = performance.now();
    if (now - drawBridgeLast < 450) return;
    drawBridgeLast = now;
    frame.contentWindow?.postMessage({type:"vantage-vrf-draw-toggle"},location.origin);
    console.info("[VANTAGE DRAW BRIDGE] parent forwarded Draw activation");
  }, true);
  window.addEventListener("message",event=>{
    if(event.source!==frame.contentWindow||event.origin!==location.origin)return;
    if(event.data?.type==="vantage-vrf-file-drop"&&event.data.file){acceptVrfFile(event.data.file);return;}
    if(event.data?.type==="vantage-vrf-player-select"){
      if(!bundle?.players?.length)return;
      const sourceId=Number(event.data.playerId);
      const index=bundle.players.findIndex(player=>Number(player.id)===sourceId);
      if(index<0)return;
      selectedPlayerId=index+1;
      const doc=frame.contentDocument;
      doc?.querySelectorAll(".players .player").forEach(card=>{
        const active=Number(card.dataset.player)===sourceId;
        card.dataset.vantageCoachSelected=String(active);
        card.classList.toggle("vantage-coach-selected",active);
        card.setAttribute("aria-pressed",String(active));
      });
      const player=bundle.players[index];
      const agentNames={Clay:"Raze",Vampire:"Reyna",Stealth:"Yoru",Grenadier:"KAY/O",Paprika:"Iso",Wushu:"Jett",Smonk:"Clove"};
      const agent=agentNames[player.agent]||"Ajan bilinmiyor";
      status.hidden=false;status.classList.remove("is-error");status.removeAttribute("role");
      const displayName=riotNames[player.id]||agent;status.textContent=(language==="tr"?"Seçildi: ":"Selected: ")+displayName;
      return;
    }
    if(event.data?.type!=="vantage-vrf-replay"||!event.data.bundle)return;
    bundle=event.data.bundle;
    console.groupCollapsed("[VANTAGE VRF] Replay decoded");
    console.info("Bundle summary",{format:bundle?.format,map:bundle?.map,playerCount:bundle?.players?.length,roundCount:bundle?.rounds?.length,eventCount:bundle?.events?.length});
    console.table((bundle?.players||[]).map(player=>({id:player?.id,agent:player?.agent,team:player?.team,puuid:player?.puuid,subject:player?.subject,fields:player&&typeof player==="object"?Object.keys(player).join(", "):""})));
    console.info("Player objects (full)",bundle?.players||[]);
    console.groupEnd();
    renderPlayerSelection();startButton.disabled=false;toolbar.hidden=true;status.hidden=false;status.textContent=strings[language].ready;if(resultBox)resultBox.hidden=true;
    if(typeof window.VantageResolveVrfPlayerNames==="function"){
      console.info("[VANTAGE VRF] Calling Riot ID resolver.");
      void window.VantageResolveVrfPlayerNames(bundle).then(names=>{
        const resolved=names&&typeof names==="object"?Object.keys(names).length:0;
        const total=(bundle.players||[]).length;
        console.info("[VANTAGE VRF] Resolver finished",{resolved,total,names});
        if(resolved){riotNames=names;frame.contentWindow?.postMessage({type:"vantage-vrf-player-names",names},location.origin);}
        status.textContent=language==="tr"
          ? resolved+" / "+total+" oyuncunun Riot ID'si bulundu."
          : resolved+" / "+total+" player Riot IDs found.";
      }).catch(error=>{
        console.error("[VANTAGE VRF] Resolver crashed",error);
        status.textContent=language==="tr"?"Oyuncu isimleri alınamadı. Console loglarını kontrol et.":"Player names could not be loaded. Check the console.";
      });
    }else{
      console.error("[VANTAGE VRF] window.VantageResolveVrfPlayerNames is missing.");
    }
  });
  document.addEventListener("dragover",event=>{
    if(document.body.classList.contains("vrf-lab-mode")&&event.dataTransfer?.types?.includes("Files"))event.preventDefault();
  });
  document.addEventListener("drop",event=>{
    if(!document.body.classList.contains("vrf-lab-mode")||!event.dataTransfer?.files?.length)return;
    event.preventDefault();const file=event.dataTransfer.files[0];acceptVrfFile(file);
  });
  analyzeButton.addEventListener("click",async()=>{
    if(!bundle||analyzeButton.disabled)return;const t=strings[language];
    if(!selectedPlayerId){status.hidden=false;status.classList.add("is-error");status.setAttribute("role","alert");status.textContent=t.selectPlayer;status.scrollIntoView({behavior:"smooth",block:"center"});frame.scrollIntoView({behavior:"smooth",block:"center"});return;}
    if(typeof window.VantageAnalyzeVRF!=="function"){status.textContent=t.noBridge;return;}
    analyzeButton.disabled=true;analyzeButton.textContent=t.analyzing;status.textContent=t.analyzing;if(resultBox)resultBox.hidden=true;
    try{const reply=await window.VantageAnalyzeVRF(bundle,selectedPlayerId);if(!reply)throw new Error(t.failed);if(resultText)resultText.textContent=reply;if(resultBox)resultBox.hidden=false;status.textContent=t.ready;}
    catch(error){status.textContent=String(error?.message||t.failed);}
    finally{analyzeButton.disabled=false;analyzeButton.textContent=t.analyze;}
  });
  function drawFrame(){
    if(!outputCanvas||!outputContext||!frame.contentDocument)return;
    const source=frame.contentDocument.querySelector("#board");
    if(!source||!source.width||!source.height){animationFrame=requestAnimationFrame(drawFrame);return;}
    const ctx=outputContext,w=outputCanvas.width,h=outputCanvas.height;ctx.fillStyle="#101216";ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#f3f4f6";ctx.font="600 30px Arial";const map=frame.contentDocument.querySelector("#map-name")?.textContent?.trim()||"VALORANT replay";ctx.fillText(map+" · VANTAGE",44,48);
    const pad=34,top=72,bottom=34,scale=Math.min((w-pad*2)/source.width,(h-top-bottom)/source.height),dw=source.width*scale,dh=source.height*scale,x=(w-dw)/2,y=top+(h-top-bottom-dh)/2;
    ctx.fillStyle="#08090b";ctx.fillRect(x-4,y-4,dw+8,dh+8);ctx.drawImage(source,x,y,dw,dh);
    ctx.fillStyle="#9ca3af";ctx.font="18px Arial";ctx.fillText(frame.contentDocument.querySelector("#clock")?.textContent?.trim()||"",44,h-18);ctx.textAlign="right";ctx.fillText("2D TACTICAL REPLAY",w-44,h-18);ctx.textAlign="left";
    if(recorder?.state==="recording")animationFrame=requestAnimationFrame(drawFrame);
  }
  function stopTracks(){if(animationFrame)cancelAnimationFrame(animationFrame);animationFrame=0;stream?.getTracks().forEach(track=>track.stop());stream=null;}
  function stopRecording(){if(!recorder||recorder.state==="inactive")return;recorder.stop();stopButton.disabled=true;startButton.disabled=true;}
  startButton.addEventListener("click",()=>{
    const t=strings[language];if(!loaded||!bundle){status.textContent=t.notReady;return;}
    const source=frame.contentDocument?.querySelector("#board");if(!source){status.textContent=t.notReady;return;}
    if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){status.textContent=t.unsupported;return;}
    try{
      outputCanvas=document.createElement("canvas");outputCanvas.width=1280;outputCanvas.height=720;outputContext=outputCanvas.getContext("2d");if(!outputContext)throw new Error("canvas");
      const probe=document.createElement("canvas");probe.width=probe.height=1;const probeContext=probe.getContext("2d");probeContext.drawImage(source,0,0,1,1);probeContext.getImageData(0,0,1,1);
      drawFrame();stream=outputCanvas.captureStream(30);const mimeType=MediaRecorder.isTypeSupported("video/webm;codecs=vp9")?"video/webm;codecs=vp9":"video/webm";
      chunks=[];recorder=new MediaRecorder(stream,{mimeType});recorder.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data);};
      recorder.onerror=()=>{stopTracks();status.textContent=t.failed;recorder=null;startButton.disabled=false;stopButton.disabled=true;};
      recorder.onstop=()=>{stopTracks();const blob=new Blob(chunks,{type:"video/webm"});chunks=[];if(blob.size){const url=URL.createObjectURL(blob),link=document.createElement("a");link.href=url;link.download="vantage-vrf-replay-"+new Date().toISOString().replace(/[:.]/g,"-")+".webm";document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);status.textContent=t.saved;}else status.textContent=t.failed;recorder=null;startButton.disabled=false;stopButton.disabled=true;};
      recorder.start(1000);startButton.disabled=true;stopButton.disabled=false;status.textContent=t.recording;animationFrame=requestAnimationFrame(drawFrame);
    }catch(error){console.warn("VRF recording unavailable",error);stopTracks();recorder=null;startButton.disabled=false;stopButton.disabled=true;status.textContent=t.failed;}
  });
  stopButton.addEventListener("click",stopRecording);window.addEventListener("beforeunload",stopRecording);
})();
