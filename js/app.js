const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const KEY = { lang: "ols.lang", answer: "ols.answer", unlocked: "ols.unlocked" };
let LANG = localStorage.getItem(KEY.lang) || "ar";
const HTML_KEYS = ["heroTitle", "letterTitle", "pwTitle"];

const t = (k) => (CONTENT.strings[LANG] && CONTENT.strings[LANG][k]) || CONTENT.strings.en[k] || "";
const L = (obj) => obj[LANG] || obj.en;

function applyLang() {
  document.body.dir = LANG === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = LANG;
  localStorage.setItem(KEY.lang, LANG);
  $$("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === LANG));
  $$("[data-t]").forEach((el) => {
    const k = el.dataset.t, v = t(k);
    if (HTML_KEYS.includes(k)) el.innerHTML = v; else el.textContent = v;
  });
  const s3 = $('[data-t="steps3"]');
  if (s3) s3.textContent = LANG === "ar" ? "٣ خطوات · دقيقة" : "3 steps · 1 minute";
  $("#coverName").textContent = LANG === "ar" ? "لسجي" : "for Sagi";
  $$('[data-t="coverTitle"]').forEach((el) => { el.innerHTML = (L(CONTENT.coverTitle) || "OUR LOVE STORY").replace(/ /g, "<br>"); });
  $("#questionText").textContent = L(CONTENT.question);
  const l = L(CONTENT.letter);
  $("#letterGreet").textContent = l.greet;
  $("#letterBody").innerHTML = "<p>" + l.p1 + "</p><p style='margin-top:14px'>" + l.p2 + "</p>";
  $("#letterSig").textContent = l.sig;
  $("#letterDate").textContent = l.date;
  renderChapters(); renderPage();
}

function setScreen(id) {
  $$(".screen").forEach((s) => s.classList.toggle("on", s.id === "s-" + id));
  const pill = $("#stepPill span:last-child");
  const map = { intro: "locked", letter: "letterEyebrow", question: "qEyebrow", yes: "qEyebrow", later: "qEyebrow", password: "pwEyebrow", book: "reader" };
  if (pill && map[id]) pill.textContent = t(map[id]);
  window.scrollTo({ top: 0, behavior: "instant" });
}

function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.classList.add("on");
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove("on"), 3200);
}
function hearts() {
  const box = $("#heartpop");
  for (let i = 0; i < 10; i++) {
    const s = document.createElement("span");
    s.textContent = "♥";
    s.style.left = (Math.random() * 120 - 60) + "px";
    s.style.animationDelay = (i * 90) + "ms";
    box.appendChild(s);
    setTimeout(() => s.remove(), 2600);
  }
}

/* ---------- answer ---------- */
async function answer(kind) {
  const record = { answer: kind, at: new Date().toISOString(), tz: Intl.DateTimeFormat().resolvedOptions().timeZone, lang: LANG };
  localStorage.setItem(KEY.answer, JSON.stringify(record));
  TELEGRAM.notify("answer", record);
  if (kind === "yes") { hearts(); setScreen("yes"); } else { setScreen("later"); }
}

