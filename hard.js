/* ===== الكلمات الصعبة: ترتيب الصعوبة، تقطيع للنطق، وتدريب ===== */

const HARD_TRAPS = [
  { sym: "/θ/", w: 3.0, g: ["th"] },
  { sym: "/ð/", w: 3.0, g: ["th"] },
  { sym: "/r/", w: 2.6, g: ["r"] },
  { sym: "/ŋ/", w: 2.4, g: ["ng", "n"] },
  { sym: "/p/", w: 2.0, g: ["p"] },
  { sym: "/v/", w: 2.0, g: ["v"] },
  { sym: "/ʒ/", w: 2.0, g: ["s", "g"] },
  { sym: "/dʒ/", w: 1.6, g: ["g", "j", "dg"] },
  { sym: "/tʃ/", w: 1.6, g: ["ch", "tch"] },
  { sym: "/ɜː/", w: 1.4, g: ["er", "ir", "ur"] },
  { sym: "/f/", w: 1.0, g: ["f", "ph"] },
  { sym: "/b/", w: 0.8, g: ["b"] }
];

function hardTraps(w) {
  return HARD_TRAPS.filter(t => ipaHasSound(w.ipa || "", t.sym));
}

function difficulty(w) {
  const syl = w.syl.length;
  let s = syl * 1.3;
  const afterStress = syl - 1 - w.st;
  if (afterStress >= 2) s += 2.2;               // الضغط بعيد عن آخر الكلمة
  if (w.st === 0 && syl >= 4) s += 1.2;         // ضغط على أول مقطع في كلمة طويلة
  const clusters = (w.en.match(/[bcdfghjklmnpqrstvwxz]{3,}/gi) || []).length;
  s += clusters * 1.6;                           // عناقيد سواكن في الكتابة
  if (/(pn|ps|kn|mb$|gh|rh|wr|gn|mn|stle|sten)/i.test(w.en)) s += 1.5;  // حروف ساكتة
  if (/(itis|osis|otomy|ectomy|oscopy|ology|algia|emia|uria|plegia|pathy|plasty|graphy|gram|tion|sion|ical|eous)$/i.test(w.en)) s += 1.2;
  const ipaClusters = (w.ipa.match(/[^aeiouɑɒæʌəɜɪʊeɔoˈˌ.\/]/g) || []).length;
  if (ipaClusters >= 4) s += 1.2;
  hardTraps(w).forEach(t => { s += t.w * 0.7; });
  const best = hardTraps(w).sort((a, b) => b.w - a.w)[0];
  if (best) s += best.w;
  return Math.round(s * 10) / 10;
}

function chunkWord(w) {
  const syl = w.syl.slice();
  const n = syl.length;
  if (n <= 3) return syl.slice();
  const base = Math.floor(n / 3), rem = n % 3;
  let b1 = base + (rem > 0 ? 1 : 0);
  let b2 = b1 + base + (rem > 1 ? 1 : 0);
  // خلّي بداية المشدّد أول مقطع في شانك لو ممكن
  const st = w.st;
  if (st > 0 && st < n - 1) {
    if (Math.abs(st - b1) <= 1 && st >= 1 && st <= n - 2) b1 = st;
    else if (Math.abs(st - b2) <= 1 && st >= b1 + 1 && st <= n - 1) b2 = st;
  }
  // مقطع ميبدأش بحرف متحرك لو ينفع نزحزحه
  if (b1 > 1 && /^[aeiou]/i.test(syl[b1])) b1--;
  if (b2 > b1 + 1 && /^[aeiou]/i.test(syl[b2] || "")) b2--;
  if (b2 >= n) b2 = n - 1;
  if (b1 >= b2) b1 = Math.max(1, b2 - 1);
  return [syl.slice(0, b1).join(""), syl.slice(b1, b2).join(""), syl.slice(b2).join("")].filter(Boolean);
}

