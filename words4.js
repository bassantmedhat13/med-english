/* دفعة رابعة: أدوات وأعراض ومصطلحات أكاديمية */
const WORDS4 = [
  { en: "syringe", ipa: "/səˈrɪndʒ/", syl: ["sy","ringe"], st: 1, ar: "سرنجة", subj: "pharma" },
  { en: "scalpel", ipa: "/ˈskælpəl/", syl: ["scal","pel"], st: 0, ar: "مشرط", subj: "pharma" },
  { en: "forceps", ipa: "/ˈfɔːrseps/", syl: ["for","ceps"], st: 0, ar: "ملقط جراحي", subj: "pharma" },
  { en: "gauze", ipa: "/ɡɔːz/", syl: ["gauze"], st: 0, ar: "شاش", subj: "pharma" },
  { en: "bandage", ipa: "/ˈbændɪdʒ/", syl: ["ban","dage"], st: 0, ar: "ضمادة", subj: "pharma" },
  { en: "tourniquet", ipa: "/ˈtʊrnɪkɪt/", syl: ["tour","ni","quet"], st: 0, ar: "رباط ضاغط", subj: "pharma" },
  { en: "sedation", ipa: "/səˈdeɪʃən/", syl: ["se","da","tion"], st: 1, ar: "تهدئة", subj: "pharma" },
  { en: "intubation", ipa: "/ˌɪntuˈbeɪʃən/", syl: ["in","tu","ba","tion"], st: 2, ar: "تنبيب", subj: "pharma" },
  { en: "ventilator", ipa: "/ˈventɪleɪtər/", syl: ["ven","ti","la","tor"], st: 0, ar: "جهاز تنفس صناعي", subj: "pharma" },
  { en: "cannula", ipa: "/ˈkænjələ/", syl: ["can","nu","la"], st: 0, ar: "كانيولا", subj: "pharma" },
  { en: "differential", ipa: "/ˌdɪfəˈrenʃəl/", syl: ["dif","fer","en","tial"], st: 2, ar: "تشخيص تفريقي", subj: "pathology" },
  { en: "etiology", ipa: "/ˌiːtiˈɑːlədʒi/", syl: ["e","ti","ol","o","gy"], st: 2, ar: "سبب المرض", subj: "pathology" },
  { en: "pathology", ipa: "/pəˈθɑːlədʒi/", syl: ["pa","thol","o","gy"], st: 1, ar: "علم الأمراض", subj: "pathology" },
  { en: "histology", ipa: "/hɪˈstɑːlədʒi/", syl: ["his","tol","o","gy"], st: 1, ar: "علم الأنسجة", subj: "anatomy" },
  { en: "pharmacology", ipa: "/ˌfɑːrməˈkɑːlədʒi/", syl: ["phar","ma","col","o","gy"], st: 3, ar: "علم الأدوية", subj: "pharma" },
  { en: "microbiology", ipa: "/ˌmaɪkroʊbaɪˈɑːlədʒi/", syl: ["mi","cro","bi","ol","o","gy"], st: 4, ar: "الأحياء الدقيقة", subj: "micro" },
  { en: "immunity", ipa: "/ɪˈmjuːnəti/", syl: ["im","mu","ni","ty"], st: 1, ar: "مناعة", subj: "physiology" },
  { en: "antibody", ipa: "/ˈæntɪbɑːdi/", syl: ["an","ti","bod","y"], st: 0, ar: "جسم مضاد", subj: "physiology" },
  { en: "antigen", ipa: "/ˈæntɪdʒən/", syl: ["an","ti","gen"], st: 0, ar: "مولّد ضد", subj: "physiology" },
  { en: "fatigue", ipa: "/fəˈtiːɡ/", syl: ["fa","tigue"], st: 1, ar: "إجهاد", subj: "pathology" },
  { en: "insomnia", ipa: "/ɪnˈsɑːmniə/", syl: ["in","som","ni","a"], st: 1, ar: "أرق", subj: "pathology" },
  { en: "palpitations", ipa: "/ˌpælpɪˈteɪʃənz/", syl: ["pal","pi","ta","tions"], st: 3, ar: "خفقان القلب", subj: "pathology" },
  { en: "syncope", ipa: "/ˈsɪŋkəpi/", syl: ["syn","co","pe"], st: 0, ar: "إغماء", subj: "pathology" },
  { en: "vertigo", ipa: "/ˈvɜːrtɪɡoʊ/", syl: ["ver","ti","go"], st: 0, ar: "دوار", subj: "pathology" },
  { en: "dehydration", ipa: "/ˌdiːhaɪˈdreɪʃən/", syl: ["de","hy","dra","tion"], st: 3, ar: "جفاف", subj: "pathology" },
  { en: "dislocation", ipa: "/ˌdɪsloʊˈkeɪʃən/", syl: ["dis","lo","ca","tion"], st: 3, ar: "خلع", subj: "pathology" },
  { en: "contusion", ipa: "/kənˈtuːʒən/", syl: ["con","tu","sion"], st: 1, ar: "كدمة", subj: "pathology" },
  { en: "laceration", ipa: "/ˌlæsəˈreɪʃən/", syl: ["lac","er","a","tion"], st: 3, ar: "جرح متهتّك", subj: "pathology" },
  { en: "abrasion", ipa: "/əˈbreɪʒən/", syl: ["a","bra","sion"], st: 1, ar: "سحجة", subj: "pathology" },
  { en: "blister", ipa: "/ˈblɪstər/", syl: ["blis","ter"], st: 0, ar: "فقاعة جلدية", subj: "skin" },
  { en: "rash", ipa: "/ræʃ/", syl: ["rash"], st: 0, ar: "طفح جلدي", subj: "skin" },
  { en: "itching", ipa: "/ˈɪtʃɪŋ/", syl: ["itch","ing"], st: 0, ar: "حكة", subj: "skin" },
  { en: "palliative", ipa: "/ˈpæliətɪv/", syl: ["pal","li","a","tive"], st: 0, ar: "علاج تلطيفي", subj: "pharma" },
  { en: "placebo", ipa: "/pləˈsiːboʊ/", syl: ["pla","ce","bo"], st: 1, ar: "دواء وهمي", subj: "pharma" },
  { en: "contraindication", ipa: "/ˌkɑːntrəɪndɪˈkeɪʃən/", syl: ["con","tra","in","di","ca","tion"], st: 5, ar: "ممنوعات الاستخدام", subj: "pharma" },
  { en: "comorbidity", ipa: "/ˌkoʊmɔːrˈbɪdəti/", syl: ["co","mor","bid","i","ty"], st: 2, ar: "مرض مصاحب", subj: "pathology" }
];

WORDS.push(...WORDS4.filter(w => !WORDS.some(x => x.en === w.en)));

VIDEOS.push(
  { group: "الحروف الساكتة", id: "RRXJnRIQX9g", title: "English Pronunciation Lesson (Silent Letters)", channel: "POC English", note: "شرح الحروف اللي بتتكتب ومش بتتنطق، مع أمثلة كتير." },
  { group: "الكلام المتصل", id: "nR2WLQsBB64", title: "Catenation | Consonant + Vowel Linking in English | Connected Speech", channel: "Pronunciation with Emma", note: "إزاي الساكن في آخر الكلمة بيلزق في المتحرك اللي بعده: turn it off." },
  { group: "التنغيم", id: "zNKvZ6wW9hc", title: "Intonation in Questions - English Pronunciation", channel: "Extra English Practice", note: "نغمة السؤال: إمتى الصوت يطلع لفوق وإمتى ينزل." }
);
