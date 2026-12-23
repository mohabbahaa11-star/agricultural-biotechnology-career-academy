"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const app = $("#app");
const STORAGE = {
  theme: "academy.theme.v2",
  completed: "academy.completed.v2",
  plan: "academy.plan.v2",
  quiz: "academy.quiz-results.v2",
  assessments: "academy.assessment-results.v2"
};

function readStore(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    showToast("تعذر حفظ التقدم في هذا المتصفح.");
    return false;
  }
}

const navGroups = [
  { name: "البداية", items: [["dashboard", "الرئيسية"], ["start", "ابدئي من هنا"], ["plan", "خطة 7 أيام"]] },
  { name: "المسارات التعليمية", items: [["micro", "أساسيات الميكروبيولوجي"], ["culture", "المزارع البكتيرية"], ["media", "الأوساط الغذائية"], ["agri", "التكنولوجيا الحيوية الزراعية"], ["biofert", "الأسمدة الحيوية"], ["biopest", "المبيدات الحيوية"], ["citrus", "تطبيقات الموالح"], ["potato", "تطبيقات البطاطس"], ["onion", "تطبيقات البصل الأحمر"]] },
  { name: "المعمل والتدريب", items: [["equipment", "الأجهزة المعملية"], ["experiments", "التجارب والاختبارات"], ["soil", "اختبارات التربة"], ["plant", "اختبارات النبات"], ["water", "اختبارات المياه"], ["fertilizer", "اختبارات الأسمدة"], ["trouble", "حل المشكلات"], ["qcqa", "الجودة QC وQA"]] },
  { name: "المهنة والمقابلة", items: [["careers", "المهارات والمسارات المهنية"], ["interview", "أسئلة المقابلات"], ["mock", "مقابلة تجريبية"], ["companies", "جهات في السوق المصري"], ["alqady", "دراسة حالة القاضي"]] },
  { name: "المراجع والأدوات", items: [["glossary", "قاموس المصطلحات"], ["standards", "المواصفات المصرية"], ["export", "التصدير"], ["references", "المراجع ومصادر التعلم"]] }
];

const labels = Object.fromEntries(navGroups.flatMap(group => group.items));
Object.assign(labels, { quiz: "اختبار تعليمي", assessment: "قياس المعرفة" });

const resources = {
  micro: [["أساسيات الميكروبيولوجي", "bacterial", "أساسيات الأحياء الدقيقة، الخلايا، النمو، والتلوث.", "learning/microbiology_fundamentals.md"]],
  culture: [["المزارع البكتيرية وضبط الجودة", "culture", "أنواع المزارع، الإنتاج، CFU، النقاوة، والاستقرار.", "learning/bacterial_cultures.md"]],
  media: [["الأوساط الغذائية", "media", "وظائف الأوساط والاختيار والقراءة وحدود الاستخدام.", "learning/culture_media.md"]],
  equipment: [["دليل الأجهزة المعملية", "equipment", "الاستخدام الآمن، الفحوصات، والمقابلات المرتبطة بالأجهزة.", "learning/laboratory_equipment.md"]],
  experiments: [["دليل التجارب والاختبارات", "experiments", "مفاهيم وتقنيات تعليمية مع التنبيه للسلامة واتباع SOP.", "learning/laboratory_experiments.md"]],
  agri: [["التطبيقات الزراعية", "applications", "PGPR، المكافحة الحيوية، ومحاصيل الموالح والبطاطس والبصل.", "learning/agricultural_applications.md"]],
  biofert: [["الأسمدة الحيوية", "biofertilizer", "التثبيت الحيوي للنيتروجين وإذابة الفوسفات وفحص المنتج.", "learning/agricultural_applications.md"]],
  biopest: [["المبيدات الحيوية", "biopesticide", "مكافحة حيوية مع الفصل بين نتائج الأبحاث والمنتجات المسجلة.", "learning/agricultural_applications.md"]],
  citrus: [["تطبيقات الموالح", "citrus", "فحوص النبات والتربة ومراعاة تشخيص المرض محليًا.", "learning/agricultural_applications.md"]],
  potato: [["تطبيقات البطاطس", "potato", "أمراض البطاطس والتربة والتخزين والمكافحة الحيوية.", "learning/agricultural_applications.md"]],
  onion: [["تطبيقات البصل الأحمر", "onion", "التعفن والتخزين وأخذ العينات والاختبارات.", "learning/agricultural_applications.md"]],
  soil: [["دليل تحاليل التربة والنبات والمياه", "soil", "مبادئ pH وEC والمغذيات واختيار الطريقة المناسبة.", "research/laboratory_testing_guide.md"]],
  plant: [["دليل تحاليل التربة والنبات والمياه", "plant", "تحليل الأنسجة وتشخيص مسببات المرض ومبادئ PCR وELISA.", "research/laboratory_testing_guide.md"]],
  water: [["دليل تحاليل التربة والنبات والمياه", "water", "pH وEC وTDS والعينات والاختبارات الميكروبية.", "research/laboratory_testing_guide.md"]],
  fertilizer: [["دليل اختبار الأسمدة", "fertilizer", "التركيب والحيوية والنقاوة والثبات دون اختلاق حدود قبول.", "research/laboratory_testing_guide.md"]],
  trouble: [["دليل استكشاف الأخطاء", "troubleshooting", "تحليل الأسباب الجذرية والانحرافات وCAPA.", "learning/troubleshooting.md"]],
  qcqa: [["ضبط الجودة وضمانها", "quality", "التوثيق، النتائج غير المطابقة، المعايرة، وCAPA.", "research/quality_assurance_report.md"]],
  careers: [["مسارات الوظائف", "careers", "التقديم لوظائف مبتدئة بصدق ووضوح حول خبرة الخريجة.", "research/egyptian_agricultural_biotechnology_industry_report.md"]],
  interview: [["أسئلة HR", "hr", "نماذج إجابات صادقة ومناسبة لخريجة حديثة.", "interview/hr_questions.md"], ["الأسئلة الفنية", "technical", "مفاهيم المقابلة الفنية والإجابة الآمنة.", "interview/technical_questions.md"], ["السيناريوهات العملية", "scenarios", "30 موقفًا عمليًا والتصرف المنظم.", "interview/practical_scenarios.md"]],
  mock: [["المقابلات التجريبية", "mock", "مقابلات HR وفنية وتطبيقية مع مراجعة الإجابة.", "interview/mock_interviews.md"]],
  companies: [["قاعدة جهات ومختبرات", "companies", "تصنيف حذر مع فصل الحقائق المؤكدة عن المجهول.", "research/egyptian_companies_database.md"], ["تقرير السوق المصري", "market", "السوق والمهارات والوظائف والتحديات.", "research/egyptian_agricultural_biotechnology_industry_report.md"]],
  alqady: [["بحث شركة القاضي", "alqady", "الهوية والفروع والمنتجات المثبتة والمعلومات التي تحتاج لتأكيد.", "research/al_qady_company_research.md"]],
  glossary: [["قاموس المصطلحات", "glossary", "المصطلح الإنجليزي والمقابل العربي الدارج في المعمل.", "learning/glossary.md"]],
  standards: [["المواصفات واللوائح", "standards", "ما تحقق من EOS وES 6620/2023 وحدود ما لم يتوفر نصه.", "research/egyptian_standards_and_regulations.md"]],
  export: [["متطلبات التصدير", "export", "فصل تصدير المحاصيل عن تصدير المستحضرات الميكروبية.", "research/agricultural_export_requirements.md"]],
  references: [["المراجع", "references", "مصادر حكومية وعلمية وروابط التحقق.", "research/references.md"], ["تقرير مراجعة الجودة", "review", "نتائج تدقيق المحتوى والمصادر والقيود.", "research/quality_assurance_report.md"]]
};

const lessons = {
  micro: [
    ["الكائنات الدقيقة", "البكتيريا والفطريات والخمائر كائنات خلوية؛ الفيروسات تحتاج خلية عائل للتكاثر."],
    ["تركيب الخلية البكتيرية", "الغشاء والجدار والمادة الوراثية والريبوسومات، وقد توجد تراكيب إضافية حسب النوع."],
    ["Gram-positive وGram-negative", "تقسيم أولي مبني على استجابة صبغة جرام واختلاف الجدار؛ لا يحدد النوع وحده."],
    ["منحنى النمو", "Lag تكيّف، Log نمو أسي، Stationary توازن تقريبي، ثم Death انخفاض الخلايا القابلة للنمو."],
    ["نقي ومختلط", "المزرعة النقية تضم سلالة واحدة موثقة؛ المختلطة تحوي أكثر من كائن وقد تكون مقصودة أو تلوثًا."],
    ["تعقيم وتطهير", "التعقيم عملية موثقة لإزالة/قتل الأحياء الدقيقة القابلة للحياة؛ التطهير يخفضها ولا يضمن التعقيم."],
    ["Aseptic technique", "ممارسات تقلل فرصة دخول التلوث للعينة أو الوسط؛ تعتمد على التدريب وSOP."]
  ],
  culture: [
    ["Stock / Master / Working", "سلسلة حفظ منظمة تقلل فقد الهوية والصفات؛ النقل المتكرر غير المنضبط يسبب تغيرات."],
    ["Inoculum وStarter", "مادة بدء معلومة تُستخدم لبدء نمو أو عملية؛ تحضيرها يتبع خطة معتمدة."],
    ["Liquid وSolid culture", "الوسط السائل يدعم النمو المعلق، والصلب يسمح بفصل ووصف المستعمرات."],
    ["الإنتاج الميكروبي", "اختيار السلالة، التحقق من الهوية، حفظها، تطوير اللقاح، التخمير، الصياغة، ضبط الجودة والتعبئة."],
    ["حساب CFU", "CFU تقدير وحدات قادرة على تكوين مستعمرات، وليس بالضرورة عدد الخلايا المفردة."],
    ["اختبار النقاوة", "الهوية لا تثبت من شكل المستعمرة فقط؛ تستخدم ضوابط وطريقة تعريف ملائمة للسلالة."],
    ["ثبات المنتج", "تُراجع الحيوية والنقاوة والخصائص عبر التخزين وفق مواصفة منتج وطريقة معتمدة."]
  ],
  media: [
    ["Nutrient agar/broth", "أوساط عامة شائعة لدعم أنواع من البكتيريا غير المتطلبة؛ ليست وسطًا تفريقيًا بحد ذاتها."],
    ["LB", "وسط شائع للتطبيقات المخبرية الجزيئية؛ اختيار الوسط يعتمد على السلالة والغرض."],
    ["MacConkey agar", "وسط انتقائي وتفريقي لمجموعات معوية؛ اللون يعطي مؤشرًا لا تشخيصًا نهائيًا."],
    ["PDA وSDA", "أوساط شائعة للفطريات/الخمائر؛ يلزم اتباع SOP لتجنب نمو غير مرغوب."],
    ["Blood agar", "وسط غني؛ عينات الدم والممرضات لا تُعامل إلا بمختبر مؤهل وبروتوكول سلامة."],
    ["King's B", "وسط يستخدم لدعم إظهار صبغات فلورية لبعض Pseudomonas حسب السلالة وظروف الطريقة."]
  ],
  agri: [
    ["PGPR", "بكتيريا منطقة الجذور قد تؤثر في نمو النبات بآليات تعتمد على السلالة والبيئة."],
    ["Rhizobium", "تكوين عقد جذرية وتثبيت نيتروجين تكافلي في بقوليات ملائمة."],
    ["Azotobacter وAzospirillum", "مجموعات قد تساهم في تثبيت النيتروجين أو دعم نمو النبات؛ الأثر ليس مضمونًا لكل منتج."],
    ["إذابة الفوسفات", "بعض الكائنات تزيد إتاحة الفوسفات عبر آليات كيميائية/حيوية؛ لا تغني عن اختبار التربة."],
    ["Mycorrhizae", "تكافل جذري فطري يمكن أن يؤثر في امتصاص الماء والعناصر حسب المضيف والظروف."],
    ["Bacillus وPseudomonas", "أجناس تضم سلالات نافعة وأخرى مختلفة؛ لا تُنسب صفة مفيدة للجنس كله."],
    ["Biofertilizer vs Biopesticide", "السماد الحيوي يستهدف إمداد/إتاحة مغذيات؛ المبيد الحيوي يستهدف آفة/مسببًا؛ والـBiostimulant فئة مختلفة."]
  ],
  equipment: [
    ["Autoclave", "تعقيم بالبخار ضمن دورة موثقة ومتحقق منها. لا تفتحيه تحت ضغط ولا تشغليه دون تدريب."],
    ["Incubator", "يحافظ على ظروف حضانة معتمدة؛ تسجل حالة الجهاز والانحرافات."],
    ["Laminar flow وBSC", "تدفق الهواء النظيف يحمي المنتج غالبًا؛ خزانة السلامة الحيوية مصممة لاحتواء مخاطر محددة وحماية المستخدم والبيئة."],
    ["Microscope", "فحص بصري؛ استخدمي العدسة والعدسة الزيتية حسب الملصق ونظفيها بالطريقة المخصصة."],
    ["Centrifuge", "الفصل بالطرد المركزي؛ اتزان الأنابيب وسلامة الدوار أساسيان."],
    ["pH meter", "قراءة الأس الهيدروجيني بعد معايرة بمحاليل مرجعية صالحة؛ لا تقيسي بجهاز خارج المعايرة."],
    ["Analytical balance", "قياس الكتلة؛ يراجع الاستواء والمعايرة ولا توضع العينة مباشرة على كفة الجهاز."],
    ["Spectrophotometer", "يقيس الامتصاص/النفاذية وفق طول موجي وBlank؛ OD لا يساوي CFU بلا منحنى ملائم."],
    ["Micropipette", "نقل أحجام صغيرة ضمن مجال الجهاز باستخدام tips ملائمة ومعايرة سارية."],
    ["PCR / Gel / ELISA", "أدوات كشف/تحليل جزيئي أو مناعي؛ الضوابط السالبة والموجبة وتدفق العمل ضرورية."]
  ],
  experiments: [
    ["Aseptic technique", "تدريب تحت إشراف على التعامل المنظم ومنع التلوث، لا تنفيذ منزلي."],
    ["Streak / spread / pour plate", "تقنيات زرع لها أغراض مختلفة؛ استخدمي سلالات تعليمية معتمدة وSOP."],
    ["Serial dilution & CFU", "فهم عامل التخفيف، حجم العينة، وضوابط الطريقة؛ لا تخترعي حدود قبول."],
    ["Gram stain", "تصنيف أولي وملاحظة شكلية مع Controls؛ لا يثبت هوية الكائن وحده."],
    ["Growth curve", "قياسات زمنية تربط النمو بالكثافة أو العدد القابل للحياة حسب التصميم."],
    ["Soil microbial analysis", "تحليل يعتمد على نوع العينة والهدف والطريقة؛ العينات البيئية مجهولة الخطر ليست تدريبًا منزليًا."],
    ["PCR / ELISA / gel", "فهم مبدأ الكشف والضوابط وتفسير النتائج؛ أي عمل عملي يلتزم بإشراف ومختبر مناسب."]
  ]
};

