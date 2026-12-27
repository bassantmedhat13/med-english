/* رسمة مقطع البق: مكان الصوت في الفم لكل صوت */
/* h = أعلى نقطة في اللسان، t = طرف اللسان، m = مكان الحرف (النقطة الحمرا) */
const MOUTH_POS = {
  "/p/": { h:[46,50], t:[74,47], m:[85,38], lip:"close", v:false },
  "/b/": { h:[46,50], t:[74,47], m:[85,38], lip:"close", v:true },
  "/m/": { h:[46,50], t:[74,47], m:[85,38], lip:"close", v:true, nasal:true },
  "/t/": { h:[46,50], t:[76,28], m:[76,29], lip:"open", v:false },
  "/d/": { h:[46,50], t:[76,28], m:[76,29], lip:"open", v:true },
  "/n/": { h:[46,50], t:[76,28], m:[76,29], lip:"open", v:true, nasal:true },
  "/k/": { h:[36,26], t:[74,44], m:[36,26], lip:"open", v:false },
  "/ɡ/": { h:[36,26], t:[74,44], m:[36,26], lip:"open", v:true },
  "/ŋ/": { h:[36,26], t:[74,44], m:[36,26], lip:"open", v:true, nasal:true },
  "/f/": { h:[46,50], t:[76,44], m:[82,40], lip:"open", v:false },
  "/v/": { h:[46,50], t:[76,44], m:[82,40], lip:"open", v:true },
  "/θ/": { h:[46,50], t:[82,33], m:[79,32], lip:"open", v:false },
  "/ð/": { h:[46,50], t:[82,33], m:[79,32], lip:"open", v:true },
  "/s/": { h:[46,48], t:[77,30], m:[77,31], lip:"open", v:false },
  "/z/": { h:[46,48], t:[77,30], m:[77,31], lip:"open", v:true },
  "/ʃ/": { h:[58,31], t:[72,34], m:[60,31], lip:"round", v:false },
  "/ʒ/": { h:[58,31], t:[72,34], m:[60,31], lip:"round", v:true },
  "/h/": { h:[46,50], t:[74,46], m:[18,38], lip:"open", v:false },
  "/tʃ/": { h:[58,31], t:[72,34], m:[60,31], lip:"round", v:false },
  "/dʒ/": { h:[58,31], t:[72,34], m:[60,31], lip:"round", v:true },
  "/l/": { h:[50,44], t:[77,28], m:[77,29], lip:"open", v:true },
  "/r/": { h:[58,33], t:[68,33], m:[61,33], lip:"round", v:true },
  "/w/": { h:[40,30], t:[74,44], m:[86,38], lip:"round", v:true },
  "/j/": { h:[62,25], t:[75,40], m:[62,26], lip:"open", v:true },
  "/ɪ/": { h:[58,30], t:[76,40], m:[58,29], lip:"open", v:true },
  "/iː/": { h:[63,24], t:[77,38], m:[63,23], lip:"open", v:true },
  "/e/": { h:[56,36], t:[76,42], m:[56,35], lip:"open", v:true },
  "/æ/": { h:[54,45], t:[74,48], m:[54,44], lip:"open", v:true },
  "/ʌ/": { h:[46,45], t:[72,48], m:[46,44], lip:"open", v:true },
  "/ə/": { h:[48,40], t:[74,45], m:[48,39], lip:"open", v:true },
  "/ɒ/": { h:[40,46], t:[72,47], m:[40,45], lip:"open", v:true },
  "/ʊ/": { h:[40,36], t:[70,44], m:[40,35], lip:"round", v:true },
  "/uː/": { h:[37,27], t:[70,42], m:[37,26], lip:"round", v:true },
  "/ɑː/": { h:[38,48], t:[70,49], m:[38,47], lip:"open", v:true },
  "/ɔː/": { h:[36,43], t:[70,45], m:[36,42], lip:"round", v:true },
  "/ɜː/": { h:[48,36], t:[72,43], m:[48,35], lip:"open", v:true },
  "/eɪ/": { h:[56,36], t:[76,42], m:[56,35], lip:"open", v:true },
  "/aɪ/": { h:[52,46], t:[74,47], m:[52,45], lip:"open", v:true },
  "/ɔɪ/": { h:[38,43], t:[70,45], m:[38,42], lip:"round", v:true },
  "/aʊ/": { h:[50,46], t:[72,48], m:[50,45], lip:"open", v:true },
  "/əʊ/": { h:[46,38], t:[72,45], m:[46,37], lip:"round", v:true },
  "/ɪə/": { h:[58,30], t:[76,40], m:[58,29], lip:"open", v:true },
  "/eə/": { h:[54,38], t:[75,44], m:[54,37], lip:"open", v:true },
  "/ʊə/": { h:[41,34], t:[71,43], m:[41,33], lip:"round", v:true }
};

