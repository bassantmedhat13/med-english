/* دفعة صغيرة لتوازن الهضم */
const WORDS7 = [
  { en: "dyspepsia", ipa: "/dɪsˈpepʃə/", syl: ["dys","pep","sia"], st: 1, ar: "عسر الهضم", subj: "pathology" },
  { en: "esophagitis", ipa: "/ɪˌsɑːfəˈdʒaɪtɪs/", syl: ["e","soph","a","gi","tis"], st: 3, ar: "التهاب المريء", subj: "pathology" },
  { en: "hematemesis", ipa: "/ˌhiːməˈteməsɪs/", syl: ["he","ma","tem","e","sis"], st: 2, ar: "قيء دموي", subj: "pathology" },
  { en: "melena", ipa: "/məˈliːnə/", syl: ["me","le","na"], st: 1, ar: "براز أسود (دم مهضوم)", subj: "pathology" },
  { en: "proctitis", ipa: "/prɑːkˈtaɪtɪs/", syl: ["proc","ti","tis"], st: 1, ar: "التهاب المستقيم", subj: "pathology" },
  { en: "sigmoidoscopy", ipa: "/ˌsɪɡmɔɪˈdɑːskəpi/", syl: ["sig","moi","dos","co","py"], st: 2, ar: "منظار القولون السيني", subj: "pathology" },
  { en: "ileus", ipa: "/ˈɪliəs/", syl: ["il","e","us"], st: 0, ar: "شلل الأمعاء", subj: "pathology" },
  { en: "volvulus", ipa: "/ˈvɑːlvjələs/", syl: ["vol","vu","lus"], st: 0, ar: "التواء الأمعاء", subj: "pathology" }
];
WORDS.push(...WORDS7.filter(w => !WORDS.some(x => x.en === w.en)));
