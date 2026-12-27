/* كل أصوات الإنجليزي: ٢٤ ساكن + ٢٠ مصوّت */
const PHONEMES = [
  /* ---------- الانفجارية ---------- */
  { s: "/p/", g: "plosive", say: "pa", how: "الشفايف بتتقفل على بعض تماماً، بعدين تنفتح فجأة مع نَفَس من غير صوت من الزور.", ar: "مفيش /p/ في العربي؛ أقرب حاجة «ب».", fix: "«ب» فيها صوت من الأول، و/p/ نَفَس. حط ورقة قدام بقك: لازم تتحرك.", w: ["peptic", "palpation", "polyp", "pulse", "apnea"] },
  { s: "/b/", g: "plosive", say: "ba", how: "نفس قفل الشفايف، بس الحبال الصوتية بتتهزّ من أول لحظة.", ar: "«ب» العربي قريبة جداً — دي أسهل واحدة عليك.", fix: "خد بالك في آخر الكلمة: club متبقاش «كلب» بـ/p/.", w: ["biopsy", "bronchitis", "benign", "bacteria", "bladder"] },
  { s: "/t/", g: "plosive", say: "ta", how: "طرف اللسان على اللثة ورا السنان العلويين، وبعدين ينفصل بنَفَس.", ar: "«ت» العربي، بس اللسان فيها بيلزق في السنان مش في اللثة.", fix: "ارفع لسانك شوية لورا عن السنان — «ت» العربي تقيلة ومفخّمة.", w: ["tachycardia", "tissue", "tumor", "tonsil", "testis"] },
  { s: "/d/", g: "plosive", say: "da", how: "نفس مكان /t/ بالظبط، بس مع اهتزاز من الأول.", ar: "«د» العربي — نفس الفكرة، مكان أعمق شوية.", fix: "خفّف تفخيم «د» العربي؛ الإنجليزي بيحط اللسان على اللثة.", w: ["dermatitis", "dialysis", "diagnosis", "dressing", "donor"] },
  { s: "/k/", g: "plosive", say: "ka", how: "مؤخرة اللسان بترتفع وتقفل على الحنك الطري (ورا سقف بقك)، وبعدين تنفتح بنَفَس.", ar: "«ك» العربي.", fix: "«ك» العربي أعمق وجوا الحلق؛ قرّبها ناحية سقف البق.", w: ["kidney", "cardiac", "colitis", "clinic", "cortex"] },
  { s: "/ɡ/", g: "plosive", say: "ga", how: "نفس /k/ بس مع صوت.", ar: "«ج» المصرية (زي جمل) = /g/ بالظبط. المصري عنده ميزة هنا.", fix: "خد بالك من الكتابة: gh في ghost، وgu في fatigue.", w: ["gastritis", "gland", "glucose", "gallbladder", "gestation"] },

  /* ---------- الاحتكاكية ---------- */
  { s: "/f/", g: "fricative", say: "fa", how: "السنان العلويين على الشفة السفلى، والهوا بيعدي بينهم من غير صوت.", ar: "«ف» العربي — نفس المكان بالظبط.", fix: "سهلة عليك؛ بس متحوّلهاش لـ/v/ في آخر الكلمة (life).", w: ["fibrosis", "fever", "fracture", "fungal", "fibrillation"] },
  { s: "/v/", g: "fricative", say: "va", how: "نفس مكان /f/ بالظبط، بس مع اهتزاز في الزور.", ar: "مفيش /v/ في العربي؛ أقرب حاجة «ف».", fix: "«ف» ناقصها الاهتزاز بس. سيب إيدك على زورك: لازم تحس برجفة.", w: ["vein", "valve", "virus", "vaccine", "ventricle"] },
  { s: "/θ/", g: "fricative", say: "think", how: "طرف اللسان بيطلع بين السنان أو ورا السنان العلويين، والهوا بيعدي فوقه.", ar: "«ث» زي ثوم — موجود عندك.", fix: "المشكلة في القراءة مش في القدرة: th مش دايمًا «ث».", w: ["therapy", "thrombosis", "thyroid", "thorax", "anesthesia"] },
  { s: "/ð/", g: "fricative", say: "this", how: "نفس وضع /θ/ بس مع اهتزاز.", ar: "«ذ» زي ده — موجود عندك.", fix: "متقولش /d/ أو /z/: breathe تبقى «بريذ» مش «بريد».", w: ["breathe", "soothe", "either", "loathe", "writhe"] },
  { s: "/s/", g: "fricative", say: "sa", how: "طرف اللسان قريب من اللثة من غير ما يقفل، والهوا بيعدي في مجرى ضيق.", ar: "«س» العربي.", fix: "خد بالك من th: متقولهاش /s/ في therapy.", w: ["sepsis", "suture", "stethoscope", "cystitis", "synapse"] },
  { s: "/z/", g: "fricative", say: "za", how: "نفس /s/ مع اهتزاز.", ar: "«ز» العربي.", fix: "جمع -s بعد صوت مجهور بيتنطق /z/: lungs، wounds.", w: ["disease", "diagnosis", "dizziness", "zoster", "nausea"] },
  { s: "/ʃ/", g: "fricative", say: "sha", how: "اللسان أعلى شوية ولورا، والشفايف مدوّرة شوية، هوا واسع.", ar: "«ش» العربي.", fix: "«ش» العربي أوسع؛ ضيّق مجرى الهوا شوية.", w: ["shock", "fissure", "compression", "percussion", "tissue"] },
  { s: "/ʒ/", g: "fricative", say: "vision", how: "نفس /ʃ/ مع اهتزاز.", ar: "«ج» الفصحى/الشامية (زي جبل) قريبة منه.", fix: "نادر في الإنجليزي وبيتكتب s زي vision وlesion.", w: ["vision", "lesion", "adhesion", "transfusion", "effusion"] },
  { s: "/h/", g: "fricative", say: "ha", how: "نَفَس بيعدي من الحلق من غير احتكاك ولا قفل.", ar: "«هـ» العربي.", fix: "متحذفهاش من أول الكلمة: heart مش «آرت».", w: ["heart", "hepatic", "hospital", "hypertension", "hemorrhage"] },

  /* ---------- المدمجة ---------- */
  { s: "/tʃ/", g: "affricate", say: "cha", how: "/t/ وبعدها /ʃ/ ورا بعض كأنهم صوت واحد.", ar: "«تش» زي «تشيلي».", fix: "متخليهاش «ش» لوحدها: suture مش «سوشور».", w: ["chemotherapy", "puncture", "fracture", "suture", "culture"] },
  { s: "/dʒ/", g: "affricate", say: "ja", how: "/d/ وبعدها /ʒ/ كصوت واحد.", ar: "«ج» الفصحى؛ «ج» المصرية بتنطق /g/ ودي مش هي.", fix: "jam مش «جام» بـ/g/ — لازم تبدأ بـ/d/.", w: ["jaundice", "joint", "gingivitis", "digestion", "adjuvant"] },

  /* ---------- الأنفية ---------- */
  { s: "/m/", g: "nasal", say: "ma", how: "الشفايف مقفولة والهوا بيخرج من الأنف.", ar: "«م» العربي.", fix: "في آخر الكلمة سيبها رنّانة: symptom.", w: ["myocardium", "meningitis", "migraine", "metabolism", "muscle"] },
  { s: "/n/", g: "nasal", say: "na", how: "طرف اللسان على اللثة والهوا من الأنف.", ar: "«ن» العربي.", fix: "قبل /k/ أو /g/ بتتحول /ŋ/ — نفس الحكاية اللي بعدها.", w: ["nerve", "nephron", "nausea", "neuron", "nutrient"] },
  { s: "/ŋ/", g: "nasal", say: "sing", how: "مؤخرة اللسان على الحنك الطري، والهوا من الأنف، ومقدمة اللسان مش بتلمس حاجة.", ar: "مفيش /ŋ/ لوحده في العربي؛ أقرب حاجة «نج».", fix: "متضيفش /g/: sing من غير «ج».", w: ["lung", "tongue", "swelling", "findings", "breathing"] },

  /* ---------- التقريبية ---------- */
  { s: "/l/", g: "approximant", say: "la", how: "طرف اللسان على اللثة والهوا بيعدي من جنبين اللسان.", ar: "«ل» العربي.", fix: "خفّف التفخيم: liver مش «ليفر» مفخّمة.", w: ["liver", "lung", "lesion", "lipid", "leukocyte"] },
  { s: "/r/", g: "approximant", say: "ra", how: "اللسان بيتقوّس من غير ما يلمس سقف البق، والشفايف مستديرة شوية (الأمريكي).", ar: "«ر» العربي بتتكرر (راء مكررة) — الإنجليزي راء واحدة ناعمة.", fix: "مفيش تكرار، وطرف اللسان مش بيلمس حاجة.", w: ["renal", "artery", "fracture", "tremor", "rupture"] },
  { s: "/j/", g: "approximant", say: "ya", how: "مقدمة اللسان قريبة من الحنك الصلب من غير احتكاك، زي «ي» بس مش ساكنة.", ar: "«ي» العربي.", fix: "بتظهر مكتوبة u: urine = «يورين».", w: ["urine", "urinary", "cure", "human", "urology"] },
  { s: "/w/", g: "approximant", say: "wa", how: "الشفايف مدوّرة ومندفعة لقدام، واللسان ورا.", ar: "«و» العربي.", fix: "بتظهر في wh و u: wound، ward.", w: ["wound", "ward", "water", "weight", "wheeze"] },

  /* ---------- المصوّتات القصيرة ---------- */
  { s: "/ɪ/", g: "short", say: "sit", how: "فتحة صغيرة والفك مسترخي، أقصر من /iː/ وأقل شد.", ar: "بين «إ» و«ي» القصيرة.", fix: "متمدّهاش: sick مش «سيك» ممدودة.", w: ["stitch", "clinic", "incision", "pill", "illness"] },
  { s: "/e/", g: "short", say: "bed", how: "الفك مفتوح نص فتحة، اللسان في النص.", ar: "«إ» المصرية في «بيت» قريبة.", fix: "متفتحهاش لـ/æ/: bed مش «باد».", w: ["tremor", "therapy", "sepsis", "effusion", "edema"] },
  { s: "/æ/", g: "short", say: "cat", how: "الفك مفتوح لتحت واللسان قدام، بين الفتحة والكسرة.", ar: "مفيش مقابل مصري مضبوط؛ «إ» غلط و«ا» غلط.", fix: "افتح بقك أكتر من «إ» وأقل من «ا».", w: ["catheter", "asthma", "cancer", "fracture", "palpation"] },
  { s: "/ʌ/", g: "short", say: "cup", how: "فك مسترخي ولسان في النص، صوت قصير.", ar: "قريبة من «أ» المصرية في «أنا» بس أقصر.", fix: "متخليهاش «ا» مفتوحة: blood مش «بلود».", w: ["blood", "lung", "stomach", "pulse", "culture"] },
  { s: "/ɒ/", g: "short", say: "hot", how: "الفك مفتوح والشفايف مدوّرة شوية، صوت قصير.", ar: "قريبة من «أو» قصيرة؛ في الأمريكي بتتنطق /ɑ/.", fix: "في الأمريكي hot = /hɑt/ من غير استدارة.", w: ["oxygen", "oncology", "nodule", "oximeter", "droplet"] },
  { s: "/ʊ/", g: "short", say: "book", how: "شفايف مدوّرة شوية ولسان مرتفع لورا، قصير.", ar: "بين «و» و«أ».", fix: "متطوّلهاش لـ/uː/.", w: ["foot", "bullae", "pulmonary", "bush", "push"] },
  { s: "/ə/", g: "short", say: "about", how: "أضعف صوت في الإنجليزي: فك مرتخي، لسان في النص، قصير جداً.", ar: "مفيش مقابل؛ أقرب حاجة فتحة صغيرة جداً.", fix: "المقاطع غير المشدّدة كلها تقريباً /ə/ — متقراهاش كاملة.", w: ["patient", "doctor", "anemia", "appendix", "diagnosis"] },

  /* ---------- المصوّتات الطويلة ---------- */
  { s: "/iː/", g: "long", say: "see", how: "اللسان عالي وقدام، الشفايف مش مدوّرة، والصوت ممدود.", ar: "«ي» ممدودة زي «فين».", fix: "في آخر الكلمة بتتكتب y أو ee: therapy.", w: ["fever", "seizure", "procedure", "meter", "leukemia"] },
  { s: "/ɑː/", g: "long", say: "car", how: "الفك مفتوح لتحت خالص واللسان ورا، صوت طويل.", ar: "«ا» مفتوحة زي «باب».", fix: "في الأمريكي بتبقى /ɑ/ قصيرة شوية: cardiac.", w: ["cardiac", "artery", "carotid", "spasm", "narcotic"] },
  { s: "/ɔː/", g: "long", say: "saw", how: "شفايف مدوّرة والفك مفتوح، لسان لورا.", ar: "«و» مفتوحة زي «قول».", fix: "في الأمريكي أقرب لـ/o/ مع استدارة.", w: ["sore", "ward", "cough", "nausea", "trauma"] },
  { s: "/uː/", g: "long", say: "food", how: "شفايف مدوّرة لقدام واللسان عالي لورا، صوت طويل.", ar: "«و» ممدودة زي «تونة».", fix: "متقصّرهاش لـ/ʊ/.", w: ["flu", "wound", "tumor", "mucus", "ultrasound"] },
  { s: "/ɜː/", g: "long", say: "bird", how: "اللسان في النص مرفوع شوية، شفايف مسترخية؛ في الأمريكي مع /r/.", ar: "قريبة من «إير» في «بير» بس من غير كسرة واضحة.", fix: "في الأمريكي لازم تنطق الـ/r/: nurse مش «ناس».", w: ["nurse", "germ", "surgery", "burn", "murmur"] },

  /* ---------- المصوّتات المركبة ---------- */
  { s: "/eɪ/", g: "diphthong", say: "day", how: "تبدأ /e/ وتنزلق لـ/ɪ/ في نفس المقطع.", ar: "«إيه» زي «بيت» بس أطول.", fix: "متقفلهاش صوت واحد: pain مش «بِن».", w: ["pain", "vein", "patient", "sprain", "drainage"] },
  { s: "/aɪ/", g: "diphthong", say: "my", how: "من /a/ مفتوحة لـ/ɪ/.", ar: "«آي» زي «ماي».", fix: "في الكلمات الطويلة بتتكتب i أو y: biopsy.", w: ["diabetes", "biopsy", "virus", "thyroid", "myalgia"] },
  { s: "/ɔɪ/", g: "diphthong", say: "boy", how: "من /ɔ/ مدوّرة لـ/ɪ/.", ar: "«أوي» زي «لوي».", fix: "متخليهاش «واي».", w: ["joint", "ointment", "voice", "avoid", "moist"] },
  { s: "/aʊ/", g: "diphthong", say: "now", how: "من /a/ مفتوحة لـ/ʊ/.", ar: "«آو» زي «ناو».", fix: "wound بتنطق /wuːnd/ مش /waʊnd/ — دي شاذة.", w: ["mouth", "bowel", "ounce", "outpatient", "around"] },
  { s: "/əʊ/", g: "diphthong", say: "go", how: "من /ə/ لـ/ʊ/؛ في الأمريكي /oʊ/ من غير انزلاق كبير.", ar: "«أو» زي «جو».", fix: "في الأمريكي أقرب لـ/o/ واحدة.", w: ["bone", "stroke", "glucose", "protein", "homeostasis"] },
  { s: "/ɪə/", g: "diphthong", say: "ear", how: "من /ɪ/ لـ/ə/؛ في الأمريكي /ɪr/ بالراء.", ar: "«إير» زي «بير».", fix: "الأمريكي بينطق الراء: hearing.", w: ["ear", "hearing", "period", "delirium", "bacteria"] },
  { s: "/eə/", g: "diphthong", say: "air", how: "من /e/ لـ/ə/؛ في الأمريكي /er/.", ar: "«إير» مفتوحة.", fix: "الأمريكي: hair = «هير» بالراء.", w: ["hair", "care", "airway", "aware", "healthcare"] },
  { s: "/ʊə/", g: "diphthong", say: "cure", how: "من /ʊ/ لـ/ə/؛ في الأمريكي /ʊr/.", ar: "«أور» زي «كور».", fix: "في الأمريكي الراء بتظهر: cure = «كيور».", w: ["cure", "secure", "mature", "endure", "pure"] }
];

