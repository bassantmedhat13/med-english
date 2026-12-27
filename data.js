/* بيانات التطبيق: الأصوات، الكلمات، أزواج التمييز */

const SOUNDS = [
  {
    id: "p",
    title: "/p/ و /b/",
    tag: "شفايف",
    how: "الشفايف بتتقفل على بعض تماماً، وبعدين تنفتح فجأة مع نَفَس. في /p/ مفيش صوت من الزور خالص، وفي /b/ الحبال الصوتية بتتهزّ من أول لحظة.",
    arabic: "أقرب صوت عربي: الباء «ب».",
    change: "«ب» فيها اهتزاز وصوت، و/p/ نَفَس بس. جرّب: حط ورقة أو إيدك قدام بقك وقول «pa» — لازم تحس بنَفَس يخبط. لو مفيش نَفَس، يبقى قلتها «ba».",
    warn: "خد بالك: في كلمات p ساكتة، زي pneumonia وpsychology وptosis.",
    words: ["peptic", "palpation", "polyp", "pulse", "prostate"],
    pairGroup: "p"
  },
  {
    id: "v",
    title: "/v/ و /f/",
    tag: "سنان + شفة",
    how: "السنان اللي فوق بيلامسوا الشفة السفلى من برّه (من غير ما يعضّوها)، والهوا بيعدي بينهم. /f/ من غير صوت، و/v/ مع اهتزاز في الزور.",
    arabic: "أقرب صوت عربي: الفاء «ف» — نفس مكان النطق بالظبط.",
    change: "«ف» عندها المكان الصح وناقصها الاهتزاز. حط سنانك على شفتك زي «ف»، وبعدين زوّد همهمة في زورك (زي «ممم») وانت بتقولها — تطلع /v/. سيب إيدك على زورك: لازم تحس برجفة.",
    warn: "الفاء مكانها صح، فالمشكلة بسيطة: صوت الزور بس.",
    words: ["vein", "valve", "ventricle", "vaccine", "intravenous"],
    pairGroup: "v"
  },
  {
    id: "th",
    title: "/θ/ و /ð (th)",
    tag: "لسان بين السنان",
    how: "طرف اللسان بيطلع لقدام بين السنان (فوق وتحت) أو ورا السنان العلويين بالظبط، والهوا بيعدي فوق اللسان. /θ/ من غير صوت، و/ð/ مع اهتزاز.",
    arabic: "الصوتين موجودين في العربي: «ث» زي ثوم، و«ذ» زي ده.",
    change: "المشكلة مش في القدرة، المشكلة إن th في الإنجليزي بتنطق ث أو ذ حسب الكلمة، ولازم تعرف أنهي واحدة. القاعدة العملية: لو لسانك بين سنانك، أنت صح. ممنوع تقول «تيرابي» أو «سيرابي» بدل therapy.",
    warn: "علامة سريعة: /ð/ بتظهر في كلمات زي the, this, breathe — فيها اهتزاز.",
    words: ["therapy", "thrombosis", "thyroid", "anesthesia", "breathe", "soothe"],
    pairGroup: "th"
  },
  {
    id: "ng",
    title: "/ŋ/ (ng)",
    tag: "مؤخرة اللسان",
    how: "مؤخرة اللسان بترتفع وتلمس الحنك الطري (الجزء اللين في سقف بقك ورا)، والهوا بيخرج من الأنف. مقدمة اللسان مش بتلمس سقف البق خالص.",
    arabic: "أقرب صوت عربي: النون «ن».",
    change: "«ن» بتتعمل بمقدمة اللسان على سقف البق قدام، و/ŋ/ بمؤخرة اللسان على الحنك ورا. لو ضفت /g/ في الآخر (سينج)، تبقى غلط. جرّب: قول «ن» وبعدين من غير ما تحرّك مقدمة لسانك، خلّي مؤخرة لسانك تطلع ورا.",
    warn: "لاحظ الفرق: sing /sɪŋ/ من غير ج، وsingle /ˈsɪŋ.ɡəl/ فيها ج.",
    words: ["lung", "tongue", "swelling", "findings", "examining", "dressing"],
    pairGroup: "ng"
  },
  {
    id: "cl",
    title: "بداية الكلمة بحرفين ساكنين",
    tag: "sp-, st-, sk-, str-",
    how: "الإنجليزي بيبدأ كلمات بحرفين أو تلاتة ساكنين ورا بعض من غير أي فتحة بينهم: sputum، sterile، stroke.",
    arabic: "العربي مابيبدأش كلمة بحرفين ساكنين أبداً.",
    change: "عشان كده بنحشر فتحة: «إسبيوتَم» بدل sputum. الحل: ابدأ بالحرف التاني، وبعدين زوّد الأول بسرعة من غير فتحة. جرّب: «بيوتَم» → «سْبيوتَم».",
    warn: "نفس الحكاية في آخر الكلمة مع -s و -ed: tests، asked.",
    words: ["sputum", "spleen", "sterile", "stethoscope", "streptococcus", "stroke"],
    pairGroup: "cl"
  },
  {
    id: "stress",
    title: "الضغط في الكلمات الطويلة",
    tag: "word stress",
    how: "الكلمة الطويلة فيها مقطع واحد بس عالي وواضح (أطول وأعلى صوت)، والباقي خفيف وسريع. العربي بيساوي المقاطع، فالكلمة بتطلع مسطّحة والطرف التاني مايفهمهاش.",
    arabic: "اللواحق الطبية بتسحب الضغط لنفسها.",
    change: "القاعدة: -itis و -osis و -ectomy و -algia و -emia — الضغط بيقع على المقطع اللي قبل اللاحقة على طول. appendiCItis، osteoporoSIsis، appendECtomy، myALgia، aneMia. خبّط بإيدك على المقطع العالي وطوّل فيه شوية.",
    warn: "لو ضغطت غلط، الكلمة بتبقى كلمة تانية أو مش مفهومة — مش مجرد «لكنة».",
    words: ["appendicitis", "osteoporosis", "appendectomy", "myalgia", "anemia", "hypertension"],
    pairGroup: "stress"
  }
];