function hardestChunk(w, chunks) {
  const traps = hardTraps(w).sort((a, b) => b.w - a.w);
  if (!traps.length) return { idx: Math.min(chunks.length - 1, 0), trap: null };
  const t = traps[0];
  let idx = chunks.findIndex(c => t.g.some(g => c.toLowerCase().includes(g)));
  if (idx < 0) idx = Math.min(chunks.length - 1, Math.floor(chunks.length / 2));
  return { idx: idx, trap: t };
}

function hardList(limit) {
  const scored = WORDS.filter(w => w.syl && w.syl.length >= 2 && w.ipa)
    .map(w => ({ w: w, score: difficulty(w) }))
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit || 60);
}

/* صوت متسلسل من غير ما يقطع بعضه */
function speakQueue(items) {
  if (!("speechSynthesis" in window)) { updateVoiceWarn(); return; }
  speechSynthesis.cancel();
  items.forEach(it => {
    const u = new SpeechSynthesisUtterance(it.text);
    u.lang = enVoice ? enVoice.lang : "en-US";
    if (enVoice) u.voice = enVoice;
    u.rate = it.rate || 0.9;
    u.pitch = 1;
    speechSynthesis.speak(u);
  });
}

/* ===== عرض القسم ===== */
const hardState = { list: [], repeat: null };

function trapAdvice(w, chunks) {
  const info = hardestChunk(w, chunks);
  const t = info.trap;
  if (!t) return { text: "كلمة طويلة بس أصواتها كلها موجودة في العربي — المشكلة في الإيقاع بس.", idx: info.idx };
  const ph = (typeof PHONEMES !== "undefined") ? PHONEMES.find(p => p.s === t.sym) : null;
  const how = ph ? ph.how : "";
  const fix = ph ? ph.fix : "";
  return { text: `أصعب مقطع: ${arNum(info.idx + 1)} «${chunks[info.idx]}» — فيه ${t.sym}. ${how}${fix ? " خد بالك: " + fix : ""}`, idx: info.idx };
}

function hardCardHTML(w, score, i) {
  const chunks = chunkWord(w);
  const adv = trapAdvice(w, chunks);
  return `<article class="hardcard" data-i="${i}">
    <div class="hhead">
      <span class="hrank">${arNum(i + 1)}</span>
      <span class="hword en">${w.en}</span>
      <button class="hplay" data-hplay="${i}" aria-label="اسمع">▶</button>
    </div>
    ${ipaHTML(w)}
    <div class="hmeaning">${w.ar}</div>
    <div class="hchunks">${chunks.map((c, k) => `<button class="hchunk en ${k === adv.idx ? "hot" : ""}" data-hchunk="${i}:${k}">${c}</button>`).join('<span class="hplus">+</span>')}</div>
    <div class="hsteps">
      <button class="hstep" data-hstep="1:${i}">١ · مقطع مقطع</button>
      <button class="hstep" data-hstep="2:${i}">٢ · مقطعين مع بعض</button>
      <button class="hstep" data-hstep="3:${i}">٣ · الكلمة كاملة</button>
    </div>
    <div class="hwhy">${adv.text}</div>
  </article>`;
}

function renderHard() {
  const box = $("#hardList");
  if (!box) return;
  hardState.list = hardList(40);
  const total = WORDS.filter(w => w.syl && w.syl.length >= 2 && w.ipa).length;
  $("#hardCount").textContent = `${arNum(total)} كلمة في المكتبة — دي أصعب ${arNum(hardState.list.length)}.`;
  box.innerHTML = hardState.list.map((it, i) => hardCardHTML(it.w, it.score, i)).join("");
}

