/* ============ أدوات عامة ============ */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const AR_DIGITS = ["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"];
const arNum = n => String(n).replace(/\d/g, d => AR_DIGITS[+d]);

/* ============ الصوت ============ */
let voices = [], enVoice = null, voiceTried = false;

function pickVoice() {
  voices = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
  const en = voices.filter(v => /^en\b/i.test(v.lang) || /^en[-_]/i.test(v.lang));
  enVoice =
    en.find(v => /en[-_]US/i.test(v.lang) && /google|samsung|natural|enhanced/i.test(v.name)) ||
    en.find(v => /en[-_]US/i.test(v.lang)) ||
    en.find(v => /en[-_]GB/i.test(v.lang)) ||
    en[0] || null;
  updateVoiceWarn();
}

function updateVoiceWarn() {
  const box = $("#voiceWarn");
  if (!("speechSynthesis" in window)) {
    box.textContent = "المتصفح ده مش بيدعم النطق الصوتي. جرّب تفتح التطبيق من كروم على أندرويد.";
    box.classList.remove("hidden");
    return;
  }
  if (voices.length === 0 && !voiceTried) return; // لسه بيحمّل
  if (!enVoice) {
    box.textContent = "مفيش صوت إنجليزي متسطّب على الموبايل، فالكلمات مش هتتسمع. الحل: إعدادات أندرويد ← النظام ← اللغة والإدخال ← تحويل النص لكلام ← نزّل حزمة إنجليزي (الولايات المتحدة). بعدها اقفل التطبيق وافتحه تاني. لحد ساعتها كل الكلمات والنطق مكتوبين قدامك.";
    box.classList.remove("hidden");
  } else {
    box.classList.add("hidden");
  }
}

if ("speechSynthesis" in window) {
  pickVoice();
  speechSynthesis.addEventListener("voiceschanged", pickVoice);
  setTimeout(() => { voiceTried = true; pickVoice(); }, 1400);
}

function speak(text, rate) {
  if (!("speechSynthesis" in window)) { updateVoiceWarn(); return; }
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = enVoice ? enVoice.lang : "en-US";
    if (enVoice) u.voice = enVoice;
    u.rate = rate || 0.92;
    u.pitch = 1;
    u.onerror = () => { voiceTried = true; updateVoiceWarn(); };
    speechSynthesis.speak(u);
  } catch (e) { updateVoiceWarn(); }
}

/* ============ التسميع (SpeechRecognition) ============ */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let activeRec = null;

function normWord(s) {
  return (s || "").toLowerCase().replace(/[^a-z]/g, "");
}
function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}
function isMatch(alt, word) {
  const a = normWord(alt), t = normWord(word);
  if (!a || !t) return false;
  if (a === t) return true;
  if (a.split(" ").includes(t)) return true;
  if (t.length >= 6 && lev(a, t) <= 1) return true;
  return false;
}

function listen(word, cb) {
  if (!SR) { cb({ type: "unavailable" }); return; }
  if (activeRec) { try { activeRec.abort(); } catch (e) {} }
  let rec;
  try { rec = new SR(); } catch (e) { cb({ type: "unavailable" }); return; }
  activeRec = rec;
  rec.lang = "en-US";
  rec.interimResults = false;
  rec.maxAlternatives = 5;
  rec.continuous = false;
  let finished = false;
  const finish = payload => { if (finished) return; finished = true; activeRec = null; cb(payload); };

  rec.onresult = e => {
    const alts = Array.from(e.results[0] || []).map(r => r.transcript);
    finish({ type: "result", alts });
  };
  rec.onerror = e => finish({ type: "error", code: e.error || "error" });
  rec.onend = () => finish({ type: "error", code: "no-speech" });
  try { rec.start(); } catch (e) { finish({ type: "error", code: "start" }); }
}

/* ============ تسجيل صوتي بديل ============ */
let mediaStream = null, mediaRec = null;
async function recordClip(seconds) {
  if (!navigator.mediaDevices || !window.MediaRecorder) return null;
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  mediaStream = stream;
  const chunks = [];
  const rec = new MediaRecorder(stream);
  mediaRec = rec;
  rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
  const stopped = new Promise(res => { rec.onstop = res; });
  rec.start();
  await new Promise(r => setTimeout(r, seconds * 1000));
  try { rec.stop(); } catch (e) {}
  await stopped;
  stream.getTracks().forEach(t => t.stop());
  return new Blob(chunks, { type: chunks[0] ? chunks[0].type : "audio/webm" });
}

/* ============ التنقل ============ */
var lastView = "home";
var currentView = "home";
const VIEWS = ["home", "path", "tools", "ref", "sounds", "words", "phrases", "drill", "videos", "lookup",
  "parts", "silent", "systems", "system", "connected", "progress", "search", "place", "dialogues",
  "hard", "alphabet", "phonics", "ipa", "analyze", "reader", "lessons", "lesson", "traps"];

/* كل شاشة ليها أب واحد — الرجوع بيمشي عليه، فمفيش تاريخ معقّد */
const PARENT = {
  home: null, path: "home", drill: "home", tools: "home", ref: "home",
  place: "path", progress: "path",
  hard: "drill",
  analyze: "tools", reader: "tools", lookup: "tools", videos: "tools",
  sounds: "ref", ipa: "ref", alphabet: "ref", phonics: "ref", lessons: "ref", lesson: "lessons",
  silent: "ref", connected: "ref", words: "ref", traps: "ref", parts: "ref",
  phrases: "ref", dialogues: "ref", systems: "ref", system: "systems", search: null
};
/* القسم اللي بيضوي في الشريط السفلي */
const SECTION = {
  home: "home", path: "path", place: "path", progress: "path",
  drill: "drill", hard: "drill",
  tools: "home", analyze: "home", reader: "home", lookup: "home", videos: "home",
  ref: "ref", sounds: "ref", ipa: "ref", alphabet: "ref", phonics: "ref", lessons: "ref",
  lesson: "ref", silent: "ref", connected: "ref", words: "ref", traps: "ref", parts: "ref",
  phrases: "ref", dialogues: "ref", systems: "ref", system: "ref"
};
const LABEL = {
  home: "", path: "المسار", drill: "اختبريني", tools: "أدوات", ref: "مرجع",
  place: "اختبار تحديد المستوى", progress: "تقدمي", hard: "الكلمات الصعبة",
  analyze: "حلّلي أي كلمة", reader: "قارئ النص", lookup: "دوّري في القاموس", videos: "فيديوهات",
  sounds: "كل الأصوات", ipa: "جدول IPA", alphabet: "الأبجدية", phonics: "قواعد الفونيكس",
  lessons: "دروس الفونيكس", lesson: "درس", silent: "الحروف الساكتة", connected: "الكلام المتصل",
  words: "كل الكلمات", traps: "المصايد", parts: "أجزاء الكلمة", phrases: "عبارات العيادة",
  dialogues: "حوارات", systems: "أجهزة الجسم", system: "جهاز", search: "نتايج البحث"
};

if (typeof EVERYDAY !== "undefined") { WORDS.push(...EVERYDAY.map(w => ({ ...w, subj: "everyday" }))); }
if (typeof PHON_WORDS !== "undefined") { WORDS.push(...PHON_WORDS.filter(w => !WORDS.some(x => x.en === w.en))); }

function renderCrumb(name) {
  const crumb = $("#crumb"), txt = $("#crumbText");
  if (!crumb || !txt) return;
  const p = PARENT[name];
  if (!p) { crumb.classList.add("hidden"); return; }
  crumb.classList.remove("hidden");
  const pl = LABEL[p] || "";
  txt.textContent = pl ? pl + " · " + (LABEL[name] || "") : (LABEL[name] || "");
}

function showView(name) {
  if (VIEWS.indexOf(name) === -1) name = "home";
  if (name !== "search") lastView = name;
  currentView = name;
  if (name === "home") { if (typeof renderPlan === "function") renderPlan(); renderHomeSubs(); }
  if (name === "ref") renderRefSubs();
  if (name === "progress") renderProgress();
  if (name === "dialogues") renderDialogues();
  if (name === "hard") renderHard();
  if (name === "alphabet") renderAlphabet();
  if (name === "phonics") renderPhonics();
  if (name === "ipa") renderIPATable();
  if (name === "lessons") renderLessons();
  if (name === "traps") renderTraps();
  if (name === "path") renderPath();
  if (name === "place" && typeof startPlacement === "function") startPlacement();
  VIEWS.forEach(v => { const el = $("#view-" + v); if (el) el.classList.toggle("hidden", v !== name); });
  const sec = SECTION[name] || name;
  $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.view === sec));
  renderCrumb(name);
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

