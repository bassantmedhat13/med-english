/* كلمات إنجليزية يومية للتمرين */
const EVERYDAY = [
  { en: "water", ipa: "/ˈwɔːtər/", syl: ["wa","ter"], st: 0, ar: "ميّة" },
  { en: "morning", ipa: "/ˈmɔːrnɪŋ/", syl: ["morn","ing"], st: 0, ar: "الصبح" },
  { en: "breakfast", ipa: "/ˈbrekfəst/", syl: ["break","fast"], st: 0, ar: "فطار" },
  { en: "family", ipa: "/ˈfæməli/", syl: ["fam","i","ly"], st: 0, ar: "عيلة" },
  { en: "money", ipa: "/ˈmʌni/", syl: ["mon","ey"], st: 0, ar: "فلوس" },
  { en: "teacher", ipa: "/ˈtiːtʃər/", syl: ["teach","er"], st: 0, ar: "مدرّس" },
  { en: "student", ipa: "/ˈstuːdənt/", syl: ["stu","dent"], st: 0, ar: "طالب" },
  { en: "window", ipa: "/ˈwɪndoʊ/", syl: ["win","dow"], st: 0, ar: "شبّاك" },
  { en: "kitchen", ipa: "/ˈkɪtʃɪn/", syl: ["kitch","en"], st: 0, ar: "مطبخ" },
  { en: "hospital", ipa: "/ˈhɑːspɪtəl/", syl: ["hos","pi","tal"], st: 0, ar: "مستشفى" },
  { en: "telephone", ipa: "/ˈteləfoʊn/", syl: ["tel","e","phone"], st: 0, ar: "تليفون" },
  { en: "computer", ipa: "/kəmˈpjuːtər/", syl: ["com","pu","ter"], st: 1, ar: "كمبيوتر" },
  { en: "important", ipa: "/ɪmˈpɔːrtənt/", syl: ["im","por","tant"], st: 1, ar: "مهم" },
  { en: "beautiful", ipa: "/ˈbjuːtɪfəl/", syl: ["beau","ti","ful"], st: 0, ar: "جميل" },
  { en: "interesting", ipa: "/ˈɪntrəstɪŋ/", syl: ["in","ter","est","ing"], st: 0, ar: "مشوّق" },
  { en: "comfortable", ipa: "/ˈkʌmftərbəl/", syl: ["com","fort","a","ble"], st: 0, ar: "مريح" },
  { en: "expensive", ipa: "/ɪkˈspensɪv/", syl: ["ex","pen","sive"], st: 1, ar: "غالي" },
  { en: "difficult", ipa: "/ˈdɪfɪkəlt/", syl: ["dif","fi","cult"], st: 0, ar: "صعب" },
  { en: "question", ipa: "/ˈkwestʃən/", syl: ["ques","tion"], st: 0, ar: "سؤال" },
  { en: "answer", ipa: "/ˈænsər/", syl: ["an","swer"], st: 0, ar: "إجابة" },
  { en: "tomorrow", ipa: "/təˈmɑːroʊ/", syl: ["to","mor","row"], st: 1, ar: "بكرة" },
  { en: "yesterday", ipa: "/ˈjestərdeɪ/", syl: ["yes","ter","day"], st: 0, ar: "إمبارح" },
  { en: "usually", ipa: "/ˈjuːʒuəli/", syl: ["u","su","al","ly"], st: 0, ar: "عادةً" },
  { en: "sometimes", ipa: "/ˈsʌmtaɪmz/", syl: ["some","times"], st: 0, ar: "ساعات" },
  { en: "because", ipa: "/bɪˈkɔːz/", syl: ["be","cause"], st: 1, ar: "لأن" },
  { en: "enough", ipa: "/ɪˈnʌf/", syl: ["e","nough"], st: 1, ar: "كفاية" },
  { en: "thought", ipa: "/θɔːt/", syl: ["thought"], st: 0, ar: "فكرة" },
  { en: "through", ipa: "/θruː/", syl: ["through"], st: 0, ar: "من خلال" },
  { en: "world", ipa: "/wɜːrld/", syl: ["world"], st: 0, ar: "عالم" },
  { en: "girl", ipa: "/ɡɜːrl/", syl: ["girl"], st: 0, ar: "بنت" },
  { en: "work", ipa: "/wɜːrk/", syl: ["work"], st: 0, ar: "شغل" },
  { en: "learn", ipa: "/lɜːrn/", syl: ["learn"], st: 0, ar: "يتعلّم" },
  { en: "listen", ipa: "/ˈlɪsən/", syl: ["lis","ten"], st: 0, ar: "يسمع" },
  { en: "speak", ipa: "/spiːk/", syl: ["speak"], st: 0, ar: "يتكلم" },
  { en: "language", ipa: "/ˈlæŋɡwɪdʒ/", syl: ["lan","guage"], st: 0, ar: "لغة" },
  { en: "vegetable", ipa: "/ˈvedʒtəbəl/", syl: ["veg","e","ta","ble"], st: 0, ar: "خضار" },
  { en: "chocolate", ipa: "/ˈtʃɑːklət/", syl: ["choc","o","late"], st: 0, ar: "شوكولاتة" },
  { en: "favorite", ipa: "/ˈfeɪvərɪt/", syl: ["fa","vor","ite"], st: 0, ar: "مفضّل" },
  { en: "restaurant", ipa: "/ˈrestərɑːnt/", syl: ["res","tau","rant"], st: 0, ar: "مطعم" },
  { en: "airport", ipa: "/ˈerpɔːrt/", syl: ["air","port"], st: 0, ar: "مطار" },
  { en: "ticket", ipa: "/ˈtɪkɪt/", syl: ["tick","et"], st: 0, ar: "تذكرة" },
  { en: "luggage", ipa: "/ˈlʌɡɪdʒ/", syl: ["lug","gage"], st: 0, ar: "شنطة سفر" },
  { en: "passport", ipa: "/ˈpæspɔːrt/", syl: ["pass","port"], st: 0, ar: "جواز سفر" },
  { en: "weather", ipa: "/ˈweðər/", syl: ["weath","er"], st: 0, ar: "جو" },
  { en: "busy", ipa: "/ˈbɪzi/", syl: ["bus","y"], st: 0, ar: "مشغول" },
  { en: "tired", ipa: "/ˈtaɪərd/", syl: ["tired"], st: 0, ar: "تعبان" },
  { en: "hungry", ipa: "/ˈhʌŋɡri/", syl: ["hun","gry"], st: 0, ar: "جعان" },
  { en: "early", ipa: "/ˈɜːrli/", syl: ["ear","ly"], st: 0, ar: "بدري" },
  { en: "late", ipa: "/leɪt/", syl: ["late"], st: 0, ar: "متأخر" }
];

