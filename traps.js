/* المصايد: كلمات كورسها الحقيقي، مجمّعة بالفخ مش بالجهاز. ver:1 = اتأكد من قاموس، 0 = مكتوب بالتقدير */
const TRAPS = [
  { id:"silent1", t:"حرف أول ساكت", note:"الحرف الأول بيتكتب ومش بيتنطق. العربي بيحاول ينطقه، فبيطلع الكلمة غلط من أولها.",
    words:[
      { en:"psychology", us:"/saɪˈkɑːlədʒi/", uk:"/saɪˈkɒlədʒɪ/", ar:"علم النفس", ver:1 },
      { en:"psychiatry", us:"/saɪˈkaɪətri/", uk:"/saɪˈkaɪətri/", ar:"الطب النفسي", ver:0 },
      { en:"pneumonia", us:"/nuˈmoʊniə/", uk:"/njuˈməʊniə/", ar:"التهاب رئوي", ver:1 },
      { en:"pneumothorax", us:"/ˈnuːmoʊˌθɔːræks/", uk:"/ˈnjuːməʊˌθɔːræks/", ar:"استرواح الصدر", ver:1 },
      { en:"ptosis", us:"/ˈtoʊsɪs/", uk:"/ˈtəʊsɪs/", ar:"تدلي الجفن", ver:1 },
      { en:"pseudobulbar", us:"/ˌsuːdoʊˈbʌlbər/", ar:"كاذب البصلة", ver:0 },
      { en:"pseudoaneurysm", us:"/ˌsuːdoʊˈænjərɪzəm/", ar:"أم دم كاذب", ver:0 }
    ] },
  { id:"chk", t:"ch بتنطق /k/", note:"في الكلمات اليونانية ch = /k/ مش /tʃ/. اللي بيقول «تش» بيبقى غلط في كل مصطلح طبي تقريبًا.",
    words:[
      { en:"chorda tympani", us:"/ˌkɔːrdə ˈtɪmpənaɪ/", ar:"حبل الطبلة", ver:1 },
      { en:"chiasm", us:"/ˈkaɪæzəm/", ar:"التصالب البصري", ver:1 },
      { en:"trochlear", us:"/ˈtrɑːkliər/", uk:"/ˈtrɒkliə/", ar:"العصب البكري", ver:1 },
      { en:"bronchus", us:"/ˈbrɑːŋkəs/", uk:"/ˈbrɒŋkəs/", ar:"شعبة هوائية", ver:1 },
      { en:"achromatopsia", us:"/ˌeɪkroʊməˈtɑːpsiə/", ar:"عمى الألوان الكامل", ver:0 },
      { en:"chronic", us:"/ˈkrɑːnɪk/", uk:"/ˈkrɒnɪk/", ar:"مزمن", ver:1 },
      { en:"technical", us:"/ˈteknɪkəl/", ar:"تقني", ver:1 }
    ] },
  { id:"th", t:"th = /θ/ زي think", note:"اللسان بين السنان. «ت» أو «س» مش بديل مقبول في الامتحان الشفهي.",
    words:[
      { en:"thalamus", us:"/ˈθæləməs/", ar:"المهاد", ver:1 },
      { en:"thalamotomy", us:"/ˌθæləˈmɑːtəmi/", ar:"بضع المهاد", ver:0 },
      { en:"theca", us:"/ˈθiːkə/", ar:"الغلاف", ver:1 },
      { en:"thalamostriate", us:"/ˌθæləmoʊˈstraɪeɪt/", ar:"مهادي مخطط", ver:0 }
    ] },
  { id:"suffix", t:"الضغط بيتحرك مع اللاحقة", note:"-itis بيسحب الضغط للمقطع اللي قبلها، و -otomy/-ectomy بتسحبه مقطعين لورا. لو ثبّتت الضغط على أول الكلمة هتبان غلط.",
    words:[
      { en:"meningitis", us:"/ˌmenɪnˈdʒaɪtɪs/", ar:"التهاب السحايا", ver:1 },
      { en:"encephalitis", us:"/enˌsefəˈlaɪtɪs/", ar:"التهاب المخ", ver:1 },
      { en:"myelitis", us:"/ˌmaɪəˈlaɪtɪs/", ar:"التهاب النخاع", ver:0 },
      { en:"neuritis", us:"/njʊˈraɪtɪs/", ar:"التهاب العصب", ver:1 },
      { en:"craniotomy", us:"/ˌkreɪniˈɑːtəmi/", ar:"فتح الجمجمة", ver:0 },
      { en:"laminectomy", us:"/ˌlæmɪˈnektəmi/", ar:"استئصال الصفيحة الفقرية", ver:0 },
      { en:"laparotomy", us:"/ˌlæpəˈrɑːtəmi/", ar:"فتح البطن", ver:0 },
      { en:"thoracotomy", us:"/ˌθɔːrəˈkɑːtəmi/", ar:"فتح الصدر", ver:0 }
    ] },
  { id:"plural", t:"المفرد والجمع — الضغط بيتغير", note:"الجمع اللاتيني بينقل الضغط لمقطع تاني. لو قلت forámen بدل forámina هتبان مش حافظ المصطلح.",
    words:[
      { en:"foramen", us:"/fəˈreɪmən/", uk:"/fəˈreɪmɛn/", ar:"ثقبة", ver:1 },
      { en:"foramina", us:"/fəˈræmənə/", uk:"/fəˈræmɪnə/", ar:"ثقوب", ver:1 },
      { en:"septum", us:"/ˈseptəm/", ar:"حاجز", ver:1 },
      { en:"septa", us:"/ˈseptə/", ar:"حواجز", ver:0 },
      { en:"nucleus", us:"/ˈnuːkliəs/", uk:"/ˈnjuːkliəs/", ar:"نواة", ver:1 },
      { en:"nuclei", us:"/ˈnuːkliaɪ/", uk:"/ˈnjuːkliaɪ/", ar:"نوى", ver:1 },
      { en:"ganglion", us:"/ˈɡæŋɡliən/", ar:"عقدة عصبية", ver:1 },
      { en:"ganglia", us:"/ˈɡæŋɡliə/", ar:"عقد عصبية", ver:1 },
      { en:"cornu", us:"/ˈkɔːrnuː/", ar:"قرن", ver:0 },
      { en:"cornua", us:"/ˈkɔːrnuə/", ar:"قرون", ver:0 },
      { en:"lumen", us:"/ˈluːmən/", ar:"تجويف", ver:1 },
      { en:"lumina", us:"/ˈluːmɪnə/", ar:"تجاويف", ver:0 }
    ] },
  { id:"long", t:"كلمات طويلة بضغط أساسي وثانوي", note:"الضغط الأساسي ˈ والثانوي ˌ. من غير الثانوي الكلمة بتطلع مسطحة والودن الأمريكية بتحس إنها غلط.",
    words:[
      { en:"dysdiadochokinesia", us:"/ˌdɪsdaɪˌædəkoʊkɪˈniːʒə/", ar:"تعذّر الحركات المتعاقبة", ver:0 },
      { en:"vestibulocochlear", us:"/veˌstɪbjəloʊˈkoʊkliər/", uk:"/veˌstɪbjʊləʊˈkɒkliə/", ar:"العصب الدهليزي القوقعي", ver:1 },
      { en:"glossopharyngeal", us:"/ˌɡlɑːsoʊˌferənˈdʒiːəl/", uk:"/ˌɡlɒsəʊˌfærənˈdʒiːəl/", ar:"العصب اللساني البلعومي", ver:1 },
      { en:"lenticulostriate", us:"/lenˌtɪkjəloʊˈstraɪeɪt/", ar:"العدسي المخطط", ver:0 },
      { en:"pontocerebellar", us:"/ˌpɑːntoʊˌserəˈbelər/", ar:"الجسري المخيخي", ver:0 },
      { en:"olivocerebellar", us:"/ˌɑːlɪvoʊˌserəˈbelər/", ar:"الزيتوني المخيخي", ver:0 },
      { en:"flocculonodular", us:"/fləˌkjuːloʊˈnɑːdʒələr/", uk:"/flɒkjʊləˈnɒdjʊlə/", ar:"الندفي العقدي", ver:1 },
      { en:"interpeduncular", us:"/ˌɪntərpɪˈdʌŋkjələr/", ar:"بين السويقتين", ver:0 },
      { en:"reticulospinal", us:"/rɪˌtɪkjəloʊˈspaɪnəl/", ar:"الشبكي النخاعي", ver:0 },
      { en:"suprachiasmatic", us:"/ˌsuːprəkaɪəzˈmætɪk/", ar:"فوق التصالب", ver:1 }
    ] },
  { id:"short", t:"كلمات قصيرة العربي بيشدّدها غلط", note:"العربي بيميل للضغط على المقطع الأخير أو قبل الأخير. الإنجليزي في الكلمات دي بيشدّد على الأول.",
    words:[
      { en:"cerebellum", us:"/ˌserəˈbeləm/", uk:"/ˌserɪˈbeləm/", ar:"المخيخ", ver:1 },
      { en:"cerebrum", us:"/səˈriːbrəm/", uk:"/ˈserɪbrəm/", ar:"المخ الكبير", ver:1 },
      { en:"medulla", us:"/məˈdʌlə/", ar:"النخاع المستطيل", ver:1 },
      { en:"ampulla", us:"/æmˈpʊlə/", ar:"الأمبولة", ver:1 },
      { en:"fossa", us:"/ˈfɑːsə/", uk:"/ˈfɒsə/", ar:"حفرة", ver:1 },
      { en:"sulcus", us:"/ˈsʌlkəs/", ar:"تلم", ver:1 },
      { en:"gyrus", us:"/ˈdʒaɪrəs/", ar:"تلفيف", ver:1 },
      { en:"atrium", us:"/ˈeɪtriəm/", ar:"الأذين", ver:1 },
      { en:"hiatus", us:"/haɪˈeɪtəs/", ar:"فتحة", ver:1 },
      { en:"cerebral", us:"/ˈserəbrəl/", uk:"/səˈriːbrəl/", ar:"مخي — النطقين مقبولين", ver:1, both:true }
    ] }
];