$$(".tab").forEach(t => t.addEventListener("click", () => showView(t.dataset.view)));
$("#crumbBack").addEventListener("click", () => {
  if (currentView === "search") {
    const si = $("#globalSearch"); if (si) si.value = "";
    const sw = $("#searchWrap"); if (sw) sw.classList.add("hidden");
    showView(lastView);
    return;
  }
  showView(PARENT[currentView] || "home");
});

/* أرقام الأبواب — بتتحدّث من البيانات نفسها */
function renderHomeSubs() {
  const steps = (typeof pathSteps === "function") ? pathSteps().length : 0;
  const a = $("#doorPathSub");
  if (a) a.textContent = steps ? arNum(steps) + " خطوة بالترتيب · من /b/ لـ /ʊə/" : "الكورس كامل، صوت ورا صوت";
  let hn = 0;
  if (typeof hardList === "function") { try { hn = hardList(40).length; } catch (e) {} }
  const b = $("#doorDrillSub");
  if (b) b.textContent = hn ? "٥ تمارين وامتحانات · " + arNum(hn) + " كلمة صعبة" : "تمارين، امتحانات، والكلمات الصعبة";
  const h = $("#hardSub");
  if (h && hn) h.textContent = arNum(hn) + " كلمة · ٣ مقاطع لكل كلمة · اسمع وقول معايا";
  let again = $("#tourAgain");
  if (!again) {
    const home = $("#view-home");
    if (home) {
      again = document.createElement("p");
      again.className = "pathlinks";
      again.style.marginTop = "18px";
      again.innerHTML = '<button class="linkbtn" id="tourAgain">شوفي الجولة تاني</button>';
      home.appendChild(again);
      again.addEventListener("click", startTour);
    }
  }
}

function renderRefSubs() {
  const set = (id, txt) => { const el = $("#" + id); if (el) el.textContent = txt; };
  if (typeof PHONEMES !== "undefined") set("refSoundsSub", arNum(PHONEMES.length) + " صوت · رسمة البق وكل كلمة فيها الصوت");
  if (typeof PHONICS !== "undefined") set("refPhonicsSub", arNum(PHONICS.length) + " قاعدة قراءة، بالأمثلة والاستثناءات");
  if (typeof LESSONS !== "undefined") {
    const nx = (typeof nextLesson === "function") ? nextLesson() : null;
    set("refLessonsSub", arNum(LESSONS.length) + " درس" + (nx ? " · الجاي: " + nx.t : " · خلصتيهم كلهم"));
  }
  set("refWordsSub", arNum(WORDS.length) + " كلمة بالنطق والتقطيع والمعنى");
  if (typeof TRAPS !== "undefined") {
    const n = TRAPS.reduce((a, g) => a + g.words.length, 0);
    set("refTrapsSub", arNum(TRAPS.length) + " فخ · " + arNum(n) + " كلمة من كورسك");
  }
  if (typeof SYS_INFO !== "undefined") set("refSystemsSub", arNum(SYS_INFO.length) + " جهاز برسمة وكلماته");
}

/* ============ جولة أول مرة ============ */
const TOUR = [
  { v: "home", t: "ده بيتك", d: "فوق خطة النهاردة: درس واحد، ومراجعة، وزرار واحد تبدأي بيه. مش محتاجة تختاري حاجة." },
  { v: "path", t: "المسار", d: "الكورس كامل بالترتيب، صوت ورا صوت، من /b/ لآخر صوت." },
  { v: "drill", t: "اختبريني", d: "تمارين وامتحانات، وأصعب الكلمات في مكان واحد." },
  { v: "tools", t: "أدوات", d: "أي كلمة مش في المكتبة، وقارئ بيقرا معاكِ فقرة كلمة كلمة." },
  { v: "ref", t: "مرجع", d: "الأصوات والقواعد والمصايد. ترجعي له وقت الحاجة، مش لازم بالترتيب." }
];
let tourI = 0;
function paintTour() {
  const s = TOUR[tourI];
  showView(s.v);
  $("#tourStep").textContent = arNum(tourI + 1) + " من " + arNum(TOUR.length);
  $("#tourTitle").textContent = s.t;
  $("#tourText").textContent = s.d;
  $("#tourNext").textContent = tourI === TOUR.length - 1 ? "يلا نبدأ" : "التالي";
}
function startTour() { tourI = 0; $("#tour").classList.remove("hidden"); paintTour(); }
function endTour() {
  $("#tour").classList.add("hidden");
  try { localStorage.setItem("natoq.tour", "1"); } catch (e) {}
  showView("home");
}
$("#tourNext").addEventListener("click", () => { if (tourI < TOUR.length - 1) { tourI++; paintTour(); } else endTour(); });
$("#tourSkip").addEventListener("click", endTour);


/* ============ المسار ============ */
const PATH_ORDER = ["/b/","/m/","/n/","/t/","/d/","/k/","/ɡ/","/f/","/s/","/z/","/h/","/l/","/w/","/j/","/ʃ/",
  "/p/","/v/","/θ/","/ð/","/ŋ/","/tʃ/","/dʒ/","/ʒ/","/r/",
  "/ɪ/","/e/","/æ/","/ʌ/","/ə/","/ɒ/","/ʊ/","/iː/","/uː/","/ɑː/","/ɔː/","/ɜː/",
  "/eɪ/","/aɪ/","/ɔɪ/","/aʊ/","/əʊ/","/ɪə/","/eə/","/ʊə/"];

const pathState = { i: 0 };
try { pathState.i = parseInt(localStorage.getItem("natoq.path") || "0", 10) || 0; } catch (e) {}

function pathSteps() {
  if (typeof PHONEMES === "undefined") return [];
  return PATH_ORDER.map(s => PHONEMES.find(p => p.s === s)).filter(Boolean);
}


/* مطابقة الصوت في الـ IPA (بتراعي الفروق الأمريكية) */
const SYM_PATTERNS = {
  "/ɜː/": "ɜr|ɜː|ɜ", "/əʊ/": "oʊ|əʊ", "/ɪə/": "ɪr|ɪə", "/eə/": "er|eə",
  "/ʊə/": "ʊr|ʊə", "/ɒ/": "ɑ|ɒ", "/ɔː/": "ɔ", "/ɑː/": "ɑ", "/iː/": "iː",
  "/uː/": "uː", "/ɡ/": "ɡ|g", "/r/": "r", "/j/": "j", "/e/": "e", "/æ/": "æ",
  "/ʌ/": "ʌ", "/ə/": "ə", "/ʊ/": "ʊ", "/ɪ/": "ɪ", "/θ/": "θ", "/ð/": "ð",
  "/ʃ/": "ʃ", "/ʒ/": "ʒ", "/ŋ/": "ŋ", "/tʃ/": "tʃ", "/dʒ/": "dʒ"
};
function ipaHasSound(ipa, sym) {
  if (!ipa) return false;
  const clean = ipa.replace(/[\/ˈˌ.\s]/g, "");
  const pat = SYM_PATTERNS[sym] || sym.replace(/[\/]/g, "");
  return new RegExp(pat).test(clean);
}
function everydayForStep(p, limit) {
  if (typeof EVERYDAY === "undefined") return [];
  return EVERYDAY.filter(w => ipaHasSound(w.ipa, p.s)).slice(0, limit || 3);
}

function wordsForStep(p) {
  const out = [];
  const add = w => {
    const e = WORDS.find(x => x.en === w);
    if (e && !out.some(o => o.en === e.en)) out.push(e);
  };
  (p.w || []).forEach(add);
  (p.e || []).forEach(add);
  everydayForStep(p, 3).forEach(w => { if (!out.some(o => o.en === w.en)) out.push(w); });
  return out;
}

function renderStrip() {
  const el = $("#sysStrip");
  if (!el || typeof SYS_INFO === "undefined") return;
  el.innerHTML = SYS_INFO.map(s => `<button class="stripcard" data-sys="${s.k}">
      <span class="stripimg">${SYS_SVG[s.k]}</span><span>${s.ar}</span></button>`).join("");
}

