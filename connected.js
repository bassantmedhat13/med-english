/* الكلام المتصل والتنغيم */
const CONNECTED = [
  {
    t: "الوصل — الكلمات بتلزق في بعض",
    how: "لما كلمة تخلص بحرف ساكن واللي بعدها يبدأ بحرف متحرك، الساكن بيتنقل على المتحرك. الإنجليزي مش بيقف بين الكلمات زي العربي.",
    ex: ["turn it off", "take it easy", "put it on"],
    tip: "turn it off بتتقال «تر-ني-توف»."
  },
  {
    t: "حذف الأصوات — الحروف اللي بتختفي في الكلام السريع",
    how: "في الكلام الطبيعي بعض الأصوات بتختفي، خصوصاً t وd بين حرفين ساكنين.",
    ex: ["next day", "asked me", "friendship"],
    tip: "next day بتتقال «نيكس دَي» — الـ t اختفت."
  },
  {
    t: "الأشكال الضعيفة — الكلمات الصغيرة بتتخفّ",
    how: "and، of، to، can، was، for — كلها بتتخفّ في الكلام العادي. لو نطقتها كاملة في كل جملة، الكلام يبان متقطّع.",
    ex: ["bread and butter", "a cup of tea", "go to bed"],
    tip: "and = /ən/، of = /əv/، to = /tə/."
  },
  {
    t: "تنغيم سؤال الإجابة بـ yes/no — بيطلع لفوق",
    how: "أي سؤال إجابته آه أو لأ، الصوت بيطلع في آخره.",
    ex: ["Do you have any pain?", "Is it getting better?", "Are you taking any medication?"],
    tip: "اسمع آخر كلمة: الصوت طالع لفوق."
  },
  {
    t: "تنغيم سؤال wh- — بينزل لتحت",
    how: "الأسئلة اللي بتبدأ بـ what، where، when، why، how، who: الصوت بينزل في الآخر.",
    ex: ["Where does it hurt?", "How long have you had this cough?", "When did it start?"],
    tip: "قارنها بسؤال yes/no — دي عكسها."
  },
  {
    t: "تنغيم الجملة العادية — نزول في الآخر",
    how: "الجملة الخبرية بتخلص بصوت نازل، وده اللي بيقول للسامع إنك خلصت كلامك.",
    ex: ["Take this medicine twice a day.", "Your blood pressure is a little high."],
    tip: "لو طلّعت الصوت في الآخر، السامع هيستنى إنك لسه بتتكلم."
  },
  {
    t: "الضغط في العبارات الطبية — الكلمة المهمة بس",
    how: "في العبارة المركبة، الكلمة الأولى بتاخد الضغط غالباً: BLOOD pressure، HEART rate، BLOOD sugar، CHEST X-ray.",
    ex: ["blood pressure", "heart rate", "blood sugar", "chest X-ray"],
    tip: "الكلمة التانية بتتقال أسرع وأهدى."
  }
];