/* الكلمات: en، النطق IPA، تقطيع المقاطع، رقم المقطع المشدّد (من صفر)، المعنى، المجموعة */
const WORDS = [
  // /p/ و /b/
  { en: "peptic", ipa: "/ˈpep.tɪk/", syl: ["pep", "tic"], st: 0, ar: "هضمي (متعلق بالهضم)", g: "p" },
  { en: "palpation", ipa: "/pælˈpeɪ.ʃən/", syl: ["pal", "pa", "tion"], st: 1, ar: "الجس باليد في الفحص", g: "p" },
  { en: "polyp", ipa: "/ˈpɑː.lɪp/", syl: ["pol", "yp"], st: 0, ar: "لحمية (زوائد لحمية)", g: "p" },
  { en: "plaque", ipa: "/plæk/", syl: ["plaque"], st: 0, ar: "لويحة (ترسّب على السنان أو الشريان)", g: "p" },
  { en: "apnea", ipa: "/ˈæp.ni.ə/", syl: ["ap", "ne", "a"], st: 0, ar: "انقطاع النفس", g: "p" },
  { en: "pulse", ipa: "/pʌls/", syl: ["pulse"], st: 0, ar: "النبض", g: "p" },
  { en: "pleural", ipa: "/ˈplʊr.əl/", syl: ["pleu", "ral"], st: 0, ar: "جنبي (متعلق بغشاء الرئة)", g: "p" },
  { en: "pupil", ipa: "/ˈpjuː.pəl/", syl: ["pu", "pil"], st: 0, ar: "بؤبؤ العين", g: "p" },
  { en: "prostate", ipa: "/ˈprɑː.steɪt/", syl: ["pros", "tate"], st: 0, ar: "البروستاتا", g: "p" },
  { en: "biopsy", ipa: "/ˈbaɪ.ɑːp.si/", syl: ["bi", "op", "sy"], st: 0, ar: "خزعة", g: "p" },

  // /v/ و /f/
  { en: "vein", ipa: "/veɪn/", syl: ["vein"], st: 0, ar: "وريد", g: "v" },
  { en: "valve", ipa: "/vælv/", syl: ["valve"], st: 0, ar: "صمام", g: "v" },
  { en: "ventricle", ipa: "/ˈven.trɪ.kəl/", syl: ["ven", "tri", "cle"], st: 0, ar: "بطين (حجرة في القلب أو المخ)", g: "v" },
  { en: "vaccine", ipa: "/vækˈsiːn/", syl: ["vac", "cine"], st: 1, ar: "لقاح / تطعيم", g: "v" },
  { en: "virus", ipa: "/ˈvaɪ.rəs/", syl: ["vi", "rus"], st: 0, ar: "فيروس", g: "v" },
  { en: "varicose", ipa: "/ˈvær.ɪ.koʊs/", syl: ["var", "i", "cose"], st: 0, ar: "دوالي (varicose veins: دوالي الأوردة)", g: "v" },
  { en: "convulsion", ipa: "/kənˈvʌl.ʃən/", syl: ["con", "vul", "sion"], st: 1, ar: "تشنج", g: "v" },
  { en: "intravenous", ipa: "/ˌɪn.trəˈviː.nəs/", syl: ["in", "tra", "ve", "nous"], st: 2, ar: "في الوريد", g: "v" },
  { en: "ventilator", ipa: "/ˈven.tɪ.leɪ.tər/", syl: ["ven", "ti", "la", "tor"], st: 0, ar: "جهاز التنفس الصناعي", g: "v" },

  // th
  { en: "therapy", ipa: "/ˈθer.ə.pi/", syl: ["ther", "a", "py"], st: 0, ar: "علاج", g: "th" },
  { en: "thrombosis", ipa: "/θrɑːmˈboʊ.sɪs/", syl: ["throm", "bo", "sis"], st: 1, ar: "تجلط الدم", g: "th" },
  { en: "thyroid", ipa: "/ˈθaɪ.rɔɪd/", syl: ["thy", "roid"], st: 0, ar: "الغدة الدرقية", g: "th" },
  { en: "thorax", ipa: "/ˈθɔː.ræks/", syl: ["tho", "rax"], st: 0, ar: "الصدر (تجويف الصدر)", g: "th" },
  { en: "anesthesia", ipa: "/ˌæ.nəsˈθiː.ʒə/", syl: ["an", "es", "the", "sia"], st: 2, ar: "تخدير", g: "th" },
  { en: "breathe", ipa: "/briːð/", syl: ["breathe"], st: 0, ar: "يتنفس", g: "th" },
  { en: "breathing", ipa: "/ˈbriː.ðɪŋ/", syl: ["breath", "ing"], st: 0, ar: "تنفس", g: "th" },
  { en: "soothe", ipa: "/suːð/", syl: ["soothe"], st: 0, ar: "يهدّي (الألم)", g: "th" },
  { en: "either", ipa: "/ˈiː.ðər/", syl: ["ei", "ther"], st: 0, ar: "أي من الاتنين", g: "th" },

  // /ŋ/
  { en: "lung", ipa: "/lʌŋ/", syl: ["lung"], st: 0, ar: "رئة", g: "ng" },
  { en: "tongue", ipa: "/tʌŋ/", syl: ["tongue"], st: 0, ar: "لسان", g: "ng" },
  { en: "swelling", ipa: "/ˈswel.ɪŋ/", syl: ["swell", "ing"], st: 0, ar: "تورم", g: "ng" },
  { en: "findings", ipa: "/ˈfaɪn.dɪŋz/", syl: ["find", "ings"], st: 0, ar: "النتائج (في الفحص)", g: "ng" },
  { en: "examining", ipa: "/ɪɡˈzæm.ɪ.nɪŋ/", syl: ["ex", "am", "in", "ing"], st: 1, ar: "بيفحص", g: "ng" },
  { en: "dressing", ipa: "/ˈdres.ɪŋ/", syl: ["dress", "ing"], st: 0, ar: "تضميد / شاش على الجرح", g: "ng" },
  { en: "warning", ipa: "/ˈwɔːr.nɪŋ/", syl: ["warn", "ing"], st: 0, ar: "تحذير", g: "ng" },
  { en: "hearing", ipa: "/ˈhɪr.ɪŋ/", syl: ["hear", "ing"], st: 0, ar: "السمع", g: "ng" },

  // clusters
  { en: "sputum", ipa: "/ˈspjuː.təm/", syl: ["spu", "tum"], st: 0, ar: "البلغم", g: "cl" },
  { en: "spleen", ipa: "/spliːn/", syl: ["spleen"], st: 0, ar: "الطحال", g: "cl" },
  { en: "sterile", ipa: "/ˈster.əl/", syl: ["ster", "ile"], st: 0, ar: "معقّم", g: "cl" },
  { en: "stethoscope", ipa: "/ˈsteθ.ə.skoʊp/", syl: ["steth", "o", "scope"], st: 0, ar: "السماعة الطبية", g: "cl" },
  { en: "streptococcus", ipa: "/ˌstrep.təˈkɑː.kəs/", syl: ["strep", "to", "coc", "cus"], st: 1, ar: "بكتيريا سبحية (ستربتوكوكس)", g: "cl" },
  { en: "stroke", ipa: "/stroʊk/", syl: ["stroke"], st: 0, ar: "جلطة دماغية", g: "cl" },
  { en: "skin", ipa: "/skɪn/", syl: ["skin"], st: 0, ar: "جلد", g: "cl" },
  { en: "stomach", ipa: "/ˈstʌm.ək/", syl: ["stom", "ach"], st: 0, ar: "المعدة", g: "cl" },
  { en: "stress", ipa: "/stres/", syl: ["stress"], st: 0, ar: "إجهاد / ضغط", g: "cl" },

  // الضغط واللواحق
  { en: "appendicitis", ipa: "/əˌpen.dəˈsaɪ.tɪs/", syl: ["ap", "pen", "di", "ci", "tis"], st: 3, ar: "التهاب الزائدة الدودية", g: "stress" },
  { en: "gastritis", ipa: "/ɡæˈstraɪ.tɪs/", syl: ["gas", "tri", "tis"], st: 1, ar: "التهاب المعدة", g: "stress" },
  { en: "hepatitis", ipa: "/ˌhe.pəˈtaɪ.tɪs/", syl: ["hep", "a", "ti", "tis"], st: 2, ar: "التهاب الكبد", g: "stress" },
  { en: "bronchitis", ipa: "/brɑːŋˈkaɪ.tɪs/", syl: ["bron", "chi", "tis"], st: 1, ar: "التهاب الشعب الهوائية", g: "stress" },
  { en: "arthritis", ipa: "/ɑːrˈθraɪ.tɪs/", syl: ["ar", "thri", "tis"], st: 1, ar: "التهاب المفاصل", g: "stress" },
  { en: "dermatitis", ipa: "/ˌdɜːr.məˈtaɪ.tɪs/", syl: ["der", "ma", "ti", "tis"], st: 2, ar: "التهاب الجلد", g: "stress" },
  { en: "acidosis", ipa: "/ˌæ.sɪˈdoʊ.sɪs/", syl: ["ac", "i", "do", "sis"], st: 2, ar: "حُمُوضة الدم", g: "stress" },
  { en: "fibrosis", ipa: "/faɪˈbroʊ.sɪs/", syl: ["fi", "bro", "sis"], st: 1, ar: "تليّف", g: "stress" },
  { en: "osteoporosis", ipa: "/ˌɑː.sti.oʊ.pəˈroʊ.sɪs/", syl: ["os", "te", "o", "po", "ro", "sis"], st: 4, ar: "هشاشة العظام", g: "stress" },
  { en: "atherosclerosis", ipa: "/ˌæ.θə.roʊ.skləˈroʊ.sɪs/", syl: ["ath", "er", "o", "scle", "ro", "sis"], st: 4, ar: "تصلب الشرايين", g: "stress" },
  { en: "appendectomy", ipa: "/ˌæ.pənˈdek.tə.mi/", syl: ["ap", "pen", "dec", "to", "my"], st: 2, ar: "استئصال الزائدة", g: "stress" },
  { en: "hysterectomy", ipa: "/ˌhɪs.təˈrek.tə.mi/", syl: ["hys", "ter", "ec", "to", "my"], st: 2, ar: "استئصال الرحم", g: "stress" },
  { en: "mastectomy", ipa: "/mæˈstek.tə.mi/", syl: ["mas", "tec", "to", "my"], st: 1, ar: "استئصال الثدي", g: "stress" },
  { en: "tonsillectomy", ipa: "/ˌtɑːn.səˈlek.tə.mi/", syl: ["ton", "sil", "lec", "to", "my"], st: 2, ar: "استئصال اللوزتين", g: "stress" },
  { en: "myalgia", ipa: "/maɪˈæl.dʒə/", syl: ["my", "al", "gi", "a"], st: 1, ar: "ألم عضلي", g: "stress" },
  { en: "neuralgia", ipa: "/nʊˈræl.dʒə/", syl: ["neu", "ral", "gi", "a"], st: 1, ar: "ألم عصبي", g: "stress" },
  { en: "fibromyalgia", ipa: "/ˌfaɪ.broʊ.maɪˈæl.dʒə/", syl: ["fi", "bro", "my", "al", "gi", "a"], st: 3, ar: "ألم عضلي ليفي", g: "stress" },
  { en: "arthralgia", ipa: "/ɑːrˈθræl.dʒə/", syl: ["ar", "thral", "gi", "a"], st: 1, ar: "ألم المفاصل", g: "stress" },
  { en: "anemia", ipa: "/əˈniː.mi.ə/", syl: ["a", "ne", "mi", "a"], st: 1, ar: "فقر الدم", g: "stress" },
  { en: "leukemia", ipa: "/luːˈkiː.mi.ə/", syl: ["leu", "ke", "mi", "a"], st: 1, ar: "سرطان الدم", g: "stress" },
  { en: "hypoglycemia", ipa: "/ˌhaɪ.poʊ.ɡlaɪˈsiː.mi.ə/", syl: ["hy", "po", "gly", "ce", "mi", "a"], st: 3, ar: "نقص سكر الدم", g: "stress" },
  { en: "bacteremia", ipa: "/ˌbæk.təˈriː.mi.ə/", syl: ["bac", "ter", "e", "mi", "a"], st: 2, ar: "بكتيريا في الدم", g: "stress" },
  { en: "hypertension", ipa: "/ˌhaɪ.pərˈten.ʃən/", syl: ["hy", "per", "ten", "sion"], st: 2, ar: "ارتفاع ضغط الدم", g: "stress" },
  { en: "tachycardia", ipa: "/ˌtæ.kiˈkɑːr.di.ə/", syl: ["ta", "chy", "car", "di", "a"], st: 2, ar: "تسارع ضربات القلب", g: "stress" },
  { en: "pneumonia", ipa: "/nuːˈmoʊ.ni.ə/", syl: ["pneu", "mo", "nia"], st: 1, ar: "التهاب رئوي", g: "stress" },
  { en: "diagnosis", ipa: "/ˌdaɪ.əɡˈnoʊ.sɪs/", syl: ["di", "ag", "no", "sis"], st: 2, ar: "تشخيص", g: "stress" },
  { en: "ophthalmology", ipa: "/ˌɑːf.θælˈmɑː.lə.dʒi/", syl: ["oph", "thal", "mol", "o", "gy"], st: 3, ar: "طب العيون", g: "stress" },
  { en: "gastroenteritis", ipa: "/ˌɡæ.stroʊˌen.təˈraɪ.tɪs/", syl: ["gas", "tro", "en", "ter", "i", "tis"], st: 4, ar: "التهاب المعدة والأمعاء", g: "stress" },
  { en: "cardiology", ipa: "/ˌkɑːr.diˈɑː.lə.dʒi/", syl: ["car", "di", "ol", "o", "gy"], st: 2, ar: "طب القلب", g: "stress" }
];

