const WORDS13 = [
  { en: "maceration", ipa: "/ˌmæsəˈreɪʃən/", syl: ["mac","er","a","tion"], st: 3, ar: "تليّن الجلد", ex: "الجلد بينعم ويتشقّق من الرطوبة المستمرة.", subj: "pathology" },
  { en: "hyperkeratosis", ipa: "/ˌhaɪpərkerəˈtoʊsɪs/", syl: ["hy","per","ker","a","to","sis"], st: 4, ar: "فرط التقرّن", ex: "الطبقة القرنية بتتخن وبتبقى خشنة.", subj: "pathology" },
  { en: "onychomycosis", ipa: "/ˌɑːnɪkoʊmaɪˈkoʊsɪs/", syl: ["on","y","cho","my","co","sis"], st: 4, ar: "فطريات الأظافر", ex: "فطريات في الظفر بتخليه يتقصف ويتغير لونه.", subj: "micro" },
  { en: "paronychia", ipa: "/ˌpærəˈnɪkiə/", syl: ["par","o","nych","ia"], st: 2, ar: "التهاب حوالين الظفر", ex: "عدوى في الجلد حوالين الظفر، بتحمرّ وتوجع.", subj: "pathology" },
  { en: "lipoma", ipa: "/lɪˈpoʊmə/", syl: ["li","po","ma"], st: 1, ar: "ورم شحمي", ex: "كتلة دهنية حميدة تحت الجلد، بتبقى طرية ومتحركة.", subj: "pathology" },
  { en: "cyst", ipa: "/sɪst/", syl: ["cyst"], st: 0, ar: "كيس", ex: "تجويف مقفول فيه سائل.", subj: "pathology" },
  { en: "hepatobiliary", ipa: "/ˌhepətoʊˈbɪlieri/", syl: ["hep","a","to","bil","i","ar","y"], st: 3, ar: "كبدي صفراوي", ex: "متعلق بالكبد والقنوات الصفراوية مع بعض.", subj: "anatomy" },
  { en: "choledocholithiasis", ipa: "/kəˌledəkoʊlɪˈθaɪəsɪs/", syl: ["cho","led","o","cho","li","thi","a","sis"], st: 4, ar: "حصوة القناة الصفراوية", ex: "حصوة واقفة في القناة الصفراوية بتسبب صفار وألم.", subj: "pathology" },
  { en: "hyperbilirubinemia", ipa: "/ˌhaɪpərˌbɪlɪruːbɪˈniːmiə/", syl: ["hy","per","bil","i","ru","bi","ne","mia"], st: 5, ar: "ارتفاع البيليروبين", ex: "البيليروبين عالي في الدم، وده اللي بيعمل الصفار.", subj: "pathology" },
  { en: "hemangioma", ipa: "/hɪˌmændʒiˈoʊmə/", syl: ["he","man","gi","o","ma"], st: 3, ar: "ورم وعائي دموي", ex: "تجمع أوعية دموية على الجلد أو في الكبد.", subj: "pathology" },
  { en: "portosystemic", ipa: "/ˌpɔːrtoʊsɪsˈtemɪk/", syl: ["por","to","sys","tem","ic"], st: 4, ar: "بابي جهازي", ex: "وصف لتحويل الدم بين الوريد البابي والدورة الجهازية.", subj: "anatomy" },
  { en: "decompensation", ipa: "/ˌdiːkɑːmpənˈseɪʃən/", syl: ["de","com","pen","sa","tion"], st: 4, ar: "فشل التعويض", ex: "العضو كان متحمل وبعدين وقف عن التعويض.", subj: "pathology" }
];
WORDS.push(...WORDS13.filter(w => !WORDS.some(x => x.en === w.en)));
