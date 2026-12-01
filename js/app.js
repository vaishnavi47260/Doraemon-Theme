/* =====================================================================
   DORAEMON BIRTHDAY SURPRISE — APP LOGIC
   All the editable text/media lives in js/config.js — this file just
   wires things up and shouldn't need to change for day-to-day edits.
   ===================================================================== */

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function guessIsVideo(url) {
  return /\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(url);
}

/** Fill a .slot / .pic box with a URL (either an object URL from an
 *  upload, or a static path from CONFIG.MEDIA). Falls back to the
 *  empty placeholder if the file can't be loaded (e.g. you haven't
 *  added it to /media yet). */
function fillSlot(box, url, { onFail } = {}) {
  const isVideo = guessIsVideo(url);
  const el = document.createElement(isVideo ? "video" : "img");
  el.src = url;
  if (isVideo) { el.controls = true; el.playsInline = true; }
  el.onerror = () => {
    el.remove();
    box.classList.remove("filled");
    if (onFail) onFail();
  };
  box.querySelectorAll("img,video,span").forEach(x => x.remove());
  box.prepend(el);
  box.classList.add("filled");
}

function show(id) { $$(".screen").forEach(e => e.classList.remove("on")); $(id).classList.add("on"); }

/* ---------- Screen 1 ---------- */
$("#q").innerHTML = CONFIG.ASK_TEXT;
$("#menuTitle").textContent = CONFIG.MENU_TITLE;
$("#no").onclick = () => {
  $("#q").innerHTML = CONFIG.NO_TEXT;
  $("#no").style.display = "none";
  $("#yes").textContent = CONFIG.YES_LABEL_AFTER_NO;
};
$("#yes").onclick = () => show("#s2");

/* ---------- Modals ---------- */
$$("[data-open]").forEach(c => (c.onclick = () => $("#" + c.dataset.open).classList.add("on")));
$$('[role="button"]').forEach(el =>
  el.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.click(); }
  })
);
$$("[data-close]").forEach(b =>
  (b.onclick = () => {
    const panel = b.closest(".modal,.letter");
    if (panel && panel.id === "m3") savePage(); // don't lose an in-progress diary edit
    panel.classList.remove("on");
    stopHB();
  })
);

/* ---------- Confetti ---------- */
function confetti() {
  const cols = ["#e8332a", "#ffd23f", "#0096e0", "#f6a5c0", "#5bd16b"];
  for (let i = 0; i < 60; i++) {
    const d = document.createElement("div");
    d.className = "c";
    d.style.left = Math.random() * 100 + "vw";
    d.style.background = cols[i % 5];
    d.style.animationDelay = Math.random() * 1.2 + "s";
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 4500);
  }
}

/* ---------- Happy Birthday melody (Web Audio, no audio file) ---------- */
let ac;
const N = { C: 261.63, D: 293.66, E: 329.63, F: 349.23, G: 392, A: 440, B: 466.16, H: 523.25 };
const TUNE = "C.75 C.25 D1 C1 F1 E2 C.75 C.25 D1 C1 G1 F2 C.75 C.25 H1 A1 F1 E1 D2 B.75 B.25 A1 F1 G1 F2".split(" ");
function playHB() {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  let t = ac.currentTime + 0.1;
  TUNE.forEach(n => {
    const f = N[n[0]], d = parseFloat(n.slice(1)) * 0.5;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = "triangle"; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.3, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d * 0.95);
    o.connect(g); g.connect(ac.destination);
    o.start(t); o.stop(t + d);
    t += d;
  });
}
function stopHB() { if (ac) { ac.close(); ac = null; } }

$("#wishBtn").onclick = () => {
  $(".flame").style.display = "none";
  $("#wishTxt").textContent = CONFIG.WISH_TEXT;
  confetti();
  stopHB();
  playHB();
};

/* ---------- Memories grid ---------- */
const grid = $("#memGrid");
for (let i = 0; i < CONFIG.MEMORY_SLOTS; i++) {
  const l = document.createElement("label");
  l.className = "slot";
  l.innerHTML = '<span>📷 Add</span><input type="file" accept="image/*,video/*">';
  l.querySelector("input").onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    fillSlot(l, URL.createObjectURL(f));
  };
  grid.appendChild(l);
  const defaultUrl = CONFIG.MEDIA && CONFIG.MEDIA.memories && CONFIG.MEDIA.memories[i];
  if (defaultUrl) fillSlot(l, defaultUrl);
}

