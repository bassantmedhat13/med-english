/* قاموس الصور: أجزاء قابلة للضغط على كل رسمة */
const HOTSPOTS = {
  heart: [
    { k: "atrium", x: 23, y: 24, en: "atrium", ipa: "/ˈeɪtriəm/", syl: ["a","tri","um"], st: 0, ar: "الأذين" },
    { k: "ventricle", x: 23, y: 40, en: "ventricle", ipa: "/ˈventrɪkəl/", syl: ["ven","tri","cle"], st: 0, ar: "البطين" },
    { k: "valve", x: 32, y: 31, en: "valve", ipa: "/vælv/", syl: ["valve"], st: 0, ar: "الصمام" },
    { k: "aorta", x: 33, y: 11, en: "aorta", ipa: "/eɪˈɔːrtə/", syl: ["a","or","ta"], st: 1, ar: "الأورطي (الشريان الأكبر)" },
    { k: "artery", x: 46, y: 13, en: "artery", ipa: "/ˈɑːrtəri/", syl: ["ar","ter","y"], st: 0, ar: "شريان" }
  ],
  lungs: [
    { k: "trachea", x: 32, y: 13, en: "trachea", ipa: "/ˈtreɪkiə/", syl: ["tra","che","a"], st: 0, ar: "القصبة الهوائية" },
    { k: "bronchus", x: 24, y: 28, en: "bronchus", ipa: "/ˈbrɑːŋkəs/", syl: ["bron","chus"], st: 0, ar: "شعبة هوائية" },
    { k: "lung", x: 18, y: 44, en: "lung", ipa: "/lʌŋ/", syl: ["lung"], st: 0, ar: "رئة" },
    { k: "alveoli", x: 46, y: 44, en: "alveoli", ipa: "/ælˈviːəlaɪ/", syl: ["al","ve","o","li"], st: 1, ar: "الحويصلات الهوائية" },
    { k: "diaphragm", x: 32, y: 57, en: "diaphragm", ipa: "/ˈdaɪəfræm/", syl: ["di","a","phragm"], st: 0, ar: "الحجاب الحاجز" }
  ],
  stomach: [
    { k: "esophagus", x: 28, y: 12, en: "esophagus", ipa: "/ɪˈsɑːfəɡəs/", syl: ["e","soph","a","gus"], st: 1, ar: "المريء" },
    { k: "stomach", x: 28, y: 34, en: "stomach", ipa: "/ˈstʌmək/", syl: ["stom","ach"], st: 0, ar: "المعدة" },
    { k: "duodenum", x: 42, y: 44, en: "duodenum", ipa: "/ˌduːəˈdiːnəm/", syl: ["du","o","de","num"], st: 2, ar: "الاثنا عشر" },
    { k: "colon", x: 18, y: 48, en: "colon", ipa: "/ˈkoʊlən/", syl: ["co","lon"], st: 0, ar: "القولون" },
    { k: "pancreas", x: 46, y: 30, en: "pancreas", ipa: "/ˈpæŋkriəs/", syl: ["pan","cre","as"], st: 0, ar: "البنكرياس" }
  ],
  liver: [
    { k: "liver", x: 30, y: 30, en: "liver", ipa: "/ˈlɪvər/", syl: ["liv","er"], st: 0, ar: "الكبد" },
    { k: "gallbladder", x: 46, y: 34, en: "gallbladder", ipa: "/ˈɡɔːlblædər/", syl: ["gall","blad","der"], st: 0, ar: "المرارة" },
    { k: "bile duct", x: 40, y: 44, en: "bile duct", ipa: "/baɪl dʌkt/", syl: ["bile","duct"], st: 0, ar: "القناة الصفراوية" },
    { k: "portal vein", x: 18, y: 40, en: "portal vein", ipa: "/ˈpɔːrtəl veɪn/", syl: ["por","tal","vein"], st: 0, ar: "الوريد البابي" }
  ],
  kidney: [
    { k: "kidney", x: 22, y: 30, en: "kidney", ipa: "/ˈkɪdni/", syl: ["kid","ney"], st: 0, ar: "الكلية" },
    { k: "ureter", x: 43, y: 45, en: "ureter", ipa: "/ˈjʊrɪtər/", syl: ["u","re","ter"], st: 0, ar: "الحالب" },
    { k: "bladder", x: 43, y: 53, en: "bladder", ipa: "/ˈblædər/", syl: ["blad","der"], st: 0, ar: "المثانة" },
    { k: "urethra", x: 43, y: 60, en: "urethra", ipa: "/jʊˈriːθrə/", syl: ["u","re","thra"], st: 1, ar: "الإحليل" }
  ],
  brain: [
    { k: "cerebrum", x: 32, y: 22, en: "cerebrum", ipa: "/səˈriːbrəm/", syl: ["cer","e","brum"], st: 1, ar: "المخ الكبير" },
    { k: "cerebellum", x: 22, y: 42, en: "cerebellum", ipa: "/ˌserəˈbeləm/", syl: ["cer","e","bel","lum"], st: 2, ar: "المخيخ" },
    { k: "brainstem", x: 34, y: 46, en: "brainstem", ipa: "/ˈbreɪnstem/", syl: ["brain","stem"], st: 0, ar: "جذع المخ" },
    { k: "spinal cord", x: 40, y: 58, en: "spinal cord", ipa: "/ˈspaɪnəl kɔːrd/", syl: ["spi","nal","cord"], st: 0, ar: "الحبل الشوكي" }
  ],
  bone: [
    { k: "skull", x: 50, y: 18, en: "skull", ipa: "/skʌl/", syl: ["skull"], st: 0, ar: "الجمجمة" },
    { k: "rib", x: 34, y: 26, en: "rib", ipa: "/rɪb/", syl: ["rib"], st: 0, ar: "ضلع" },
    { k: "spine", x: 40, y: 34, en: "spine", ipa: "/spaɪn/", syl: ["spine"], st: 0, ar: "العمود الفقري" },
    { k: "pelvis", x: 28, y: 44, en: "pelvis", ipa: "/ˈpelvɪs/", syl: ["pel","vis"], st: 0, ar: "الحوض" },
    { k: "femur", x: 20, y: 54, en: "femur", ipa: "/ˈfiːmər/", syl: ["fe","mur"], st: 0, ar: "عظمة الفخذ" }
  ],
  skin: [
    { k: "epidermis", x: 20, y: 26, en: "epidermis", ipa: "/ˌepɪˈdɜːrmɪs/", syl: ["ep","i","der","mis"], st: 2, ar: "البشرة (الطبقة السطحية)" },
    { k: "dermis", x: 40, y: 34, en: "dermis", ipa: "/ˈdɜːrmɪs/", syl: ["der","mis"], st: 0, ar: "الأدمة" },
    { k: "hair follicle", x: 52, y: 22, en: "hair follicle", ipa: "/her ˈfɑːlɪkəl/", syl: ["hair","fol","li","cle"], st: 1, ar: "جريب الشعرة" },
    { k: "sweat gland", x: 30, y: 42, en: "sweat gland", ipa: "/swet ɡlænd/", syl: ["sweat","gland"], st: 0, ar: "غدة عرقية" }
  ],
  gland: [
    { k: "thyroid", x: 32, y: 20, en: "thyroid", ipa: "/ˈθaɪrɔɪd/", syl: ["thy","roid"], st: 0, ar: "الغدة الدرقية" },
    { k: "adrenal gland", x: 20, y: 42, en: "adrenal gland", ipa: "/əˈdriːnəl ɡlænd/", syl: ["a","dre","nal","gland"], st: 1, ar: "الغدة الكظرية" },
    { k: "pancreas", x: 44, y: 42, en: "pancreas", ipa: "/ˈpæŋkriəs/", syl: ["pan","cre","as"], st: 0, ar: "البنكرياس" },
    { k: "pituitary", x: 32, y: 32, en: "pituitary", ipa: "/pɪˈtuːɪteri/", syl: ["pi","tu","i","tar","y"], st: 1, ar: "الغدة النخامية" }
  ]
};