const equipment = [
  ["Autoclave", "أوتوكلاف", "تعقيم بالبخار ضمن دورة معتمدة."],
  ["Incubator", "حاضنة", "حفظ ظروف حضانة محددة في SOP."],
  ["Laminar Flow Cabinet", "كابينة تدفق هواء", "حماية المنتج/العمل من جسيمات محمولة؛ لا تضمن حماية المستخدم."],
  ["Biosafety Cabinet", "كابينة سلامة حيوية", "احتواء بيولوجي وحماية المستخدم والبيئة بحسب الفئة والتصميم."],
  ["Hot Air Oven", "فرن هواء ساخن", "تسخين جاف لأغراض معتمدة ومواد متوافقة."],
  ["Microscope", "ميكروسكوب", "تكبير وفحص الشرائح والعينات المحضرة."],
  ["Centrifuge", "جهاز طرد مركزي", "فصل مكونات العينة بالقوة الطاردة المركزية."],
  ["Analytical Balance", "ميزان تحليلي", "قياس الكتلة بدقة ضمن مجال الجهاز."],
  ["pH Meter", "جهاز قياس pH", "قياس الحموضة/القلوية بعد معايرة."],
  ["Spectrophotometer", "سبكتروفوتومتر", "قياس الامتصاص/النفاذية عند طول موجي."],
  ["Vortex Mixer", "فورتكس", "خلط أنابيب مغلقة وفق إجراء آمن."],
  ["Magnetic Stirrer", "مقلب مغناطيسي", "مزج المحاليل؛ وقد يتضمن تسخينًا."],
  ["Water Bath", "حمام مائي", "تسخين متجانس عند ظروف موثقة."],
  ["Colony Counter", "عداد مستعمرات", "مساعدة في عد المستعمرات على أطباق مغلقة."],
  ["Refrigerator", "ثلاجة معملية", "حفظ كواشف ومواد حسب تعليمات المصنع."],
  ["Deep Freezer", "فريزر عميق", "تخزين طويل الأمد لمواد مخصصة بحسب نظام المنشأة."],
  ["Shaker Incubator", "حاضنة هزازة", "حضانة ومزج مزارع سائلة بحسب SOP."],
  ["Orbital Shaker", "هزاز مداري", "مزج الأوعية بطريقة حركة مدارية."],
  ["Micropipette", "مايكروببت", "نقل أحجام دقيقة ضمن نطاق معاير."],
  ["Hemocytometer", "هيموسيتوميتر", "عد خلايا مجهري وفق طريقة مناسبة؛ لا يميز الحيوية وحده."],
  ["PCR Thermal Cycler", "جهاز PCR", "تدوير حراري لتضخيم حمض نووي في workflow مضبوط."],
  ["Gel Electrophoresis", "جهاز ترحيل جل", "فصل جزيئات مشحونة حسب الحجم/الظروف."],
  ["ELISA Reader", "قارئ ELISA", "قراءة امتصاصية آبار الصفيحة."],
  ["Conductivity Meter", "جهاز EC", "قياس التوصيلية الكهربائية للمحلول."],
  ["TDS Meter", "جهاز TDS", "تقدير المواد الصلبة الذائبة بحسب مبدأ الجهاز."]
];

const quizQuestions = [
  { q: "Sterilization is:", ar: "ما المقصود بالتعقيم Sterilization؟", options: ["Reduction only", "A validated process intended to remove or destroy viable microorganisms", "Cleaning visible dirt", "Only pH control"], answer: 1, explain: "التعقيم عملية موثقة ومتحقق منها، ولا يُستدل عليه بالمظهر أو خطوة واحدة فقط." },
  { q: "CFU means:", ar: "اختصار CFU معناه إيه؟", options: ["Colony Forming Unit", "Culture Feed Unit", "Chemical Fiber Unit", "Colony Filter Unit"], answer: 0, explain: "CFU وحدة تكوين مستعمرة؛ تقدير للكائنات القابلة للنمو، وقد تنشأ المستعمرة من تجمع خلايا." },
  { q: "A laminar flow cabinet mainly protects:", ar: "كابينة تدفق الهواء بتحمي إيه أساسًا؟", options: ["The operator from every biological hazard", "The work/product from airborne contamination", "Only waste", "The room from all aerosols"], answer: 1, explain: "Laminar flow مخصص غالبًا لحماية العينة/المنتج، ولا يحل محل Biosafety Cabinet." },
  { q: "An OOS result should be:", ar: "نتيجة خارج المواصفة OOS نتعامل معاها إزاي؟", options: ["Deleted", "Repeated until it passes", "Investigated through the approved quality procedure", "Released immediately"], answer: 2, explain: "يتم حجز/إيقاف قرار الإفراج والتحقيق الموثق وفق إجراءات الجودة؛ لا نكرر الاختبار للوصول لنتيجة مقبولة." },
  { q: "A recent graduate should describe experience by:", ar: "الخريجة الحديثة توصف خبرتها إزاي؟", options: ["Claiming professional work she has not done", "Separating academic practice from professional experience", "Presenting another person's work as her own", "Ignoring all academic practice"], answer: 1, explain: "الصدق يفرق بين الممارسة الجامعية والتدريب والخبرة الوظيفية، مع توضيح الاستعداد للتعلم." },
  { q: "A pure culture is:", ar: "إيه المقصود بمزرعة نقية؟", options: ["A culture containing one intended strain, verified by appropriate checks", "Any liquid medium", "A mix of unknown organisms", "A chemical reagent"], answer: 0, explain: "النقاوة تتطلب تحققًا مناسبًا؛ شكل المستعمرة وحده لا يكفي لتأكيد الهوية." },
  { q: "The log phase is:", ar: "إيه اللي بيحصل في طور Log؟", options: ["Adaptation before active growth", "Rapid exponential growth under suitable conditions", "Only cell death", "A period with no cells"], answer: 1, explain: "طور النمو الأسي يحدث عندما تنقسم الخلايا بسرعة في ظروف مناسبة." },
  { q: "Gram-stain controls are used to:", ar: "ليه بنستخدم ضوابط في صبغة جرام؟", options: ["Replace all identification", "Check method performance", "Replace equipment calibration", "Prove species identity by themselves"], answer: 1, explain: "الضوابط تساعد في التأكد من أداء الصبغة؛ النتيجة لا تثبت هوية النوع وحدها." },
  { q: "Equipment with expired calibration should be:", ar: "جهاز انتهت معايرته نعمل إيه؟", options: ["Used if the reading looks plausible", "Taken out of service and escalated under procedure", "Ignored", "Edited in the log"], answer: 1, explain: "لا يُستخدم الجهاز لنتيجة معتمدة حتى مراجعة الحالة وإعادة المعايرة/التحقق حسب النظام." },
  { q: "The EOS catalogue describes ES 6620/2023 as:", ar: "حسب سجل EOS المتاح، ES 6620/2023 بتخص إيه؟", options: ["Biofertilizers", "A private company SOP", "A crop MRL", "A medical ISO standard"], answer: 0, explain: "سجل EOS يعرضها بعنوان Biofertilizers ويورد بياناتها. النص الكامل والقرار يحتاجان تحققًا من النسخة الرسمية." }
];

const companies = [
  { name: "Royal Food Industries / EL QADY Tea", city: "المنصورة", type: "منتج غذائي / علامة", evidence: "الموقع الرسمي يربط العلامة بالشركة", culture: "غير مثبت", lab: "غير مؤكد", link: "https://royalfoodseg.com/" },
  { name: "QCAP", city: "مصر", type: "معمل اختبارات", evidence: "وزارة الزراعة تذكر نشاط التحليل والاعتماد المنشور", culture: "غير منطبق", lab: "نعم", link: "https://moa.gov.eg/" },
  { name: "GOEIC", city: "مصر", type: "خدمة رقابية", evidence: "بوابة رسمية لخدمات الفحص والتصدير والاستيراد", culture: "لا", lab: "ليس تصنيفها", link: "https://www.goeic.gov.eg/ar" },
  { name: "EGAC", city: "مصر", type: "جهة اعتماد", evidence: "الموقع الرسمي ومجالات اعتماد المختبرات", culture: "لا", lab: "جهة اعتماد", link: "https://egac.gov.eg/" },
  { name: "Agricultural Research Center (ARC)", city: "الجيزة ومحطات بحثية", type: "مركز أبحاث", evidence: "الموقع الرسمي للمركز", culture: "لا يثبت إنتاجًا تجاريًا", lab: "مرافق بحثية", link: "https://www.arc.sci.eg/" }
];