function renderPath() {
  const steps = pathSteps();
  if (!steps.length) return;
  pathState.i = Math.max(0, Math.min(pathState.i, steps.length - 1));
  const p = steps[pathState.i];
  const pct = Math.round((pathState.i + 1) / steps.length * 100);
  $("#pathCount").textContent = `خطوة ${arNum(pathState.i + 1)} من ${arNum(steps.length)}`;
  $("#pathPct").textContent = arNum(pct) + "٪";
  $("#pathFill").style.width = pct + "%";
  $("#pathPrev").disabled = pathState.i === 0;
  $("#pathNext").textContent = pathState.i === steps.length - 1 ? "خلصت المسار 🎉" : "التالي";

  const ws = wordsForStep(p);
  const check = ws.find(w => w.syl.length >= 2) || ws[0];
  $("#pathBody").innerHTML = `
    <article class="card stepcard">
      <div class="stephead">
        <span class="phsym en">${p.s}</span>
        <span class="stepword en">${p.say}</span>
        <button class="chipbtn" data-say="${p.say}" data-rate="0.85">🔈 اسمع</button>
      </div>
      <div class="mouthwrap">${mouthSVG(p.s)}</div><p class="mouthcap">${mouthCaption(p.s)}</p><span class="lbl">إزاي بيتعمل في بقك</span>
      <p>${p.how}</p>
      <p class="muted">${p.ar}</p>
      <div class="note">${p.fix}</div>
    </article>
    <h3 class="chartgroup">كلمات الخطوة — دوس تسمع، وشوف الضغط فين</h3>
    ${ws.map(w => `
      <div class="wcard pathword">
        <div class="wrow">
          <button class="playbtn small" data-say="${w.en}">▶</button>
          <div class="wbody">
            <div class="wordline"><span class="word en">${w.en}</span>
              <button class="star ${isFav(w.en) ? "on" : ""}" data-fav="${w.en}" aria-label="مفضلة">${isFav(w.en) ? "★" : "☆"}</button></div>
            ${ipaHTML(w)}
            <div class="syl">${syllHTML(w)}</div>
            <div class="meaning">${w.ar}</div>
            ${exHTML(w)}
          </div>
        </div>
      </div>`).join("")}
    ${check ? `<article class="card checkcard">
      <h3>تشييك سريع</h3>
      <p>دوس على المقطع اللي وقع عليه الضغط في <b class="en">${check.en}</b></p>
      <div class="sylrow">${check.syl.map((s, i) => `<button class="sylbtn en" data-check="${i}" data-st="${check.st}">${s}</button>`).join("")}</div>
      <div class="fb hidden" id="pathFb"></div>
    </article>` : ""}`;

  const fb = $("#pathFb");
  $$("#pathBody [data-check]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.done) return;
    const ok = +b.dataset.check === +b.dataset.st;
    $$("#pathBody [data-check]").forEach(x => {
      if (+x.dataset.check === +x.dataset.st) x.classList.add("right");
      else if (x === b) x.classList.add("wrong");
    });
    if (fb) setFb(fb, ok ? "ok" : "bad", ok ? "✅ تمام، كمل." : `❌ الضغط على <b class="en">${check.syl[check.st]}</b>. اسمعها تاني وجرّب.`);
    speak(check.en, 0.85);
  }));
}

function goStep(d) {
  const steps = pathSteps();
  pathState.i = Math.max(0, Math.min(pathState.i + d, steps.length - 1));
  try { localStorage.setItem("natoq.path", String(pathState.i)); } catch (e) {}
  renderPath();
  window.scrollTo(0, 0);
}
$("#pathNext").addEventListener("click", () => goStep(1));
$("#pathPrev").addEventListener("click", () => goStep(-1));

/* ============ الأصوات ============ */
const PH_GROUPS = [
  ["plosive", "الانفجارية — الهوا بيتقفل وبعدين ينفجر"],
  ["fricative", "الاحتكاكية — الهوا بيعدي في مجرى ضيق"],
  ["affricate", "المدمجة — انفجار + احتكاك مع بعض"],
  ["nasal", "الأنفية — الهوا بيخرج من الأنف"],
  ["approximant", "التقريبية — قريبة من الحرف المتحرك"],
  ["short", "المصوّتات القصيرة"],
  ["long", "المصوّتات الطويلة"],
  ["diphthong", "المصوّتات المركبة — صوتين في مقطع واحد"]
];

function renderChart() {
  const box = $("#chartList");
  if (typeof PHONEMES === "undefined") return;
  box.innerHTML = PH_GROUPS.map(([g, label]) => {
    const items = PHONEMES.filter(p => p.g === g);
    if (!items.length) return "";
    return `<h3 class="chartgroup">${label} <span class="gcount">${arNum(items.length)}</span></h3>
      ${items.map(p => `
        <details class="ph">
          <summary>
            <span class="phsym en">${p.s}</span>
            <span class="phword en">${p.say}</span>
            <span class="phplay">▶</span>
          </summary>
          <div class="phbody">
            <div class="mouthwrap">${mouthSVG(p.s)}</div><p class="mouthcap">${mouthCaption(p.s)}</p><span class="lbl">إزاي بيتعمل في بقك</span>
            <p>${p.how}</p>
            <span class="lbl">${p.ar}</span>
            <span class="lbl" style="margin-top:8px">الغلطة اللي بنعملها</span>
            <p>${p.fix}</p>
            <div class="phbtns">
              <button class="chipbtn" data-say="${p.say}" data-rate="0.85">🔈 اسمع الصوت</button>
            </div>
            <span class="lbl" style="margin-top:10px">كلمات طبية فيها الصوت</span>
            <div class="sound-words">${p.w.map(w => `<button class="wordchip" data-say="${w}"><span class="dot">▶</span><span class="en">${w}</span></button>`).join("")}</div>
            ${(() => { const ev = everydayForStep(p, 4); return ev.length ? `<span class="lbl" style="margin-top:10px">وكلمات إنجليزية عامة</span>
            <div class="sound-words">${ev.map(w => `<button class="wordchip" data-say="${w.en}"><span class="dot">▶</span><span class="en">${w.en}</span></button>`).join("")}</div>` : ""; })()}
          </div>
        </details>`).join("")}`;
  }).join("");
}

document.addEventListener("click", e => {
  const b = e.target.closest("[data-say]");
  if (b) speak(b.dataset.say, 0.9);
});

/* ============ الكلمات ============ */
let wordFilter = "all";
function renderModeChips() {
  const modes = [["list", "القائمة"], ["flash", "بطاقات"], ["fav", "المفضلة"], ["mine", "كلماتي"]];
  $("#modeChips").innerHTML = modes.map(([k, l]) => `<button class="chip ${wordMode === k ? "active" : ""}" data-mode="${k}">${l}</button>`).join("");
  $$("#modeChips .chip").forEach(c => c.addEventListener("click", () => { wordMode = c.dataset.mode; renderModeChips(); renderWords(); }));
}

function renderMine() {
  const mine = myWords();
  $("#myWordsList").innerHTML = mine.length ? mine.map(w => `
    <div class="refrow"><button class="playbtn small" data-say="${w.en}">▶</button>
    <div class="reftext"><div class="refen en">${w.en}</div><div class="refipa">${w.ipa || ""}</div><div class="refar">${w.ar}</div></div></div>`).join("")
    : `<p class="count">لسه مضفتش كلمات. اكتب كلمة فوق وأنا هحفظها وأدخلها التمارين.</p>`;
}

function renderChips() {
  const groups = [["all", "الكل"], ...Object.entries(SUBJ_LABELS)];
  $("#groupChips").innerHTML = groups.map(([k, label]) =>
    `<button class="chip ${k === wordFilter ? "active" : ""}" data-g="${k}">${label}</button>`).join("");
  $$("#groupChips .chip").forEach(c => c.addEventListener("click", () => {
    wordFilter = c.dataset.g; renderChips(); renderWords();
  }));
}

/* الإنجليزية البريطانية: قواعد ثابتة للفروق مع الأمريكي */
function britIPA(ipa) {
  if (!ipa) return "";
  let s = ipa
    .replace(/oʊ/g, "əʊ")
    .replace(/ɜːr/g, "ɜː").replace(/ɑːr/g, "ɑː").replace(/ɔːr/g, "ɔː")
    .replace(/ɪr/g, "ɪə").replace(/er/g, "eə").replace(/ʊr/g, "ʊə")
    .replace(/ər/g, "ə");
  s = s.replace(/r(?=[^aeiouɑɒæʌəɜɪʊeɔo]|$)/g, "");
  return s;
}
function ipaHTML(w) {
  const uk = britIPA(w.ipa || "");
  if (!w.ipa) return '<div class="ipa">—</div>';
  if (uk === w.ipa) return `<div class="ipa">${w.ipa}</div>`;
  return `<div class="ipa"><span class="us">${w.ipa}</span><span class="uk">بريطاني ${uk}</span></div>`;
}
function exHTML(w) {
  return w.ex ? `<div class="ex">${w.ex}</div>` : "";
}