function playChunks(i, mode) {
  const w = hardState.list[i].w;
  const chunks = chunkWord(w);
  const items = [];
  if (mode === 1) {
    chunks.forEach(c => { items.push({ text: c, rate: 0.6 }); items.push({ text: c, rate: 0.9 }); });
  } else if (mode === 2) {
    const a = chunks.slice(0, 2).join(" ");
    const b = chunks.slice(-2).join(" ");
    items.push({ text: a, rate: 0.62 }, { text: a, rate: 0.92 }, { text: b, rate: 0.62 }, { text: b, rate: 0.92 });
  } else {
    items.push({ text: w.en, rate: 0.58 }, { text: w.en, rate: 0.92 });
  }
  speakQueue(items);
}

function startRepeat() {
  hardState.repeat = { i: 0, score: 0, list: hardList(10) };
  $("#hardListWrap").classList.add("hidden");
  $("#hardRepeat").classList.remove("hidden");
  renderRepeat();
}

function renderRepeat() {
  const st = hardState.repeat;
  const box = $("#hardRepeat");
  if (!st) return;
  if (st.i >= st.list.length) {
    box.innerHTML = `<div class="resultcard"><p class="big">${arNum(st.score)} من ${arNum(st.list.length)}</p>
      <p>خلصت العشرة. عيد اللي اتلخبطت فيه.</p>
      <button class="primary" id="repeatAgain">جولة تانية</button>
      <button class="ghost" id="repeatExit">رجوع للقائمة</button></div>`;
    $("#repeatAgain").addEventListener("click", startRepeat);
    $("#repeatExit").addEventListener("click", exitRepeat);
    return;
  }
  const w = st.list[st.i].w;
  const chunks = chunkWord(w);
  box.innerHTML = `<div class="quiztop"><span>${arNum(st.i + 1)} من ${arNum(st.list.length)}</span><span>صح: ${arNum(st.score)}</span></div>
    <article class="wcard repeatcard">
      <div class="hword en" style="font-size:26px;text-align:center">${w.en}</div>
      ${ipaHTML(w)}
      <div class="hchunks" style="justify-content:center">${chunks.map(c => `<span class="hchunk en">${c}</span>`).join('<span class="hplus">+</span>')}</div>
      <div class="actions">
        <button class="bigplay" id="repeatPlay">▶ اسمعها</button>
        <button class="mic" id="repeatMic">🎤 قولها</button>
      </div>
      <div class="fb hidden"></div>
      <button class="ghost" id="repeatSkip">اللي بعدها</button>
    </article>`;
  $("#repeatPlay").addEventListener("click", () => speakQueue([{ text: w.en, rate: 0.6 }, { text: w.en, rate: 0.92 }]));
  $("#repeatSkip").addEventListener("click", () => { st.i++; renderRepeat(); });
  const mic = $("#repeatMic");
  mic.addEventListener("click", () => handleSayIt(mic, w.en, null, ok => {
    if (ok) st.score++;
    setTimeout(() => { st.i++; renderRepeat(); }, 900);
  }));
  speakQueue([{ text: w.en, rate: 0.6 }, { text: w.en, rate: 0.92 }]);
}

function exitRepeat() {
  hardState.repeat = null;
  $("#hardRepeat").classList.add("hidden");
  $("#hardListWrap").classList.remove("hidden");
}

document.addEventListener("click", e => {
  const hp = e.target.closest("[data-hplay]");
  if (hp) { const i = +hp.dataset.hplay; const w = hardState.list[i].w; speakQueue([{ text: w.en, rate: 0.58 }, { text: w.en, rate: 0.92 }]); return; }
  const hc = e.target.closest("[data-hchunk]");
  if (hc) { const [i, k] = hc.dataset.hchunk.split(":").map(Number); const c = chunkWord(hardState.list[i].w)[k]; speakQueue([{ text: c, rate: 0.58 }, { text: c, rate: 0.9 }]); return; }
  const hs = e.target.closest("[data-hstep]");
  if (hs) { const [mode, i] = hs.dataset.hstep.split(":").map(Number); playChunks(i, mode); return; }
  if (e.target.closest("#hardStartRepeat")) { startRepeat(); return; }
});