function mouthSVG(sym) {
  const d = MOUTH_POS[sym];
  if (!d) return "";
  const [hx, hy] = d.h, [tx, ty] = d.t, [mx, my] = d.m;
  const voiced = d.v;
  const lipPath = d.lip === "close"
    ? '<path d="M84 28 q8 4 8 10 q0 6 -8 10" stroke="#c26a6a" stroke-width="5" fill="none" stroke-linecap="round"/>'
    : d.lip === "round"
      ? '<path d="M84 27 q7 4 7 11 q0 7 -7 11" stroke="#c26a6a" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="91" cy="38" rx="4" ry="6" fill="none" stroke="#c26a6a" stroke-width="2.2"/>'
      : '<path d="M84 27 q7 3 8 8" stroke="#c26a6a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M84 51 q7 -2 8 -8" stroke="#c26a6a" stroke-width="5" fill="none" stroke-linecap="round"/>';
  const voiceMarks = voiced
    ? '<path d="M9 32 q4 6 0 12" stroke="#2f9e6f" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M4 34 q3 5 0 9" stroke="#2f9e6f" stroke-width="2" fill="none" stroke-linecap="round"/>'
    : '<path d="M8 34 l6 8 M14 34 l-6 8" stroke="#b9a99a" stroke-width="2.2" stroke-linecap="round"/>';
  const nasal = d.nasal
    ? '<path d="M40 22 q6 -12 16 -14" stroke="#6aa6d8" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-dasharray="4 4"/><text x="57" y="12" font-size="7" fill="#6aa6d8" font-family="sans-serif">أنف</text>'
    : "";
  return `<svg viewBox="0 0 100 76" class="mouthsvg" role="img" aria-label="رسمة مقطع الفم">
    <path d="M12 22 Q50 13 84 27" stroke="#8a5a3b" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M12 58 Q50 66 82 52" stroke="#c9a227" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M12 22 L12 58" stroke="#d9c7b0" stroke-width="2" stroke-linecap="round"/>
    <path d="M16 56 Q${hx} ${hy} ${tx} ${ty}" stroke="#d1748a" stroke-width="9" fill="none" stroke-linecap="round"/>
    <rect x="79" y="24" width="5" height="5" rx="1" fill="#fff" stroke="#8a5a3b" stroke-width="1.2"/>
    <rect x="79" y="47" width="5" height="5" rx="1" fill="#fff" stroke="#8a5a3b" stroke-width="1.2"/>
    ${lipPath}${voiceMarks}${nasal}
    <circle cx="${mx}" cy="${my}" r="4.6" fill="#c0392b" stroke="#fff" stroke-width="1.6"/>
    <text x="46" y="8" text-anchor="middle" font-size="6.6" fill="#9a8b78" font-family="sans-serif">سقف البق</text>
    <text x="9" y="14" text-anchor="middle" font-size="6.6" fill="#9a8b78" font-family="sans-serif">الزور</text>
    <text x="30" y="73" text-anchor="middle" font-size="6.6" fill="#9a8b78" font-family="sans-serif">اللسان</text>
    <text x="96" y="40" text-anchor="end" font-size="6.6" fill="#9a8b78" font-family="sans-serif">الشفايف</text>
  </svg>`;
}

function mouthCaption(sym) {
  const d = MOUTH_POS[sym];
  if (!d) return "";
  const bits = [];
  bits.push(d.lip === "close" ? "الشفايف مقفولة" : d.lip === "round" ? "الشفايف مدوّرة" : "الشفايف مفتوحة");
  bits.push(d.v ? "الحبال الصوتية بتتهزّ" : "من غير اهتزاز في الزور");
  if (d.nasal) bits.push("الهوا من الأنف");
  return bits.join(" · ");
}