/* ---------- Diary ---------- */
let pi = 0;
const diaryDefaults = (CONFIG.MEDIA && CONFIG.MEDIA.diary) || [];
const pics = [...diaryDefaults];
const texts = [...CONFIG.DIARY];

function savePage() { texts[pi] = $("#dTxt").innerHTML; }
function loadPage() {
  $("#dTxt").innerHTML = texts[pi];
  const p = pics[pi];
  const img = $("#dImg"), ph = $("#dPh");
  if (p) {
    img.onerror = () => { img.hidden = true; ph.hidden = false; pics[pi] = null; };
    img.src = p; img.hidden = false; ph.hidden = true;
  } else {
    img.hidden = true; ph.hidden = false;
  }
  $("#pg").textContent = pi + 1 + " / " + texts.length;
}
$("#dPic").onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  pics[pi] = URL.createObjectURL(f);
  loadPage();
};
$("#prev").onclick = () => { savePage(); pi = (pi - 1 + texts.length) % texts.length; loadPage(); };
$("#next").onclick = () => { savePage(); pi = (pi + 1) % texts.length; loadPage(); };
loadPage();

/* ---------- Song (diary "play" popup) ---------- */
const song = $("#song");
if (CONFIG.SONG_URL) song.src = CONFIG.SONG_URL;
$("#songName").textContent = CONFIG.SONG_NAME;

$("#playSym").onclick = () => $("#ask").classList.add("on");
$("#songNo").onclick = () => $("#ask").classList.remove("on");
$("#songFile").onchange = e => {
  const f = e.target.files[0];
  if (f) { song.src = URL.createObjectURL(f); $("#songName").textContent = "Loaded: " + f.name; }
};
$("#songFile2").onchange = e => {
  const f = e.target.files[0];
  if (f) { song.src = URL.createObjectURL(f); $("#songName").textContent = "Loaded: " + f.name; }
};

function finish() {
  $("#finalTxt").innerHTML = CONFIG.FINAL_TEXT;
  $("#final").classList.add("on");
  confetti();
}
$("#songYes").onclick = () => {
  $("#ask").classList.remove("on");
  if (!song.getAttribute("src")) {
    alert("Please choose your song file first 🎧");
    $("#ask").classList.add("on");
    return;
  }
  song.currentTime = 0;
  song.play().catch(() => {});
};
song.onended = finish;
$("#again").onclick = () => { $("#final").classList.remove("on"); song.pause(); };

/* ---------- Love letter (scroll-reveal) ---------- */
const lt = $("#m4"), lbox = $("#lbox");
let ED = true;

function splitP(p) {
  p.innerHTML = "";
  p.dataset.t.split(" ").forEach(w => {
    const ws = document.createElement("span");
    ws.className = "w";
    [...w].forEach(ch => {
      const s = document.createElement("span");
      s.className = "l";
      s.textContent = ch;
      ws.appendChild(s);
    });
    p.appendChild(ws);
    p.appendChild(document.createTextNode(" "));
  });
}

const letterDefaults = (CONFIG.MEDIA && CONFIG.MEDIA.letter) || [];
let letterMediaIdx = 0;
(CONFIG.LETTER || []).forEach(it => {
  if (it.m) {
    const l = document.createElement("label");
    l.className = "slot lslot";
    l.innerHTML = '<span>📷 🎬 Add photo / video</span><input type="file" accept="image/*,video/*">';
    l.querySelector("input").onchange = e => { if (e.target.files[0]) fillSlot(l, URL.createObjectURL(e.target.files[0])); };
    lbox.appendChild(l);
    const defaultUrl = letterDefaults[letterMediaIdx++];
    if (defaultUrl) fillSlot(l, defaultUrl);
  } else {
    const p = document.createElement("p");
    p.className = "lp" + (it.h ? " lh" : "");
    p.dataset.t = it.h || it.t;
    splitP(p);
    lbox.appendChild(p);
  }
});

function lscroll() {
  const H = window.innerHeight;
  lbox.querySelectorAll(".lp").forEach(p => {
    const ls = p.querySelectorAll(".l");
    if (!ls.length) return;
    const r = p.getBoundingClientRect();
    const pr = Math.min(1, Math.max(0, (H * 0.88 - r.top) / (H * 0.4 + r.height * 0.5)));
    const k = Math.ceil(pr * ls.length);
    ls.forEach((l, i) => l.classList.toggle("on", i < k));
  });
  lbox.querySelectorAll(".lslot").forEach(s => s.classList.toggle("on", ED || s.getBoundingClientRect().top < H * 0.85));
}
lt.addEventListener("scroll", lscroll);
$("[data-open=m4]").addEventListener("click", () => { lt.scrollTop = 0; setTimeout(lscroll, 60); });