function syllHTML(w) {
  return w.syl.map((s, i) => i === w.st ? `<b>${s}</b>` : s).join("·");
}

let wordMode = "list";
function renderWords() {
  const list = WORDS.filter(w => (wordFilter === "all" || subjOf(w) === wordFilter) && (!sysFilter || systemOf(w) === sysFilter));
  $("#wordsCount").textContent = `${arNum(list.length)} كلمة`;
  $("#flashWrap").classList.toggle("hidden", wordMode !== "flash");
  $("#addWrap").classList.toggle("hidden", wordMode !== "mine");
  $("#wordsList").classList.toggle("hidden", wordMode === "flash" || wordMode === "mine");
  if (wordMode === "flash") { startFlash(); return; }
  if (wordMode === "mine") { renderMine(); return; }
  const shown = wordMode === "fav" ? list.filter(w => isFav(w.en)) : list;
  $("#wordsList").innerHTML = shown.map(w => `
    <article class="wcard" data-word="${w.en}">
      <div class="wrow">
        <button class="playbtn" data-say="${w.en}" aria-label="اسمع ${w.en}">▶</button>
        <div class="wbody">
          <div class="wordline">
            <span class="word en">${w.en}</span>
          </div>
          ${ipaHTML(w)}
          <div class="syl">${syllHTML(w)}</div>
          <div class="meaning">${w.ar}</div>
          ${exHTML(w)}
        </div>
      </div>
      <div class="actions">
        <button class="mic" data-mic="${w.en}">🎤 قولها</button>
        <button class="slow" data-say="${w.en}" data-rate="0.6" aria-label="اسمعها ببطء">بطيء</button>
      </div>
      <div class="fb hidden"></div>
    </article>`).join("");
}

document.addEventListener("click", e => {
  const s = e.target.closest("[data-rate]");
  if (s) speak(s.dataset.say, parseFloat(s.dataset.rate));
});

/* --- كلام: نطق + تسميع --- */
function setFb(el, kind, html) {
  el.className = "fb " + kind;
  el.innerHTML = html;
  el.classList.remove("hidden");
}

async function handleSayIt(btn, word, group, onMark) {
  const card = btn.closest(".wcard, .qcard");
  const fb = card.querySelector(".fb");
  const target = WORDS.find(w => w.en === word) || { g: group, en: word };
  btn.disabled = true;
  btn.classList.add("rec");
  btn.textContent = "🎤 بتسمع…";

  const reset = () => {
    btn.disabled = false;
    btn.classList.remove("rec");
    btn.textContent = "🎤 قولها";
  };

  if (!SR) {
    // fallback: نسجّل ونسمع نفسنا
    btn.textContent = "🎤 سجّل ٤ ثواني";
    try {
      const blob = await recordClip(4);
      reset();
      if (!blob) throw new Error("no recorder");
      const url = URL.createObjectURL(blob);
      fb.className = "fb info";
      fb.innerHTML = `اسمعه على نفسك وبعدين قيّم نفسك:
        <audio controls src="${url}" style="width:100%;margin-top:8px"></audio>
        <div style="display:flex;gap:8px;margin-top:8px">
          <button class="mic" data-self="1">✅ نطقتها صح</button>
          <button class="mic" data-self="0">🔁 محتاج أعيد</button>
        </div>`;
      fb.querySelectorAll("[data-self]").forEach(b => b.addEventListener("click", () => {
        const ok = b.dataset.self === "1";
        setFb(fb, ok ? "ok" : "bad", ok ? "تمام 👏 كررها كام مرة كمان عشان تثبت." : "معلش، اسمعها تاني وقولها بالراحة: <b class='en'>" + word + "</b>");
        if (onMark) onMark(ok);
      }));
    } catch (err) {
      reset();
      setFb(fb, "bad", "مش قادر أفتح المايك. اتأكد إن المتصفح مسموح له بالميكروفون، أو اسمع الكلمة وكررها لوحدك.");
      if (onMark) onMark(null);
    }
    return;
  }

  listen(word, res => {
    reset();
    if (res.type === "unavailable") {
      setFb(fb, "bad", "التسميع مش متاح على المتصفح ده. اسمع الكلمة وكررها بصوت عالي، وبعدين قيّم نفسك.");
      if (onMark) onMark(null);
      return;
    }
    if (res.type === "error") {
      const msg = res.code === "not-allowed" || res.code === "service-not-allowed"
        ? "محتاج إذن المايك: من إعدادات الموقع في كروم ← أذونات ← الميكروفون ← اسمح."
        : res.code === "no-speech"
          ? "ما سمعتش حاجة. قرّب الموبايل من بقك وكرر."
          : "حصلت مشكلة في التسميع، جرّب تاني.";
      setFb(fb, "info", msg);
      if (onMark) onMark(null);
      return;
    }
    const alts = res.alts || [];
    const ok = alts.some(a => isMatch(a, word));
    const heard = alts[0] || "";
    if (ok) {
      setFb(fb, "ok", `✅ تمام — الموبايل سمع <span class="heard">${heard}</span>.`);
      if (onMark) onMark(true);
    } else {
      const fix = FIXES[target.g] || "اسمعها تاني وجرّب تقولها أبطأ شوية.";
      setFb(fb, "bad", `❌ الموبايل سمع <span class="heard">${heard || "حاجة مش واضحة"}</span>.<br>${fix}`);
      if (onMark) onMark(false);
    }
  });
}

document.addEventListener("click", e => {
  const b = e.target.closest("[data-mic]");
  if (b) handleSayIt(b, b.dataset.mic, null, null);
  const p = e.target.closest("[data-mic-phrase]");
  if (p) handleSayIt(p, p.dataset.micPhrase, null, null);
});


/* ============ تدريب ============ */
const drill = { mode: null, items: [], i: 0, score: 0, wrong: [], locked: false };

function shuffle(a) { const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; }
function sample(arr, n) { return shuffle(arr).slice(0, n); }

function buildExamItems() {
  const med = WORDS.filter(w => w.subj !== "everyday" && w.syl.length >= 3);
  const eve = (typeof EVERYDAY !== "undefined" ? EVERYDAY : []).filter(w => w.syl.length >= 2);
  const items = [];
  for (let i = 0; i < 12; i++) {
    if (Math.random() < 0.45) {
      const p = PAIRS[Math.floor(Math.random() * PAIRS.length)];
      items.push({ kind: "pair", pair: p, target: Math.random() < 0.5 ? "a" : "b" });
    } else {
      const src = (Math.random() < 0.5 ? med : eve);
      items.push({ kind: "stress", w: src[Math.floor(Math.random() * src.length)] });
    }
  }
  return items;
}

function buildFullItems() {
  const pool = WORDS.filter(w => w.syl.length >= 2);
  const items = [];
  for (let i = 0; i < 25; i++) {
    if (Math.random() < 0.35 && typeof PAIRS !== "undefined") {
      const p = PAIRS[Math.floor(Math.random() * PAIRS.length)];
      items.push({ kind: "pair", pair: p, target: Math.random() < 0.5 ? "a" : "b" });
    } else {
      items.push({ kind: "stress", w: pool[Math.floor(Math.random() * pool.length)] });
    }
  }
  return items;
}

function buildItems(mode, pool) {
  if (mode === "pair") {
    return sample(PAIRS, 10).map(p => ({ pair: p, target: Math.random() < 0.5 ? "a" : "b" }));
  }
  if (mode === "stress") {
    const long = WORDS.filter(w => w.syl.length >= 3);
    return sample(pool && pool.length ? pool : long, Math.min(10, (pool && pool.length) || long.length));
  }
  return sample(pool && pool.length ? pool : WORDS, Math.min(10, (pool && pool.length) || WORDS.length));
}

function startDrill(mode, pool) {
  drill.mode = mode;
  drill.items = mode === "exam" ? buildExamItems() : mode === "full" ? buildFullItems() : buildItems(mode, pool);
  drill.i = 0; drill.score = 0; drill.wrong = []; drill.locked = false;
  $("#drillHome").classList.add("hidden");
  $("#result").classList.add("hidden");
  $("#quiz").classList.remove("hidden");
  $("#reviewWrap").classList.add("hidden");
  if (mode === "exam") startTimer(90); else if (mode === "full") startTimer(300); else stopTimer();
  renderQuestion();
}

