(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const categorySwitch = $("#analysisCategorySwitch");
  const frame = $("#vrfViewerFrame");
  const status = $("#vrfLabStatus");
  const startButton = $("#vrfVideoStart");
  const stopButton = $("#vrfVideoStop");
  if (!categorySwitch || !frame || !status || !startButton || !stopButton) return;

  const strings = {
    tr: {
      video: "Video analizi", vrf: "VRF denemesi", title: "VRF maç görüntüleyici",
      description: ".vrf dosyanı yükle. Dosya tarayıcında yerel olarak çözümlenir; VANTAGE sunucusuna veya Gemini'ye gönderilmez. Bu deneysel alan ana video analizinden tamamen ayrıdır.",
      start: "Video kaydını başlat", stop: "Kaydı bitir ve indir",
      loading: "VRF görüntüleyicisi yükleniyor…",
      ready: "Görüntüleyici hazır. Önce Open replay ile .vrf dosyanı aç; ardından kaydı başlatıp Space tuşuyla oynat.",
      recording: "Kayıt sürüyor. Oynatmayı durdurduğunda “Kaydı bitir ve indir” düğmesine bas.",
      saved: "Video kaydı hazırlandı ve indirildi.",
      unsupported: "Bu tarayıcı MediaRecorder veya canvas video kaydını desteklemiyor.",
      noCanvas: "Maç görüntüsü bulunamadı. Önce görüntüleyicide bir replay aç.",
      failed: "Video kaydı başlatılamadı. Game artwork ayarını kapatıp tekrar dene.",
      notReady: "Önce VRF görüntüleyicisinin yüklenmesini bekle."
    },
    en: {
      video: "Video analysis", vrf: "VRF experiment", title: "VRF replay viewer",
      description: "Load your .vrf file. It is decoded locally in your browser and is not sent to VANTAGE or Gemini. This experimental area is separate from the main video-analysis system.",
      start: "Start video recording", stop: "Stop and download",
      loading: "Loading VRF viewer…",
      ready: "Viewer ready. Open a .vrf file with Open replay, then start recording and press Space to play.",
      recording: "Recording. Press Stop and download when playback is finished.",
      saved: "Video was prepared and downloaded.",
      unsupported: "This browser does not support MediaRecorder or canvas video recording.",
      noCanvas: "No replay canvas found. Open a replay in the viewer first.",
      failed: "Could not start recording. Turn off Game artwork and try again.",
      notReady: "Wait for the VRF viewer to finish loading."
    }
  };
  let language = "en";
  let loaded = false;
  let recorder = null;
  let chunks = [];
  let stream = null;
  let outputCanvas = null;
  let outputContext = null;
  let animationFrame = 0;
  let startedAt = 0;

  function setLanguage(value) {
    language = value === "tr" ? "tr" : "en";
    const t = strings[language];
    $('[data-category="video"]', categorySwitch).textContent = t.video;
    $('[data-category="vrf"]', categorySwitch).textContent = t.vrf;
    $("#vrfLabTitle").textContent = t.title;
    $("#vrfLabDescription").textContent = t.description;
    startButton.textContent = t.start;
    stopButton.textContent = t.stop;
    if (!recorder || recorder.state !== "recording") status.textContent = loaded ? t.ready : t.loading;
  }

  function loadViewer() {
    if (frame.src) return;
    const base = new URL("vrf-viewer/index.html?assets=off&lang=en", document.baseURI);
    frame.src = base.href;
    status.textContent = strings[language].loading;
  }

  function setCategory(category) {
    const isVrf = category === "vrf";
    document.body.classList.toggle("vrf-lab-mode", isVrf);
    for (const button of categorySwitch.querySelectorAll("button")) {
      const active = button.dataset.category === category;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    }
    if (isVrf) loadViewer();
    else if (recorder?.state === "recording") stopRecording();
  }

  categorySwitch.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (button) setCategory(button.dataset.category);
  });
  const languageSelect = $("#languageSelect");
  if (languageSelect) languageSelect.addEventListener("change", () => setLanguage(languageSelect.value));
  setLanguage(languageSelect?.value || document.documentElement.lang || "en");

  frame.addEventListener("load", () => {
    loaded = true;
    startButton.disabled = false;
    status.textContent = strings[language].ready;
  });
  frame.addEventListener("error", () => {
    status.textContent = strings[language].notReady;
  });

  function drawFrame() {
    if (!outputCanvas || !outputContext || !frame.contentDocument) return;
    const source = frame.contentDocument.querySelector("#board");
    if (!source || !source.width || !source.height) {
      animationFrame = requestAnimationFrame(drawFrame);
      return;
    }
    const ctx = outputContext;
    const w = outputCanvas.width, h = outputCanvas.height;
    ctx.fillStyle = "#101216";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#f3f4f6";
    ctx.font = "600 30px Arial";
    const map = frame.contentDocument.querySelector("#map-name")?.textContent?.trim() || "VALORANT replay";
    ctx.fillText(map + "  ·  VANTAGE VRF", 44, 48);
    const pad = 34, top = 72, bottom = 34;
    const scale = Math.min((w - pad * 2) / source.width, (h - top - bottom) / source.height);
    const dw = source.width * scale, dh = source.height * scale;
    const x = (w - dw) / 2, y = top + (h - top - bottom - dh) / 2;
    ctx.fillStyle = "#08090b";
    ctx.fillRect(x - 4, y - 4, dw + 8, dh + 8);
    ctx.drawImage(source, x, y, dw, dh);
    ctx.fillStyle = "#9ca3af";
    ctx.font = "18px Arial";
    const clock = frame.contentDocument.querySelector("#clock")?.textContent?.trim() || "";
    ctx.fillText(clock, 44, h - 18);
    ctx.textAlign = "right";
    ctx.fillText("2D TACTICAL REPLAY", w - 44, h - 18);
    ctx.textAlign = "left";
    if (recorder?.state === "recording") animationFrame = requestAnimationFrame(drawFrame);
  }

  function stopTracks() {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    stream?.getTracks().forEach(track => track.stop());
    stream = null;
  }

  function stopRecording() {
    if (!recorder || recorder.state === "inactive") return;
    recorder.stop();
    stopButton.disabled = true;
    startButton.disabled = true;
  }

  startButton.addEventListener("click", () => {
    const t = strings[language];
    if (!loaded) { status.textContent = t.notReady; return; }
    const doc = frame.contentDocument;
    const source = doc?.querySelector("#board");
    if (!source) { status.textContent = t.noCanvas; return; }
    if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) {
      status.textContent = t.unsupported;
      return;
    }
    try {
      outputCanvas = document.createElement("canvas");
      outputCanvas.width = 1280;
      outputCanvas.height = 720;
      outputContext = outputCanvas.getContext("2d");
      if (!outputContext) throw new Error("canvas");
      // Force a read so a cross-origin/tainted source fails before recording starts.
      const probe = document.createElement("canvas");
      probe.width = probe.height = 1;
      const probeContext = probe.getContext("2d");
      probeContext.drawImage(source, 0, 0, 1, 1);
      probeContext.getImageData(0, 0, 1, 1);
      drawFrame();
      stream = outputCanvas.captureStream(30);
      const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
        ? "video/webm;codecs=vp9"
        : "video/webm";
      chunks = [];
      recorder = new MediaRecorder(stream, { mimeType });
      recorder.ondataavailable = event => { if (event.data?.size) chunks.push(event.data); };
      recorder.onerror = () => {
        stopTracks();
        status.textContent = t.failed;
        recorder = null;
        startButton.disabled = false;
        stopButton.disabled = true;
      };
      recorder.onstop = () => {
        stopTracks();
        const blob = new Blob(chunks, { type: "video/webm" });
        chunks = [];
        if (blob.size) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = "vantage-vrf-replay-" + new Date().toISOString().replace(/[:.]/g, "-") + ".webm";
          document.body.append(link);
          link.click();
          link.remove();
          setTimeout(() => URL.revokeObjectURL(url), 60000);
          status.textContent = t.saved;
        } else status.textContent = t.failed;
        recorder = null;
        startButton.disabled = false;
        stopButton.disabled = true;
      };
      recorder.start(1000);
      startedAt = Date.now();
      startButton.disabled = true;
      stopButton.disabled = false;
      status.textContent = t.recording;
      animationFrame = requestAnimationFrame(drawFrame);
    } catch (error) {
      console.warn("VRF video recording unavailable", error);
      stopTracks();
      recorder = null;
      startButton.disabled = false;
      stopButton.disabled = true;
      status.textContent = t.failed;
    }
  });
  stopButton.addEventListener("click", stopRecording);
  window.addEventListener("beforeunload", stopRecording);
})();