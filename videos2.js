/* فيديوهات إضافية — كل واحد اتأكد إنه موجود ومتاح للتضمين من oEmbed بتاع يوتيوب */
const VIDEOS2 = [
  { group: "الأصوات الصعبة: /p/ و /b/", id: "AZRREr7DqqM", title: "Voiceless consonant /p/ in 'pack', 'pan' & 'pop'", channel: "BBC Learning English", note: "الصوت /p/ بالنَفَس: pack و pan و pop — حط ورقة قدام بقك وجرّب." },
  { group: "الأصوات الصعبة: /p/ و /b/", id: "X-hhuPdFu6M", title: "The Secret to Pronounce P in English for Arabic Students", channel: "Victory English School", note: "مخصوص للعرب: الفرق بين p و b وإزاي تطلع النَفَس بدل ما تقفل الصوت." },
  { group: "الأصوات الصعبة: /p/ و /b/", id: "-45fGnSj8Fk", title: "English: How to Pronounce B and P consonants: American Accent", channel: "Rachel's English", note: "بالأمريكي: إزاي الشفايف بتقفل وتنفتح في b و p." },
  { group: "الأصوات الصعبة: /f/ و /v/", id: "PXWi8cMqc-Y", title: "F vs V Consonant Sounds | 50 Words", channel: "Shaw English Online", note: "٥٠ كلمة تمرين على f و v، واحدة ورا التانية — اسمع وكرّر." },
  { group: "الأصوات الصعبة: /f/ و /v/", id: "Yv0MAcQZjLc", title: "American /f/ & /v/ Consonant Contrasts Practice", channel: "Learn with Riz", note: "تمرين أمريكي على f و v في نفس الجملة." },
  { group: "الأصوات الصعبة: /ɪ/ و /iː/", id: "dZ-dOvEhOaM", title: "Ship/Sheep: How to Pronounce ee /i/ vs. i /ɪ/", channel: "The English Coach", note: "ship و sheep: صوت قصير وصوت طويل — دي أشهر غلطة." },
  { group: "الأصوات الصعبة: /ɪ/ و /iː/", id: "gme2kr9hhXg", title: "/ɪ/ vs /iː/ Minimal Pairs Practice", channel: "Shaw English Online", note: "أزواج كلمات متشابهة للتمرين على ɪ و iː." },
  { group: "الأصوات الصعبة: /ɪ/ و /iː/", id: "RZmGzSb-6OM", title: "Long vowel /iː/ in 'fleece', 'sea' & 'machine'", channel: "BBC Learning English", note: "الصوت الطويل iː في fleece و sea و machine." },
  { group: "الضغط والكلام المتصل", id: "Vu6UVwkUgzc", title: "Syllables and Word Stress", channel: "Oxford Online English", note: "المقاطع والضغط: القاعدة اللي تنفعك في الكلمات الطويلة زي hypotension." },
  { group: "كلمات طبية بتتنطق غلط", id: "ObTuZJmmhU8", title: "7 Commonly Mispronounced Medical Words", channel: "Dr. Jen Caudle", note: "سبع كلمات طبية بيتغلط فيها الأجانب نفسهم." },
  { group: "كلمات طبية بتتنطق غلط", id: "2GiIbOo2o1A", title: "Mispronounced Medical Terms (Most Common)", channel: "RegisteredNurseRN", note: "أشهر الكلمات الطبية اللي بتتنطق غلط في المستشفى." },
  { group: "الحروف الساكتة", id: "i1xA8ExG_8U", title: "Silent 'P' in words of Greek origin", channel: "Sher Marshall", note: "الـ p الساكتة في الكلمات اليونانية زي pneumonia و psychology." }
];
VIDEOS.push(...VIDEOS2.filter(v => !VIDEOS.some(x => x.id === v.id)));
