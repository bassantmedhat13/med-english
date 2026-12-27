/* فيديوهات /θ/ /ð/ /r/ + شرح بالعربي — كلها متأكدة من oEmbed */
const VIDEOS3 = [
  { group: "الأصوات الصعبة: /θ/ و /ð/", id: "x6Pdp8GBwTM", title: "How do I pronounce 'th' sounds?", channel: "BBC Learning English", note: "شرح مباشر لصوتي th: إمتى «ث» وإمتى «ذ»." },
  { group: "الأصوات الصعبة: /θ/ و /ð/", id: "tu1t3Fn5Lw8", title: "Voiced consonant /ð/ in 'this', 'other', 'smooth'", channel: "BBC Learning English", note: "/ð/ المجهور في this و other و smooth." },
  { group: "الأصوات الصعبة: /θ/ و /ð/", id: "VUAYmTnWaCY", title: "How to Pronounce TH Consonants [θ] + [ð]: American Accent", channel: "Rachel's English", note: "بالأمريكي: مكان اللسان بالظبط في الصوتين." },
  { group: "الأصوات الصعبة: /θ/ و /ð/", id: "EZb_EWVCUoE", title: "'TH': Consonant Sound /ð/ as in 'this'", channel: "Sounds American", note: "شرح صوت /ð/ لوحده مع تدريب." },
  { group: "الأصوات الصعبة: /θ/ و /ð/", id: "5so4IhGLIW0", title: "Pronounce the TH Sounds PERFECTLY | ð and θ", channel: "English with Max", note: "تمرين على الصوتين ورا بعض." },
  { group: "الأصوات الصعبة: /θ/ و /ð/", id: "-WqWHglxKoE", title: "/ð/ vs /θ/ - Voiced vs Voiceless TH", channel: "Vivid English", note: "تمييز سماعي بين المجهور والمهموس." },
  { group: "الأصوات الصعبة: /r/", id: "Jq_yIbrD01c", title: "English: How to Pronounce R [ɹ] Consonant: American Accent", channel: "Rachel's English", note: "الـ r الأمريكي: اللسان مش بيلمس سقف البق خالص." },
  { group: "الأصوات الصعبة: /r/", id: "DCNjahCAMOU", title: "Make the American R sound!", channel: "Accent's Way English with Hadar", note: "تمرين عملي على r الأمريكي." },
  { group: "الأصوات الصعبة: /r/", id: "8IzsLXXBPY0", title: "The American R sound made simple: girl, term, certain, earth", channel: "Accent's Way English with Hadar", note: "r جوه الكلمة: girl و term و certain." },
  { group: "الأصوات الصعبة: /r/", id: "NnUwlGgLREM", title: "How to Pronounce American English R /ɹ/", channel: "San Diego Voice and Accent", note: "شرح أمريكي لوضع اللسان في r." },
  { group: "شرح بالعربي", id: "804e5iDYzSc", title: "كورس الصوتيات — النطق الصحيح للحروف", channel: "ZAmericanEnglish", note: "كورس صوتيات كامل بالعربي: كل صوت وشرحه." }
];
VIDEOS.push(...VIDEOS3.filter(v => !VIDEOS.some(x => x.id === v.id)));