/* أزواج التمييز: نفس الكلمة فرق صوت واحد */
const PAIRS = [
  { g: "p", a: "pain", b: "bane" },
  { g: "p", a: "pill", b: "bill" },
  { g: "p", a: "bile", b: "pile" },
  { g: "p", a: "pores", b: "bores" },
  { g: "p", a: "pat", b: "bat" },
  { g: "p", a: "pace", b: "base" },
  { g: "v", a: "vein", b: "feign" },
  { g: "v", a: "fat", b: "vat" },
  { g: "v", a: "safe", b: "save" },
  { g: "v", a: "leaf", b: "leave" },
  { g: "v", a: "life", b: "live" },
  { g: "v", a: "half", b: "halve" },
  { g: "th", a: "teeth", b: "teethe" },
  { g: "th", a: "breath", b: "breathe" },
  { g: "th", a: "thigh", b: "thy" },
  { g: "th", a: "ether", b: "either" },
  { g: "th", a: "thick", b: "sick" },
  { g: "th", a: "thin", b: "tin" },
  { g: "th", a: "three", b: "tree" },
  { g: "ng", a: "sing", b: "sin" },
  { g: "ng", a: "thing", b: "thin" },
  { g: "ng", a: "wing", b: "win" },
  { g: "ng", a: "bang", b: "ban" }
];