const questionGroups = {
  "HR": ["Tell me about yourself.", "Why do you want this role?", "What are your strengths?", "What is a weakness you are improving?", "How do you handle pressure?", "How do you handle a mistake?", "What are your career goals?", "How do you prioritize tasks?", "How do you respond to feedback?", "What do you do when you do not know an answer?"],
  "Microbiology": ["What is microbiology?", "What is a bacterium?", "How do Gram-positive and Gram-negative bacteria differ?", "What are the phases of the bacterial growth curve?", "What happens during the lag phase?", "What happens during the log phase?", "What is contamination?", "How do sterilization and disinfection differ?", "What is aseptic technique?", "What is the difference between aerobic and anaerobic growth?"],
  "Bacterial Cultures": ["What is a pure culture?", "How does a mixed culture differ from a pure culture?", "What is a stock culture?", "What is a master culture?", "What is a working culture?", "What is an inoculum?", "What is a starter culture?", "What does CFU/mL represent?", "What does CFU/g represent?", "How can culture purity be checked?"],
  "Equipment": ["What is the purpose of an autoclave?", "How do you check an incubator before use?", "How does a laminar-flow cabinet differ from a biosafety cabinet?", "What safety checks are needed before centrifugation?", "What is an analytical balance used for?", "Why is a pH meter calibrated?", "What does a spectrophotometer measure?", "What is a shaker incubator used for?", "What does a PCR thermal cycler do?", "How do you care for a microscope?"],
  "Culture Media": ["What is nutrient agar used for?", "How does nutrient broth differ from agar?", "What is LB medium used for?", "What is MacConkey agar designed to do?", "What is PDA commonly used for?", "What is King's B medium used to observe?", "What is selective medium?", "What is differential medium?", "What is enriched medium?", "How do you choose a general-purpose medium?"],
  "Practical": ["What is a streak-plate technique intended to achieve?", "How does spread plating work in principle?", "What is the pour-plate principle?", "What does Gram staining help you observe?", "Why are serial dilutions used?", "How is CFU estimated from a plate count?", "What controls should accompany media preparation?", "How do you verify an autoclave cycle?", "What is the purpose of a wet mount?", "What records belong in a laboratory worksheet?"],
  "Agricultural Biotechnology": ["What is a biofertilizer?", "What is biological nitrogen fixation?", "What is phosphate solubilization?", "What does PGPR mean?", "What is the role of Rhizobium?", "What is Azotobacter?", "How may Bacillus support plants?", "How may Pseudomonas support plants?", "What are mycorrhizae?", "How does a biostimulant differ from a biofertilizer?"],
  "Biopesticides": ["What is biological control?", "What is Bacillus thuringiensis used for?", "What is Trichoderma used for?", "How do biofertilizers and biopesticides differ?", "What is an entomopathogenic fungus?", "How is a biocontrol claim evaluated?", "Why does microbial product identity matter?", "How can contamination affect a microbial product?", "What does shelf-life mean?", "Why must product claims match registration and label?"],
  "Plant Pathology": ["How do you approach plant-disease diagnosis?", "What may indicate a bacterial plant disease?", "What may indicate a fungal plant disease?", "How are plant viruses commonly detected?", "What is PCR used for in plant testing?", "What is ELISA used for in plant testing?", "Why is representative sampling important?", "How can cross-contamination be prevented?", "What is the purpose of Koch's postulates?", "When are EPPO diagnostic protocols useful?"],
  "Testing": ["What does soil pH indicate?", "What does electrical conductivity indicate?", "What is TDS?", "What is plant-tissue analysis?", "What are indicator organisms in water testing?", "What does water hardness describe?", "When might a laboratory reject a sample?", "What is chain of custody?", "Why include a control sample?", "What is a reference material?"],
  "QC & QA": ["How does quality control differ from quality assurance?", "What is OOS?", "What is a deviation?", "What is CAPA?", "When is retesting allowed?", "What is batch consistency?", "How does the 5 Whys method work?", "What is a fishbone diagram?", "What is FMEA used for?", "Why are raw data and traceability important?"],
  "Standards": ["What does the EOS catalogue list for ES 6620/2023?", "What is ISO/IEC 17025 about?", "What is ISO 7218 about?", "What is EGAC's role?", "What is GOEIC's role?", "How does a mandatory standard differ from an SOP?", "What is a laboratory SOP?", "What is GLP?", "How does method validation differ from verification?", "Why should you read the full standard before citing a limit?"],
  "Export": ["What is a phytosanitary certificate?", "What does MRL mean?", "What is product traceability?", "Why test pesticide residues?", "How should shipment sampling be planned?", "Why do export requirements vary by destination?", "What quality checks may be relevant to crop exports?", "What identity evidence may matter for microbial products?", "Why are labels and claims regulated?", "How should shelf-life claims be supported?"],
  "Troubleshooting": ["What is your first response to suspected fungal contamination?", "How would you investigate low CFU?", "What would you check when no growth is observed?", "How would you investigate an unexpected pH?", "How do you approach inconsistent replicates?", "What if calibration status is invalid?", "What do you do if equipment malfunctions during testing?", "How would you investigate poor culture growth?", "What might destabilize a microbial formulation?", "How do you respond to a failed QC batch?"],
  "Company & Career": ["Why verify the exact identity of a company called Al Qady?", "How do you verify a branch address?", "What would you ask about laboratory training at an interview?", "How does a manufacturer differ from a distributor?", "What evidence would support a bacterial-production claim?", "How would you ask about QC work and SOPs?", "What is a reasonable inference?", "How should unknown company information be reported?", "How do you distinguish a research result from a registered product?", "What should you say if asked about professional lab experience?"]
};

const arabicTerms = [
  [/microbiology/i, "الميكروبيولوجي أو علم الأحياء الدقيقة"],
  [/bacterium|bacteria/i, "البكتيريا"],
  [/gram-positive/i, "البكتيريا موجبة جرام"],
  [/gram-negative/i, "البكتيريا سالبة جرام"],
  [/growth curve/i, "منحنى النمو البكتيري"],
  [/lag phase/i, "طور التهيؤ Lag"],
  [/log phase/i, "طور النمو الأسي Log"],
  [/contamination/i, "التلوث"],
  [/sterilization/i, "التعقيم"],
  [/disinfection/i, "التطهير"],
  [/aseptic technique/i, "تقنية العمل المعقم"],
  [/pure culture/i, "المزرعة النقية"],
  [/mixed culture/i, "المزرعة المختلطة"],
  [/stock culture/i, "المزرعة المحفوظة"],
  [/master culture/i, "المزرعة الأم"],
  [/working culture/i, "مزرعة العمل"],
  [/inoculum/i, "اللقاح الميكروبي Inoculum"],
  [/starter culture/i, "مزرعة البداية"],
  [/cfu\/ml/i, "CFU لكل ملليلتر"],
  [/cfu\/g/i, "CFU لكل جرام"],
  [/autoclave/i, "الأوتوكلاف"],
  [/incubator/i, "الحاضنة"],
  [/laminar-flow cabinet/i, "كابينة تدفق الهواء"],
  [/biosafety cabinet/i, "كابينة السلامة الحيوية"],
  [/centrifugation/i, "الطرد المركزي"],
  [/analytical balance/i, "الميزان التحليلي"],
  [/ph meter/i, "جهاز قياس الأس الهيدروجيني"],
  [/spectrophotometer/i, "السبكتروفوتومتر"],
  [/nutrient agar/i, "Nutrient agar"],
  [/nutrient broth/i, "Nutrient broth"],
  [/macconkey agar/i, "MacConkey agar"],
  [/biofertilizer/i, "السماد الحيوي"],
  [/nitrogen fixation/i, "تثبيت النيتروجين الحيوي"],
  [/phosphate solubilization/i, "إذابة الفوسفات"],
  [/pgpr/i, "بكتيريا محفزة لنمو النبات PGPR"],
  [/rhizobium/i, "بكتيريا Rhizobium"],
  [/azotobacter/i, "بكتيريا Azotobacter"],
  [/pseudomonas/i, "بكتيريا Pseudomonas"],
  [/mycorrhizae/i, "فطريات الميكوريزا"],
  [/biological control/i, "المكافحة الحيوية"],
  [/trichoderma/i, "فطر Trichoderma"],
  [/plant disease/i, "مرض النبات"],
  [/soil ph/i, "الأس الهيدروجيني للتربة"],
  [/electrical conductivity/i, "التوصيلية الكهربائية EC"],
  [/tds/i, "إجمالي المواد الصلبة الذائبة TDS"],
  [/tissue analysis/i, "تحليل الأنسجة النباتية"],
  [/chain of custody/i, "سلسلة توثيق انتقال العينة"],
  [/quality control/i, "ضبط الجودة QC"],
  [/quality assurance/i, "ضمان الجودة QA"],
  [/oos/i, "نتيجة خارج المواصفة OOS"],
  [/deviation/i, "الانحراف عن الإجراء المعتمد"],
  [/capa/i, "الإجراء التصحيحي والوقائي CAPA"],
  [/fmea/i, "تحليل أنماط الفشل وآثاره FMEA"],
  [/iso\/iec 17025/i, "المعيار ISO/IEC 17025"],
  [/iso 7218/i, "المعيار ISO 7218"],
  [/es 6620\/2023/i, "المواصفة المصرية ES 6620/2023"],
  [/phytosanitary certificate/i, "شهادة الصحة النباتية"],
  [/mrl/i, "الحد الأقصى لمتبقيات المبيدات MRL"],
  [/traceability/i, "التتبع Traceability"],
  [/shelf-life/i, "مدة الصلاحية"],
  [/manufacturer|distributor/i, "الشركة المنتجة والموزع"]
];

function arabicQuestion(question) {
  const normalized = question.replace(/[?.]$/, "");
  const term = arabicTerms.find(([pattern]) => pattern.test(normalized))?.[1] || normalized;
  if (/^what is|^what are/i.test(question)) return `ما المقصود بـ ${term}؟`;
  if (/^how do(es)?/i.test(question)) return `إزاي نستخدم أو نتحقق من ${term}؟`;
  if (/^why/i.test(question)) return `ليه مهم ${term}؟`;
  if (/^how/i.test(question)) return `إزاي ${term}؟`;
  if (/^when/i.test(question)) return `إمتى نستخدم أو نراجع ${term}؟`;
  if (/^what would/i.test(question)) return `هتتصرفي إزاي في الموقف الخاص بـ ${term}؟`;
  return `اشرحي بالمصري: ${term}.`;
}