function startTimer(sec) {
  stopTimer();
  drill.timeLeft = sec;
  const el = $("#qTimer");
  el.classList.remove("hidden");
  const tick = () => {
    el.textContent = "⏱ " + arNum(Math.max(0, drill.timeLeft));
    if (drill.timeLeft <= 0) { stopTimer(); showResult(); return; }
    drill.timeLeft--;
  };
  tick();
  drill.timerId = setInterval(tick, 1000);
}
function stopTimer() {
  if (drill.timerId) clearInterval(drill.timerId);
  drill.timerId = null;
  $("#qTimer").classList.add("hidden");
}

function updateScorebar() {
  $("#qProgress").textContent = `سؤال ${arNum(drill.i + 1)} من ${arNum(drill.items.length)}`;
  $("#qScore").textContent = `صح: ${arNum(drill.score)}`;
}

function nextQuestion() {
  drill.i++;
  if (drill.i >= drill.items.length) return showResult();
  drill.locked = false;
  renderQuestion();
}

function showResult() {
  stopTimer();
  $("#quiz").classList.add("hidden");
  $("#result").classList.remove("hidden");
  const total = drill.items.length;
  const pct = total ? Math.round(drill.score / total * 100) : 0;
  $("#resultScore").textContent = `${arNum(drill.score)} من ${arNum(total)}`;
  $("#resultMsg").textContent = pct >= 90 ? "ممتاز 👏 النطق بقى ثابت."
    : pct >= 60 ? "كويس. أعِد اللي غلطت فيه وهتلاقي فرق."
    : "عادي، ده تمرين. أعِد اللي غلطت فيه ببطء.";
  $("#retryWrongBtn").classList.toggle("hidden", drill.wrong.length === 0);
  recordWrongForReview(drill.wrong);

  const wrap = $("#reviewWrap"), list = $("#reviewList");
  if (drill.wrong.length) {
    list.innerHTML = drill.wrong.map(it => {
      if (it.kind === "pair") {
        const said = it.pair[it.target];
        const other = it.pair[it.target === "a" ? "b" : "a"];
        return `<div class="refrow"><button class="playbtn small" data-say="${said}">▶</button>
          <div class="reftext"><div class="refen en">${said}</div>
          <div class="refar">اللي اتقال — والتاني كان <b class="en">${other}</b></div></div></div>`;
      }
      const w = it.w || it;
      return `<div class="refrow"><button class="playbtn small" data-say="${w.en}">▶</button>
        <div class="reftext"><div class="refen en">${w.en}</div>
        <div class="refipa">${w.ipa}</div><div class="refar">${w.ar}</div></div></div>`;
    }).join("");
    wrap.classList.remove("hidden");
  } else {
    wrap.classList.add("hidden");
  }
}

function renderPairQ(it) {
  const body = $("#qBody");
  body.querySelectorAll(".fb").forEach(x => x.classList.add("hidden"));
  const said = it.pair[it.target];
  const other = it.pair[it.target === "a" ? "b" : "a"];
  const opts = shuffle([said, other]);
  body.innerHTML = `
    <button class="bigplay" id="playQ">▶ اسمع تاني</button>
    <p class="qprompt">أنهي كلمة سمعتها؟</p>
    <div class="options">${opts.map(o => `<button class="opt en" data-opt="${o}">${o}</button>`).join("")}</div>
    <div class="fb hidden"></div>`;
  $("#playQ").addEventListener("click", () => speak(said, 0.85));
  body.querySelectorAll("[data-opt]").forEach(b => b.addEventListener("click", () => {
    if (drill.locked) return;
    drill.locked = true;
    const ok = b.dataset.opt === said;
    body.querySelectorAll("[data-opt]").forEach(x => {
      if (x.dataset.opt === said) x.classList.add("right");
      else if (x === b) x.classList.add("wrong");
    });
    const f = body.querySelector(".fb");
    if (ok) { drill.score++; setFb(f, "ok", "✅ صح."); }
    else { drill.wrong.push(it); setFb(f, "bad", `❌ اللي اتقال كانت <b class="en">${said}</b>. ${FIXES[it.pair.g] || ""}`); }
    updateScorebar();
    $("#nextBtn").classList.remove("hidden");
  }));
  speak(said, 0.85);
}

function renderStressQ(w) {
  const body = $("#qBody");
  body.innerHTML = `
    <button class="bigplay" id="playQ">▶ اسمع الكلمة</button>
    <p class="qprompt">دوس على المقطع اللي وقع عليه الضغط</p>
    <div class="sylrow">${w.syl.map((s, i) => `<button class="sylbtn en" data-syl="${i}">${s}</button>`).join("")}</div>
    <div class="meaning" style="text-align:center">${w.ar}</div>
    <div class="fb hidden"></div>`;
  $("#playQ").addEventListener("click", () => speak(w.en, 0.85));
  body.querySelectorAll("[data-syl]").forEach(b => b.addEventListener("click", () => {
    if (drill.locked) return;
    drill.locked = true;
    const ok = +b.dataset.syl === w.st;
    body.querySelectorAll("[data-syl]").forEach(x => {
      if (+x.dataset.syl === w.st) x.classList.add("right");
      else if (x === b) x.classList.add("wrong");
    });
    const f = body.querySelector(".fb");
    if (ok) { drill.score++; setFb(f, "ok", `✅ صح — الضغط على <b class="en">${w.syl[w.st]}</b>.`); }
    else { drill.wrong.push({ kind: "stress", w }); setFb(f, "bad", `❌ الضغط على <b class="en">${w.syl[w.st]}</b> في <b class="en">${w.en}</b>.`); }
    updateScorebar();
    $("#nextBtn").classList.remove("hidden");
  }));
  speak(w.en, 0.85);
}

function renderQuestion() {
  const body = $("#qBody");
  const fb = $("#qFeedback");
  fb.classList.add("hidden");
  $("#nextBtn").classList.add("hidden");
  updateScorebar();

  if (drill.mode === "exam" || drill.mode === "full") {
    const it = drill.items[drill.i];
    if (it.kind === "pair") return renderPairQ(it);
    return renderStressQ(it.w);
  }

  if (drill.mode === "repeat") {
    const w = drill.items[drill.i];
    body.innerHTML = `
      <button class="bigplay" id="playQ">▶ اسمع الكلمة</button>
      <div style="text-align:center;margin-top:16px">
        <div class="word en" style="font-size:26px">${w.en}</div>
        ${ipaHTML(w)}
        <div class="syl" style="font-size:19px">${syllHTML(w)}</div>
        <div class="meaning">${w.ar}</div>
      </div>
      <div class="actions"><button class="mic" data-mic2="${w.en}">🎤 قولها</button></div>
      <div class="fb hidden"></div>`;
    $("#playQ").addEventListener("click", () => speak(w.en, 0.88));
    const mic = body.querySelector("[data-mic2]");
    let marked = false;
    mic.addEventListener("click", () => handleSayIt(mic, w.en, w.g, ok => {
      if (ok === null || marked) return;
      marked = true;
      mic.disabled = true;
      mic.style.opacity = ".55";
      if (ok) drill.score++; else drill.wrong.push(w);
      updateScorebar();
      $("#nextBtn").classList.remove("hidden");
    }));
    speak(w.en, 0.88);
  }

  if (drill.mode === "pair") {
    renderPairQ(drill.items[drill.i]);
  }

  if (drill.mode === "stress") {
    renderStressQ(drill.items[drill.i]);
  }
}

$("#nextBtn").addEventListener("click", nextQuestion);
$$("#drillHome [data-mode]").forEach(b => b.addEventListener("click", () => startDrill(b.dataset.mode)));
$("#retryWrongBtn").addEventListener("click", () => {
  const pool = drill.mode === "pair" ? null : drill.wrong.slice();
  drill.mode = drill.mode;
  drill.items = drill.mode === "pair" ? drill.wrong.slice() : drill.wrong.slice();
  drill.i = 0; drill.score = 0; drill.wrong = []; drill.locked = false;
  $("#result").classList.add("hidden");
  $("#quiz").classList.remove("hidden");
  renderQuestion();
});
$("#restartBtn").addEventListener("click", () => startDrill(drill.mode));
$("#backHomeBtn").addEventListener("click", () => {
  $("#result").classList.add("hidden");
  $("#quiz").classList.add("hidden");
  $("#drillHome").classList.remove("hidden");
});

/* ============ عبارات ============ */
function stressHTML(p) {
  return p.stress.split(" ").map(tok => {
    const clean = tok.replace(/[.,?]/g, "");
    const punct = tok.slice(clean.length);
    const isCap = clean.length > 1 && clean === clean.toUpperCase() && /[A-Z]/.test(clean);
    return (isCap ? `<b>${clean.toLowerCase()}</b>` : clean.toLowerCase()) + punct;
  }).join(" ");
}

