(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const categorySwitch = $("#analysisCategorySwitch");
  const vrfPanel = $("#vrfLabPanel");
  const fileInput = $("#vrfLabFile");
  const drop = $("#vrfLabDrop");
  const status = $("#vrfLabStatus");
  const results = $("#vrfLabResults");
  const resetButton = $("#vrfLabReset");
  if (!categorySwitch || !vrfPanel || !fileInput || !drop || !status || !results) return;

  const copy = {
    tr: {
      video: "Video analizi",
      vrf: "VRF denemesi",
      title: "VRF dosyası inceleme alanı",
      description: "Bu alan deneysel ve ana video analizinden tamamen ayrıdır. Yüklediğin dosya yalnızca bu tarayıcı sekmesinde okunur; mevcut analizlerine, videolarına veya sohbetlerine dokunulmaz.",
      choose: "Bir .vrf dosyası seç veya buraya sürükle",
      details: "Dosya yerel olarak incelenir. Hiçbir dosya sunucuya veya Gemini'ye gönderilmez.",
      reset: "Temizle",
      waiting: "Henüz VRF dosyası seçilmedi.",
      reading: "VRF dosyası okunuyor…",
      done: "İlk yapı taraması tamamlandı. Aşağıdaki bulgular dosyanın içindeki okunabilir işaretlerdir.",
      failed: "Dosya okunamadı. Dosyanın geçerli bir VRF olduğundan emin ol.",
      tooLarge: "Dosya 100 MB sınırını aşıyor. Şimdilik daha küçük VRF dosyalarıyla deneyelim.",
      file: "Dosya",
      size: "Boyut",
      header: "İlk 4 bayt",
      version: "Oyun sürümü izi",
      map: "Harita izi",
      loadouts: "Oyuncu yükleme verisi",
      events: "Bulunan olay türü adları",
      warning: "Önemli: Olay türü adlarının bulunması, bu maçın kill/death zamanlarının veya olay kayıtlarının çözüldüğünü kanıtlamaz. Şimdilik yalnızca dosyadaki okunabilir yapı işaretlerini tespit ediyoruz; zaman çizelgesi üretmiyoruz."
    },
    en: {
      video: "Video analysis",
      vrf: "VRF experiment",
      title: "VRF file inspection",
      description: "This is an experimental area, fully separate from the main video analysis. The file is read only in this browser tab; your existing analyses, videos, and chats are not changed.",
      choose: "Choose a .vrf file or drop it here",
      details: "The file is inspected locally. It is not uploaded to a server or sent to Gemini.",
      reset: "Clear",
      waiting: "No VRF file selected yet.",
      reading: "Reading VRF file…",
      done: "Initial structure scan complete. The findings below are readable markers found inside the file.",
      failed: "Could not read the file. Make sure it is a valid VRF file.",
      tooLarge: "The file exceeds the 100 MB limit. For now, test with smaller VRF files.",
      file: "File",
      size: "Size",
      header: "First 4 bytes",
      version: "Game build marker",
      map: "Map marker",
      loadouts: "Player loadout data",
      events: "Event type names found",
      warning: "Important: Finding event type names does not prove that this match's kill/death timestamps or event records have been decoded. For now, we only detect readable structure markers; we do not generate a timeline."
    }
  };

  let currentLanguage = "en";
  const languageSelect = $("#languageSelect");
  function setLanguage(language) {
    currentLanguage = language === "tr" ? "tr" : "en";
    const t = copy[currentLanguage];
    $('[data-category="video"]', categorySwitch).textContent = t.video;
    $('[data-category="vrf"]', categorySwitch).textContent = t.vrf;
    $("#vrfLabTitle").textContent = t.title;
    $("#vrfLabDescription").textContent = t.description;
    $("#vrfLabChoose").textContent = t.choose;
    $("#vrfLabDetails").textContent = t.details;
    resetButton.textContent = t.reset;
    if (!fileInput.files.length) status.textContent = t.waiting;
  }

  function setCategory(category) {
    const isVrf = category === "vrf";
    document.body.classList.toggle("vrf-lab-mode", isVrf);
    for (const button of categorySwitch.querySelectorAll("button")) {
      const active = button.dataset.category === category;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    }
  }

  categorySwitch.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (button) setCategory(button.dataset.category);
  });
  if (languageSelect) languageSelect.addEventListener("change", () => setLanguage(languageSelect.value));
  setLanguage(languageSelect?.value || document.documentElement.lang || "en");

  function safeText(value) {
    return String(value ?? "").replace(/[&<>"]/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[char]));
  }
  function formatBytes(bytes) {
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1024 / 1024).toFixed(2) + " MB";
  }
  function scanBuffer(buffer, fileName, fileSize) {
    const bytes = new Uint8Array(buffer);
    const text = new TextDecoder("latin1").decode(bytes);
    const t = copy[currentLanguage];
    const events = [...new Set(text.match(/EReplayEventGroup::[A-Za-z0-9_]+/g) || [])]
      .map(value => value.replace("EReplayEventGroup::", ""));
    const mapMatch = text.match(/\/Game\/Maps\/([A-Za-z0-9_./-]+)/);
    const buildMatch = text.match(/Ares-Core\+release-[0-9.]+/);
    const loadoutCount = (text.match(/"playerLoadouts"\s*:/g) || []).length;
    const subjectCount = (text.match(/"subject"\s*:/g) || []).length;
    const header = [...bytes.slice(0, 4)].map(value => value.toString(16).padStart(2, "0")).join(" ").toUpperCase();

    results.replaceChildren();
    const cards = [
      [t.file, fileName],
      [t.size, formatBytes(fileSize)],
      [t.header, header],
      [t.version, buildMatch ? buildMatch[0] : "—"],
      [t.map, mapMatch ? mapMatch[1].replaceAll("/", " / ") : "—"],
      [t.loadouts, subjectCount ? subjectCount + " player record marker(s)" : (loadoutCount ? "playerLoadouts" : "—")]
    ];
    for (const [label, value] of cards) {
      const card = document.createElement("div");
      card.className = "vrf-lab-result";
      const heading = document.createElement("span");
      heading.textContent = label;
      const content = document.createElement("strong");
      content.textContent = value;
      card.append(heading, content);
      results.append(card);
    }
    if (events.length) {
      const section = document.createElement("section");
      section.className = "vrf-lab-event-list";
      const heading = document.createElement("h3");
      heading.textContent = t.events;
      const list = document.createElement("ul");
      for (const eventName of events) {
        const item = document.createElement("li");
        item.textContent = eventName;
        list.append(item);
      }
      section.append(heading, list);
      results.append(section);
    }
    const warning = document.createElement("p");
    warning.className = "vrf-lab-warning";
    warning.textContent = t.warning;
    results.append(warning);
    status.textContent = t.done;
  }

  async function inspectFile(file) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".vrf")) {
      status.textContent = copy[currentLanguage].failed;
      return;
    }
    if (file.size > 100 * 1024 * 1024) {
      status.textContent = copy[currentLanguage].tooLarge;
      return;
    }
    status.textContent = copy[currentLanguage].reading;
    results.replaceChildren();
    try {
      const buffer = await file.arrayBuffer();
      scanBuffer(buffer, file.name, file.size);
    } catch (error) {
      console.error("VRF experiment read failed", error);
      status.textContent = copy[currentLanguage].failed;
    }
  }

  fileInput.addEventListener("change", () => inspectFile(fileInput.files?.[0]));
  drop.addEventListener("dragover", event => {
    event.preventDefault();
    drop.classList.add("is-dragging");
  });
  drop.addEventListener("dragleave", () => drop.classList.remove("is-dragging"));
  drop.addEventListener("drop", event => {
    event.preventDefault();
    drop.classList.remove("is-dragging");
    const file = event.dataTransfer?.files?.[0];
    if (file) inspectFile(file);
  });
  resetButton.addEventListener("click", () => {
    fileInput.value = "";
    results.replaceChildren();
    status.textContent = copy[currentLanguage].waiting;
  });
})();