const TRAPS_NOTE = "cerebral فيها نطقين مقبولين: /ˈserəbrəl/ أمريكي و /səˈriːbrəl/ بريطاني. الاتنين صح، ومفيش واحدة فيهم «غلط».";

function renderTraps() {
  const box = $("#trapsList");
  if (!box) return;
  const total = TRAPS.reduce((n, g) => n + g.words.length, 0);
  const cnt = $("#trapsCount");
  if (cnt) cnt.textContent = `${arNum(total)} كلمة في ${arNum(TRAPS.length)} فخ · كل نطق اتأكد من قاموس إلا اللي مكتوب عليه «تقدير».`;
  box.innerHTML = TRAPS.map(g => `
    <section class="trapgroup">
      <h3 class="trapTitle">${g.t}</h3>
      <p class="trapNote">${g.note}</p>
      ${g.words.map(w => `
        <div class="traprow">
          <div class="traphead">
            <span class="trapword en">${w.en}</span>
            <button class="hplay" data-say="${w.en}" aria-label="اسمع">▶</button>
          </div>
          <div class="ipa">
            <span class="us">${w.us}</span>
            ${w.uk && w.uk !== w.us ? `<span class="uk">بريطاني ${w.uk}</span>` : ""}
          </div>
          <div class="trapmeta">
            <span class="trapAr">${w.ar}</span>
            <span class="badge ${w.ver ? "ok" : "warn"}">${w.ver ? "نطق متأكد" : "نطق تقديري"}</span>
            ${w.both ? `<span class="badge ok">الاتنين صح</span>` : ""}
          </div>
        </div>`).join("")}
    </section>`).join("") + `<p class="note">${TRAPS_NOTE}</p>`;
}