function renderPhrases() {
  const box = $("#phrasesList");
  if (typeof PHRASES === "undefined") return;
  box.innerHTML = PHRASES.map((p, i) => `
    <article class="wcard">
      <div class="wrow">
        <button class="playbtn" data-say="${p.en}" aria-label="اسمع الجملة">▶</button>
        <div class="wbody">
          <div class="phrase en">${stressHTML(p)}</div>
          <div class="meaning">${p.ar}</div>
          <div class="phrasenote">${p.note}</div>
        </div>
      </div>
      <div class="actions">
        <button class="mic" data-mic-phrase="${p.en}">🎤 قولها</button>
        <button class="slow" data-say="${p.en}" data-rate="0.6">بطيء</button>
      </div>
      <div class="fb hidden"></div>
    </article>`).join("");
}

/* ============ بحث ============ */
function runSearch(q) {
  const term = q.trim().toLowerCase();
  const view = $("#view-search");
  if (!term) { view.classList.add("hidden"); showView(lastView); return; }
  currentView = "search";
  VIEWS.filter(v => v !== "search").forEach(v => { const el = $("#view-" + v); if (el) el.classList.add("hidden"); });
  view.classList.remove("hidden");
  const sec = SECTION[lastView] || "home";
  $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.view === sec));
  const crumb = $("#crumb"), ct = $("#crumbText");
  if (crumb && ct) { crumb.classList.remove("hidden"); ct.textContent = (LABEL[lastView] || "الرئيسية") + " · نتايج البحث"; }

  const phs = (typeof PHONEMES !== "undefined" ? PHONEMES : []).filter(p =>
    p.s.includes(term) || p.say.toLowerCase().includes(term) ||
    p.w.some(w => w.toLowerCase().includes(term)) || p.how.includes(term) || p.ar.includes(term));
  const wds = WORDS.filter(w => w.en.toLowerCase().includes(term) || w.ar.includes(q.trim()));
  const phs2 = (typeof PHRASES !== "undefined" ? PHRASES : []).filter(p =>
    p.en.toLowerCase().includes(term) || p.ar.includes(q.trim()));

  let out = "";
  if (phs.length) out += `<h3 class="chartgroup">أصوات (${arNum(phs.length)})</h3>` + phs.map(p => `
    <div class="refrow"><button class="playbtn small" data-say="${p.say}">▶</button>
    <div class="reftext"><div class="refen en">${p.s}</div><div class="refar">${p.how}</div></div></div>`).join("");
  if (wds.length) out += `<h3 class="chartgroup">كلمات (${arNum(wds.length)})</h3>` + wds.map(w => `
    <div class="refrow"><button class="playbtn small" data-say="${w.en}">▶</button>
    <div class="reftext"><div class="refen en">${w.en}</div><div class="refipa">${w.ipa}</div><div class="refar">${w.ar}</div></div></div>`).join("");
  if (phs2.length) out += `<h3 class="chartgroup">عبارات (${arNum(phs2.length)})</h3>` + phs2.map(p => `
    <div class="refrow"><button class="playbtn small" data-say="${p.en}">▶</button>
    <div class="reftext"><div class="refen en">${p.en}</div><div class="refar">${p.ar}</div></div></div>`).join("");
  if (!out) out = `<p class="lead">مفيش نتايج لـ «${q.trim()}». جرّب كلمة إنجليزية، أو جزء من المعنى بالعربي.</p>`;
  $("#searchResults").innerHTML = out;
  $("#searchCount").textContent = `${arNum(phs.length + wds.length + phs2.length)} نتيجة`;
}


/* ============ أجزاء الكلمة ============ */
function renderParts() {
  if (typeof PARTS === "undefined") return;
  const row = x => `<div class="refrow">
      <button class="playbtn small" data-say="${x.ex[0]}">▶</button>
      <div class="reftext">
        <div class="refen en">${x.p} <span class="refipa">${x.ipa}</span></div>
        <div class="refar">${x.ar}</div>
        <div class="refar" style="color:#8a9a94;font-size:13px">${x.rule}</div>
        <div class="refar" style="margin-top:4px">${x.ex.map(e => `<button class="wordchip" data-say="${e}"><span class="dot">▶</span><span class="en">${e}</span></button>`).join(" ")}</div>
      </div>
    </div>`;
  $("#suffixList").innerHTML = PARTS.filter(x => x.t === "suffix").map(row).join("");
  $("#prefixList").innerHTML = PARTS.filter(x => x.t === "prefix").map(row).join("");
}



/* ============ أجهزة الجسم ============ */
let sysFilter = null;
function renderSystems() {
  if (typeof SYS_INFO === "undefined") return;
  $("#systemsGrid").innerHTML = SYS_INFO.map(s => {
    const n = WORDS.filter(w => systemOf(w) === s.k).length;
    return `<button class="syscard ${sysFilter === s.k ? "active" : ""}" data-sys="${s.k}">
      <span class="sysimg">${SYS_SVG[s.k]}</span>
      <span class="systitle">${s.ar}</span>
      <span class="syscount">${arNum(n)} كلمة</span>
    </button>`;
  }).join("");
}
document.addEventListener("click", e => {
  const c = e.target.closest("[data-sys]");
  if (!c) return;
  openSystem(c.dataset.sys);
});


/* ============ الكلام المتصل ============ */
function renderConnected() {
  if (typeof CONNECTED === "undefined") return;
  $("#connectedList").innerHTML = CONNECTED.map(c => `
    <article class="card">
      <h3>${c.t}</h3>
      <p>${c.how}</p>
      <div class="sound-words">${c.ex.map(e => `<button class="wordchip" data-say="${e}"><span class="dot">▶</span><span class="en">${e}</span></button>`).join("")}</div>
      <div class="note">${c.tip}</div>
    </article>`).join("");
}


/* ============ حوارات العيادة ============ */
function renderDialogues() {
  if (typeof DIALOGUES === "undefined") return;
  const box = $("#dialogueList");
  if (!box) return;
  const who = { d: "دكتور", p: "مريض", n: "زميل" };
  box.innerHTML = DIALOGUES.map((dl, i) => `
    <article class="card dlg">
      <h3>${arNum(i + 1)}. ${dl.t}</h3>
      <p class="dlgnote">${dl.note}</p>
      ${dl.lines.map(l => {
        const plain = l.en.replace(/\*/g, "");
        return `<div class="dlgline ${l.s}">
          <span class="dlgwho">${who[l.s] || ""}</span>
          <button class="dlgsay" data-say="${plain}" aria-label="اسمع">🔈</button>
          <span class="dlgtext en">${l.en.replace(/\*([^\s*]+)/g, "<b>$1</b>")}</span>
        </div>`;
      }).join("")}
    </article>`).join("");
}

/* ============ قاموس الصورة ============ */
let currentSys = null;

function openSystem(k) {
  currentSys = k;
  const info = SYS_INFO.find(s => s.k === k);
  const parts = (typeof HOTSPOTS !== "undefined" && HOTSPOTS[k]) || [];
  $("#systemTitle").textContent = info ? info.ar : "";
  const svg = (typeof SYS_SVG !== "undefined" && SYS_SVG[k]) || "";
  const dots = parts.map((p, i) => `
    <g class="hotspot" data-part="${i}" tabindex="0">
      <circle cx="${p.x}" cy="${p.y}" r="4.6" fill="#0e6b5c" stroke="#fff" stroke-width="1.2"/>
      <text x="${p.x}" y="${p.y + 1.8}" text-anchor="middle" font-size="4.4" fill="#fff" font-family="sans-serif">${i + 1}</text>
    </g>`).join("");
  $("#systemSvg").innerHTML = svg.replace("</svg>", dots + "</svg>");
  $("#systemParts").innerHTML = parts.map((p, i) => `
    <button class="legendrow" data-part="${i}">
      <span class="legnum">${arNum(i + 1)}</span>
      <span class="legen en">${p.en}</span>
      <span class="legar">${p.ar}</span>
    </button>`).join("");
  $("#systemTerm").innerHTML = `<p class="count">دوس على أي رقم في الرسمة أو على الاسم في القايمة.</p>`;
  showView("system");
  $$("#systemParts [data-part], #systemSvg [data-part]").forEach(el => {
    el.addEventListener("click", () => showPart(+el.dataset.part));
  });
}

