/* ===== الأبجدية والفونيكس وجدول الأصوات ===== */
function renderAlphabet() {
  const box = $("#alphaList");
  if (!box) return;
  box.innerHTML = ALPHABET.map(a => `
    <article class="acard">
      <div class="abig"><span class="en">${a.L}</span><span class="en small">${a.L.toLowerCase()}</span></div>
      <div class="ainfo">
        <button class="achip" data-say="${a.L.toLowerCase()}">اسم الحرف <b class="en">${a.name}</b> 🔊</button>
        <button class="achip" data-say="${a.w[0][0]}">صوته <b class="en">${a.sound}</b> 🔊</button>
        <div class="awords">${a.w.map(w => `<button class="wordchip" data-say="${w[0]}"><span class="dot">▶</span><span class="en">${w[0]}</span><span class="awar">${w[1]}</span></button>`).join("")}</div>
      </div>
    </article>`).join("");
}

function renderPhonics() {
  const box = $("#phonicsList");
  if (!box) return;
  box.innerHTML = PHONICS.map(p => `
    <article class="card">
      <h3>${p.t} <span class="pchip en">${p.pat}</span></h3>
      <p>${p.rule}</p>
      <div class="sound-words">${p.ex.map(w => `<button class="wordchip" data-say="${w}"><span class="dot">▶</span><span class="en">${w}</span></button>`).join("")}</div>
    </article>`).join("");
}

const VOICELESS = ["/p/","/t/","/k/","/f/","/θ/","/s/","/ʃ/","/tʃ/","/h/"];
function renderIPATable() {
  const box = $("#ipaTable");
  if (!box || typeof PHONEMES === "undefined") return;
  const groups = [["plosive","انفجارية"],["fricative","احتكاكية"],["affricate","مدمجة"],["nasal","أنفية"],["approximant","تقريبية"],["short","مصوّت قصير"],["long","مصوّت طويل"],["diphthong","مصوّت مركّب"]];
  box.innerHTML = groups.map(([g, label]) => {
    const items = PHONEMES.filter(p => p.g === g);
    if (!items.length) return "";
    return `<h3 class="chartgroup">${label}</h3>
      <div class="ipagrid">${items.map(p => {
        const uk = britIPA(p.s);
        const diff = uk !== p.s;
        const voiced = VOICELESS.indexOf(p.s) < 0;
        return `<div class="ipacard">
          <div class="ipatop"><span class="en ipasym">${p.s}</span>
            <span class="vbadge ${voiced ? "on" : "off"}">${voiced ? "مجهور" : "مهموس"}</span></div>
          ${diff ? `<div class="ipa"><span class="us">${p.s}</span><span class="uk">بريطاني ${uk}</span></div>` : ""}
          <button class="achip" data-say="${p.say}">🔊 ${p.say}</button>
          <div class="mouthmini">${mouthSVG(p.s)}</div>
        </div>`;
      }).join("")}</div>`;
  }).join("");
}

/* ===== تحليل أي كلمة ===== */
function ruleSyllables(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  const groups = w.match(/[aeiouy]+/g) || [];
  const parts = [];
  let i = 0;
  const idx = [];
  const re = /[aeiouy]+/g; let m;
  while ((m = re.exec(w))) idx.push([m.index, m.index + m[0].length]);
  if (idx.length <= 1) return [w];
  let start = 0;
  for (let k = 1; k < idx.length; k++) {
    const prevEnd = idx[k - 1][1], nextStart = idx[k][0];
    const between = nextStart - prevEnd;
    let cut;
    if (between <= 1) cut = prevEnd;
    else cut = prevEnd + Math.floor(between / 2);
    parts.push(w.slice(start, cut));
    start = cut;
  }
  parts.push(w.slice(start));
  return parts.filter(Boolean);
}

function findSilent(word) {
  const w = word.toLowerCase();
  const hits = [];
  const rules = [
    [/^kn/, "k"], [/^wr/, "w"], [/mb$/, "b"], [/^pn/, "p"], [/^ps/, "p"],
    [/gh/, "gh"], [/^rh/, "h"], [/mn$/, "n"], [/stle$/, "t"], [/sten$/, "t"], [/lk/, "l"], [/lf$/, "l"]
  ];
  rules.forEach(([re, letter]) => { if (re.test(w)) hits.push(letter); });
  return hits;
}

function phonicsFor(word) {
  const w = word.toLowerCase();
  const hits = [];
  PHONICS.forEach(p => {
    const pats = p.pat.split("·").map(s => s.trim().toLowerCase());
    if (pats.some(pt => pt.length <= 4 && pt.replace(/[^a-z_]/g, "") && w.includes(pt.replace(/_/g, "")))) hits.push(p.t);
  });
  return hits.slice(0, 3);
}

