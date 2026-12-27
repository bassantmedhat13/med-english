/* الحروف الساكنة اللي مش بتتنطق */
const SILENT = [
  { letter: "k", rule: "الـ k في أول الكلمة قبل n مش بتتنطق خالص.", ex: ["knee", "knife", "know"], med: "knee", medAr: "الركبة" },
  { letter: "b", rule: "الـ b في آخر الكلمة بعد m ساكتة.", ex: ["thumb", "limb", "comb"], med: "thumb", medAr: "الإبهام" },
  { letter: "p", rule: "الـ p في أول الكلمة قبل s أو n ساكتة.", ex: ["psychology", "pneumonia", "ptosis"], med: "pneumonia", medAr: "التهاب رئوي" },
  { letter: "g", rule: "الـ g قبل n في آخر المقطع ساكتة.", ex: ["sign", "design", "diaphragm"], med: "diaphragm", medAr: "الحجاب الحاجز" },
  { letter: "h", rule: "الـ h ساكتة في كلمات قليلة، والـ rh بتنطق r بس.", ex: ["hour", "honest", "rhythm"], med: "rhythm", medAr: "النظم (ضربات القلب)" },
  { letter: "l", rule: "الـ l قبل f أو k أو m في آخر الكلمة ساكتة.", ex: ["calf", "salmon", "half"], med: "calf", medAr: "السمانة" },
  { letter: "w", rule: "الـ w قبل r في أول الكلمة ساكتة.", ex: ["wrist", "write", "wrap"], med: "wrist", medAr: "الرسغ" },
  { letter: "t", rule: "الـ t في مقطع -sten أو -ften ساكتة.", ex: ["listen", "soften", "castle"], med: "listen", medAr: "يسمع" },
  { letter: "n", rule: "الـ n بعد m في آخر الكلمة ساكتة.", ex: ["column", "autumn", "hymn"], med: "column", medAr: "العمود الفقري" },
  { letter: "c", rule: "في كلمة muscle الحرف c مش بيتنطق — الكلمة بتتقال «ماسل».", ex: ["muscle", "muscular"], med: "muscle", medAr: "عضلة" }
];