function showPart(i) {
  const p = HOTSPOTS[currentSys][i];
  if (!p) return;
  $("#systemTerm").innerHTML = `
    <article class="wcard">
      <div class="wrow">
        <button class="playbtn" id="partPlay">▶</button>
        <div class="wbody">
          <div class="wordline"><span class="word en">${p.en}</span></div>
          <div class="ipa">${p.ipa}</div>
          <div class="syl">${p.syl.map((s, j) => j === p.st ? `<b>${s}</b>` : s).join("·")}</div>
          <div class="meaning">${p.ar}</div>
        </div>
      </div>
    </article>`;
  $("#partPlay").addEventListener("click", () => speak(p.en, 0.88));
  speak(p.en, 0.88);
}

$("#systemWordsBtn").addEventListener("click", () => {
  if (!currentSys) return;
  sysFilter = currentSys;
  wordFilter = "all";
  renderSystems(); renderChips(); showView("words"); renderWords();
});

/* ============ الحروف الساكتة ============ */
function renderSilent() {
  if (typeof SILENT === "undefined") return;
  $("#silentList").innerHTML = SILENT.map(s => `
    <article class="card">
      <div class="sound-head"><h3 class="en">${s.letter}</h3><span class="tag">ساكت</span></div>
      <p>${s.rule}</p>
      <div class="sound-words">${s.ex.map(w => `<button class="wordchip" data-say="${w}"><span class="dot">▶</span><span class="en">${w}</span></button>`).join("")}</div>
      <div class="note">مثال طبي: <b class="en">${s.med}</b> — ${s.medAr} <button class="chipbtn" style="margin-inline-start:8px" data-say="${s.med}">🔈 اسمع</button></div>
    </article>`).join("");
}

/* ============ المفضلة وكلماتي والمراجعة ============ */
const FAV_KEY = "natoq.fav", MINE_KEY = "natoq.mine", SRS_KEY = "natoq.srs";
const readJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || JSON.stringify(d)); } catch (e) { return d; } };
const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

function favList() { return readJSON(FAV_KEY, []); }
function isFav(en) { return favList().includes(en); }
function toggleFav(en) {
  const f = favList();
  const i = f.indexOf(en);
  if (i >= 0) f.splice(i, 1); else f.push(en);
  writeJSON(FAV_KEY, f);
}

function myWords() { return readJSON(MINE_KEY, []); }
function loadMine() {
  myWords().forEach(w => { if (!WORDS.some(x => x.en === w.en)) WORDS.push(w); });
}

function srsData() { return readJSON(SRS_KEY, {}); }
function recordWrongForReview(items) {
  const d = srsData(); const now = Date.now(); const DAY = 86400000;
  items.forEach(it => {
    const w = it.w || it;
    const name = w.en || (it.pair ? it.pair[it.target] : null);
    if (!name) return;
    const prev = d[name];
    const step = prev ? Math.min((prev.step || 1) + 1, 2) : 1;
    d[name] = { step, due: now + (step === 1 ? DAY : 3 * DAY), added: prev ? prev.added : now };
  });
  writeJSON(SRS_KEY, d);
}
function dueList() {
  const d = srsData(); const now = Date.now();
  return Object.entries(d).filter(([, v]) => v.due <= now).map(([en]) => WORDS.find(w => w.en === en)).filter(Boolean);
}

/* ============ البطاقات ============ */
let flashList = [], flashIdx = 0, flashOpen = false;
function startFlash() {
  flashList = WORDS.filter(w => wordFilter === "all" || subjOf(w) === wordFilter);
  flashIdx = 0; flashOpen = false; renderFlash();
}
function renderFlash() {
  const box = $("#flashWrap");
  if (!flashList.length) { box.innerHTML = `<p class="lead">مفيش كلمات في الاختيار ده.</p>`; return; }
  const w = flashList[flashIdx];
  box.innerHTML = `
    <div class="flashcard" id="flashCard">
      <div class="flashword en">${w.en}</div>
      <div class="flashhint">${flashOpen ? "" : "دوس على الكارت تشوف النطق والمعنى"}</div>
      ${flashOpen ? `${ipaHTML(w)}<div class="syl">${syllHTML(w)}</div><div class="meaning">${w.ar}</div>` : ""}
    </div>
    <div class="pathnav">
      <button class="ghost" id="flashPrev">السابق</button>
      <button class="primary" id="flashPlay">🔈 اسمع</button>
      <button class="primary" id="flashNext">التالي</button>
    </div>
    <p class="count" style="text-align:center">${arNum(flashIdx + 1)} من ${arNum(flashList.length)}</p>`;
  $("#flashCard").addEventListener("click", () => { flashOpen = !flashOpen; renderFlash(); });
  $("#flashPlay").addEventListener("click", () => speak(w.en, 0.88));
  $("#flashPrev").addEventListener("click", () => { flashIdx = Math.max(0, flashIdx - 1); flashOpen = false; renderFlash(); });
  $("#flashNext").addEventListener("click", () => { flashIdx = Math.min(flashList.length - 1, flashIdx + 1); flashOpen = false; renderFlash(); });
}

/* ============ تقدمي ============ */
function renderProgress() {
  const steps = pathSteps();
  const done = Math.min(pathState.i + 1, steps.length);
  const pct = Math.round(done / steps.length * 100);
  const due = dueList();
  const favs = favList();
  const mine = myWords();
  $("#progressBody").innerHTML = `
    <article class="card">
      <h3>المسار</h3>
      <p class="big" style="font-size:26px;margin:4px 0">${arNum(pct)}٪</p>
      <div class="progress"><div style="height:100%;width:${pct}%;background:var(--teal);border-radius:999px"></div></div>
      <p class="count">وصلت لخطوة ${arNum(done)} من ${arNum(steps.length)}.</p>
    </article>
    <article class="card">
      <h3>مراجعة مستحقة</h3>
      <p class="count">${arNum(due.length)} كلمة مستنية تراجعها.</p>
      ${due.length ? due.slice(0, 12).map(w => `<div class="refrow"><button class="playbtn small" data-say="${w.en}">▶</button><div class="reftext"><div class="refen en">${w.en}</div><div class="refipa">${w.ipa}</div><div class="refar">${w.ar}</div></div></div>`).join("") : `<p class="count">مفيش حاجة مستحقة دلوقتي — الغلطات بترجع بعد يوم، وبعدها بعد ٣ أيام.</p>`}
      ${due.length ? `<button class="primary" id="reviewNow">راجعهم دلوقتي</button>` : ""}
    </article>
    <article class="card">
      <h3>حصيلتك</h3>
      <p class="count">${arNum(favs.length)} كلمة في المفضلة · ${arNum(mine.length)} كلمة ضفتها بنفسك.</p>
    </article>`;
  const rb = $("#reviewNow");
  if (rb) rb.addEventListener("click", () => {
    showView("drill");
    startDrill("stress", due.filter(w => w.syl.length >= 2).slice(0, 10));
  });
}

/* ============ فيديوهات ============ */
function renderVideos() {
  const box = $("#videosList");
  if (typeof VIDEOS === "undefined" || !VIDEOS.length) { box.innerHTML = ""; return; }
  const groups = {};
  VIDEOS.forEach(v => { (groups[v.group] = groups[v.group] || []).push(v); });
  box.innerHTML = Object.entries(groups).map(([g, list]) => `
    <h3 class="vidgroup">${g}</h3>
    ${list.map(v => `
      <article class="vidcard" data-id="${v.id}">
        <div class="vidframe" data-embed="${v.id}">
          <img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="">
          <div class="playicon">▶</div>
        </div>
        <div class="vidbody">
          <p class="vidtitle">${v.title}</p>
          <p class="vidnote">${v.note}</p>
          <div class="vidmeta">${v.channel} · دوس على الصورة تشغّل الفيديو جوه التطبيق</div>
        </div>
      </article>`).join("")}
  `).join("");
}

document.addEventListener("click", e => {
  const f = e.target.closest("[data-embed]");
  if (!f || f.querySelector("iframe")) return;
  const id = f.dataset.embed;
  f.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1"
    title="فيديو" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
});

/* ============ تشغيل ============ */
renderStrip();
renderPath();
renderSilent();
renderConnected();
renderSystems();
renderParts();
renderChart();
loadMine();
renderModeChips();
renderChips();
renderWords();
renderPhrases();
renderVideos();
showView("home");
try { if (!localStorage.getItem("natoq.tour")) setTimeout(startTour, 700); } catch (e) {}