/* ---------- Edit mode ---------- */
function setEdit(on) {
  ED = on;
  document.body.classList.toggle("edit", on);
  $$("[data-ed]").forEach(e => (e.contentEditable = on));
  $$(".lp").forEach(p => {
    if (on) { p.textContent = p.dataset.t; p.contentEditable = "true"; }
    else { p.dataset.t = p.textContent.trim(); p.contentEditable = "false"; splitP(p); }
  });
  $$("input[type=file]").forEach(i => (i.disabled = !on));
  const et = $("#edtog");
  if (et) et.textContent = on ? "✅ Done editing" : "✏️ Edit mode";
  lscroll();
}
/* Only whoever opens the page with ?edit=1 (or #edit) in the URL gets
   editing powers. Everyone else — including anyone you send the plain
   link to — gets a locked, view-only page: no "Edit mode" button, no
   editable text, no upload boxes. Keep your own edit link private;
   don't put it in the link you actually send as the surprise. */
const OWNER = /(^|[?&])edit=1(&|$)/.test(location.search) || location.hash.replace("#", "") === "edit";
if (OWNER) {
  $("#edtog").onclick = () => setEdit(!ED);
  setEdit(true);
} else {
  $("#edtog").remove();
  setEdit(false);
}

/* ---------- Light / dark theme toggle (session only, no storage) ---------- */
const THEME_CYCLE = [null, "light", "dark"];
const THEME_ICON = { null: "🌓 Auto", light: "☀️ Light", dark: "🌙 Dark" };
let themeIdx = 0;
function applyTheme() {
  const mode = THEME_CYCLE[themeIdx];
  if (mode) document.documentElement.setAttribute("data-theme", mode);
  else document.documentElement.removeAttribute("data-theme");
  const btn = $("#themeToggle");
  if (btn) btn.textContent = THEME_ICON[mode];
}
const themeBtn = $("#themeToggle");
if (themeBtn) {
  themeBtn.onclick = () => { themeIdx = (themeIdx + 1) % THEME_CYCLE.length; applyTheme(); };
  applyTheme();
}

/* ---------- Background theme music (starts on first tap) ---------- */
let bg = null, bgOn = true, bgPlaying = false, bgTimer = null, bgCustom = false;
const bgAudio = new Audio();
bgAudio.loop = true;
bgAudio.volume = 0.5;
if (CONFIG.THEME_URL) { bgAudio.src = CONFIG.THEME_URL; bgCustom = true; }

const MEL = [392, 440, 523.25, 440, 392, 330, 392, 0, 440, 523.25, 587.33, 523.25, 440, 392, 440, 0];
const BASS = [196, 262, 220, 196];
const BEAT = 0.22;

function tone(f, t, d, type, v) {
  const o = bg.createOscillator(), g = bg.createGain();
  o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(v, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(bg.destination);
  o.start(t); o.stop(t + d + 0.05);
}
function bgBar() {
  const t0 = bg.currentTime + 0.05;
  MEL.forEach((f, i) => {
    if (f) tone(f, t0 + i * BEAT, BEAT * 0.9, "triangle", 0.13);
    if (i % 4 === 0) tone(BASS[i / 4], t0 + i * BEAT, BEAT * 3.5, "sine", 0.12);
  });
}
function bgStart() {
  if (!bgOn || bgPlaying) return;
  bgPlaying = true;
  if (bgCustom) { bgAudio.play().catch(() => {}); return; }
  bg = bg || new (window.AudioContext || window.webkitAudioContext)();
  bg.resume();
  bgBar();
  bgTimer = setInterval(bgBar, MEL.length * BEAT * 1000);
}
function bgStop() {
  bgPlaying = false;
  clearInterval(bgTimer);
  bgAudio.pause();
  if (bg) { bg.close(); bg = null; }
}
document.addEventListener("pointerdown", bgStart, { once: true });
$("#bgtog").onclick = () => {
  bgOn = !bgOn;
  $("#bgtog").textContent = bgOn ? "🎵 Music ON" : "🔇 Music OFF";
  bgOn ? bgStart() : bgStop();
};
$("#bgFile").onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  bgStop();
  bgAudio.src = URL.createObjectURL(f);
  bgCustom = true;
  bgStart();
};
$("#wishBtn").addEventListener("click", bgStop);
$("#songYes").addEventListener("click", () => { if (song.getAttribute("src")) bgStop(); });
$("#again").addEventListener("click", bgStart);