/* ---------- password ---------- */
async function sha256(str) {
  if (!(window.crypto && crypto.subtle)) return null;
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function pinValue() { return $$("#pin input").map((i) => i.value).join(""); }
async function tryUnlock() {
  const v = pinValue().trim();
  const err = $("#pinErr");
  if (v.length < 4) { err.textContent = t("pwWrong"); return; }
  const h = await sha256(v.toLowerCase());
  const ok = h && h === CONTENT.passwordHash;
  if (!ok) {
    err.textContent = t("pwWrong");
    $("#book").classList.add("unlocking");
    setTimeout(() => $("#book").classList.remove("unlocking"), 1100);
    return;
  }
  err.textContent = "";
  localStorage.setItem(KEY.unlocked, "1");
  TELEGRAM.notify("unlocked", { at: new Date().toISOString() });
  toast(t("pwOk"));
  hearts();
  setTimeout(() => { setScreen("book"); renderPage(); }, 700);
}

/* ---------- book ---------- */
let pageIndex = 0;
function renderChapters() {
  const box = $("#chapters");
  box.innerHTML = CONTENT.pages.map((p, i) =>
    `<button data-page="${i}" class="${i === pageIndex ? "on" : ""}">${L(p.label)}</button>`).join("");
  $$("#chapters button").forEach((b) => b.onclick = () => { pageIndex = +b.dataset.page; renderPage(); });
}
function renderDots() {
  $("#dots").innerHTML = CONTENT.pages.map((_, i) => `<span class="${i === pageIndex ? "on" : ""}"></span>`).join("");
}
function pageShell(left, right) {
  $("#spread").innerHTML = `<div class="page left">${left}<div class="pagenum l">${pageIndex * 2 + 2}</div></div>
    <div class="gutter"></div>
    <div class="page right">${right}<div class="pagenum r">${pageIndex * 2 + 3}</div></div>`;
}
function renderPage() {
  const p = CONTENT.pages[pageIndex]; if (!p) return;
  const d = L(p), P = CONTENT.photos;
  renderDots(); renderChapters();
  if (p.type === "poem") {
    pageShell(
      `<div class="eyebrow" style="font-size:10px;color:rgba(120,80,45,.85)">${d.chapter}</div>
       <h3>${d.title}</h3>
       <div style="width:60px;height:1px;background:rgba(140,105,60,.6);margin:18px 0"></div>
       <div class="body" style="font-style:italic">${d.ded}</div>
       <svg width="150" height="80" viewBox="0 0 150 80" fill="none" stroke="#9A7B46" stroke-width="1" style="margin-top:26px"><path d="M12 70 C46 62 76 44 96 14"/><path d="M40 58 c6-11 18-14 26-11"/><path d="M58 46 c5-12 16-16 25-14"/><circle cx="99" cy="12" r="3.2"/></svg>`,
      `<div class="script-line">${d.lines.join("<br>")}</div>
       <div style="width:100px;height:1px;background:rgba(140,105,60,.45);margin:18px 0"></div>
       <div class="body">${d.body.join("<br>")}</div>
       <div class="script-line" style="margin-top:18px">${d.sig}</div>
       <div class="tiny" style="color:rgba(90,64,40,.55);letter-spacing:.2em;text-transform:uppercase;margin-top:6px">${d.note}</div>`);
  } else if (p.type === "memories") {
    pageShell(
      `<div class="eyebrow" style="font-size:10px;color:rgba(120,80,45,.85)">${d.chapter}</div>
       <h3>${d.title}</h3><div class="body" style="font-style:italic">${d.sub}</div>
       <div style="display:flex;gap:12px;margin-top:20px">
         <div class="pola" style="flex:1;transform:rotate(-4deg)"><div style="height:150px;overflow:hidden"><img src="${P.a}" alt=""></div><div class="cap">${d.cap1}</div></div>
         <div class="pola" style="flex:1;transform:rotate(3deg);margin-top:26px"><div style="height:140px;overflow:hidden"><img src="${P.b}" alt=""></div><div class="cap">${d.cap2}</div></div>
       </div>
       <div class="tiny" style="color:rgba(90,64,40,.55);letter-spacing:.16em;text-transform:uppercase;margin-top:18px">${d.date}</div>
       <div class="body">${d.text}</div>`,
      `<div class="bigphoto"><img src="${P.c}" alt=""><div class="capbox"><div class="script">${d.big}</div><div class="tiny" style="color:rgba(251,238,221,.7);letter-spacing:.16em;text-transform:uppercase">${d.bigDate}</div></div></div>
       <div class="thumbs"><img src="${P.d}" alt=""><img src="${P.a}" alt=""><img src="${P.e}" alt=""></div>`);
  } else if (p.type === "music") {
    pageShell(
      `<div class="eyebrow" style="font-size:10px;color:rgba(120,80,45,.85)">${d.chapter}</div>
       <h3>${d.title}</h3><div class="body" style="font-style:italic">${d.sub}</div>
       <div style="display:flex;gap:16px;align-items:center;margin-top:18px">
         <img src="${P.e}" style="width:120px;height:120px;object-fit:cover;border-radius:4px;box-shadow:0 16px 34px rgba(50,25,10,.4)">
         <div><div class="tiny" style="color:rgba(90,64,40,.6);letter-spacing:.18em;text-transform:uppercase">${d.now}</div>
         <div class="script" style="font-size:26px;color:#6B2A38;margin-top:4px">${d.song}</div>
         <div class="body" style="margin-top:2px">${d.artist}</div>
         <div class="tiny" style="color:rgba(90,64,40,.55);margin-top:6px">${d.meta}</div></div>
       </div>
       <div class="bar"><i></i><b></b></div>
       <div style="display:flex;align-items:center;gap:16px;margin-top:18px">
         <span style="color:#7A5B2E">&#9668;&#9668;</span><div class="play">&#9654;</div><span style="color:#7A5B2E">&#9658;&#9658;</span>
       </div>`,
      `<div class="eyebrow" style="font-size:10px;color:rgba(120,80,45,.85)">${d.chapter}</div>
       <h3 style="font-size:clamp(20px,2vw,30px)">${d.title}</h3>
       ${d.tracks.map((tr, i) => `<div class="track"><img src="${[P.e, P.d, P.b, P.a][i]}" alt=""><div style="flex:1"><div class="t">${tr[0]}</div><div class="s">${tr[1]}</div></div><span style="color:rgba(90,64,40,.5);font-size:11px">&#9654;</span></div>`).join("")}
       <div class="body" style="font-size:12.5px;margin-top:14px">${d.note}</div>`);
  } else if (p.type === "videos") {
    pageShell(
      `<div class="eyebrow" style="font-size:10px;color:rgba(120,80,45,.85)">${d.chapter}</div>
       <h3>${d.title}</h3>
       <div class="bigphoto" style="margin-top:16px"><img src="${P.d}" alt="" style="height:clamp(150px,22vh,230px)">
         <div style="position:absolute;inset:0;display:grid;place-items:center;background:rgba(20,8,12,.18)"><div class="play">&#9654;</div></div>
         <span class="chip" style="position:absolute;left:10px;bottom:10px">0:42</span></div>
       <div class="script" style="font-size:clamp(20px,2vw,26px);color:#6B2A38;margin-top:12px">${d.cap}</div>
       <div class="body">${d.text}</div>
       <div class="tiny" style="color:rgba(90,64,40,.55);letter-spacing:.16em;text-transform:uppercase;margin-top:10px">${d.date}</div>`,
      `<div class="eyebrow" style="font-size:10px;color:rgba(120,80,45,.85)">${d.chapter}</div>
       <h3 style="font-size:clamp(20px,2vw,30px)">${d.title}</h3>
       ${d.clips.map((c, i) => `<div style="display:flex;gap:12px;align-items:center;margin-top:14px">
          <div style="position:relative;width:130px;height:78px;flex:none;border-radius:3px;overflow:hidden"><img src="${[P.c, P.a][i]}" style="width:100%;height:100%;object-fit:cover" alt=""><div style="position:absolute;inset:0;background:rgba(20,8,12,.22);display:grid;place-items:center;color:#F6E8C8;font-size:11px">&#9654;</div></div>
          <div><div class="t" style="font-family:var(--serif);font-size:15px">${c[0]}</div><div class="body" style="font-size:12.5px;margin-top:2px">${c[1]}</div><div class="tiny" style="color:rgba(90,64,40,.55);margin-top:4px">${c[2]}</div></div>
        </div>`).join("")}
       <div class="thumbs" style="grid-template-columns:repeat(4,1fr)"><img src="${P.d}" alt=""><img src="${P.c}" alt=""><img src="${P.b}" alt=""><img src="${P.e}" alt=""></div>`);
  } else if (p.type === "notes") {
    pageShell(
      `<div class="eyebrow" style="font-size:10px;color:rgba(120,80,45,.85)">${d.chapter}</div>
       <h3>${d.title}</h3>
       <div style="width:50px;height:1px;background:rgba(140,105,60,.55);margin:14px 0 16px"></div>
       ${d.items.map((it, i) => `<div style="display:flex;gap:12px;margin-bottom:11px"><span style="font-family:var(--serif);font-size:12px;color:#8B6A2E;width:18px">0${i + 1}</span><div class="body" style="margin:0;font-size:13px">${it}</div></div>`).join("")}`,
      `<div style="background:linear-gradient(#FEFAF0,#F8EFDC);border:1px solid rgba(140,105,60,.28);border-radius:3px;padding:clamp(18px,2.4vw,28px);box-shadow:0 18px 40px rgba(60,35,15,.25)">
         <div class="tiny" style="color:rgba(120,80,45,.8);letter-spacing:.2em;text-transform:uppercase">${d.sealed}</div>
         <div class="script" style="font-size:clamp(22px,2.2vw,28px);color:#6B2A38;margin-top:8px">${d.letterTitle}</div>
         <div class="body">${d.letterBody}</div>
         <div class="script" style="font-size:20px;color:#7A2E3C;margin-top:14px">${d.letterSig}</div>
       </div>`);
  }
}
function step(delta) {
  pageIndex = (pageIndex + delta + CONTENT.pages.length) % CONTENT.pages.length;
  renderPage();
}

/* ---------- wiring ---------- */
$$("[data-lang]").forEach((b) => b.onclick = () => { LANG = b.dataset.lang; applyLang(); });
$("#btnOpenLetter").onclick = () => { $("#book").classList.add("open"); setTimeout(() => setScreen("letter"), 260); };
$("#btnToQuestion").onclick = () => setScreen("question");
$("#btnYes").onclick = () => answer("yes");
$("#btnLater").onclick = () => answer("later");
$("#btnToPassword").onclick = () => setScreen("password");
$("#btnBackHome").onclick = () => setScreen("intro");
$("#btnUnlock").onclick = tryUnlock;
$("#btnPrev").onclick = () => step(-1);
$("#btnNext").onclick = () => step(1);
$$("#pin input").forEach((inp, i, all) => {
  inp.addEventListener("input", () => { if (inp.value && i < all.length - 1) all[i + 1].focus(); });
  inp.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && !inp.value && i > 0) all[i - 1].focus();
    if (e.key === "Enter") tryUnlock();
  });
});
document.addEventListener("keydown", (e) => {
  if (!$("#s-book").classList.contains("on")) return;
  if (e.key === "ArrowRight") step(LANG === "ar" ? -1 : 1);
  if (e.key === "ArrowLeft") step(LANG === "ar" ? 1 : -1);
});

/* dev/QA hook: ?screen=letter|question|password|book&page=2&lang=ar */
function startApp() {
const qs = new URLSearchParams(location.search);
if (qs.get("lang")) LANG = qs.get("lang");
if (qs.get("page")) pageIndex = Math.min(CONTENT.pages.length - 1, Math.max(0, +qs.get("page")));
applyLang();
if (qs.get("screen")) setScreen(qs.get("screen"));
if (localStorage.getItem(KEY.unlocked) === "1" && qs.get("screen") === "book") setScreen("book");
if (qs.get("auto") === "unlock") {
  setScreen("password");
  const w = qs.get("word") || "12/12/2026";
  const single = $("#pinInput");
  if (single) single.value = w;
  else $$("#pin input").forEach((inp, i) => { inp.value = w[i] || ""; });
  tryUnlock();
}
}

/* Load saved content from Firestore (if reachable), then render. */
(async function boot() {
  try {
    if (window.FB && FB.ready) {
      const overrides = await FB.loadContent();
      if (overrides) {
        const byId = overrides.pagesById;
        delete overrides.pagesById;
        FB.merge(CONTENT, overrides);
        if (byId) {
          CONTENT.pages.forEach((page) => {
            if (byId[page.id]) FB.merge(page, byId[page.id]);
          });
        }
      }
    }
  } catch (e) {
    console.warn("content sync skipped", e);
  }
  startApp();
})();