function modelAnswer(category, question) {
  const q = question.toLowerCase();
  if (category === "HR") {
    if (q.includes("yourself")) return "“I am a recent Agriculture graduate majoring in Biotechnology. My university studies introduced me to microbiology and agricultural applications. I am seeking an entry-level role where I can learn under supervision, follow SOPs and build reliable practical experience.”";
    if (q.includes("why do you")) return "“This role matches my Biotechnology background and my interest in applying microbiology to agriculture. I am looking for a structured entry-level opportunity where quality, safety and continuous learning matter.”";
    if (q.includes("strength")) return "“I am organized, careful with records and open to feedback. I know accuracy matters in laboratory work, so I check instructions and ask when something is unclear.”";
    if (q.includes("weakness")) return "“I am still building professional hands-on experience. I address that by reviewing fundamentals, using checklists and asking for supervised practice before carrying out unfamiliar work.”";
    if (q.includes("pressure")) return "“I prioritize by safety, sample integrity and deadlines. If priorities conflict, I communicate early rather than skipping a control or documentation step.”";
    if (q.includes("mistake")) return "“I stop the affected work if needed, preserve the original record, report the issue promptly and follow the deviation procedure. I do not hide or overwrite a result.”";
    if (q.includes("goals")) return "“My near-term goal is to become dependable in an entry-level laboratory or QC role. I want to build verified competence in methods and quality systems before taking on broader responsibility.”";
    if (q.includes("prioritize")) return "“I review urgency, sample stability, safety and the approved schedule, then confirm priorities with the supervisor if there is a conflict.”";
    if (q.includes("feedback")) return "“I listen, clarify the expected change and apply it. I prefer specific feedback because it helps me improve safely and consistently.”";
    return "“I would be honest that I do not know yet. I would explain what I understand, check the approved SOP or reference and ask a qualified supervisor instead of guessing.”";
  }
  if (category === "Microbiology") {
    if (q.includes("gram-positive") || q.includes("gram-negative")) return "“They differ in cell-envelope structure and Gram-stain response. The stain is a preliminary grouping tool, not a stand-alone species identification.”";
    if (q.includes("growth curve")) return "“A typical batch-growth curve includes lag, exponential/log, stationary and decline/death phases. The pattern depends on organism and conditions.”";
    if (q.includes("lag phase")) return "“Cells adapt to the new environment and prepare for growth; the population may not yet be increasing rapidly.”";
    if (q.includes("log phase")) return "“Cells divide rapidly and approximately exponentially under suitable conditions; this phase is often relevant to growth studies.”";
    if (q.includes("sterilization") || q.includes("disinfection")) return "“Sterilization is a validated process intended to remove or destroy viable microorganisms; disinfection reduces contamination but does not necessarily make an item sterile.”";
    if (q.includes("aseptic")) return "“Aseptic technique is a set of controlled practices that reduces contamination during handling. I would use the approved SOP, suitable workspace and PPE.”";
    if (q.includes("contamination")) return "“Contamination is the presence of an unintended microorganism or material. I would isolate the work, document observations and investigate without assuming the source.”";
    if (q.includes("aerobic") || q.includes("anaerobic")) return "“Aerobic organisms use or require oxygen for growth, while anaerobic organisms grow without oxygen; exact oxygen tolerance varies by organism.”";
    return "“Microbiology studies microorganisms such as bacteria, fungi, yeasts and viruses, their structure, growth and interactions. In agriculture it informs soil health, plant disease and microbial products.”";
  }
  if (category === "Bacterial Cultures") {
    if (q.includes("pure culture")) return "“A pure culture contains the intended strain without detectable unwanted organisms, as supported by suitable purity checks. Colony appearance alone is not enough.”";
    if (q.includes("mixed culture")) return "“A mixed culture contains multiple microbial types. It may be intentional in a defined consortium or an unwanted contamination, depending on the product and method.”";
    if (q.includes("stock") || q.includes("master") || q.includes("working")) return "“These are controlled levels of strain preservation and routine use. The exact naming and transfer limits follow the laboratory's strain-management SOP.”";
    if (q.includes("inoculum") || q.includes("starter")) return "“An inoculum or starter is a characterized culture used to initiate a process. Its identity, condition and preparation must meet the process SOP.”";
    if (q.includes("cfu")) return "“CFU is a viable-count estimate based on colonies produced under a defined method. The calculation accounts for dilution and plated volume; it does not necessarily equal individual cell number.”";
    return "“I would control strain identity and storage, prepare inoculum under SOP, monitor fermentation, formulate and package, then test identity, viability, purity and stability using product-specific approved criteria.”";
  }
  if (category === "Equipment") {
    if (q.includes("laminar") || q.includes("biosafety")) return "“A laminar-flow clean bench primarily protects the work from particles. A biosafety cabinet is designed for containment and protection according to its class and certification. They are not interchangeable.”";
    if (q.includes("autoclave")) return "“An autoclave uses saturated steam under pressure in a validated cycle. I would check load suitability, cycle records and indicators under SOP, and never open it while pressurized.”";
    if (q.includes("incubator")) return "“I would verify its status, temperature record, alarms and maintenance/calibration status, then document use and any excursion according to procedure.”";
    if (q.includes("centrifuge")) return "“I would inspect rotor and tubes, balance the load as trained, secure the lid and wait for the rotor to stop before opening. Vibration or damage means stop and report.”";
    if (q.includes("balance")) return "“I would check level and calibration status, use a suitable weighing vessel, avoid drafts and record the value and balance ID as required.”";
    if (q.includes("ph meter")) return "“Calibration uses suitable traceable buffers and the approved procedure. I would inspect and rinse the electrode, record calibration status and investigate an unstable reading.”";
    if (q.includes("spectrophotometer")) return "“It measures light absorbance or transmission at a selected wavelength. A blank and reference controls are important; optical density alone does not equal viable count.”";
    return "“Before operating, I confirm training, instrument status and method requirements. I follow the manufacturer instructions and SOP, record equipment ID and report any fault rather than improvising.”";
  }
  if (category === "Culture Media") {
    if (q.includes("macconkey")) return "“MacConkey is selective and differential for certain Gram-negative enteric bacteria, including lactose-fermentation differentiation. It is not a universal identification test.”";
    if (q.includes("pda")) return "“Potato dextrose agar is commonly used to support fungi and yeasts. Use depends on organism and validated method.”";
    if (q.includes("king")) return "“King's B medium can support observation of fluorescent pigment for some Pseudomonas strains; appearance must be interpreted with controls and identification methods.”";
    if (q.includes("selective")) return "“Selective media inhibit some organisms while permitting others to grow.”";
    if (q.includes("differential")) return "“Differential media display visible biochemical or growth differences between organisms; the reaction is presumptive, not definitive identification.”";
    if (q.includes("enriched")) return "“Enriched media contain additional nutrients to support more demanding organisms; handling is determined by risk assessment and SOP.”";
    return "“Medium selection is based on the target organism, test purpose and approved method. I check label, expiry, lot, preparation record and sterility controls.”";
  }
  if (category === "Practical") {
    if (q.includes("streak")) return "“Streak plating progressively separates cells over a solid surface to obtain isolated colonies. It requires an approved nonpathogenic reference strain and aseptic technique.”";
    if (q.includes("spread")) return "“In spread plating, a measured diluted sample is distributed over the agar surface so colonies can be counted or isolated, following the validated method.”";
    if (q.includes("pour")) return "“In pour plating, sample is combined with suitable molten medium under an approved procedure. Temperature and timing are method-specific; I would follow the SOP.”";
    if (q.includes("serial dilution")) return "“Serial dilution reduces concentration in defined steps to bring samples into a countable range. Accurate mixing, pipetting and recording each dilution are essential.”";
    if (q.includes("cfu")) return "“CFU per volume or mass is based on colonies, dilution factor and amount plated. I would use only the accepted count range and formula in the referenced SOP.”";
    if (q.includes("gram")) return "“Gram staining differentiates cell-wall staining patterns using a controlled sequence and known controls. I would interpret it as a preliminary observation, not species confirmation.”";
    if (q.includes("autoclave")) return "“I review the recorded physical cycle parameters and the required chemical/biological indicators according to the validation and routine monitoring plan.”";
    return "“I use a controlled method, verified equipment, suitable controls and traceable sample IDs. I document raw data and deviations and ask for supervision for any technique I have not been trained on.”";
  }
  if (category === "Agricultural Biotechnology") {
    if (q.includes("rhizobium")) return "“Compatible Rhizobium strains form nodules with appropriate legumes and can fix atmospheric nitrogen symbiotically. Host and strain compatibility matters.”";
    if (q.includes("azotobacter")) return "“Azotobacter is a free-living bacterial group that includes nitrogen-fixing species; field benefit depends on strain, product quality and conditions.”";
    if (q.includes("pgpr")) return "“PGPR means plant-growth-promoting rhizobacteria. Potential mechanisms include nutrient mobilization, hormone effects and antagonism, but effects are strain- and context-specific.”";
    if (q.includes("nitrogen")) return "“Biological nitrogen fixation converts atmospheric nitrogen into biologically usable forms through nitrogenase in suitable microbes and conditions.”";
    if (q.includes("phosphate")) return "“Some microbes can improve phosphate availability through solubilization or mineralization. Soil chemistry and crop response still need measurement.”";
    if (q.includes("mycorrhiza")) return "“Mycorrhizal fungi form associations with plant roots and may help nutrient and water acquisition. Benefit depends on plant, soil and fungal compatibility.”";
    if (q.includes("biostimulant")) return "“A biostimulant supports plant processes or nutrient-use efficiency; it is not automatically a fertilizer or pesticide. Product claims and legal definitions matter.”";
    return "“A biofertilizer is a product with beneficial microorganisms intended to support nutrient availability or plant nutrition. Strain identity, viability, quality and appropriate crop use must be verified.”";
  }
  if (category === "Biopesticides") {
    if (q.includes("bacillus thuringiensis") || q.includes("bt")) return "“B. thuringiensis produces insect-active proteins in certain strains. The target pest and use must match the registered product label.”";
    if (q.includes("trichoderma")) return "“Some Trichoderma strains are used in biological control or plant-support products. Activity is strain-specific and does not establish registration or field efficacy by itself.”";
    if (q.includes("entomopathogenic")) return "“Entomopathogenic fungi infect susceptible insects under suitable conditions. Target, formulation and approved label determine practical use.”";
    if (q.includes("biofertilizer") && q.includes("biopesticide")) return "“Biofertilizers are intended for nutrient support; biopesticides target pests or pathogens. A microorganism or product must be classified by its verified claim and registration.”";
    return "“Biological control uses beneficial organisms or their products to suppress pests or pathogens. Research findings are not automatically commercial approval; registration and label must be checked.”";
  }
  if (category === "Plant Pathology") {
    if (q.includes("pcr")) return "“PCR detects a targeted nucleic-acid sequence. Controls and validated primers/method are required; detection must be interpreted with sampling and symptoms.”";
    if (q.includes("elisa")) return "“ELISA uses antigen-antibody binding and an enzyme signal to detect a target. Kit controls, cutoffs and the validated interpretation guide are essential.”";
    if (q.includes("koch")) return "“Koch's postulates are a classical framework linking a microorganism to disease, with limits for unculturable or complex diseases; modern diagnostics may complement them.”";
    if (q.includes("sampling")) return "“Representative sampling preserves the chance of detecting the cause. Record plant part, location, symptoms, time and storage/transport conditions.”";
    return "“I combine field history, symptom pattern and fit-for-purpose validated tests. A single symptom or colony appearance is not enough to identify a pathogen.”";
  }
  if (category === "Testing") {
    if (q.includes("soil ph")) return "“Soil pH describes acidity or alkalinity measured by a defined soil-to-solution method; interpretation depends on crop, soil and method.”";
    if (q.includes("conductivity") || q.includes("electrical")) return "“Electrical conductivity indicates the ability of a solution to conduct current and is related to dissolved ions. It is not itself a complete salinity diagnosis.”";
    if (q.includes("tds")) return "“TDS is an estimate or measurement of dissolved solids. Meter-derived values can be conversion-based and method-dependent.”";
    if (q.includes("chain of custody")) return "“Chain of custody documents who collected, transferred, received and handled a sample, preserving traceability.”";
    if (q.includes("reject")) return "“I compare the sample with documented acceptance criteria—identity, container, volume, condition and transport—and record a rejection reason for review.”";
    return "“I first confirm the sample matrix and intended use, select an applicable validated method, verify equipment and controls, then review and report results with limitations.”";
  }
  if (category === "QC & QA") {
    if (q.includes("quality control") || q.includes("quality assurance")) return "“QC checks that a specific material or result meets defined requirements. QA is the broader system that makes processes reliable and prevents quality failures.”";
    if (q.includes("oos")) return "“OOS means a result outside an approved specification. Preserve data and sample, notify QA and investigate under the formal procedure; do not test into compliance.”";
    if (q.includes("capa")) return "“CAPA means corrective and preventive action: address the confirmed cause and reduce recurrence, with documented effectiveness checks.”";
    if (q.includes("deviation")) return "“A deviation is a departure from an approved procedure or requirement. It is recorded, assessed for impact and handled through the quality system.”";
    if (q.includes("retesting")) return "“Retesting is allowed only under an approved rationale and procedure after reviewing the initial result; repeated testing to obtain a pass is not acceptable.”";
    return "“I would preserve raw data, identify the affected samples/batches, assess impact, document the investigation and follow QA-approved corrective actions.”";
  }
  if (category === "Standards") {
    if (q.includes("6620")) return "“The EOS catalogue lists ES 6620/2023 as Biofertilizers and associates it with decision 502/2023. The public catalogue does not provide the full technical text, so I would not state limits without the official standard.”";
    if (q.includes("17025")) return "“ISO/IEC 17025 specifies competence requirements for testing and calibration laboratories. A laboratory's accreditation scope and specific method must be checked separately.”";
    if (q.includes("7218")) return "“ISO 7218 provides general requirements and guidance for microbiological examinations in the food chain. Egyptian adoption or mandatory status must be verified rather than assumed.”";
    if (q.includes("egac")) return "“EGAC is Egypt's national accreditation body. I would verify an individual lab's current certificate and scope, not infer accreditation from its name.”";
    if (q.includes("goeic")) return "“GOEIC provides export/import control, inspection and related services. The applicable service depends on product and shipment.”";
    return "“A standard or regulation is not the same as an internal SOP. I would identify the issuer, edition, scope and legal status and read the authoritative text before applying requirements.”";
  }
  if (category === "Export") {
    if (q.includes("phytosanitary")) return "“A phytosanitary certificate is issued by the competent plant-protection authority to attest plant-health requirements for a shipment, based on applicable destination rules.”";
    if (q.includes("mrl")) return "“MRL is the maximum residue limit established for a pesticide/commodity combination in a jurisdiction. Limits vary; check the importing market's current official database.”";
    if (q.includes("traceability")) return "“Traceability links product lots to production, treatment, sampling and shipment records so material can be tracked through the supply chain.”";
    if (q.includes("destination")) return "“Importing-country requirements vary by commodity, origin, intended use and current legislation. Verify with the destination authority and official importer instructions.”";
    return "“Crop exports and microbial-product exports have different requirements. I would establish product identity, destination, HS code and intended use before confirming tests or documents.”";
  }
  if (category === "Troubleshooting") {
    if (q.includes("fungal contamination")) return "“Stop affected work, contain and label material, preserve records, notify the supervisor and investigate sample, media, workspace, equipment and handling against controls.”";
    if (q.includes("low cfu")) return "“Hold any release decision and review sample condition, dilution and volume calculations, media lot, incubation record, controls, equipment status and method. Retest only through approved OOS procedure.”";
    if (q.includes("no growth")) return "“Review strain viability, medium lot and preparation, sample/inoculum, conditions, instrument records and positive/negative controls. Do not change conditions without authorization.”";
    if (q.includes("calibration")) return "“Stop using the affected equipment for reportable work, identify impacted results, notify QA and follow calibration and impact-assessment procedures.”";
    if (q.includes("batch")) return "“Place the batch on hold, protect original data and sample, open an approved investigation, assess product and process records, and release only with documented QA authorization.”";
    return "“I use a structured cause review: sample and transport, materials/media, equipment/calibration, method, operator training, contamination, calculations and records. Document evidence and escalate.”";
  }
  if (category === "Company & Career") {
    if (q.includes("al qady")) return "“Several businesses use similar spellings. I would identify the exact legal/trading entity and verify it from its official website or documents before attributing locations or products.”";
    if (q.includes("branch")) return "“I would look for a company-published address or direct written confirmation and note the check date. A directory listing alone does not confirm an official branch.”";
    if (q.includes("manufacturer differs")) return "“A manufacturer makes or formulates a product; a distributor sells or supplies it. Confirm the actual role from official evidence, not the general sector.”";
    if (q.includes("production claim")) return "“I would seek official product/registration or facility evidence that names microbial production. Selling an agricultural product does not prove production of bacterial cultures.”";
    if (q.includes("professional lab experience")) return "“I am a recent graduate and do not have professional laboratory employment. I can describe my academic laboratory practice accurately and am ready to learn under supervision.”";
    return "“I would state verified facts, label reasonable inference separately and record missing information as unknown. I would ask the employer directly rather than guess.”";
  }
  return "“I would explain the scientific principle, verify the relevant method and controls, work within my training and follow the approved SOP. If uncertain, I would consult the supervisor rather than guess.”";
}