/* نصايح التصحيح حسب المجموعة */
const FIXES = {
  p: "الصوت /p/ نَفَس من غير صوت. اقفل شفايفك، اجمع نَفَس وراهم، وفرّقهم في نَفَس واحد — مش «ب».",
  v: "الصوت /v/ سنان فوقانيين على الشفة السفلى مع همهمة في الزور. «ف» مش كفاية — لازم اهتزاز.",
  th: "خلّي طرف لسانك بين سنانك. لو طلعت «ت» أو «س»، لسانك اتخبّى ورا السنان.",
  ng: "آخر الكلمة /ŋ/ من غير «ج». سيب مؤخرة لسانك على الحنك الطري وما تقفلش بـ/g/.",
  cl: "متحشرش فتحة بين الحرفين. ابدأ بالحرف التاني وزوّد الأول بسرعة.",
  stress: "ركّز على المقطع المشدّد: أطول وأعلى، والباقي أسرع وأهدى."
};

const GROUP_LABELS = {
  p: "/p/ و /b/",
  v: "/v/ و /f/",
  th: "th",
  ng: "/ŋ/",
  cl: "clusters",
  stress: "الضغط"
};

/* فيديوهات مختارة — كلها متأكدين إن التضمين شغال */
const VIDEOS = [
  { group: "الأصوات اللي بنلخبطها", id: "DQozvD3scSs", title: "الفرق بين b و p النطق الصحيح b and p في اللغة الإنجليزية و صوت كل منهما English Bits", channel: "ZAmericanEnglish", note: "الفرق بين صوت /b/ و/p/ وإزاي تنطق كل واحد، بالعربي." },
  { group: "الأصوات اللي بنلخبطها", id: "yFjzE6KubGQ", title: "نطق P و B و V و F و TH صح | المحاضرة 2 من كورس إنجليزي من الصفر", channel: "كلمتين إنجليزي", note: "خمس أصوات في محاضرة واحدة: p، b، v، f، th — وده بالظبط اللي بنغلط فيه." },
  { group: "الأصوات اللي بنلخبطها", id: "SR2GYV7qDTM", title: "قواعد نطق th في اللغة الانجليزية ث و ذ درس صوتيات phonics", channel: "جيل الإنجليزية", note: "قواعد nطق th ومتى تنطق «ث» ومتى تنطق «ذ»." },
  { group: "الضغط في الكلمة", id: "wwqYFMUJqZs", title: "Word stress in English for beginners (Arabic)", channel: "Fadwa", note: "أساسيات الضغط في الكلمة للمبتدئين، بالعربي." },
  { group: "الضغط في الكلمة", id: "YpDv_XNQew8", title: "Word Stress - Part 2 | English Pronunciation - The 8 rules of word stress", channel: "Billie English", note: "القواعد الثمانية لتحديد المقطع المشدّد في الكلمات الطويلة." },
  { group: "نطق المصطلحات الطبية", id: "mPqR5EA6Ixo", title: "English Pronunciation Lesson for Doctors - PRACTICE & Correct Commonly Mispronounced Medical Terms.", channel: "English Pronunciation with Georgie", note: "تصحيح أشهر المصطلحات الطبية اللي بتتنطق غلط، معمول لطبيب/طالبة طب." },
  { group: "نطق المصطلحات الطبية", id: "klNIQmOQqrI", title: "Pronunciation Practice - 10 Medical Words a Day #englishfornurses #medicalenglish #HealthcareEnglish", channel: "Learn Medical English with Dr Paul", note: "تمرين يومي: ١٠ كلمات طبية تتسمع وتتكرر." },
  { group: "نطق المصطلحات الطبية", id: "hzpexKfOnwE", title: "مصطلحات طبية شائعة في اللغة الانجليزية - تعلم النطق الصحيح للمصطلحات الطبية", channel: "Let's Practice English", note: "مصطلحات طبية شائعة بالنطق، شرح بالعربي." }
];
