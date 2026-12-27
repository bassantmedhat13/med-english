/* دفعة تالتة */
const WORDS3 = [
  { en: "clavicle", ipa: "/ˈklævɪkəl/", syl: ["clav","i","cle"], st: 0, ar: "عظمة الترقوة", subj: "anatomy" },
  { en: "scapula", ipa: "/ˈskæpjələ/", syl: ["scap","u","la"], st: 0, ar: "لوح الكتف", subj: "anatomy" },
  { en: "humerus", ipa: "/ˈhjuːmərəs/", syl: ["hu","mer","us"], st: 0, ar: "عظمة العضد", subj: "anatomy" },
  { en: "femur", ipa: "/ˈfiːmər/", syl: ["fe","mur"], st: 0, ar: "عظمة الفخذ", subj: "anatomy" },
  { en: "tibia", ipa: "/ˈtɪbiə/", syl: ["tib","i","a"], st: 0, ar: "عظمة القصبة", subj: "anatomy" },
  { en: "fibula", ipa: "/ˈfɪbjələ/", syl: ["fib","u","la"], st: 0, ar: "عظمة الشظية", subj: "anatomy" },
  { en: "pelvis", ipa: "/ˈpelvɪs/", syl: ["pel","vis"], st: 0, ar: "الحوض", subj: "anatomy" },
  { en: "spine", ipa: "/spaɪn/", syl: ["spine"], st: 0, ar: "العمود الفقري", subj: "anatomy" },
  { en: "skull", ipa: "/skʌl/", syl: ["skull"], st: 0, ar: "الجمجمة", subj: "anatomy" },
  { en: "brain", ipa: "/breɪn/", syl: ["brain"], st: 0, ar: "المخ", subj: "anatomy" },
  { en: "pancreas", ipa: "/ˈpæŋkriəs/", syl: ["pan","cre","as"], st: 0, ar: "البنكرياس", subj: "anatomy" },
  { en: "spleen", ipa: "/spliːn/", syl: ["spleen"], st: 0, ar: "الطحال", subj: "anatomy" },
  { en: "esophagus", ipa: "/ɪˈsɑːfəɡəs/", syl: ["e","soph","a","gus"], st: 1, ar: "المريء", subj: "anatomy" },
  { en: "duodenum", ipa: "/ˌduːəˈdiːnəm/", syl: ["du","o","de","num"], st: 2, ar: "الاثنا عشر", subj: "anatomy" },
  { en: "colon", ipa: "/ˈkoʊlən/", syl: ["co","lon"], st: 0, ar: "القولون", subj: "anatomy" },
  { en: "rectum", ipa: "/ˈrektəm/", syl: ["rec","tum"], st: 0, ar: "المستقيم", subj: "anatomy" },

  { en: "circulation", ipa: "/ˌsɜːrkjəˈleɪʃən/", syl: ["cir","cu","la","tion"], st: 3, ar: "الدورة الدموية", subj: "physiology" },
  { en: "excretion", ipa: "/ɪkˈskriːʃən/", syl: ["ex","cre","tion"], st: 1, ar: "الإخراج", subj: "physiology" },
  { en: "secretion", ipa: "/sɪˈkriːʃən/", syl: ["se","cre","tion"], st: 1, ar: "الإفراز", subj: "physiology" },
  { en: "filtration", ipa: "/fɪlˈtreɪʃən/", syl: ["fil","tra","tion"], st: 1, ar: "الترشيح", subj: "physiology" },
  { en: "ventilation", ipa: "/ˌventɪˈleɪʃən/", syl: ["ven","ti","la","tion"], st: 3, ar: "التهوية", subj: "physiology" },
  { en: "diffusion", ipa: "/dɪˈfjuːʒən/", syl: ["dif","fu","sion"], st: 1, ar: "الانتشار", subj: "physiology" },
  { en: "osmosis", ipa: "/ɑːzˈmoʊsɪs/", syl: ["os","mo","sis"], st: 1, ar: "الأسموزية", subj: "physiology" },

  { en: "abscess", ipa: "/ˈæbses/", syl: ["ab","scess"], st: 0, ar: "خرّاج", subj: "pathology" },
  { en: "cyst", ipa: "/sɪst/", syl: ["cyst"], st: 0, ar: "كيس", subj: "pathology" },
  { en: "hernia", ipa: "/ˈhɜːrniə/", syl: ["her","ni","a"], st: 0, ar: "فتق", subj: "pathology" },
  { en: "necrosis", ipa: "/neˈkroʊsɪs/", syl: ["ne","cro","sis"], st: 1, ar: "موت الأنسجة", subj: "pathology" },
  { en: "atrophy", ipa: "/ˈætrəfi/", syl: ["at","ro","phy"], st: 0, ar: "ضمور", subj: "pathology" },
  { en: "hypertrophy", ipa: "/haɪˈpɜːrtrəfi/", syl: ["hy","per","tro","phy"], st: 1, ar: "تضخّم", subj: "pathology" },
  { en: "malignancy", ipa: "/məˈlɪɡnənsi/", syl: ["ma","lig","nan","cy"], st: 1, ar: "ورم خبيث", subj: "pathology" },
  { en: "remission", ipa: "/rɪˈmɪʃən/", syl: ["re","mis","sion"], st: 1, ar: "هدأة المرض", subj: "pathology" },

  { en: "antibiotic", ipa: "/ˌæntibaɪˈɑːtɪk/", syl: ["an","ti","bi","ot","ic"], st: 3, ar: "مضاد حيوي", subj: "pharma" },
  { en: "analgesic", ipa: "/ˌænəlˈdʒiːzɪk/", syl: ["an","al","ge","sic"], st: 2, ar: "مسكّن", subj: "pharma" },
  { en: "dose", ipa: "/doʊs/", syl: ["dose"], st: 0, ar: "جرعة", subj: "pharma" },
  { en: "tablet", ipa: "/ˈtæblət/", syl: ["tab","let"], st: 0, ar: "قرص", subj: "pharma" },
  { en: "syrup", ipa: "/ˈsɪrəp/", syl: ["syr","up"], st: 0, ar: "شراب", subj: "pharma" },
  { en: "injection", ipa: "/ɪnˈdʒekʃən/", syl: ["in","jec","tion"], st: 1, ar: "حقنة", subj: "pharma" },
  { en: "infusion", ipa: "/ɪnˈfjuːʒən/", syl: ["in","fu","sion"], st: 1, ar: "محلول وريدي", subj: "pharma" },
  { en: "sedative", ipa: "/ˈsedətɪv/", syl: ["sed","a","tive"], st: 0, ar: "مهدّئ", subj: "pharma" },
  { en: "diuretic", ipa: "/ˌdaɪəˈretɪk/", syl: ["di","u","ret","ic"], st: 2, ar: "مدرّ للبول", subj: "pharma" },
  { en: "steroid", ipa: "/ˈsterɔɪd/", syl: ["ster","oid"], st: 0, ar: "ستيرويد", subj: "pharma" },

  { en: "staphylococcus", ipa: "/ˌstæfɪləˈkɑːkəs/", syl: ["staph","y","lo","coc","cus"], st: 3, ar: "بكتيريا عنقودية", subj: "micro" },
  { en: "fungus", ipa: "/ˈfʌŋɡəs/", syl: ["fun","gus"], st: 0, ar: "فطر", subj: "micro" },
  { en: "parasite", ipa: "/ˈpærəsaɪt/", syl: ["par","a","site"], st: 0, ar: "طفيل", subj: "micro" }
];