/* عبارات وجُمل بالنطق والضغط */
const PHRASES = [
  { en: "Take a deep breath, please.", ar: "خد نَفَس عميق، لو سمحت.", stress: "TAKE a DEEP BREATH, please", note: "الضغط على الأفعال والأسماء، والكلمات الصغيرة زي a وplease بتخفّ." },
  { en: "Where does it hurt?", ar: "بيوجعك فين؟", stress: "WHERE does it HURT", note: "does بتتخفّ لـ/dəz/ — من غير ضغط." },
  { en: "Do you have any allergies?", ar: "عندك أي حساسية؟", stress: "do you HAVE any ALLergies", note: "have وallergies هما اللي واخدين الضغط." },
  { en: "I'm going to take your blood pressure.", ar: "هقيس ضغط الدم بتاعك.", stress: "I'm GONna take your BLOOD PRESsure", note: "going to بتتقال «gonna» — ده الطبيعي في الكلام." },
  { en: "Please lie down on the examination table.", ar: "اتمدد على تخت الكشف، لو سمحت.", stress: "please LIE DOWN on the examiNAtion TAble", note: "examination الضغط على «na»." },
  { en: "Have you had any fever or chills?", ar: "كان عندك سخونية أو رعشة؟", stress: "have you HAD any FEver or CHILLS", note: "الأسئلة بتضغط على المعلومة اللي بتسأل عنها." },
  { en: "The results will be ready tomorrow morning.", ar: "النتايج هتكون جاهزة بكرة الصبح.", stress: "the reSULTS will be REAdy toMOrrow MORNing", note: "tomorrow الضغط على «mo»." },
  { en: "I need to draw some blood.", ar: "محتاج أسحب شوية دم.", stress: "I NEED to DRAW some BLOOD", note: "need وdraw وblood." },
  { en: "Are you taking any medication?", ar: "بتاخد أي أدوية؟", stress: "are you TAKing any mediCAtion", note: "medication الضغط على «ca»." },
  { en: "This might feel a little cold.", ar: "ده ممكن تحس إنه ساقع شوية.", stress: "this MIGHT feel a LITtle COLD", note: "might للتحذير — خد ضغط." },
  { en: "Please roll up your sleeve.", ar: "اطلع كمك، لو سمحت.", stress: "please ROLL UP your SLEEVE", note: "الأفعال المركبة بتضغط على الجزء التاني: roll UP." },
  { en: "I'm going to insert the IV line now.", ar: "هحط الكانيولا دلوقتي.", stress: "I'm GONna inSERT the I-V LINE now", note: "insert فعل — الضغط على «sert»." },
  { en: "Let me know if it becomes painful.", ar: "قوليلي لو بقى بيوجع.", stress: "let me KNOW if it beCOMES PAINful", note: "painful الضغط على «pain»." },
  { en: "Your blood pressure is a little high.", ar: "ضغط دمك عالي شوية.", stress: "your BLOOD PRESsure is a LITtle HIGH", note: "high خد ضغط أقوى عشان دي المعلومة المهمة." },
  { en: "We'll run some tests and call you.", ar: "هنعمل شوية تحاليل ونكلمك.", stress: "we'll RUN some TESTS and CALL you", note: "and بتتخفّ لـ/ən/." }
];