const interviewBank = Object.entries(questionGroups).flatMap(([category, questions]) =>
  questions.map((question, index) => ({
    id: 0,
    category,
    difficulty: index < 3 ? "أساسي" : index < 7 ? "متوسط" : "متقدم",
    question,
    arabic: arabicQuestion(question),
    answer: modelAnswer(category, question),
    explanation: "للمبتدئة: ابدئي بالمبدأ، ثم اربطيه بالعينة أو الجهاز أو الجودة. لا تذكري حدًا رقميًا أو إجراءً عمليًا إلا لو كان موثقًا في الطريقة المعتمدة.",
    terms: `${category} · SOP · Controls · Documentation`,
    followUp: "What would you check or document before acting?",
    followUpAnswer: "I would check the sample identity and condition, approved method, equipment status, controls and safety requirements, then document the work and escalate uncertainty."
  }))
).map((question, index) => ({ ...question, id: index + 1 }));

const weekPlan = [
  ["اليوم 1 · أساسيات الميكروبيولوجي", "Bacteria, fungi, Gram staining, growth curve, contamination and aseptic technique.", "micro"],
  ["اليوم 2 · المزارع والأوساط", "Stock/working cultures, inoculum, media selection, CFU and product quality.", "culture"],
  ["اليوم 3 · الأجهزة والسلامة", "Autoclave, incubator, BSC, pipettes, calibration and safe records.", "equipment"],
  ["اليوم 4 · الاختبارات", "Aseptic work, plating concepts, Gram stain, pH, PCR/ELISA principles.", "experiments"],
  ["اليوم 5 · تطبيقات زراعية", "Biofertilizers, biopesticides, crops and interpretation limits.", "agri"],
  ["اليوم 6 · الجودة واللوائح", "QC/QA, OOS, CAPA, ES 6620 evidence and export variation.", "standards"],
  ["اليوم 7 · المقابلات", "Honest graduate introduction, interview bank, scenarios and mock practice.", "interview"]
];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function sectionHeader(title, description = "") {
  return `<header class="section-head"><div><h1>${escapeHtml(title)}</h1>${description ? `<p>${escapeHtml(description)}</p>` : ""}</div></header>`;
}

