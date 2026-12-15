(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const modal = $("#authModal");
  const toast = $("#toast");
  const videoInput = $("#videoInput");
  const uploadZone = $("#uploadZone");
  const selectedFile = $("#selectedFile");
  let toastTimer;

  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function openAuth() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#emailInput").focus();
  }

  function closeAuth() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  $("#signInButton").addEventListener("click", openAuth);
  $("#profileButton").addEventListener("click", openAuth);
  $("#closeModal").addEventListener("click", closeAuth);
  modal.addEventListener("click", event => {
    if (event.target === modal) closeAuth();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) closeAuth();
  });

  $$(".auth-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      $$(".auth-tab").forEach(item => item.classList.toggle("active", item === tab));
      const isSignup = tab.dataset.auth === "signup";
      $("#authTitle").textContent = isSignup ? "Create your account." : "Welcome back.";
      $("#authDescription").textContent = isSignup
        ? "Set up your player workspace to keep every review in one place."
        : "Sign in to pick up where your last review left off.";
      $("#authSubmit").innerHTML = isSignup ? 'Create account <span>→</span>' : 'Continue <span>→</span>';
      $("#passwordInput").autocomplete = isSignup ? "new-password" : "current-password";
      $("#authFeedback").textContent = "Account access will be connected in the next setup stage.";
    });
  });

  $("#togglePassword").addEventListener("click", () => {
    const input = $("#passwordInput");
    const showing = input.type === "text";
    input.type = showing ? "password" : "text";
    $("#togglePassword").textContent = showing ? "SHOW" : "HIDE";
  });

  $("#authForm").addEventListener("submit", event => {
    event.preventDefault();
    $("#authFeedback").textContent = "The sign-in interface is ready. Supabase authentication is not connected yet.";
  });

  function showSelectedFile(file) {
    if (!file) return;
    const allowed = ["video/mp4", "video/webm", "video/quicktime"];
    const extensionAllowed = /\.(mp4|webm|mov)$/i.test(file.name);
    if (!allowed.includes(file.type) && !extensionAllowed) {
      notify("Please choose an MP4, MOV or WEBM recording.");
      return;
    }
    if (file.size > 500 * 1024 * 1024) {
      notify("This file is larger than the current 500 MB limit.");
      return;
    }
    $("#fileName").textContent = file.name;
    $("#uploadTitle").textContent = "Recording selected";
    $("#uploadSubtitle").textContent = "You can remove it and choose another file.";
    selectedFile.hidden = false;
    notify("Recording selected. Sign-in and secure upload are not connected yet.");
  }

  videoInput.addEventListener("change", () => showSelectedFile(videoInput.files[0]));
  $("#removeFile").addEventListener("click", () => {
    videoInput.value = "";
    selectedFile.hidden = true;
    $("#uploadTitle").textContent = "Drop your match recording here";
    $("#uploadSubtitle").innerHTML = 'or <u>browse files</u> from your device';
  });

  ["dragenter", "dragover"].forEach(type => uploadZone.addEventListener(type, event => {
    event.preventDefault();
    uploadZone.classList.add("dragover");
  }));
  ["dragleave", "drop"].forEach(type => uploadZone.addEventListener(type, event => {
    event.preventDefault();
    uploadZone.classList.remove("dragover");
  }));
  uploadZone.addEventListener("drop", event => {
    const file = event.dataTransfer.files[0];
    if (file) showSelectedFile(file);
  });

  $("#formatButton").addEventListener("click", () => {
    notify("Recording guidelines: use a full-match MP4, MOV or WEBM file. Detailed requirements will be published with the upload service.");
  });
  $("#helpButton").addEventListener("click", () => {
    notify("Need help? The support section will be added in a later update.");
  });

  const sidebar = $("#sidebar");
  $("#mobileMenu").addEventListener("click", () => sidebar.classList.toggle("open"));

  function setView(view, label) {
    $("#breadcrumbCurrent").textContent = label || view;
    $$(".nav-link[data-view]").forEach(link => link.classList.toggle("active", link.dataset.view === view));
    sidebar.classList.remove("open");
    if (view === "overview") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (view === "analyzer") {
      $("#analyzerPanel").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const messages = {
      coach: "Coach Room will be available after match analysis and chat services are connected.",
      progress: "Your progress report will appear after your first completed review.",
      settings: "Account and workspace settings will be added in a later stage."
    };
    notify(messages[view] || "This section is being prepared.");
  }

  $$("[data-view]").forEach(control => {
    control.addEventListener("click", () => {
      const view = control.dataset.view;
      const label = control.querySelector("span")?.textContent || control.textContent.trim();
      setView(view, label);
    });
  });
})();