document.addEventListener("click", e => {
  const g = e.target.closest("[data-goto]");
  if (g) showView(g.dataset.goto);
  const s = e.target.closest("[data-fav]");
  if (s) {
    toggleFav(s.dataset.fav);
    s.classList.toggle("on");
    s.textContent = s.classList.contains("on") ? "★" : "☆";
    if (wordMode === "fav") renderWords();
  }
});

$("#addForm").addEventListener("submit", e => {
  e.preventDefault();
  const en = $("#addEn").value.trim();
  const ar = $("#addAr").value.trim();
  const ipa = $("#addIpa").value.trim();
  const sylRaw = $("#addSyl").value.trim();
  if (!en || !ar) return;
  const syl = sylRaw ? sylRaw.split(/[-·]/).map(x => x.trim()).filter(Boolean) : [en];
  const w = { en: en.toLowerCase(), ar, ipa: ipa || "", syl, st: 0, subj: "mine" };
  const mine = myWords().filter(x => x.en !== w.en);
  mine.push(w); writeJSON(MINE_KEY, mine);
  if (!WORDS.some(x => x.en === w.en)) WORDS.push(w);
  $("#addForm").reset();
  renderMine();
  renderWords();
});

/* ---------- نطق أي كلمة ---------- */
const LOOKUP_KEY = "natoq.lookup.";
async function lookupWord(raw) {
  const w = raw.trim().toLowerCase();
  const box = $("#lookupResult");
  if (!w) return;
  let cached = null;
  try { cached = localStorage.getItem(LOOKUP_KEY + w); } catch (e) {}
  if (cached) { box.innerHTML = cached; return; }
  box.innerHTML = `<p class="count">بدوّر على «${w}»…</p>`;
  try {
    const res = await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(w));
    if (!res.ok) throw new Error("nf");
    const data = await res.json();
    const e0 = Array.isArray(data) ? data[0] : null;
    if (!e0) throw new Error("nf");
    const phon = (e0.phonetics || []).find(p => p.text) || {};
    const aud = (e0.phonetics || []).find(p => p.audio) || {};
    const ipa = phon.text || e0.phonetic || "";
    const meaning = (e0.meanings || [])[0] || {};
    const def = (meaning.definitions || [])[0] || {};
    let audioUrl = aud.audio || "";
    if (audioUrl.startsWith("//")) audioUrl = "https:" + audioUrl;
    const syll = ipa.includes(".") ? ipa.split(".") : null;
    const html = `
      <article class="wcard">
        <div class="wrow">
          <button class="playbtn" id="lookupPlay">▶</button>
          <div class="wbody">
            <div class="wordline"><span class="word en">${e0.word}</span>
              ${meaning.partOfSpeech ? `<span class="tag">${meaning.partOfSpeech}</span>` : ""}</div>
            <div class="ipa">${ipa || "—"}</div>
            ${syll ? `<div class="syl">${syll.map((s, i) => i === 0 && s.includes("ˈ") ? `<b>${s.replace("ˈ","")}</b>` : s).join("·")}</div>` : ""}
            ${def.definition ? `<div class="meaning">${def.definition}</div>` : ""}
          </div>
        </div>
        <p class="count">المعنى العربي مش متاح من المصدر المجاني ده — لو الكلمة في مكتبة التطبيق هتلاقي معناها هناك.</p>
      </article>`;
    box.innerHTML = html;
    $("#lookupPlay").addEventListener("click", () => {
      if (audioUrl) { new Audio(audioUrl).play().catch(() => speak(e0.word)); }
      else speak(e0.word);
    });
    try { localStorage.setItem(LOOKUP_KEY + w, html); } catch (e) {}
  } catch (err) {
    box.innerHTML = `<div class="fb info">مش لاقي الكلمة «${w}» في القاموس. اتأكد من الحروف، أو جرّب الشكل الأساسي للكلمة (من غير -s أو -ed أو -ing).</div>`;
  }
}
$("#lookupForm").addEventListener("submit", e => { e.preventDefault(); lookupWord($("#lookupInput").value); });
$("#searchToggle").addEventListener("click", () => {
  const w = $("#searchWrap");
  w.classList.toggle("hidden");
  if (!w.classList.contains("hidden")) $("#globalSearch").focus();
  else { $("#globalSearch").value = ""; runSearch(""); }
});
$("#globalSearch").addEventListener("input", e => runSearch(e.target.value));

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}


/* ============ اختبار تحديد المستوى ============ */
const place = { i: 0, score: 0, items: [], start: 0 };

function buildPlaceItems() {
  const cands = WORDS.filter(w => w.ipa && w.syl.length >= 2);
  const out = [], used = new Set();
  let guard = 0;
  while (out.length < 15 && guard++ < 800) {
    const w = cands[Math.floor(Math.random() * cands.length)];
    if (!w || used.has(w.en)) continue;
    const correct = PHONEMES.filter(p => ipaHasSound(w.ipa, p.s));
    if (!correct.length) continue;
    const c = correct[Math.floor(Math.random() * correct.length)];
    const wrongs = PHONEMES.filter(p => !ipaHasSound(w.ipa, p.s));
    if (wrongs.length < 3) continue;
    used.add(w.en);
    out.push({ w: w, c: c, opts: shuffle([c].concat(sample(wrongs, 3))) });
  }
  return out;
}

function renderPlaceQ() {
  const it = place.items[place.i];
  if (!it) return finishPlacement();
  $("#pProgress").textContent = `سؤال ${arNum(place.i + 1)} من ${arNum(place.items.length)}`;
  $("#pScore").textContent = `صح: ${arNum(place.score)}`;
  $("#pFb").classList.add("hidden");
  $("#pNext").classList.add("hidden");
  $("#pBody").innerHTML = `<p class="qprompt">أنهي صوت موجود في الكلمة دي؟</p>
    <div class="word en" style="font-size:26px;text-align:center">${it.w.en}</div>
    <div class="meaning" style="text-align:center">${it.w.ar}</div>
    <div class="optgrid">${it.opts.map((o, k) => `<button class="sylbtn en" data-opt="${k}">${o.s}</button>`).join("")}</div>`;
  $$("#pBody [data-opt]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.done) return;
    const ok = it.opts[+b.dataset.opt].s === it.c.s;
    $$("#pBody [data-opt]").forEach(x => {
      x.dataset.done = "1";
      if (it.opts[+x.dataset.opt].s === it.c.s) x.classList.add("right");
      else if (x === b) x.classList.add("wrong");
    });
    if (ok) place.score++;
    const fb = $("#pFb");
    fb.className = "fb " + (ok ? "ok" : "bad");
    fb.innerHTML = ok ? "✅ صح" : `❌ الصح <b class="en">${it.c.s}</b> — ${it.w.ipa}`;
    fb.classList.remove("hidden");
    $("#pScore").textContent = `صح: ${arNum(place.score)}`;
    $("#pNext").classList.remove("hidden");
    speak(it.w.en, 0.85);
  }));
}

function finishPlacement() {
  const steps = pathSteps();
  const total = place.items.length || 1;
  const ratio = place.score / total;
  place.start = ratio >= 0.85 ? 28 : ratio >= 0.6 ? 18 : ratio >= 0.4 ? 10 : 0;
  place.start = Math.max(0, Math.min(steps.length - 1, place.start));
  $("#placeQuiz").classList.add("hidden");
  $("#placeResult").classList.remove("hidden");
  $("#placeScore").textContent = `${arNum(place.score)} من ${arNum(total)}`;
  const step = steps[place.start];
  const where = `خطوة ${arNum(place.start + 1)} — <span class="en">${step.s}</span>`;
  $("#placeMsg").innerHTML = ratio >= 0.85
    ? `مستواك عالي. ابدئي من ${where}، وكمّلي بالترتيب.`
    : ratio >= 0.4
      ? `مستوى متوسط. ابدئي من ${where}، واللي قبله هتلاقيه سهل.`
      : `نبدأ من الأول: ${where} — وكمّلي بالترتيب.`;
}

function startPlacement() {
  place.i = 0; place.score = 0; place.items = buildPlaceItems();
  $("#placeResult").classList.add("hidden");
  $("#placeQuiz").classList.remove("hidden");
  window.scrollTo(0, 0);
  renderPlaceQ();
}

$("#pNext").addEventListener("click", () => {
  place.i++;
  if (place.i >= place.items.length) return finishPlacement();
  renderPlaceQ();
});
$("#placeAgain").addEventListener("click", startPlacement);
$("#placeGo").addEventListener("click", () => {
  pathState.i = place.start;
  try { localStorage.setItem("natoq.path", String(pathState.i)); } catch (e) {}
  renderPath();
  showView("path");
  window.scrollTo(0, 0);
});
