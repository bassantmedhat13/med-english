/* حوارات العيادة: الكلام كامل بالإنجليزي، الكلمة المشدّدة بين * */
const DIALOGUES = [
  { t: "أخذ التاريخ المرضي — ألم في الصدر", note: "الدكتور بيسأل أسئلة مرتبة عن وجع الصدر قبل أي فحص.",
    lines: [
      { s: "d", en: "Good *morning. What brings you in *today?" },
      { s: "p", en: "I have a *sharp pain in my *chest since *yesterday." },
      { s: "d", en: "Does the pain *spread to your *arm or your *jaw?" },
      { s: "p", en: "It goes to my *left *shoulder when I *climb the *stairs." },
      { s: "d", en: "Any *shortness of *breath or *sweating with it?" },
      { s: "p", en: "A little *sweating, but no *fever." },
      { s: "d", en: "I am going to *examine you and *order an *ECG *now." }
    ] },
  { t: "شرح تشخيص — السكر", note: "الدكتور بيشرح النتيجة بلغة بسيطة وبعدين بيطمن المريض.",
    lines: [
      { s: "d", en: "Your *blood *sugar is *high, and your *HbA1c is *eight *percent." },
      { s: "p", en: "Does that *mean I have *diabetes?" },
      { s: "d", en: "Yes. It is *type *two *diabetes, and it is *very *common." },
      { s: "d", en: "We will *start with *diet, *exercise and one *tablet." },
      { s: "p", en: "Will I need *insulin *injections?" },
      { s: "d", en: "Not *now. We *check your *sugar in *three *months." }
    ] },
  { t: "المرور على المرضى — تاني يوم بعد العملية", note: "جولة الصبح: كل واحد بيقول حاجة قصيرة عن المريض.",
    lines: [
      { s: "d", en: "*Morning. This is *bed *four, *day *one after *appendectomy." },
      { s: "n", en: "He is *afebrile, *pain is *controlled, and he *passed *gas." },
      { s: "d", en: "Any *nausea or *vomiting *overnight?" },
      { s: "p", en: "No, but the *wound is a bit *sore." },
      { s: "d", en: "Let me *look at the *wound. It looks *clean." },
      { s: "d", en: "We will *start *soft *diet and *stop the *IV *fluids." }
    ] },
  { t: "الصيدلية — شرح المضاد الحيوي", note: "الصيدلي بيقول الجرعة والمدة وأهم تحذير.",
    lines: [
      { s: "d", en: "This is *amoxicillin, *five *hundred *milligrams." },
      { s: "d", en: "Take *one *capsule *three *times a *day for *seven *days." },
      { s: "p", en: "Should I take it with *food?" },
      { s: "d", en: "With *food is *better for your *stomach." },
      { s: "d", en: "*Finish the *course even if you feel *better." },
      { s: "p", en: "Thank you. Is it *safe with my *blood *pressure *tablets?" },
      { s: "d", en: "Yes, but *space them *two *hours *apart." }
    ] },
  { t: "موافقة على إجراء — منظار القولون", note: "الدكتور بيشرح الفايدة والخطورة وبيسأل عن الموافقة.",
    lines: [
      { s: "d", en: "We would like to do a *colonoscopy to *find the *cause of the *bleeding." },
      { s: "d", en: "It is *safe, but there is a *small *risk of *perforation." },
      { s: "p", en: "Will I be *asleep?" },
      { s: "d", en: "You will have *sedation, so you will be *comfortable." },
      { s: "d", en: "Do you have any *questions before you *sign the *consent?" },
      { s: "p", en: "No, I *understand. Let us *go *ahead." }
    ] },
  { t: "شرح نتيجة تحليل — أنيميا", note: "الدكتور بيقول النتيجة وسببها والخطوة الجاية.",
    lines: [
      { s: "d", en: "Your *hemoglobin is *nine, which is *low." },
      { s: "p", en: "Is that *dangerous?" },
      { s: "d", en: "It is *mild *anemia. Your *iron stores are *low too." },
      { s: "d", en: "I will *prescribe *iron *tablets for *three *months." },
      { s: "d", en: "Take them with *orange *juice, not with *tea." }
    ] },
  { t: "تعليمات الخروج من المستشفى", note: "تعليمات قصيرة وواضحة قبل ما المريض يمشي.",
    lines: [
      { s: "d", en: "You can go *home *today. Your *wound is *healing well." },
      { s: "d", en: "Keep the *dressing *dry for *forty *eight *hours." },
      { s: "d", en: "Come *back if you have *fever or *heavy *bleeding." },
      { s: "p", en: "When should I *remove the *stitches?" },
      { s: "d", en: "In *ten *days at the *clinic. Here is your *follow *up *letter." }
    ] },
  { t: "تليفون — تحويل لمتخصص", note: "دكتور بيتكلم مع دكتور تاني عشان يحوّل مريض.",
    lines: [
      { s: "d", en: "Hello, this is *Doctor *Hassan from the *medical *ward." },
      { s: "d", en: "I would like to *refer a *patient with *uncontrolled *thyroid *disease." },
      { s: "p", en: "What are the *current *medications?" },
      { s: "d", en: "She is on *propranolol and *carbimazole, but her *TSH is still *low." },
      { s: "p", en: "*Send her *tomorrow *morning and we will *see her." }
    ] },
  { t: "تاريخ مرضي لطفل", note: "أسئلة بتتكرر مع أهل الأطفال: الحرارة والمدة والأكل.",
    lines: [
      { s: "d", en: "How *long has he had the *fever?" },
      { s: "p", en: "Since *yesterday *night. It reached *thirty *nine." },
      { s: "d", en: "Is he *drinking and *eating *normally?" },
      { s: "p", en: "He is *drinking *milk, but he *refuses *food." },
      { s: "d", en: "Any *rash, *vomiting or *diarrhea?" },
      { s: "p", en: "No *rash. He *vomited *once." }
    ] },
  { t: "الطبيب يسأل عن التاريخ الدوائي", note: "قبل أي دوا جديد: إيه اللي بياخده وإيه اللي عنده حساسية منه.",
    lines: [
      { s: "d", en: "What *medicines are you *taking at the *moment?" },
      { s: "p", en: "A *tablet for *blood *pressure and a *statin at *night." },
      { s: "d", en: "Any *allergies to *penicillin or *sulfa *drugs?" },
      { s: "p", en: "I had a *rash with *penicillin *once." },
      { s: "d", en: "Thank you, I will *write that in *red on your *chart." }
    ] }
];
