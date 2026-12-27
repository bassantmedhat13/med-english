/* ===== خطة النهاردة + دروس الفونيكس ===== */
const LESSON_KEY = "natoq.lessons", PLAN_KEY = "natoq.plan";

function doneLessons() { return readJSON(LESSON_KEY, []); }
function markLesson(id) { const d = doneLessons(); if (!d.includes(id)) { d.push(id); writeJSON(LESSON_KEY, d); } }
function nextLesson() { const d = doneLessons(); return LESSONS.find(l => !d.includes(l.id)) || null; }
function todayKey() { const t = new Date(); return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate(); }
function planState() { return readJSON(PLAN_KEY, { date: null, streak: 0, last: null }); }

function renderPlan() {
  const hero = $("#planHero");
  if (!hero || typeof LESSONS === "undefined") return;
  const nl = nextLesson();
  const due = (typeof dueList === "function") ? dueList() : [];
  const st = planState();
  const doneToday = st.date === todayKey();
  const mins = (nl ? 6 : 0) + Math.min(10, Math.ceil(due.length * 0.4)) + 3;
  const doneCount = doneLessons().length;
  hero.innerHTML = `<div class="hero ${doneToday ? "hero-done" : ""}">
    <div class="hero-top"><span class="hero-kicker">خطة النهاردة</span><span class="hero-time">~${arNum(mins)} دقيقة</span></div>
    <h2 class="hero-title">${doneToday ? "خلصت خطة النهاردة ✓" : (nl ? nl.t : "كل الدروس خلصت")}</h2>
    <p class="hero-sub">${doneCount} من ${arNum(LESSONS.length)} درس · ${due.length ? arNum(due.length) + " كلمة مستحقة للمراجعة" : "مفيش مراجعة مستحقة"}</p>
    <div class="planrows">
      <div class="planrow"><span class="pn">١</span><span class="pt">${nl ? "درس: " + nl.t : "كل الدروس خلصت"}</span><button class="pgo" id="planLesson" ${nl ? "" : "disabled"}>ابدأ</button></div>
      <div class="planrow"><span class="pn">٢</span><span class="pt">مراجعة ${arNum(due.length)} كلمة</span><button class="pgo" id="planReview" ${due.length ? "" : "disabled"}>راجع</button></div>
      <div class="planrow"><span class="pn">٣</span><span class="pt">تمرين نطق ٣ دقايق</span><button class="pgo" id="planDrill">تمرين</button></div>
    </div>
    <button class="herobtn" id="planDone">${doneToday ? "تم النهاردة ✓" : "خلصت خطة النهاردة"}</button>
  </div>`;
  $("#planLesson").addEventListener("click", () => { if (nl) openLesson(nl.id); });
  $("#planReview").addEventListener("click", () => {
    const list = dueList();
    if (!list.length) return;
    showView("drill");
    startDrill("stress", list.slice(0, 10));
  });
  $("#planDrill").addEventListener("click", () => { showView("drill"); startDrill("full"); });
  $("#planDone").addEventListener("click", () => {
    const s = planState();
    const today = todayKey();
    const yest = (() => { const d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); })();
    const streak = s.date === today ? (s.streak || 1) : (s.last === yest ? (s.streak || 0) + 1 : 1);
    writeJSON(PLAN_KEY, { date: today, streak: streak, last: today });
    renderPlan();
  });
}

function renderLessons() {
  const box = $("#lessonList");
  if (!box) return;
  const done = doneLessons();
  box.innerHTML = LESSONS.map((l, i) => `
    <button class="lessonrow ${done.includes(l.id) ? "done" : ""}" data-lesson="${l.id}">
      <span class="lnum">${done.includes(l.id) ? "✓" : arNum(i + 1)}</span>
      <span class="lbody"><span class="lt">${l.t}</span><span class="lp en">${l.pat}</span></span>
      <span class="lgo">›</span>
    </button>`).join("");
}

let lessonState = null;

function openLesson(id) {
  const l = LESSONS.find(x => x.id === id);
  if (!l) return;
  lessonState = { l: l, ok: new Array(l.q.length).fill(false), done: doneLessons().includes(id) };
  showView("lesson");
  renderLesson();
}

function renderLesson() {
  const { l, ok } = lessonState;
  const box = $("#lessonBody");
  const allOk = ok.every(Boolean);
  box.innerHTML = `
    <h2 class="ltitle">${l.t}</h2>
    <div class="lpat en">${l.pat}</div>
    <div class="lblock"><span class="lbl">القاعدة</span><p>${l.what}</p></div>
    <div class="lblock"><span class="lbl">ليه أصلاً؟</span><p>${l.why}</p></div>
    <div class="lblock"><span class="lbl">أمثلة — دوس تسمع</span>
      <div class="sound-words">${l.ex.map(e => {
        const word = e.split(" ")[0];
        return `<button class="wordchip" data-say="${word}"><span class="dot">▶</span><span class="en">${word}</span><span class="awar">${e.slice(word.length).trim()}</span></button>`;
      }).join("")}</div></div>
    <div class="lblock lwarn"><span class="lbl">استثناءات</span><p>${l.exc}</p></div>
    <h3 class="chartgroup">تدريب — لازم تجاوب التلاتة</h3>
    ${l.q.map((q, i) => `<article class="qcard lq" data-q="${i}">
        <p class="qprompt">${q.q}</p>
        <div class="optgrid">${q.o.map((o, k) => `<button class="sylbtn en" data-lopt="${i}:${k}">${o}</button>`).join("")}</div>
        <div class="fb hidden"></div>
      </article>`).join("")}
    <button class="primary lfinish" id="lessonFinish" ${allOk ? "" : "disabled"}>${allOk ? "خلصت الدرس — اللي بعده" : "جاوب التلاتة الأول"}</button>`;

  $$("#lessonBody [data-lopt]").forEach(b => b.addEventListener("click", () => {
    const [qi, k] = b.dataset.lopt.split(":").map(Number);
    const q = l.q[qi];
    const card = b.closest(".lq");
    const fb = card.querySelector(".fb");
    const correct = k === q.a;
    if (correct) {
      lessonState.ok[qi] = true;
      b.classList.add("right");
      fb.className = "fb ok"; fb.textContent = "✅ صح";
      fb.classList.remove("hidden");
      card.querySelectorAll("[data-lopt]").forEach(x => x.disabled = true);
      if (lessonState.ok.every(Boolean)) {
        const fin = $("#lessonFinish");
        fin.disabled = false; fin.textContent = "خلصت الدرس — اللي بعده";
      }
    } else {
      b.classList.add("wrong");
      fb.className = "fb bad"; fb.textContent = "❌ جرّب تاني";
      fb.classList.remove("hidden");
    }
  }));

  $("#lessonFinish").addEventListener("click", () => {
    markLesson(l.id);
    renderPlan();
    const next = nextLesson();
    if (next) openLesson(next.id); else { showView("lessons"); renderLessons(); renderPlan(); }
  });
}

/* الوضع الليلي */
(function () {
  const KEY = "natoq.theme";
  const saved = (function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } })();
  if (saved) document.documentElement.dataset.theme = saved;
  document.addEventListener("click", e => {
    if (!e.target.closest("#themeBtn")) return;
    const cur = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = cur;
    try { localStorage.setItem(KEY, cur); } catch (err) {}
    const btn = document.getElementById("themeBtn");
    if (btn) btn.textContent = cur === "dark" ? "☀️" : "🌙";
  });
})();
document.addEventListener("DOMContentLoaded", () => { if (typeof renderPlan === "function") renderPlan(); });