/* تصنيف المواد الدراسية */
const SUBJ_LABELS = {
  anatomy: "أناتومي",
  physiology: "فسيولوجي",
  pathology: "باثولوجي",
  pharma: "فارما",
  micro: "ميكروبيولوجي",
  everyday: "إنجليزي يومي"
};

const ANATOMY_WORDS = new Set(["anatomy","tissue","organ","membrane","ligament","tendon","skeleton","artery","vein","joint","ventricle","trachea","larynx","thorax","alveoli","kidney","bladder","urethra","liver","lung","tongue","skin","muscle","nerve","cell","stomach","spleen","prostate","pupil","uterus","cortex","gland","gallbladder","bone","muscle"]);
const PHARMA_WORDS = new Set(["vaccine","antibiotic","prescription","dose","chemotherapy","insulin","pharmacy","dialysis","anesthesia","drug","tablet","injection"]);
const MICRO_WORDS = new Set(["virus","bacteria","streptococcus","sepsis","infection","tuberculosis","fungal","zoster","vaccine","antibiotic"]);

function subjOf(w) {
  const e = w.en;
  if (w.subj) return w.subj;
  if (PHARMA_WORDS.has(e)) return "pharma";
  if (MICRO_WORDS.has(e)) return "micro";
  if (ANATOMY_WORDS.has(e)) return "anatomy";
  if (/(itis|osis|emia|ectomy|otomy|oma|pathy|plasia|trophy|malignant|benign|metastasis|tumor|cancer|syndrome|symptom|fracture|ulcer|edema|inflammation|disease|diabetes|asthma|cirrhosis|paralysis|dementia|epilepsy|migraine|stroke|seizure|obesity|anemia|leukemia|atherosclerosis|hypertension|hypotension|tachycardia|bradycardia|arrhythmia|ischemia|angina|embolism|aneurysm|apnea|dyspnea|hypoxia|jaundice|diarrhea|constipation|nausea|pneumonia|bronchitis|tuberculosis|scoliosis|psoriasis|eczema|dermatitis|glaucoma)/i.test(e)) return "pathology";
  return "physiology";
}
