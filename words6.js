/* دفعة كلمات لتوازن الأنظمة: كبد، غدد، مخ، جلد، كلى، قلب، رئة، عظام، هضم */
const WORDS6 = [
  /* الكبد والمرارة */
  { en: "hepatitis", ipa: "/ˌhepəˈtaɪtɪs/", syl: ["hep","a","ti","tis"], st: 2, ar: "التهاب الكبد", subj: "pathology" },
  { en: "hepatic", ipa: "/hɪˈpætɪk/", syl: ["he","pat","ic"], st: 1, ar: "كبدي", subj: "anatomy" },
  { en: "hepatology", ipa: "/ˌhepəˈtɑːlədʒi/", syl: ["hep","a","tol","o","gy"], st: 2, ar: "طب الكبد", subj: "anatomy" },
  { en: "cirrhosis", ipa: "/səˈroʊsɪs/", syl: ["cir","rho","sis"], st: 1, ar: "تليّف الكبد", subj: "pathology" },
  { en: "biliary", ipa: "/ˈbɪlieri/", syl: ["bil","i","ar","y"], st: 0, ar: "صفراوي", subj: "anatomy" },
  { en: "cholecystitis", ipa: "/ˌkoʊləsɪˈstaɪtɪs/", syl: ["cho","le","cys","ti","tis"], st: 3, ar: "التهاب المرارة", subj: "pathology" },
  { en: "cholelithiasis", ipa: "/ˌkoʊləlɪˈθaɪəsɪs/", syl: ["cho","le","li","thi","a","sis"], st: 3, ar: "حصوات المرارة", subj: "pathology" },
  { en: "cholangitis", ipa: "/ˌkoʊlænˈdʒaɪtɪs/", syl: ["cho","lan","gi","tis"], st: 2, ar: "التهاب القنوات الصفراوية", subj: "pathology" },
  { en: "steatosis", ipa: "/ˌstiːəˈtoʊsɪs/", syl: ["ste","a","to","sis"], st: 2, ar: "تدهّن الكبد", subj: "pathology" },
  { en: "bilirubin", ipa: "/ˌbɪlɪˈruːbɪn/", syl: ["bil","i","ru","bin"], st: 2, ar: "البيليروبين", subj: "physiology" },
  { en: "splenomegaly", ipa: "/ˌspliːnoʊˈmeɡəli/", syl: ["sple","no","meg","a","ly"], st: 2, ar: "تضخّم الطحال", subj: "pathology" },
  { en: "transaminase", ipa: "/trænzˈæmɪneɪs/", syl: ["trans","am","i","nase"], st: 1, ar: "إنزيمات الكبد", subj: "physiology" },
  { en: "glycogen", ipa: "/ˈɡlaɪkədʒən/", syl: ["gly","co","gen"], st: 0, ar: "الجليكوجين (سكر مخزّن)", subj: "physiology" },
  { en: "lobule", ipa: "/ˈlɑːbjuːl/", syl: ["lob","ule"], st: 0, ar: "فصيص", subj: "anatomy" },

  /* الغدد والهرمونات */
  { en: "thyroxine", ipa: "/θaɪˈrɑːksiːn/", syl: ["thy","rox","ine"], st: 1, ar: "هرمون الغدة الدرقية", subj: "physiology" },
  { en: "hypothyroid", ipa: "/ˌhaɪpoʊˈθaɪrɔɪd/", syl: ["hy","po","thy","roid"], st: 2, ar: "قصور الغدة الدرقية", subj: "pathology" },
  { en: "hyperthyroid", ipa: "/ˌhaɪpərˈθaɪrɔɪd/", syl: ["hy","per","thy","roid"], st: 2, ar: "فرط نشاط الغدة الدرقية", subj: "pathology" },
  { en: "goiter", ipa: "/ˈɡɔɪtər/", syl: ["goi","ter"], st: 0, ar: "تضخّم الغدة الدرقية", subj: "pathology" },
  { en: "aldosterone", ipa: "/ælˈdɑːstəroʊn/", syl: ["al","dos","ter","one"], st: 1, ar: "الألدوستيرون", subj: "physiology" },
  { en: "progesterone", ipa: "/proʊˈdʒestəroʊn/", syl: ["pro","ges","ter","one"], st: 1, ar: "البروجسترون", subj: "physiology" },
  { en: "prolactin", ipa: "/proʊˈlæktɪn/", syl: ["pro","lac","tin"], st: 1, ar: "البرولاكتين", subj: "physiology" },
  { en: "oxytocin", ipa: "/ˌɑːksiˈtoʊsɪn/", syl: ["ox","y","to","cin"], st: 2, ar: "الأوكسيتوسين", subj: "physiology" },
  { en: "melatonin", ipa: "/ˌmeləˈtoʊnɪn/", syl: ["mel","a","to","nin"], st: 2, ar: "الميلاتونين", subj: "physiology" },
  { en: "glucagon", ipa: "/ˈɡluːkəɡɑːn/", syl: ["glu","ca","gon"], st: 0, ar: "الجلوكاجون", subj: "physiology" },
  { en: "endocrine", ipa: "/ˈendəkrɪn/", syl: ["en","do","crine"], st: 0, ar: "الغدد الصماء", subj: "anatomy" },
  { en: "parathyroid", ipa: "/ˌpærəˈθaɪrɔɪd/", syl: ["par","a","thy","roid"], st: 2, ar: "الغدد جار الدرقية", subj: "anatomy" },
  { en: "hypoglycemia", ipa: "/ˌhaɪpoʊɡlaɪˈsiːmiə/", syl: ["hy","po","gly","ce","mi","a"], st: 3, ar: "نقص سكر الدم", subj: "pathology" },
  { en: "hyperglycemia", ipa: "/ˌhaɪpərɡlaɪˈsiːmiə/", syl: ["hy","per","gly","ce","mi","a"], st: 3, ar: "ارتفاع سكر الدم", subj: "pathology" },
  { en: "hypogonadism", ipa: "/ˌhaɪpoʊˈɡoʊnædɪzəm/", syl: ["hy","po","go","nad","ism"], st: 2, ar: "قصور الغدد التناسلية", subj: "pathology" },

  /* المخ والأعصاب */
  { en: "hippocampus", ipa: "/ˌhɪpəˈkæmpəs/", syl: ["hip","po","cam","pus"], st: 2, ar: "قرن آمون (الذاكرة)", subj: "anatomy" },
  { en: "thalamus", ipa: "/ˈθæləməs/", syl: ["thal","a","mus"], st: 0, ar: "المهاد", subj: "anatomy" },
  { en: "dopamine", ipa: "/ˈdoʊpəmiːn/", syl: ["do","pa","mine"], st: 0, ar: "الدوبامين", subj: "physiology" },
  { en: "serotonin", ipa: "/ˌserəˈtoʊnɪn/", syl: ["ser","o","to","nin"], st: 2, ar: "السيروتونين", subj: "physiology" },
  { en: "neuropathy", ipa: "/nʊˈrɑːpəθi/", syl: ["neu","rop","a","thy"], st: 1, ar: "اعتلال الأعصاب", subj: "pathology" },
  { en: "concussion", ipa: "/kənˈkʌʃən/", syl: ["con","cus","sion"], st: 1, ar: "ارتجاج المخ", subj: "pathology" },
  { en: "intracranial", ipa: "/ˌɪntrəˈkreɪniəl/", syl: ["in","tra","cra","ni","al"], st: 3, ar: "داخل الجمجمة", subj: "anatomy" },
  { en: "cerebellum", ipa: "/ˌserəˈbeləm/", syl: ["cer","e","bel","lum"], st: 2, ar: "المخيخ", subj: "anatomy" },
  { en: "encephalitis", ipa: "/enˌsefəˈlaɪtɪs/", syl: ["en","ceph","a","li","tis"], st: 3, ar: "التهاب المخ", subj: "pathology" },

  /* الجلد */
  { en: "erythema", ipa: "/ˌerɪˈθiːmə/", syl: ["er","y","the","ma"], st: 2, ar: "احمرار الجلد", subj: "pathology" },
  { en: "urticaria", ipa: "/ˌɜːrtɪˈkeriə/", syl: ["ur","ti","car","i","a"], st: 2, ar: "الأرتيكاريا (شرى)", subj: "pathology" },
  { en: "melanoma", ipa: "/ˌmeləˈnoʊmə/", syl: ["mel","a","no","ma"], st: 2, ar: "الورم الميلانيني", subj: "pathology" },
  { en: "cellulitis", ipa: "/ˌseljuˈlaɪtɪs/", syl: ["cel","lu","li","tis"], st: 2, ar: "التهاب النسيج الخلوي", subj: "pathology" },
  { en: "debridement", ipa: "/dɪˈbriːdmənt/", syl: ["de","bride","ment"], st: 1, ar: "تنظيف الجرح", subj: "pathology" },

  /* الكلى */
  { en: "glomerulus", ipa: "/ɡloʊˈmerjələs/", syl: ["glo","mer","u","lus"], st: 1, ar: "الكبيبة", subj: "anatomy" },
  { en: "creatinine", ipa: "/kriˈætɪniːn/", syl: ["cre","at","i","nine"], st: 1, ar: "الكرياتينين", subj: "physiology" },
  { en: "nephropathy", ipa: "/nəˈfrɑːpəθi/", syl: ["ne","phrop","a","thy"], st: 1, ar: "اعتلال الكلى", subj: "pathology" },
  { en: "pyelonephritis", ipa: "/ˌpaɪəloʊnəˈfraɪtɪs/", syl: ["py","e","lo","ne","phri","tis"], st: 4, ar: "التهاب حوض الكلى", subj: "pathology" },
  { en: "oliguria", ipa: "/ˌɑːlɪˈɡjʊriə/", syl: ["ol","i","gu","ri","a"], st: 2, ar: "قلة البول", subj: "pathology" },
  { en: "uremia", ipa: "/jʊˈriːmiə/", syl: ["u","re","mi","a"], st: 1, ar: "اليوريميا (بولينا)", subj: "pathology" },

  /* القلب */
  { en: "pericardium", ipa: "/ˌperɪˈkɑːrdiəm/", syl: ["per","i","car","di","um"], st: 2, ar: "غلاف القلب", subj: "anatomy" },
  { en: "myocardial", ipa: "/ˌmaɪəˈkɑːrdiəl/", syl: ["my","o","car","di","al"], st: 2, ar: "عضلة القلب", subj: "anatomy" },
  { en: "systole", ipa: "/ˈsɪstəli/", syl: ["sys","to","le"], st: 0, ar: "الانقباض", subj: "physiology" },
  { en: "diastole", ipa: "/daɪˈæstəli/", syl: ["di","as","to","le"], st: 1, ar: "الانبساط", subj: "physiology" },

  /* الرئة */
  { en: "spirometry", ipa: "/spaɪˈrɑːmətri/", syl: ["spi","rom","e","try"], st: 1, ar: "قياس وظائف التنفس", subj: "physiology" },
  { en: "bronchodilator", ipa: "/ˌbrɑːŋkoʊˈdaɪleɪtər/", syl: ["bron","cho","di","la","tor"], st: 2, ar: "موسّع الشعب", subj: "pharma" },
  { en: "pneumothorax", ipa: "/ˌnuːmoʊˈθɔːræks/", syl: ["pneu","mo","tho","rax"], st: 2, ar: "استرواح الصدر", subj: "pathology" },
  { en: "hypoxemia", ipa: "/ˌhaɪpɑːkˈsiːmiə/", syl: ["hy","pox","e","mi","a"], st: 2, ar: "نقص الأكسجين في الدم", subj: "pathology" },

  /* الهضم */
  { en: "colonoscopy", ipa: "/ˌkoʊləˈnɑːskəpi/", syl: ["co","lo","nos","co","py"], st: 2, ar: "منظار القولون", subj: "pathology" },
  { en: "gastroscopy", ipa: "/ɡæˈstrɑːskəpi/", syl: ["gas","tros","co","py"], st: 1, ar: "منظار المعدة", subj: "pathology" },
  { en: "diverticulitis", ipa: "/ˌdaɪvərtɪkjəˈlaɪtɪs/", syl: ["di","ver","tic","u","li","tis"], st: 4, ar: "التهاب الرتوج", subj: "pathology" },

  /* العظام */
  { en: "osteoporosis", ipa: "/ˌɑːstioʊpəˈroʊsɪs/", syl: ["os","te","o","po","ro","sis"], st: 3, ar: "هشاشة العظام", subj: "pathology" },
  { en: "osteoarthritis", ipa: "/ˌɑːstioʊɑːrˈθraɪtɪs/", syl: ["os","te","o","ar","thri","tis"], st: 4, ar: "خشونة المفاصل", subj: "pathology" },
  { en: "rheumatoid", ipa: "/ˈruːmətɔɪd/", syl: ["rheu","ma","toid"], st: 0, ar: "روماتويدي", subj: "pathology" }
];
WORDS.push(...WORDS6.filter(w => !WORDS.some(x => x.en === w.en)));