WORDS.push(...WORDS3.filter(w => !WORDS.some(x => x.en === w.en)));

PHRASES.push(
  { en: "I'm going to listen to your chest.", ar: "هسمع صدرك.", stress: "I'm GONna LISten to your CHEST", note: "listen الضغط على «lis»." },
  { en: "Take this medicine twice a day after meals.", ar: "خد الدوا ده مرتين في اليوم بعد الأكل.", stress: "take this MEDicine TWICE a DAY after MEALS", note: "medicine الضغط على «med»." },
  { en: "We need to run a blood test.", ar: "محتاجين نعمل تحليل دم.", stress: "we NEED to RUN a BLOOD TEST", note: "need وrun وblood وtest كلهم ضغط." },
  { en: "Please sit up straight.", ar: "اقعد عدل، لو سمحت.", stress: "please SIT UP STRAIGHT", note: "sit UP — الأفعال المركبة بتضغط على الجزء التاني." },
  { en: "How long have you had this cough?", ar: "بقالك قد إيه الكحّة دي؟", stress: "how LONG have you HAD this COUGH", note: "long وhad وcough هما المعلومة." },
  { en: "Tell me if it hurts here.", ar: "قوليلي لو بيوجع هنا.", stress: "TELL me if it HURTS HERE", note: "hurts وhere — المكان هو المهم." },
  { en: "You need to fast before the test.", ar: "لازم تكون صايم قبل التحليل.", stress: "you NEED to FAST before the TEST", note: "fast فعل هنا — خد ضغط." },
  { en: "The doctor will see you in a minute.", ar: "الدكتور هيشوفك بعد دقيقة.", stress: "the DOCtor will SEE you in a MINute", note: "doctor وsee وminute." },
  { en: "Call us if the fever gets worse.", ar: "كلمنا لو السخونية زادت.", stress: "CALL us if the FEver gets WORSE", note: "fever وworse — التحذير." },
  { en: "Breathe in slowly through your nose.", ar: "خد نَفَس بالراحة من أنفك.", stress: "BREATHE IN SLOWly through your NOSE", note: "breathe IN — فعل مركب." }
);