async function analyzeWord(word) {
  const box = $("#analyzeOut");
  if (!box) return;
  const w = word.trim().toLowerCase();
  if (!w) return;
  box.innerHTML = `<p class="count">بندوّر…</p>`;
  let ipa = "", defs = [], fromDict = false;
  try {
    const r = await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(w));
    if (r.ok) {
      const j = await r.json();
      const ph = (j[0].phonetics || []).find(p => p.text) || {};
      ipa = ph.text || (j[0].phonetic || "");
      j.slice(0, 2).forEach(e => (e.meanings || []).slice(0, 2).forEach(m => (m.definitions || []).slice(0, 1).forEach(d => defs.push(d.definition))));
      fromDict = !!ipa;
    }
  } catch (e) {}
  const local = WORDS.find(x => x.en === w);
  if (!ipa && local) ipa = local.ipa;
  const syl = local && local.syl ? local.syl : ruleSyllables(w);
  const stressIdx = local && typeof local.st === "number" ? local.st : (ipa.indexOf("ˈ") > -1 ? Math.max(0, syl.length - 1 - (ipa.slice(ipa.indexOf("ˈ")).match(/[aeiouɑɒæʌəɜɪʊeɔo]+/g) || []).length + 1) : null);
  const uk = ipa ? britIPA(ipa) : "";
  const sil = findSilent(w);
  const ph = phonicsFor(w);
  box.innerHTML = `
    <article class="card">
      <div class="wordline"><span class="word en" style="font-size:24px">${w}</span>
        <button class="hplay" data-say="${w}">▶</button></div>
      ${ipa ? `<div class="ipa"><span class="us">${ipa}</span>${uk && uk !== ipa ? `<span class="uk">بريطاني ${uk}</span>` : ""}</div>` : `<p class="count">مفيش نطق في القاموس لهذه الكلمة.</p>`}
      <div class="syl">${syl.map((s, i) => (stressIdx === i ? `<b>${s}</b>` : s)).join("·")}</div>
      <div class="meaning">${local ? local.ar : (defs[0] || "")}</div>
      ${local && local.ex ? `<div class="ex">${local.ex}</div>` : ""}
      <div class="badges">
        <span class="badge ${fromDict ? "ok" : "warn"}">${fromDict ? "النطق من قاموس" : "النطق محسوب بقاعدة"}</span>
        <span class="badge warn">تقسيم المقاطع والضغط محسوبين بقاعدة — تقريبي</span>
      </div>
      ${sil.length ? `<p class="note">حروف ساكتة: <b class="en">${sil.join(", ")}</b> — بتتكتب ومش بتتنطق.</p>` : ""}
      ${ph.length ? `<p class="note">قواعد فونيكس شغالة هنا: ${ph.join(" · ")}</p>` : ""}
      <div class="actions"><button class="slow" data-say="${w}" data-rate="0.6">🔊 بطيء</button>
        <button class="slow" data-say="${w}" data-rate="0.95">🔊 عادي</button></div>
      ${defs.length ? `<details class="ph"><summary>المعنى بالإنجليزي</summary><div class="phbody"><p>${defs.slice(0,3).join(" — ")}</p></div></details>` : ""}
    </article>`;
}

/* ===== قارئ النص ===== */
const readerState = { sentences: [], idx: 0, rate: 0.9, shadow: false };

function renderReaderSentences() {
  const box = $("#readerText");
  if (!box) return;
  box.innerHTML = readerState.sentences.map((s, i) => `
    <div class="rsent ${i === readerState.idx ? "active" : ""}" data-rs="${i}">
      ${s.split(/\s+/).map(w => `<button class="rword" data-rword="${w.replace(/"/g, "")}">${w}</button>`).join(" ")}
      <button class="rsay" data-rsay="${i}">🔊</button>
      <button class="rsay" data-rshadow="${i}">🎤</button>
    </div>`).join("");
}

function readSentence(i) {
  if (i >= readerState.sentences.length) return;
  readerState.idx = i;
  renderReaderSentences();
  const text = readerState.sentences[i];
  speakQueue([{ text: text, rate: readerState.rate }]);
}

function startReader() {
  const raw = ($("#readerInput").value || "").trim();
  if (!raw) return;
  readerState.sentences = raw.split(/(?<=[.!?])\s+/).filter(Boolean);
  readerState.idx = 0;
  $("#readerWork").classList.remove("hidden");
  renderReaderSentences();
}

function shadowSentence(i, btn) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { btn.textContent = "المتصفح مش بيدعم المايك"; return; }
  const rec = new SR();
  rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 1;
  btn.textContent = "🎤 بتسمع…";
  rec.onresult = ev => {
    const said = (ev.results[0][0].transcript || "").toLowerCase().replace(/[^a-z ]/g, " ").split(/\s+/).filter(Boolean);
    const target = readerState.sentences[i].toLowerCase().replace(/[^a-z ]/g, " ").split(/\s+/).filter(Boolean);
    const hit = target.filter(w => said.includes(w)).length;
    btn.textContent = "🎤 " + Math.round(hit / Math.max(1, target.length) * 100) + "٪";
  };
  rec.onerror = () => { btn.textContent = "🎤 مش سامع"; };
  try { rec.start(); } catch (e) { btn.textContent = "🎤 مش سامع"; }
}

document.addEventListener("click", e => {
  const rsh = e.target.closest("[data-rshadow]");
  if (rsh) { shadowSentence(+rsh.dataset.rshadow, rsh); return; }
  const rs = e.target.closest("[data-rsay]");
  if (rs) { readSentence(+rs.dataset.rsay); return; }
  const rw = e.target.closest("[data-rword]");
  if (rw) { speakQueue([{ text: rw.dataset.rword, rate: 0.85 }]); return; }
  if (e.target.closest("#readerGo")) { startReader(); return; }
  if (e.target.closest("#readerPlayAll")) {
    readerState.sentences.forEach((s, i) => { if (i >= readerState.idx) speakQueue([{ text: s, rate: readerState.rate }]); });
    return;
  }
  if (e.target.closest("#readerPrev")) { readSentence(Math.max(0, readerState.idx - 1)); return; }
  if (e.target.closest("#readerNext")) { readSentence(Math.min(readerState.sentences.length - 1, readerState.idx + 1)); return; }
});

document.addEventListener("submit", e => {
  if (e.target && e.target.id === "analyzeForm") {
    e.preventDefault();
    analyzeWord($("#analyzeInput").value || "");
  }
});
document.addEventListener("input", e => {
  if (e.target && e.target.id === "readerRate") readerState.rate = parseFloat(e.target.value) || 0.9;
});
