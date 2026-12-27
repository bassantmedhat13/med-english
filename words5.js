const WORDS5 = [
  { en: "hepatomegaly", ipa: "/ˌhepətoʊˈmeɡəli/", syl: ["hep","a","to","meg","a","ly"], st: 3, ar: "تضخّم الكبد", subj: "pathology" },
  { en: "hepatocyte", ipa: "/ˈhepətoʊsaɪt/", syl: ["hep","a","to","cyte"], st: 0, ar: "خلية كبدية", subj: "anatomy" },
  { en: "cholestasis", ipa: "/ˌkoʊləˈsteɪsɪs/", syl: ["cho","le","sta","sis"], st: 2, ar: "احتباس الصفراء", subj: "pathology" },
  { en: "ascites", ipa: "/əˈsaɪtiːz/", syl: ["as","ci","tes"], st: 1, ar: "استسقاء (سائل في البطن)", subj: "pathology" },
  { en: "adrenal", ipa: "/əˈdriːnəl/", syl: ["a","dre","nal"], st: 1, ar: "كظري (فوق الكلية)", subj: "anatomy" },
  { en: "pituitary", ipa: "/pɪˈtuːɪteri/", syl: ["pi","tu","i","tar","y"], st: 1, ar: "الغدة النخامية", subj: "anatomy" },
  { en: "hypothalamus", ipa: "/ˌhaɪpəˈθæləməs/", syl: ["hy","po","thal","a","mus"], st: 2, ar: "تحت المهاد", subj: "anatomy" },
  { en: "cortisol", ipa: "/ˈkɔːrtɪsɔːl/", syl: ["cor","ti","sol"], st: 0, ar: "الكورتيزول", subj: "physiology" },
  { en: "testosterone", ipa: "/teˈstɑːstəroʊn/", syl: ["tes","tos","ter","one"], st: 1, ar: "التستوستيرون", subj: "physiology" },
  { en: "estrogen", ipa: "/ˈestrədʒən/", syl: ["es","tro","gen"], st: 0, ar: "الإستروجين", subj: "physiology" }
];
WORDS.push(...WORDS5.filter(w => !WORDS.some(x => x.en === w.en)));
