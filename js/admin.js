/* Admin dashboard for the love book. */
(function () {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  const loginCard = $("#loginCard");
  const editor = $("#editor");
  const loginStatus = $("#loginStatus");
  const saveStatus = $("#saveStatus");

  function getPath(obj, path) {
    return path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
  }
  function setPath(obj, path, value) {
    const keys = path.split(".");
    let cur = obj;
    for (let i = 0; i < keys.length - 1; i++) {
      const k = keys[i];
      if (cur[k] == null || typeof cur[k] !== "object") cur[k] = /^\d+$/.test(keys[i + 1]) ? [] : {};
      cur = cur[k];
    }
    cur[keys[keys.length - 1]] = value;
  }

  function fillForm() {
    $$("[data-path]").forEach((el) => {
      const v = getPath(CONTENT, el.dataset.path);
      if (Array.isArray(v)) el.value = v.join("\n");
      else el.value = v == null ? "" : String(v);
    });
  }

  function collect() {
    const patch = {};
    // pages are stored as a map keyed by page id: Firestore cannot store nested arrays
    $$("[data-path]").forEach((el) => {
      const path = el.dataset.path;
      const isLines = el.dataset.type === "lines";
      const raw = el.value;
      const val = isLines ? raw.split("\n").map((s) => s.trim()).filter(Boolean) : raw;
      const m = path.match(/^pages\.(\d+)\.(.+)$/);
      if (m) {
        const page = (CONTENT.pages || [])[Number(m[1])];
        if (!page) return;
        setPath(patch, "pagesById." + page.id + "." + m[2], val);
      } else {
        setPath(patch, path, val);
      }
    });
    return prune(patch);
  }

  function prune(value) {
    if (Array.isArray(value)) return value.map(prune).filter((v) => v !== undefined);
    if (value && typeof value === "object") {
      const out = {};
      Object.keys(value).forEach((k) => {
        const v = prune(value[k]);
        if (v !== undefined) out[k] = v;
      });
      return out;
    }
    return value;
  }

  async function sha256(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  async function refreshFromServer() {
    try {
      const doc = await FB.loadContent();
      if (doc) FB.merge(CONTENT, doc);
    } catch (e) {
      console.warn("load skipped", e);
    }
    fillForm();
  }

  function showEditor(user) {
    if (user) {
      loginCard.classList.add("hidden");
      editor.classList.remove("hidden");
      refreshFromServer();
    } else {
      editor.classList.add("hidden");
      loginCard.classList.remove("hidden");
    }
  }

  $("#btnLogin").onclick = async () => {
    loginStatus.className = "status";
    loginStatus.textContent = "بيدخل...";
    try {
      await FB.signIn($("#email").value.trim(), $("#pw").value);
      loginStatus.textContent = "";
    } catch (e) {
      loginStatus.className = "status err";
      loginStatus.textContent = "الدخول مش ناجح: " + (e.code === "auth/invalid-credential" || e.code === "auth/wrong-password" ? "الإيميل أو الباسورد غلط" : e.message);
    }
  };
  $("#pw").addEventListener("keydown", (e) => { if (e.key === "Enter") $("#btnLogin").click(); });

  $("#btnLogout").onclick = () => FB.signOut();
  $("#btnReload").onclick = () => refreshFromServer();

  $("#btnSave").onclick = async () => {
    const btn = $("#btnSave");
    btn.disabled = true;
    saveStatus.className = "status";
    saveStatus.textContent = "بيحفظ...";
    try {
      const patch = collect();
      const newPw = $("#newPw").value.trim();
      if (newPw) patch.passwordHash = await sha256(newPw);
      await FB.saveContent(patch);
      FB.merge(CONTENT, patch);
      $("#newPw").value = "";
      saveStatus.className = "status ok";
      saveStatus.textContent = "اتحفظ ✔ التعديل ظاهر على الموقع دلوقتي";
    } catch (e) {
      saveStatus.className = "status err";
      saveStatus.textContent = "الحفظ فشل: " + e.message;
    }
    btn.disabled = false;
  };

  if (!FB.ready) {
    loginStatus.className = "status err";
    loginStatus.textContent = "Firebase مش اتحمّل. اتأكد من النت وجرب تحدّث الصفحة.";
    return;
  }
  FB.onAuth(showEditor);
})();