function card(title, description, options = {}) {
  const { tag = "", route = "", href = "", action = "", actionLabel = "افتحي", className = "" } = options;
  const content = `${tag ? `<span class="tag">${escapeHtml(tag)}</span>` : ""}<h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p>`;
  if (href) return `<article class="card lesson-card ${className}">${content}<a class="btn secondary" href="${escapeHtml(href)}" target="_blank" rel="noopener">${actionLabel}</a></article>`;
  if (route) return `<a class="card card-link ${className}" href="#${escapeHtml(route)}">${content}<span class="btn secondary">${actionLabel}</span></a>`;
  if (action) return `<article class="card ${className}">${content}<button class="btn secondary" type="button" data-action="${escapeHtml(action)}">${actionLabel}</button></article>`;
  return `<article class="card ${className}">${content}</article>`;
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

function syncNav() {
  const current = getRoute();
  $("#mainNav").innerHTML = navGroups.map((group, index) => {
    const containsActive = group.items.some(([id]) => id === current);
    const open = containsActive || index === 0;
    const links = group.items.map(([id, title]) =>
      `<a href="#${id}" data-route="${id}" class="${id === current ? "active" : ""}" ${id === current ? 'aria-current="page"' : ""}>${escapeHtml(title)}</a>`
    ).join("");
    return `<details class="nav-group" ${open ? "open" : ""}><summary>${escapeHtml(group.name)}</summary><div class="nav-links">${links}</div></details>`;
  }).join("");
}

function getRoute() {
  const route = location.hash.slice(1);
  if (/^equipment-\d+$/.test(route)) return route;
  return labels[route] ? route : "dashboard";
}

function getCompleted() {
  const completed = readStore(STORAGE.completed, []);
  return Array.isArray(completed) ? completed : [];
}

function markCompleted(route) {
  const completed = getCompleted();
  if (!completed.includes(route)) {
    completed.push(route);
    writeStore(STORAGE.completed, completed);
  }
  showToast("اتحفظ الدرس ضمن تقدمك.");
  renderRoute(route);
}

function renderDashboard() {
  const completed = getCompleted();
  const percent = Math.round((completed.length / Object.keys(resources).length) * 100);
  const quizResults = readStore(STORAGE.quiz, []);
  const assessmentResults = readStore(STORAGE.assessments, {});
  const lastQuiz = Array.isArray(quizResults) ? quizResults.at(-1) : null;
  const pre = assessmentResults.pre;
  const post = assessmentResults.post;
  return `
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow-chip">مسار للخريجة حديثة التخرج</span>
        <h1>اتعلمي أساسيات المعمل الزراعي خطوة بخطوة</h1>
        <p>شرح عربي مبسط مع المصطلحات العلمية، ومراجع تساعدك تجهزي للممارسة والمقابلات بصدق وثقة.</p>
        <div class="hero-actions">
          <a class="btn" href="#start">ابدئي من هنا</a>
          <a class="btn secondary" href="#interview">تدربي على المقابلة</a>
        </div>
      </div>
      <img class="hero-img" src="assets/images/laboratory-work.jpg" alt="باحث يعمل في معمل تعليمي">
    </section>
    <div class="grid" aria-label="ملخص تقدمك">
      <article class="card stat-card"><div><strong>${completed.length}</strong><br><span>دروس تمّت مراجعتها</span></div><span class="tag">${percent}% من أقسام الدروس</span></article>
      <article class="card stat-card"><div><strong>${lastQuiz ? `${lastQuiz.score}/${lastQuiz.total}` : "—"}</strong><br><span>آخر اختبار تعليمي</span></div><a href="#quiz" class="btn secondary">ابدئي اختبارًا</a></article>
      <article class="card stat-card"><div><strong>${pre ? `${pre.score}/${pre.total}` : "—"}</strong><br><span>قياس قبل التدريب</span></div><span class="tag">${post ? `بعد التدريب ${post.score}/${post.total}` : "لم يكتمل بعد"}</span></article>
    </div>
    <div class="callout"><strong>مهم:</strong> الاختبار التعليمي يعطي تصحيحًا فوريًا. قياس قبل/بعد يسجل نتيجتين منفصلتين لمتابعة التحسن.</div>
    <section>
      ${sectionHeader("ابدئي بالمسار المناسب", "مداخل مباشرة لأهم أقسام التعلم")}
      <div class="grid">
        ${card("أساسيات الميكروبيولوجي", "ابدئي بالكائنات الدقيقة والنمو والتلوث والتقنية المعقمة.", { tag: "المسار 1", route: "micro" })}
        ${card("التدريب العملي", "الأجهزة والتجارب والمفاهيم التي ستقابلك في المعمل.", { tag: "المسار 2", route: "equipment" })}
        ${card("التكنولوجيا الحيوية الزراعية", "الميكروبات النافعة والتطبيقات على المحاصيل.", { tag: "المسار 3", route: "agri" })}
        ${card("المهنة والمقابلة", "أسئلة مقابلات وسيناريوهات وإجابات مناسبة لخريجة جديدة.", { tag: "المسار 4", route: "interview" })}
      </div>
    </section>
    <section>
      ${sectionHeader("محتواك المحفوظ", "كل الشروحات التفصيلية الأصلية ما زالت موجودة ويمكن فتحها من أقسامها.")}
      <div class="grid">
        ${card("خطة المذاكرة", "قائمة أسبوعية تحفظ إنجاز كل يوم على جهازك.", { route: "plan" })}
        ${card("المصطلحات", "ترجمة مبسطة للمصطلحات التي تتكرر في المعامل.", { route: "glossary" })}
        ${card("قاعدة جهات السوق", "جهات بمصادر معلنة مع فصل المجهول عن المؤكد.", { route: "companies" })}
      </div>
    </section>`;
}

function renderStart() {
  return `${sectionHeader("ابدئي من هنا", "خريطة قصيرة توضّح كيف تستخدمي المنصة بدون افتراض خبرة عملية سابقة.")}
    <div class="grid">
      ${card("1. خدي الأساس", "راجعي مبادئ البكتيريا والفطريات والنمو والتلوث.", { route: "micro", tag: "تعلم" })}
      ${card("2. اتعرفي على المعمل", "افهمي وظيفة الأجهزة والتجارب قبل التعامل العملي.", { route: "equipment", tag: "تطبيق" })}
      ${card("3. اربطي العلم بالزراعة", "تعلمي الأسمدة الحيوية والمكافحة الحيوية وحدود الادعاءات.", { route: "agri", tag: "تطبيق زراعي" })}
      ${card("4. راجعي الجودة", "التوثيق وOOS وCAPA وعدم التلاعب بالنتائج.", { route: "qcqa", tag: "مهنة" })}
      ${card("5. استعدي للمقابلة", "قدّمي خبرتك الجامعية بصدق ولا تدّعي خبرة عمل.", { route: "interview", tag: "مقابلة" })}
      ${card("6. قيسي تقدمك", "اعملي قياسًا قبليًا ثم أعيديه بعد المراجعة.", { route: "assessment", tag: "تقييم" })}
    </div>
    <div class="callout warning"><strong>قاعدة السلامة:</strong> هذه منصة تعليمية وليست بديلًا عن تدريب معتمد أو SOP. لا تنفذي تجارب على عينات مجهولة أو ممرضة، ولا تشغلي جهازًا دون إشراف.</div>
    <div class="card"><h2>نموذج صادق للتعريف بنفسك</h2><p lang="en" dir="ltr">“I am a recent Agriculture graduate majoring in Biotechnology. I have academic knowledge and university laboratory practice, and I am looking for an entry-level role where I can learn under supervision and follow approved procedures.”</p><p>بالمصري: أنا خريجة زراعة تخصص Biotechnology. عندي أساس علمي وممارسة معملية جامعية، وبدور على فرصة بداية أتعلم فيها تحت إشراف وألتزم بالإجراءات المعتمدة.</p><a class="btn secondary" href="interview/hr_questions.md" target="_blank" rel="noopener">اقرئي أسئلة HR</a></div>`;
}

function renderLessons(route) {
  const title = labels[route];
  const items = lessons[route] || [];
  const resourceCards = (resources[route] || []).map(([name, tag, description, href]) =>
    card(name, description, { href, tag, actionLabel: "افتحي الدليل الكامل" })
  ).join("");
  const lessonCards = items.map(([name, description], index) =>
    `<article class="card lesson-card"><span class="tag">درس ${index + 1}</span><h2>${escapeHtml(name)}</h2><p>${escapeHtml(description)}</p></article>`
  ).join("");
  return `${sectionHeader(title, "شرح مختصر للمراجعة السريعة، مع رابط للدليل التعليمي الكامل المحفوظ محليًا.")}
    ${lessonCards ? `<div class="grid">${lessonCards}</div>` : ""}
    ${resourceCards ? `<section>${sectionHeader("الدليل التفصيلي", "ملفات Markdown محلية مرفقة بالمشروع.")}<div class="grid">${resourceCards}</div></section>` : ""}
    ${route !== "start" ? `<button class="btn" type="button" data-action="mark-complete" data-route="${route}">تمت مراجعة القسم</button>` : ""}
    ${route === "experiments" || route === "culture" ? `<div class="callout warning">أي خطوات تنفيذية يجب أن تتبع SOP معتمدًا وتدريبًا مباشرًا؛ لا توجد بروتوكولات تشغيل للميكروبات المجهولة هنا.</div>` : ""}`;
}

function renderEquipment() {
  const query = $("#equipmentSearch")?.value || "";
  const matches = equipment.filter(item => item.join(" ").toLocaleLowerCase().includes(query.toLocaleLowerCase()));
  return `${sectionHeader("الأجهزة المعملية", "اختاري جهازًا لعرض الغرض والمبدأ وإرشادات الاستخدام الآمن.")}
    <div class="toolbar"><label class="search"><span aria-hidden="true">⌕</span><input id="equipmentSearch" type="search" value="${escapeHtml(query)}" placeholder="ابحثي باسم الجهاز أو استخدامه" aria-label="بحث الأجهزة"></label></div>
    <p class="results-title">${matches.length} جهازًا</p>
    ${matches.length ? `<div class="grid">${matches.map((item, index) => card(item[0], item[2], { tag: item[1], actionLabel: "التفاصيل", className: "equipment-card", route: `equipment-${equipment.indexOf(item)}` })).join("")}</div>` : `<div class="empty-state">مفيش جهاز مطابق. جرّبي كلمة أبسط.</div>`}
    <div class="callout">Laminar Flow Cabinet يحمي العمل/المنتج أساسًا، بينما Biosafety Cabinet مخصص للاحتواء بحسب الفئة. لا تستخدميهما بالتبادل.</div>
    <a class="btn secondary" href="learning/laboratory_equipment.md" target="_blank" rel="noopener">افتحي دليل الأجهزة الكامل</a>`;
}

function renderEquipmentDetail(index) {
  const item = equipment[index];
  if (!item) return renderEquipment();
  return `${sectionHeader(item[0], item[1])}
    <article class="card reading-content">
      <div><h3>الوظيفة</h3><p>${escapeHtml(item[2])}</p></div>
      <div><h3>قبل الاستخدام</h3><p>راجعي حالة الجهاز، ملحقاته، سجل المعايرة/الصيانة، وتعليمات التشغيل المعتمدة.</p></div>
      <div><h3>أثناء الاستخدام</h3><p>اتبعي تدريبك وSOP وتعليمات الشركة الصانعة، وسجلي الظروف وأي انحراف.</p></div>
      <div><h3>بعد الاستخدام والسلامة</h3><p>أوقفي الجهاز ونظفيه أو خزنيه بالطريقة المعتمدة. لا تفتحي جهازًا مضغوطًا أو متحركًا، ولا تحاولي إصلاحه بنفسك.</p></div>
      <div class="callout"><strong>سؤال مقابلة:</strong> ما فحص ما قبل التشغيل؟ ما الذي تسجلينه؟ ومتى توقفين الاستخدام وتبلغين المشرف؟</div>
      <div class="card-actions"><button class="btn secondary" type="button" data-action="navigate" data-route="equipment">رجوع لمكتبة الأجهزة</button><a class="btn secondary" href="learning/laboratory_equipment.md" target="_blank" rel="noopener">الدليل الكامل</a></div>
    </article>`;
}

function renderCompanies() {
  const query = $("#companySearch")?.value || "";
  const type = $("#companyType")?.value || "الكل";
  const matches = companies.filter(company => {
    const searchable = `${company.name} ${company.city} ${company.type} ${company.evidence}`.toLocaleLowerCase();
    return searchable.includes(query.toLocaleLowerCase()) && (type === "الكل" || company.type === type);
  });
  return `${sectionHeader("جهات ومؤسسات في السوق المصري", "قاعدة محدودة؛ لا نفترض أن أي جهة تنتج مزارع بكتيرية دون دليل.")}
    <div class="toolbar">
      <label class="search"><span aria-hidden="true">⌕</span><input id="companySearch" type="search" value="${escapeHtml(query)}" placeholder="الاسم أو المدينة أو النشاط" aria-label="بحث الجهات"></label>
      <select id="companyType" aria-label="تصفية نوع الجهة"><option ${type === "الكل" ? "selected" : ""}>الكل</option>${[...new Set(companies.map(item => item.type))].map(option => `<option ${type === option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select>
    </div>
    <p class="results-title">${matches.length} جهات مطابقة</p>
    ${matches.length ? `<div class="table-wrap"><table class="table"><thead><tr><th>الجهة</th><th>المكان</th><th>التصنيف</th><th>دليل النشاط</th><th>إنتاج مزارع</th><th>المعمل</th><th>مصدر</th></tr></thead><tbody>${matches.map(company => `<tr><td>${escapeHtml(company.name)}</td><td>${escapeHtml(company.city)}</td><td>${escapeHtml(company.type)}</td><td>${escapeHtml(company.evidence)}</td><td>${escapeHtml(company.culture)}</td><td>${escapeHtml(company.lab)}</td><td><a href="${escapeHtml(company.link)}" target="_blank" rel="noopener">الموقع الرسمي</a></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty-state">لا توجد جهة مطابقة. جربي مدينة أو نشاطًا مختلفًا.</div>`}
    <div class="callout warning">قاعدة البيانات ليست حصرًا كاملًا. بيانات الفروع والشهادات تحتاج مراجعة المصادر الرسمية الحالية قبل التقديم.</div>
    <div class="grid">${(resources.companies || []).map(([name, tag, description, href]) => card(name, description, { href, tag, actionLabel: "افتحي التقرير" })).join("")}</div>`;
}

function renderQuiz() {
  const session = appState.quiz;
  if (!session) {
    return `${sectionHeader("اختبار تعليمي", "اختاري إجابة واحدة؛ ستظهر الإجابة الصحيحة والتفسير بعد الاختيار.")}
      <article class="quiz-card"><p>الاختبار من ${quizQuestions.length} أسئلة. يمكنك إعادة المحاولة، ويحفظ آخر سجل على هذا الجهاز.</p><button class="btn" type="button" data-action="quiz-start">ابدئي الاختبار</button></article>
      ${renderQuizHistory()}`;
  }
  if (session.index >= quizQuestions.length) {
    const result = session.score;
    const history = readStore(STORAGE.quiz, []);
    const records = Array.isArray(history) ? history : [];
    if (!session.saved) {
      records.push({ score: result, total: quizQuestions.length, at: new Date().toISOString() });
      writeStore(STORAGE.quiz, records.slice(-10));
      session.saved = true;
    }
    return `${sectionHeader("نتيجة الاختبار التعليمي", "راجعي الإجابات ثم أعيدي الاختبار لو حابة.")}
      <article class="quiz-card"><p><strong>نتيجتك: ${result} من ${quizQuestions.length}</strong></p><div class="progress-track"><span style="width:${Math.round(result / quizQuestions.length * 100)}%"></span></div><p>نتيجة تدريبية وليست قياسًا قبليًا/بعديًا.</p><div class="card-actions"><button class="btn" type="button" data-action="quiz-retry">إعادة الاختبار</button><button class="btn secondary" type="button" data-action="navigate" data-route="dashboard">العودة للرئيسية</button></div></article>
      ${renderQuizHistory()}`;
  }
  const question = quizQuestions[session.index];
  const selected = session.selected;
  const showFeedback = selected !== null;
  return `${sectionHeader("اختبار تعليمي", "الإجابة مرة واحدة لكل سؤال؛ التفسير يظهر قبل الانتقال للسؤال التالي.")}
    <article class="quiz-card" data-quiz-index="${session.index}">
      <div class="quiz-meta"><span>سؤال ${session.index + 1} من ${quizQuestions.length}</span><span>النتيجة الحالية: ${session.score}</span></div>
      <h2>${escapeHtml(question.q)}</h2><p>${escapeHtml(question.ar)}</p>
      <div class="options">${question.options.map((option, index) => {
        let stateClass = "";
        if (showFeedback && index === question.answer) stateClass = "correct";
        else if (showFeedback && index === selected) stateClass = "incorrect";
        return `<button class="option ${stateClass}" type="button" data-action="quiz-answer" data-index="${index}" aria-pressed="${selected === index}" ${showFeedback ? "disabled" : ""}>${escapeHtml(option)}</button>`;
      }).join("")}</div>
      ${showFeedback ? `<div class="feedback ${selected === question.answer ? "correct" : "incorrect"}" role="status"><strong>${selected === question.answer ? "إجابة صحيحة" : "الإجابة الصحيحة موضحة بالأخضر"}</strong><p>${escapeHtml(question.explain)}</p><button class="btn" type="button" data-action="quiz-next">${session.index === quizQuestions.length - 1 ? "عرض النتيجة" : "السؤال التالي"}</button></div>` : ""}
    </article>`;
}

function renderQuizHistory() {
  const records = readStore(STORAGE.quiz, []);
  const last = Array.isArray(records) ? records.at(-1) : null;
  return last ? `<p class="results-title">آخر نتيجة محفوظة: ${last.score} من ${last.total}</p>` : "";
}

function renderAssessment() {
  const assessment = appState.assessment;
  if (!assessment) {
    const results = readStore(STORAGE.assessments, {});
    return `${sectionHeader("قياس المعرفة قبل وبعد", "اختبار قياس منفصل عن الاختبار التعليمي؛ لا يظهر تصحيحًا أثناء القياس.")}
      <div class="callout">اعملي القياس القبلي قبل المذاكرة، ثم أعيدي القياس البعدي بعد مراجعة المحتوى. تُحفظ الدرجتان منفصلتين.</div>
      <div class="grid">
        <article class="card"><span class="tag">Pre · قبل التدريب</span><h2>القياس القبلي</h2><p>${results.pre ? `آخر نتيجة: ${results.pre.score}/${results.pre.total}` : "لم يسجل بعد."}</p><button class="btn" type="button" data-action="assessment-start" data-phase="pre">ابدئي القياس القبلي</button></article>
        <article class="card"><span class="tag">Post · بعد التدريب</span><h2>القياس البعدي</h2><p>${results.post ? `آخر نتيجة: ${results.post.score}/${results.post.total}` : "لم يسجل بعد."}</p><button class="btn" type="button" data-action="assessment-start" data-phase="post">ابدئي القياس البعدي</button></article>
      </div>${results.pre && results.post ? `<article class="card"><h2>مقارنة النتائج</h2><p>قبل: ${results.pre.score}/${results.pre.total} · بعد: ${results.post.score}/${results.post.total}</p><p>${results.post.score - results.pre.score >= 0 ? "النتيجة بعد المراجعة مساوية أو أعلى." : "النتيجة أقل؛ راجعي الموضوعات ثم أعيدي القياس."}</p></article>` : ""}`;
  }
  if (assessment.index >= quizQuestions.length) {
    const results = readStore(STORAGE.assessments, {});
    results[assessment.phase] = { score: assessment.score, total: quizQuestions.length, at: new Date().toISOString() };
    writeStore(STORAGE.assessments, results);
    const phaseTitle = assessment.phase === "pre" ? "القياس القبلي" : "القياس البعدي";
    appState.assessment = null;
    return `${sectionHeader("انتهى القياس", phaseTitle)}
      <article class="assessment-card"><h2>النتيجة: ${assessment.score} من ${quizQuestions.length}</h2><p>لم نعرض التصحيح خلال القياس للحفاظ على فصل أداة القياس عن الاختبار التعليمي.</p><button class="btn" type="button" data-action="navigate" data-route="assessment">عرض القياسين</button></article>`;
  }
  const question = quizQuestions[assessment.index];
  return `${sectionHeader(assessment.phase === "pre" ? "القياس القبلي" : "القياس البعدي", `سؤال ${assessment.index + 1} من ${quizQuestions.length} · لا يظهر التصحيح أثناء الاختبار`)}
    <article class="assessment-card"><h2>${escapeHtml(question.q)}</h2><p>${escapeHtml(question.ar)}</p><div class="options">${question.options.map((option, index) => `<button class="option" type="button" data-action="assessment-answer" data-index="${index}">${escapeHtml(option)}</button>`).join("")}</div></article>`;
}

function interviewCard(question) {
  return `<details class="question-card">
    <summary>${question.id}. ${escapeHtml(question.question)} <span class="tag">${escapeHtml(question.difficulty)}</span></summary>
    <div class="question-answer">
      <p><strong>بالمصري:</strong> ${escapeHtml(question.arabic)}</p>
      <p><strong>Model answer:</strong> <span dir="auto">${escapeHtml(question.answer)}</span></p>
      <p><strong>توضيح:</strong> ${escapeHtml(question.explanation)}</p>
      <p><strong>مصطلحات:</strong> ${escapeHtml(question.terms)}</p>
      <p><strong>Follow-up:</strong> ${escapeHtml(question.followUp)}</p>
      <p><strong>إجابة متابعة:</strong> ${escapeHtml(question.followUpAnswer)}</p>
    </div>
  </details>`;
}

function renderInterview() {
  const query = $("#interviewSearch")?.value || "";
  const category = $("#interviewCategory")?.value || "الكل";
  const difficulty = $("#interviewDifficulty")?.value || "الكل";
  const filtered = interviewBank.filter(question => {
    const text = `${question.question} ${question.arabic} ${question.category} ${question.answer}`.toLocaleLowerCase();
    return text.includes(query.toLocaleLowerCase()) &&
      (category === "الكل" || question.category === category) &&
      (difficulty === "الكل" || question.difficulty === difficulty);
  });
  return `${sectionHeader("أسئلة المقابلات", `${interviewBank.length} سؤالًا موزعة على 15 محورًا؛ الإجابات مناسبة لمبتدئة.`)}
    <div class="toolbar">
      <label class="search"><span aria-hidden="true">⌕</span><input id="interviewSearch" type="search" value="${escapeHtml(query)}" placeholder="ابحثي في السؤال أو الإجابة" aria-label="بحث أسئلة المقابلة"></label>
      <select id="interviewCategory" aria-label="تصفية حسب المحور"><option>الكل</option>${Object.keys(questionGroups).map(item => `<option ${category === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select>
      <select id="interviewDifficulty" aria-label="تصفية حسب الصعوبة"><option>الكل</option>${["أساسي", "متوسط", "متقدم"].map(item => `<option ${difficulty === item ? "selected" : ""}>${item}</option>`).join("")}</select>
    </div>
    <p class="results-title">${filtered.length} سؤالًا مطابقًا. افتحي السؤال لعرض الإجابة والتفسير وسؤال المتابعة.</p>
    ${filtered.length ? `<div class="question-list">${filtered.map(interviewCard).join("")}</div>` : `<div class="empty-state">مفيش أسئلة مطابقة. جربي كلمة أو محورًا آخر.</div>`}
    <div class="grid">${(resources.interview || []).map(([name, tag, description, href]) => card(name, description, { href, tag, actionLabel: "افتحي الملف" })).join("")}</div>`;
}

function renderMock() {
  const session = appState.mock;
  if (!session) return `${sectionHeader("مقابلة تجريبية", "جاوبي بنفسك أولًا، ثم افتحي نموذجًا واقعيًا للمراجعة.")}
    <div class="grid">${card("HR Interview", "التعريف بالنفس، الدافع، نقاط القوة، والتعامل مع الأخطاء.", { action: "mock-start", tag: "4 أسئلة" })}${card("Technical Interview", "المفاهيم الأساسية والأجهزة والجودة والسلامة.", { action: "mock-start", tag: "4 أسئلة" })}</div>`;
  const questions = [
    ["Tell me about yourself.", "I am a recent Agriculture graduate majoring in Biotechnology. I have academic knowledge and university laboratory practice, and I am seeking an entry-level role where I can learn under supervision and follow approved procedures."],
    ["How do sterilization and disinfection differ?", "Sterilization is a validated process intended to remove or destroy viable microorganisms. Disinfection reduces contamination but does not necessarily make an item sterile."],
    ["What would you do if a batch CFU result is below its specification?", "I would hold the batch, preserve the original result, notify QA and investigate the sample, method, controls, media and equipment under the approved OOS procedure. I would not test repeatedly until it passes."],
    ["What would you do if you do not know a procedure?", "I would not guess or perform an unfamiliar step. I would check the approved SOP and ask a qualified supervisor for instruction and supervised training."]
  ];
  const item = questions[session.index];
  if (!item) return "";
  return `${sectionHeader("المقابلة التجريبية", `سؤال ${session.index + 1} من ${questions.length}`)}
    <article class="card">
      <span class="tag">اكتبي إجابتك قبل فتح النموذج</span><h2 lang="en" dir="ltr">${escapeHtml(item[0])}</h2>
      <label class="small muted" for="mockAnswer">إجابتك (اختياري، لا تُرسل لأي جهة)</label>
      <textarea id="mockAnswer" rows="5" style="width:100%;margin:8px 0;padding:12px;border:1px solid var(--line);border-radius:9px;background:var(--surface);color:var(--ink)"></textarea>
      <div class="card-actions"><button class="btn" type="button" data-action="mock-reveal">اعرضي نموذج الإجابة</button><button class="btn secondary" type="button" data-action="mock-reset">إنهاء</button></div>
      ${session.revealed ? `<div class="feedback"><strong>نموذج إجابة</strong><p dir="auto">${escapeHtml(item[1])}</p><p class="small">قارني إجابتك من حيث الصدق، وضوح الفكرة، وذكر SOP/السلامة عند الحاجة.</p><button class="btn" type="button" data-action="mock-next">${session.index === questions.length - 1 ? "إنهاء المقابلة" : "السؤال التالي"}</button></div>` : ""}
    </article>`;
}

function renderPlan() {
  const checked = readStore(STORAGE.plan, {});
  const doneCount = weekPlan.filter((_, index) => checked[index]).length;
  return `${sectionHeader("خطة مذاكرة 7 أيام", "خطة تمهيدية للمراجعة وليست وعدًا بالاحتراف خلال أسبوع.")}
    <p class="results-title">${doneCount} من ${weekPlan.length} أيام اكتملت</p>
    <div class="progress-track"><span style="width:${Math.round(doneCount / weekPlan.length * 100)}%"></span></div>
    <div class="checklist">${weekPlan.map(([title, detail, route], index) => `<label class="check-item"><input type="checkbox" data-action="plan-check" data-index="${index}" ${checked[index] ? "checked" : ""}><span><strong><a href="#${route}">${escapeHtml(title)}</a></strong><br><span class="muted">${escapeHtml(detail)}</span></span></label>`).join("")}</div>
    <button class="btn secondary" type="button" data-action="plan-reset">إعادة ضبط الخطة</button>`;
}

const glossary = [
  ["Culture", "مزرعة"], ["Inoculation", "تلقيح"], ["Contamination", "تلوث"], ["Incubation", "تحضين"],
  ["Dilution", "تخفيف"], ["Sterilization", "تعقيم"], ["Media", "أوساط غذائية"], ["Colony", "مستعمرة"],
  ["Viability", "حيوية"], ["Purity", "نقاوة"], ["Sample", "عينة"], ["Batch", "تشغيلة"],
  ["Calibration", "معايرة"], ["Validation", "التحقق من صلاحية الطريقة"], ["Verification", "تأكيد صلاحية الاستخدام"],
  ["Shelf-life", "مدة الصلاحية"], ["Troubleshooting", "استكشاف الأخطاء وحلها"], ["OOS", "خارج المواصفة"],
  ["Deviation", "انحراف عن الإجراء"], ["CAPA", "إجراء تصحيحي ووقائي"], ["Chain of custody", "سلسلة توثيق العينة"],
  ["Biofertilizer", "سماد حيوي"], ["Biopesticide", "مبيد حيوي"], ["Biostimulant", "منشط حيوي"]
];

function renderGlossary() {
  const query = $("#glossarySearch")?.value || "";
  const rows = glossary.filter(row => row.join(" ").toLocaleLowerCase().includes(query.toLocaleLowerCase()));
  return `${sectionHeader("قاموس المصطلحات", "الترجمة تقريبية؛ قد تختلف الكلمات الدارجة بين المعامل.")}
    <div class="toolbar"><label class="search"><span>⌕</span><input id="glossarySearch" type="search" value="${escapeHtml(query)}" placeholder="ابحثي عن مصطلح" aria-label="بحث المصطلحات"></label></div>
    ${rows.length ? `<div class="table-wrap"><table class="table"><thead><tr><th>English</th><th>المقابل بالمصري</th></tr></thead><tbody>${rows.map(row => `<tr><td dir="ltr">${escapeHtml(row[0])}</td><td>${escapeHtml(row[1])}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty-state">مفيش مصطلح مطابق.</div>`}
    <div class="callout">كلمات «السحاحات»، «الحاسسات»، «الحاصلات» غير مؤكدة المقصود؛ اسألي صاحب العمل عن اللفظ والكتابة والسياق ولا تفترضي معناها.</div>
    <a class="btn secondary" href="learning/glossary.md" target="_blank" rel="noopener">افتحي القاموس الكامل</a>`;
}

function renderSimple(route) {
  const descriptions = {
    standards: ["ES 6620/2023", "سجل EOS يعرض المواصفة بعنوان Biofertilizers ويربطها بالقرار 502/2023. النص الكامل وتفاصيل الحدود لم تُراجع من نسخة كاملة؛ لا تستنتجي شروطًا رقمية."],
    export: ["نوعان مختلفان", "تصدير المحاصيل يتناول الصحة النباتية ومتطلبات المتبقيات والوجهة؛ تصدير المستحضر الميكروبي يتناول التسجيل والهوية والحيوية والملصق حسب الدولة."],
    alqady: ["الهوية المؤكدة", "EL QADY Tea علامة مرتبطة بـ Royal Food Industries وفق الموقع الرسمي. لا يوجد في البحث الرسمي المرفق ما يؤكد فرع الإسكندرية أو مدينة السادات أو إنتاج مزارع بكتيرية."],
    careers: ["وظائف للمبتدئة", "Microbiology technician، QC analyst، production assistant، soil/plant analyst أو research assistant. اختاري وظيفة دخول تناسب مهاراتك الحالية وتدريبها."],
    qcqa: ["الجودة مسؤولية موثقة", "احفظي البيانات الخام. لا تمسحي نتيجة ولا تعيدي التحليل للوصول إلى Pass. نتائج OOS والانحرافات تتبع مسار الجودة المعتمد."],
    trouble: ["حل المشكلات يبدأ بالأدلة", "راجعي العينة، طريقة أخذها ونقلها، الوسط والكواشف، الجهاز والمعايرة، الإجراء، التدريب، التلوث، الحساب والتوثيق."],
    agri: ["الميكروبات والزراعة", "فعالية الكائن النافع تعتمد على السلالة والمحصول والتربة والظروف. ميّزي بين نتيجة بحثية ومنتج مسجل وادعاء تجاري."],
    biofert: ["السماد الحيوي", "مستحضر يحوي كائنات نافعة مقصودة لدعم تغذية النبات أو إتاحة العناصر. الهوية والحيوية والنقاوة وظروف التخزين مهمة."],
    biopest: ["المبيد الحيوي", "منتج لمكافحة آفة أو مسبب باستخدام كائن/مادة حيوية. لا يعني وجود نتيجة بحثية أن المنتج مسجل أو معتمد للاستعمال."],
    citrus: ["الموالح", "ابدئي بأخذ عينة ممثلة وربط الأعراض بتاريخ الحقل؛ اختبارات التربة والنبات والتشخيص تختلف حسب المشكلة."],
    potato: ["البطاطس", "الأعراض الجذرية والدرنات وأمراض التخزين تحتاج عينة مناسبة وطريقة موثقة؛ لا تكفي مورفولوجيا المستعمرة لتحديد المسبب."],
    onion: ["البصل الأحمر", "راقبي سياق التعفن والرطوبة والتخزين، واستخدمي عينات ممثلة واختبارات مخصصة للمشكلة."],
    soil: ["اختبارات التربة", "pH وEC والملوحة والمادة العضوية والعناصر والقوام والنشاط الميكروبي؛ تفسير النتيجة يعتمد على الطريقة والمحصول."],
    plant: ["اختبارات النبات", "تحليل الأنسجة يساعد في التشخيص الغذائي؛ المجهر وPCR وELISA قد تكشف أهدافًا محددة لكنها تحتاج ضوابط وتفسيرًا صحيحًا."],
    water: ["اختبارات المياه", "pH وEC وTDS والصلابة واختبارات مؤشرات ميكروبية؛ الطريقة والعينة يعتمدان على استخدام المياه."],
    fertilizer: ["اختبارات الأسمدة", "افحصي التركيب المعلن والحيوية والنقاوة والثبات ومدة الصلاحية بطريقة ملائمة؛ لا تستخدمي حدود قبول دون مصدر."]
  };
  const content = descriptions[route] || ["محتوى تعليمي", "راجعي الدليل المرتبط واتّبعي طريقة معتمدة."];
  const linked = resources[route] || [];
  return `${sectionHeader(labels[route], content[0])}
    <article class="card reading-content"><p>${escapeHtml(content[1])}</p>
      ${route === "standards" ? `<p>ISO/IEC 17025 خاص بكفاءة مختبرات الاختبار والمعايرة؛ يجب مراجعة نطاق الاعتماد الحالي لكل مختبر. لا نثبت إلزامية ISO 7218 في مصر من اسم المعيار فقط.</p>` : ""}
      ${route === "alqady" ? `<p><strong>غير مؤكد:</strong> العنوان القانوني الكامل، السجل التجاري، المعمل الداخلي، فروع الإسكندرية والسادات.</p><p><strong>سؤال للمقابلة:</strong> هل الموقع المقصود معمل QC أو إنتاج؟ ما المهام والتدريب المتوقع؟</p>` : ""}
      ${route === "careers" ? `<ul><li>Microbiology Laboratory Technician: تحضير عينات واختبارات تحت إشراف.</li><li>QC Analyst: نتائج الدفعات، الضوابط والتوثيق.</li><li>Production Assistant: مساعدة إنتاج مع تسجيل ومراقبة العملية.</li><li>Soil/Plant Analyst: تحليل مصفوفات زراعية وفق طرق مناسبة.</li></ul>` : ""}
    </article>
    ${linked.length ? `<div class="grid">${linked.map(([name, tag, description, href]) => card(name, description, { tag, href, actionLabel: "افتحي الدليل الكامل" })).join("")}</div>` : ""}
    ${route !== "references" ? `<button class="btn" type="button" data-action="mark-complete" data-route="${route}">تمت مراجعة القسم</button>` : ""}`;
}

function renderReferences() {
  const sourceLinks = [
    ["EOS · المواصفة ES 6620/2023", "https://www.eos.org.eg/en/standard/8833"],
    ["وزارة الزراعة المصرية", "https://moa.gov.eg/"],
    ["EGAC · المجلس الوطني للاعتماد", "https://egac.gov.eg/"],
    ["GOEIC · هيئة الرقابة على الصادرات والواردات", "https://www.goeic.gov.eg/ar"],
    ["IPPC · سجل مصر للصحة النباتية", "https://www.ippc.int/en/countries/egypt/"],
    ["EPPO · المعايير التشخيصية", "https://www.eppo.int/RESOURCES/eppo_standards"],
    ["ISO/IEC 17025", "https://www.iso.org/standard/66912.html"],
    ["ISO 7218", "https://www.iso.org/standard/38282.html"]
  ];
  return `${sectionHeader("المراجع ومصادر التعلم", "تحققي من النسخة الحالية قبل الاستخدام المهني أو التنظيمي.")}
    <div class="grid">${sourceLinks.map(([name, href]) => card(name, "مصدر خارجي رسمي؛ يحتاج اتصالًا بالإنترنت.", { href, tag: "رابط رسمي", actionLabel: "فتح المصدر" })).join("")}</div>
    <div class="grid">${(resources.references || []).map(([name, tag, description, href]) => card(name, description, { href, tag, actionLabel: "افتحي الملف" })).join("")}</div>
    <p class="muted small">الصورة: Unsplash، ملف محلي ضمن assets/images؛ المحتوى الأساسي وملفات التعلم تعمل دون إنترنت.</p>`;
}

function renderSearchResults(query) {
  const needle = query.toLocaleLowerCase();
  const routes = navGroups.flatMap(group => group.items).filter(([id, title]) =>
    `${title} ${id}`.toLocaleLowerCase().includes(needle)
  );
  const lessonMatches = Object.entries(lessons).flatMap(([route, entries]) =>
    entries.filter(([title, body]) => `${title} ${body} ${labels[route]}`.toLocaleLowerCase().includes(needle))
      .map(([title, body]) => ({ route, title, body }))
  );
  const equipmentMatches = equipment.filter(item => item.join(" ").toLocaleLowerCase().includes(needle));
  const questionMatches = interviewBank.filter(item => `${item.question} ${item.arabic} ${item.category}`.toLocaleLowerCase().includes(needle)).slice(0, 12);
  return `${sectionHeader("نتائج البحث", `نتائج عن «${query}» في الدروس والأقسام والأجهزة والأسئلة.`)}
    ${routes.length ? `<h2>الأقسام</h2><div class="grid">${routes.map(([id, title]) => card(title, "انتقلي إلى القسم.", { route: id })).join("")}</div>` : ""}
    ${lessonMatches.length ? `<h2>الدروس</h2><div class="grid">${lessonMatches.map(item => card(item.title, item.body, { route: item.route })).join("")}</div>` : ""}
    ${equipmentMatches.length ? `<h2>الأجهزة</h2><div class="grid">${equipmentMatches.map(item => card(item[0], item[2], { route: "equipment", tag: item[1] })).join("")}</div>` : ""}
    ${questionMatches.length ? `<h2>أسئلة المقابلة</h2><div class="question-list">${questionMatches.map(interviewCard).join("")}</div>` : ""}
    ${!routes.length && !lessonMatches.length && !equipmentMatches.length && !questionMatches.length ? `<div class="empty-state">مفيش نتيجة. جربي كلمة مختلفة أو امسحي البحث.</div>` : ""}`;
}

const appState = { quiz: null, assessment: null, mock: null, equipmentQuery: "", companyQuery: "", companyType: "الكل", interviewQuery: "", interviewCategory: "الكل", interviewDifficulty: "الكل", glossaryQuery: "" };

function renderRoute(route = getRoute()) {
  if (route.startsWith("equipment-")) {
    const index = Number(route.slice("equipment-".length));
    syncNav();
    $('#mainNav a[data-route="equipment"]')?.classList.add("active");
    $("#crumbTitle").textContent = `الأجهزة · ${equipment[index]?.[0] || ""}`;
    app.innerHTML = renderEquipmentDetail(index);
    return;
  }
  $("#crumbTitle").textContent = labels[route] || "الرئيسية";
  syncNav();
  if (route === "dashboard") app.innerHTML = renderDashboard();
  else if (route === "start") app.innerHTML = renderStart();
  else if (route === "quiz") app.innerHTML = renderQuiz();
  else if (route === "assessment") app.innerHTML = renderAssessment();
  else if (route === "equipment") app.innerHTML = renderEquipment();
  else if (route === "companies") app.innerHTML = renderCompanies();
  else if (route === "interview") app.innerHTML = renderInterview();
  else if (route === "mock") app.innerHTML = renderMock();
  else if (route === "plan") app.innerHTML = renderPlan();
  else if (route === "glossary") app.innerHTML = renderGlossary();
  else if (route === "references") app.innerHTML = renderReferences();
  else if (lessons[route]) app.innerHTML = renderLessons(route);
  else app.innerHTML = renderSimple(route);
  app.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function navigate(route) {
  const target = labels[route] || route.startsWith("equipment-");
  if (!target) return;
  if (location.hash === `#${route}`) renderRoute(route);
  else location.hash = route;
}

function setMobileMenu(open) {
  const sidebar = $("#sidebar");
  const menuButton = $("#menuBtn");
  sidebar.classList.toggle("open", open);
  menuButton?.setAttribute("aria-expanded", String(open));
  $("#scrim").hidden = !open;
}

function startQuiz() {
  appState.quiz = { index: 0, selected: null, score: 0, saved: false };
  navigate("quiz");
}

function startAssessment(phase) {
  appState.assessment = { index: 0, phase, score: 0 };
  navigate("assessment");
}

function filterRender(route, inputId, property, event) {
  appState[property] = event.target.value;
  const cursor = event.target.selectionStart;
  renderRoute(route);
  const replacement = $(`#${inputId}`);
  replacement?.focus();
  if (typeof cursor === "number") replacement?.setSelectionRange(cursor, cursor);
}

function updateGlobalSearch(value) {
  const query = value.trim();
  if (!query) {
    renderRoute();
    return;
  }
  $("#crumbTitle").textContent = "نتائج البحث";
  app.innerHTML = renderSearchResults(query);
}

function handleAction(button) {
  const action = button.dataset.action;
  if (action === "navigate") navigate(button.dataset.route);
  else if (action === "mark-complete") markCompleted(button.dataset.route);
  else if (action === "quiz-start" || action === "quiz-retry") startQuiz();
  else if (action === "quiz-answer" && appState.quiz?.selected === null) {
    const session = appState.quiz;
    const question = quizQuestions[session.index];
    const selected = Number(button.dataset.index);
    session.selected = selected;
    if (selected === question.answer) session.score += 1;
    renderRoute("quiz");
  } else if (action === "quiz-next" && appState.quiz?.selected !== null) {
    appState.quiz.index += 1;
    appState.quiz.selected = null;
    renderRoute("quiz");
  } else if (action === "assessment-start") startAssessment(button.dataset.phase);
  else if (action === "assessment-answer" && appState.assessment) {
    const session = appState.assessment;
    if (Number(button.dataset.index) === quizQuestions[session.index].answer) session.score += 1;
    session.index += 1;
    renderRoute("assessment");
  } else if (action === "mock-start") {
    appState.mock = { index: 0, revealed: false };
    navigate("mock");
  } else if (action === "mock-reveal" && appState.mock) {
    appState.mock.revealed = true;
    renderRoute("mock");
  } else if (action === "mock-next" && appState.mock) {
    appState.mock.index += 1;
    appState.mock.revealed = false;
    if (appState.mock.index >= 4) {
      appState.mock = null;
      showToast("انتهت المقابلة التجريبية.");
    }
    renderRoute("mock");
  } else if (action === "mock-reset") {
    appState.mock = null;
    renderRoute("mock");
  } else if (action === "plan-reset") {
    writeStore(STORAGE.plan, {});
    renderRoute("plan");
  }
}

$("#mainNav").addEventListener("click", event => {
  const link = event.target.closest("a[data-route]");
  if (!link) return;
  setMobileMenu(false);
  if (location.hash === link.getAttribute("href")) renderRoute(link.dataset.route);
});

document.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (button) handleAction(button);
  if (event.target.closest("#menuBtn")) setMobileMenu(!$("#sidebar").classList.contains("open"));
  if (event.target.closest("#scrim")) setMobileMenu(false);
  if (event.target.closest("#themeBtn") || event.target.closest("#themeBtnDesktop")) {
    const dark = !document.body.classList.contains("dark");
    document.body.classList.toggle("dark", dark);
    writeStore(STORAGE.theme, dark ? "dark" : "light");
  }
});

app.addEventListener("click", event => {
  const cardButton = event.target.closest('[data-action="equipment-detail"]');
  if (cardButton) {
    const cardElement = cardButton.closest(".equipment-card");
    const title = $("h2", cardElement)?.textContent;
    const index = equipment.findIndex(item => item[0] === title);
    if (index >= 0) navigate(`equipment-${index}`);
    return;
  }
  const routeCard = event.target.closest("a.card-link[href^='#']");
  if (routeCard && routeCard.hash.startsWith("#equipment-")) {
    event.preventDefault();
    navigate(routeCard.hash.slice(1));
  }
});

app.addEventListener("input", event => {
  const target = event.target;
  if (target.id === "equipmentSearch") {
    appState.equipmentQuery = target.value;
    const cursor = target.selectionStart;
    const focusValue = target.value;
    renderRoute("equipment");
    const replacement = $("#equipmentSearch");
    replacement.value = focusValue;
    replacement.focus();
    replacement.setSelectionRange(cursor, cursor);
  } else if (target.id === "companySearch") {
    filterRender("companies", "companySearch", "companyQuery", event);
  } else if (target.id === "interviewSearch") {
    filterRender("interview", "interviewSearch", "interviewQuery", event);
  } else if (target.id === "glossarySearch") {
    filterRender("glossary", "glossarySearch", "glossaryQuery", event);
  } else if (target.id === "globalSearch") {
    updateGlobalSearch(target.value);
  }
});

app.addEventListener("change", event => {
  const target = event.target;
  if (target.id === "companyType") {
    appState.companyType = target.value;
    renderRoute("companies");
  } else if (target.id === "interviewCategory") {
    appState.interviewCategory = target.value;
    renderRoute("interview");
  } else if (target.id === "interviewDifficulty") {
    appState.interviewDifficulty = target.value;
    renderRoute("interview");
  } else if (target.matches('[data-action="plan-check"]')) {
    const plan = readStore(STORAGE.plan, {});
    plan[target.dataset.index] = target.checked;
    writeStore(STORAGE.plan, plan);
    renderRoute("plan");
  }
});

$("#globalSearch").addEventListener("input", event => updateGlobalSearch(event.target.value));

document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    $("#globalSearch").focus();
  } else if (event.key === "Escape") {
    setMobileMenu(false);
    $("#globalSearch").value = "";
    if (getRoute() !== "dashboard") navigate("dashboard");
    else renderRoute("dashboard");
  }
});

window.addEventListener("hashchange", () => {
  const route = getRoute();
  if (route === "companies") appState.companyType = "الكل";
  renderRoute(route);
});

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.toggle("dark", readStore(STORAGE.theme, "light") === "dark");
  renderRoute();
});
