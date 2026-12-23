const $ = s => document.querySelector(s);
const app = $("#app");

const nav = [
 ["dashboard","Dashboard"],["start","Start Here"],["micro","Microbiology Fundamentals"],
 ["culture","Bacterial Cultures"],["media","Culture Media"],["equipment","Laboratory Equipment"],
 ["experiments","Laboratory Experiments"],["agri","Agricultural Biotechnology"],["biofert","Biofertilizers"],
 ["biopest","Biopesticides"],["citrus","Citrus Applications"],["potato","Potato Applications"],
 ["onion","Red Onion Applications"],["soil","Soil Testing"],["plant","Plant Testing"],
 ["water","Water Testing"],["fertilizer","Fertilizer Testing"],["standards","Egyptian Standards"],
 ["export","Export Requirements"],["trouble","Laboratory Troubleshooting"],["qcqa","QC & QA"],
 ["companies","Egyptian Companies"],["alqady","Al Qady Case Study"],["careers","Career Paths"],
 ["interview","Interview Questions"],["mock","Mock Interviews"],["glossary","Technical Dictionary"],
 ["plan","Seven-Day Study Plan"],["references","References & Sources"]
];

const saved = (k,d=[]) => { try { return JSON.parse(localStorage.getItem(k)) || d } catch(e){ return d }};
const put = (k,v) => localStorage.setItem(k,JSON.stringify(v));
const markDone = id => { const a=saved("done"); if(!a.includes(id)){a.push(id);put("done",a)}; render(location.hash.slice(1)||"dashboard") };

$("#mainNav").innerHTML = nav.map(([id,label],i)=>`<a href="#${id}" data-view="${id}">${String(i+1).padStart(2,"0")} &nbsp; ${label}</a>`).join("");
$("#themeBtn").onclick=()=>document.body.classList.toggle("dark");
$("#menuBtn").onclick=()=>$("#sidebar").classList.toggle("open");
document.querySelectorAll("nav a").forEach(a=>a.onclick=()=>{
  $("#sidebar").classList.remove("open");
  render(a.dataset.view);
});
document.querySelector(".brand").addEventListener("click",e=>{e.preventDefault();render("dashboard");location.hash="dashboard"});

const equipment = [
 ["Autoclave","تعقيم بالبخار","Sterilization","تعقيم/إبطال الملوثات"],["Incubator","حاضنة","Temperature control","تحضين مزارع"],
 ["Laminar Flow Cabinet","كابينة تدفق هواء","Product protection","عمل جاف نظيف: لا يحمي العامل من جميع المخاطر"],
 ["Biosafety Cabinet","كابينة سلامة حيوية","Operator & environment protection","عمل مواد بيولوجية مصنفة"],
 ["Hot Air Oven","فرن هواء ساخن","Dry heat","تعقيم أدوات مقاومة للحرارة"],["Compound Microscope","ميكروسكوب ضوئي","Magnification","فحص الخلايا والشريحة"],
 ["Centrifuge","جهاز طرد مركزي","Sedimentation","فصل الخلايا والعينات"],["Analytical Balance","ميزان تحليلي","Mass measurement","وزن دقيقة"],
 ["pH Meter","جهاز PH","Acidity/alkalinity","قياس الوسط والكواشف"],["Spectrophotometer","جهاز سبيكتروفوتومتر","Absorbance","قراءة optical density"],
 ["Vortex Mixer","فورتكس","Rapid mixing","خلط أنابيب مغلقة"],["Magnetic Stirrer","سخان مغناطيسي","Mixing/heating","تحضير حلول معتمدة"],
 ["Water Bath","حمام مائي","Temperature control","تسخين متجانس"],["Colony Counter","عداد مستعمرات","Count recording","عد colonies"],
 ["Refrigerator","ثلاجة","Cold storage","تخزين مواد حسب الملصق"],["Deep Freezer","فريزر عميق","Low-temperature storage","تخزين سلالات ومواد مخصصة"],
 ["Shaker Incubator","حاضنة هزازة","Aeration/growth","مزارع سائلة إذا كانت الطريقة تسمح"],["Orbital Shaker","هزاز مداري","Mixing/aeration","إمداد مزارع سائلة بالحركة"],
 ["Micropipette","مايكروببيبيت","Precise liquid transfer","نقل أحجام دقيقة"],["Hemocytometer","خلايا عد","Microscopic counting","عد خلايا بميكروسكوب"],
 ["PCR Thermal Cycler","جهاز PCR","DNA amplification","تضخيم ناتج بعد تجهيز معتمد"],["Gel Electrophoresis","ترحيل جل","DNA/RNA separation","فصل الشظايا حسب الحجم"],
 ["ELISA Reader","قارئ ELISA","Plate absorbance","قراءة صفيحة كاشف"],["Conductivity Meter","جهاز توصيلية","EC measurement","قياس EC"],["TDS Meter","جهاز TDS","Dissolved solids","تقدير الأملاح الذائبة"]
];

const quiz = [
 {q:"Sterilization is:",o:["Reduction only","Complete validated destruction/removal of viable microorganisms","Cleaning dirt","Only pH control"],a:1,x:"Sterilization relies on a validated process and indicators."},
 {q:"CFU means:",o:["Colony Forming Unit","Culture Feed Unit","Chemical Fiber Unit","Colony Filter Unit"],a:0,x:"CFU is a count of colonies assumed to originate from viable units."},
 {q:"Laminar flow protects:",o:["The operator mainly","Product/material mainly","No one","Only the waste"],a:1,x:"Laminar flow is product protection, unlike a BSC used for biosafety containment."},
 {q:"An OOS result should:",o:["Be deleted","Be repeated until passing","Be investigated under QA procedure","Be released immediately"],a:2,x:"OOS requires documented investigation and QA-approved handling."},
 {q:"A new graduate should claim:",o:["Fake lab experience","Academic and university practice honestly","A supervisor's work as her own","No useful skills"],a:1,x:"Honesty plus learning readiness is stronger than invented experience."},
 {q:"Pure culture means:",o:["Only one type of identified microorganism","Any liquid media","Many unknown microbes","A chemical reagent"],a:0,x:"A pure culture is derived from a single strain, with purity controls."},
 {q:"The log phase is:",o:["Slow adaptation","Rapid exponential growth","Cell death","Only resting"],a:1,x:"Log phase is rapid exponential cell division under suitable conditions."},
 {q:"Gram stain controls:",o:["Are unnecessary","Are used to verify method performance","Replace calibration","Always prove species identity"],a:1,x:"Controls verify the staining performance, not by themselves a final species diagnosis."},
 {q:"An expired calibration should:",o:["Continue if result looks good","Be isolated and escalated","Be ignored","Be edited"],a:1,x:"Use only equipment within approved calibration status."},
 {q:"ES 6620/2023 is:",o:["A confirmed Egyptian obligatory biofertilizer standard","A private company SOP","A crop MRL","A medical ISO"],a:0,x:"EOS catalogue lists it as obligatory; full text and decree require official complete access."}
];

const companies = [
 {name:"Royal Food Industries / EL QADY Tea",city:"Mansoura",type:"Manufacturer / Brand",evidence:"Official brand and industry social pages",culture:"No evidence",lab:"Unknown"},
 {name:"QCAP",city:"Egypt",type:"Testing Laboratory",evidence:"Official Ministry/ARC accreditation report",culture:"Not indicated",lab:"Yes"},
 {name:"GOEIC",city:"Egypt",type:"Export/Import Service",evidence:"Official export/import control portal",culture:"No",lab:"Not confirmed"},
 {name:"EGAC",city:"Egypt",type:"Accreditation Authority",evidence:"Official EGAC accreditation scopes",culture:"No",lab:"Accreditation body"},
 {name:"ARC",city:"Giza / branches",type:"Research Center",evidence:"Official Ministry/ARC institution",culture:"Not for commercial production",lab:"Research facilities"}
];

const topicTemplates = {
 "Personal & HR":["Tell me about yourself.","Why do you want this role?","What are your strengths?","What is your biggest weakness?","How do you handle pressure?","How do you handle mistakes?","What are your career goals?","How do you prioritize work?","How do you handle feedback?","How do you respond when you do not know?"],
 "Microbiology":["What is microbiology?","Define bacteria.","Define Gram-positive.","Define Gram-negative.","What is a growth curve?","Explain lag phase.","Explain log phase.","What is contamination?","Difference sterilization/disinfection.","What is an aseptic technique?"],
 "Bacterial Cultures":["What is a pure culture?","What is a mixed culture?","What is a stock culture?","What is a master culture?","What is a working culture?","What is an inoculum?","What is a starter culture?","What is CFU/mL?","What is CFU/g?","How do you detect purity?"],
 "Equipment":["How does an autoclave work?","How do you validate an incubator?","What is a laminar flow cabinet?","How does a centrifuge work?","How do you use a balance?","How do you calibrate a pH meter?","How does a spectrophotometer work?","What is a shaker incubator?","What is a PCR thermal cycler?","How is a microscope maintained?"],
 "Culture Media":["What is nutrient agar?","What is nutrient broth?","What is LB medium?","What is MacConkey agar?","What is PDA?","What is King's B medium?","What is selective media?","What is differential media?","What is enriched media?","What is general-purpose media?"],
 "Practical":["What is a streak plate?","What is a spread plate?","What is a pour plate?","How is Gram staining performed?","How is a serial dilution prepared?","How do you calculate CFU?","How do you prepare media?","How do you confirm sterility?","How do you perform wet mount?","How do you document growth?"],
 "Agricultural Biotechnology":["What is biofertilizer?","What is nitrogen fixation?","What is phosphate solubilization?","What is a PGPR?","What is Rhizobium?","What is Azotobacter?","What is Bacillus use in agriculture?","What is Pseudomonas use?","What is mycorrhiza?","What is a biostimulant?"],
 "Biopesticides":["What is biological control?","What is Bt?","What is Trichoderma?","Difference biofertilizer/biopesticide?","What is an entomopathogenic fungus?","How is efficacy evaluated?","What is microbial identity?","What is contamination risk?","What is shelf-life?","What is an approved label claim?"],
 "Plant Pathology":["How is plant disease diagnosed?","What is a bacterial disease?","What is a fungal disease?","What is a viral disease?","What is PCR used for?","What is ELISA used for?","Why is sampling important?","How do you prevent cross-contamination?","What is Koch's postulate?","What is EPPO relevant to?"],
 "Testing":["What is soil pH?","What is EC?","What is TDS?","What is tissue analysis?","What is a water indicator organism?","What is hardness?","What is sample rejection?","What is chain of custody?","What is a control sample?","What is a reference material?"],
 "QC & QA":["What is QC?","What is QA?","What is OOS?","What is deviation?","What is CAPA?","What is retesting?","What is batch consistency?","What is 5 Whys?","What is fishbone analysis?","What is FMEA?"],
 "Standards":["What is ES 6620/2023?","What is ISO/IEC 17025?","What is ISO 7218?","What is EGAC?","What is GOEIC?","What is a mandatory standard?","What is a laboratory SOP?","What is GLP?","What is validation?","What is verification?"],
 "Export":["What is a phytosanitary certificate?","What is an MRL?","What is traceability?","What is pesticide residue testing?","What is shipment sampling?","Why destination requirements differ?","What is export microbial safety?","What is biofertilizer export identity?","What is labeling?","What is shelf-life export evidence?"],
 "Troubleshooting":["How do you handle fungal contamination?","How do you handle low CFU?","How do you handle no growth?","How do you handle incorrect pH?","How do you handle inconsistent results?","How do you handle calibration issues?","How do you handle equipment malfunction?","How do you handle poor culture growth?","How do you handle unstable formulation?","How do you handle failed QC batch?"],
 "Company":["Why El Qady matters?","How do you verify a company branch?","What should you ask in a company interview?","What is the difference between manufacturer/distributor?","How do you confirm a bacterial production claim?","What should you ask about laboratory work?","What is a reasonable inference?","What is unknown information?","How do you verify a crop application?","How do you protect against name confusion?"]
};

const bank = [];
Object.entries(topicTemplates).forEach(([cat,qs],ci)=>{
 qs.forEach((q,i)=>{
  const arabic = q.replace(/What is |How does |How do you |Difference |Why |/g,"");
  bank.push({
   id:bank.length+1,cat,difficulty:i<3?"Basic":i<7?"Intermediate":"Advanced",q,
   ar:`سؤال ترجمة: إزاي يمكن شرح «${arabic.trim()}» بالمصري؟`,
   a:"Answer from the relevant SOP and scientific principle. State the principle clearly, mention controls or risks, and distinguish confirmed knowledge from assumptions.",
   ex:"لا تبدأ بحدود رقمية أو نتيجة احترافية غير مثبتة. اشرحي المفهوم، استخدمي المصطلحات الإنجليزية، واذكري SOP أو المشرف إذا كان العمل العملي يتطلب موافقة.",
   terms:"Relevant English term; verified method; control; SOP",
   follow:"What is the practical workplace implication?",
   fa:"Connect the principle to sample handling, equipment status, records and approved procedure."
  });
 });
});

function card(title,text,btn=null,id=""){
 return `<article class="card">${id?`<span class="tag">${id}</span>`:""}<h3>${title}</h3><p>${text}</p>${btn?`<button onclick="${btn}">فتح</button>`:""}</article>`
}
function sectionHeader(title,sub=""){return `<div class="section-head"><div><h2>${title}</h2><small style="color:var(--muted)">${sub}</small></div></div>`}

function renderDashboard(){
 const done=saved("done").length;
 return `<div class="hero"><div><span class="tag" style="background:white;color:#0b3d2e">Fresh Graduate Track</span><h1>أهلاً يا عهد 👋</h1><p>مركز تدريبك لأساسيات الميكروبيولوجي والتكنولوجيا الحيوية الزراعية، والعمل الآمن في المعمل، والمقابلات الفنية وHR.</p><button class="btn" onclick="location.hash='start'">ابدئي من هنا</button></div><img class="hero-img" src="assets/images/laboratory-work.jpg" alt="Laboratory researcher working with laboratory equipment"></div>
 <div class="grid"><article class="card stat"><div><small>التقدم</small><strong>${done}</strong></div><span class="tag">دروس مكتملة</span></article><article class="card stat"><div><small>أسئلة</small><strong>${bank.length}</strong></div><span class="tag">بنك المقابلة</span></article><article class="card stat"><div><small>معدات</small><strong>${equipment.length}</strong></div><span class="tag">مكتبة الأجهزة</span></article></div>
 ${sectionHeader("مسار التعلم","ابدئي بالأساسيات ثم الاختبارات والمقابلة")}
 <div class="grid">${card("1 · Microbiology","Bacteria, fungi, growth curve and aseptic work.","location.hash='micro'","Fundamentals")}
 ${card("2 · Laboratory","Equipment, experiments, media and troubleshooting.","location.hash='equipment'","Practice")}
 ${card("3 · Agricultural","Biofertilizers, crops and field applications.","location.hash='agri'","Applications")}
 ${card("4 · Interview","150 questions, 30 scenarios and mock interviews.","location.hash='interview'","Career")}</div>
 ${sectionHeader("الاختباران منفصلان")}
 <div class="grid">${card("Pre/Post Assessment","قياس المعرفة قبل وبعد التدريب؛ لا يمثل درسًا أو تغذية راجعة تعليمية.","startAssessment()","Measurement")}
 ${card("Learning Quiz","اختبار تعليمي قصير بنتيجة وتصحيح فوري.","startQuiz()","Feedback")}</div>`;
}

function renderEquipment(){
 return `${sectionHeader("Laboratory Equipment","${equipment.length} بطاقة بحثية")}<div class="grid" style="margin-top:0"><input id="equipmentSearch" oninput="filterEquipment(this.value)" class="search" style="grid-column:1/-1" placeholder="ابحث باسم الجهاز أو الاستخدام"><div id="equipmentList" class="library-grid" style="grid-column:1/-1">${equipmentCards()}</div></div>`;
}
function equipmentCards(q=""){
 return equipment.filter(e=>e.join(" ").toLowerCase().includes(q.toLowerCase())).map((e,i)=>`<article class="card equipment-card" onclick="showEquipment(${i})"><span class="tag">${e[1]}</span><h3>${e[0]}</h3><p><b>Principle:</b> ${e[2]}<br><b>Use:</b> ${e[3]}</p></article>`).join("");
}
window.filterEquipment=v=>$("#equipmentList").innerHTML=equipmentCards(v);
window.showEquipment=i=>{const e=equipment[i];app.innerHTML=`${sectionHeader(e[0],e[1])}<article class="card"><h3>General operating guidance</h3><p><b>الوظيفة:</b> ${e[3]}.</p><p><b>المبدأ:</b> ${e[2]}.</p><p><b>قبل الاستخدام:</b> تحقق من الحالة، المعايرة، الملحقات، ورقم SOP.</p><p><b>أثناء الاستخدام:</b> اتبع تعليمات الصانع والمشرف، وسجّل الظروف والانحرافات.</p><p><b>السلامة:</b> لا تُصلح جهازًا غير مدربة عليه ولا تتجاوز حدود التنبيه.</p><p><b>أسئلة المقابلة:</b> ما الفرق بينه وبين الجهاز المشابه؟ وكيف تؤكدين المعايرة أو حالة استخدامه؟</p><button class="btn" onclick="location.hash='equipment'">الرجوع للمكتبة</button></article>`};

function renderCompanies(){
 return `${sectionHeader("Egyptian Companies Database","المصدر الرسمي أو Unknown")}<div class="section-head"><input id="companySearch" oninput="filterCompanies(this.value)" class="search" placeholder="ابحث بالاسم أو المدينة"><select id="companyType" onchange="filterCompanies('')">${["الكل","Testing","Manufacturer","Research","Accreditation","Export"].map(x=>`<option>${x}</option>`).join("")}</select></div><div class="table-wrap"><table class="table" id="companyTable"><thead><tr><th>الجهة</th><th>المكان</th><th>التصنيف</th><th>الدليل</th><th>مزارع بكتيرية</th><th>معمل</th></tr></thead><tbody>${companyRows(companies)}</tbody></table></div>`;
}
function companyRows(list){return list.map(c=>`<tr><td>${c.name}</td><td>${c.city}</td><td>${c.type}</td><td>${c.evidence}</td><td>${c.culture}</td><td>${c.lab}</td></tr>`).join("")}
window.filterCompanies=v=>{
 const type=$("#companyType").value;
 const list=companies.filter(c=>(type==="الكل"||c.type.includes(type))&&c.name.toLowerCase().includes(v.toLowerCase()));
 $("#companyTable tbody").innerHTML=companyRows(list);
};

window.startQuiz=()=>{
 let i=0,score=0;
 const draw=()=>{const q=quiz[i];app.innerHTML=`${sectionHeader("Learning Quiz",`سؤال ${i+1} من ${quiz.length}`)}<article class="quiz"><h3>${q.q}</h3>${q.o.map((o,n)=>`<button class="option" onclick="answerQuiz(${n})">${o}</button>`).join("")}<div id="feedback"></div></article>`};
 window.answerQuiz=n=>{const q=quiz[i];document.querySelectorAll(".option").forEach((b,k)=>b.classList.add(k===q.a?"correct":k===n?"wrong":""));if(n===q.a)score++;$("#feedback").innerHTML=`<p class="answer"><b>${n===q.a?"صحيح":"راجع إجابتك"}.</b> ${q.x}</p><button class="btn" onclick="nextQuiz()">التالي</button>`};
 window.nextQuiz=()=>{i++;if(i<quiz.length)draw();else app.innerHTML=`${sectionHeader("نتيجة الاختبار التعليمي")}<article class="card"><h3>${score}/${quiz.length}</h3><p>هذه النتيجة للتعلم وليست Pre/Post Assessment.</p><button class="btn" onclick="location.hash='dashboard'">الداشبورد</button></article>`};
 draw();
};

window.startAssessment=()=>{
 const questions=quiz.slice(0,5);let i=0,score=0;
 const draw=()=>{const q=questions[i];app.innerHTML=`${sectionHeader("Pre/Post Assessment",`أداة قياس منفصلة · ${i+1}/${questions.length}`)}<article class="assessment"><h3>${q.q}</h3>${q.o.map((o,n)=>`<button class="option" onclick="assessAnswer(${n})">${o}</button>`).join("")}</article>`};
 window.assessAnswer=n=>{if(n===questions[i].a)score++;i++;if(i<questions.length)draw();else{const phase=localStorage.getItem("postDone")?"Post":"Pre";if(phase==="Post")localStorage.removeItem("postDone");else localStorage.setItem("postDone","1");app.innerHTML=`${sectionHeader("Assessment Result")}<article class="card"><h3>${phase}: ${score}/${questions.length}</h3><p>النتيجة تحفظ قياس المعرفة ولا تستخدم كإجابة تدريبية تغذية راجعة.</p><button class="btn" onclick="location.hash='dashboard'">الداشبورد</button></article>`}};
 draw();
};

function renderInterview(){
 return `${sectionHeader("Interview Question Bank",`${bank.length} سؤالًا: English + مصري + نموذج إجابة`)}<div class="chips">${["الكل",...new Set(bank.map(q=>q.cat))].map(c=>`<button class="chip ${c==="الكل"?"active":""}" onclick="filterInterview('${c}',this)">${c}</button>`).join("")}</div><div class="grid" id="interviewList" style="margin-top:12px">${bank.map(q=>interviewCard(q)).join("")}</div>`;
}
function interviewCard(q){return `<details class="card"><summary>${q.id}. ${q.q}</summary><p><b>English:</b> ${q.q}</p><p><b>المصري:</b> ${q.ar}</p><p><b>Model Answer:</b> ${q.a}</p><p class="answer"><b>الشرح:</b> ${q.ex}</p><p><b>مصطلحات:</b> ${q.terms}</p><p><b>Follow-up:</b> ${q.follow}</p><p><b>Follow-up answer:</b> ${q.fa}</p><span class="tag">${q.difficulty}</span></details>`}
window.filterInterview=(cat,el)=>{document.querySelectorAll(".chip").forEach(c=>c.classList.remove("active"));el.classList.add("active");$("#interviewList").innerHTML=bank.filter(q=>cat==="الكل"||q.cat===cat).map(interviewCard).join("")};

function simpleView(title,items){return `${sectionHeader(title)}<div class="grid">${items.map(x=>card(x[0],x[1],x[2]||null,x[3]||"")).join("")}</div>`}
function contentView(title,html){return `${sectionHeader(title)}<article class="card">${html}</article><button class="btn" style="margin-top:12px" onclick="markDone('${title}')">تمت المراجعة</button>`}

function render(id){
 const titles={dashboard:"Dashboard",start:"Start Here",micro:"Microbiology Fundamentals",culture:"Bacterial Cultures",media:"Culture Media",equipment:"Laboratory Equipment",experiments:"Laboratory Experiments",agri:"Agricultural Biotechnology",biofert:"Biofertilizers",biopest:"Biopesticides",citrus:"Citrus Applications",potato:"Potato Applications",onion:"Red Onion Applications",soil:"Soil Testing",plant:"Plant Testing",water:"Water Testing",fertilizer:"Fertilizer Testing",standards:"Egyptian Standards",export:"Export Requirements",trouble:"Laboratory Troubleshooting",qcqa:"QC & QA",companies:"Egyptian Companies Database",alqady:"Al Qady Case Study",careers:"Career Paths",interview:"Interview Questions",mock:"Mock Interviews",glossary:"Technical Dictionary",plan:"Seven-Day Study Plan",references:"References & Sources"};
 $("#crumbTitle").textContent=titles[id]||"Dashboard";document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("active",a.dataset.view===id));
 if(id==="dashboard") app.innerHTML=renderDashboard();
 else if(id==="equipment") app.innerHTML=renderEquipment();
 else if(id==="companies") app.innerHTML=renderCompanies();
 else if(id==="interview") app.innerHTML=renderInterview();
 else if(id==="mock") app.innerHTML=contentView("Mock Interviews",`<p><b>HR:</b> “Tell me about yourself” — اذكري التخصص الأكاديمي والممارسة الجامعية والهدف العملي.</p><p><b>Technical:</b> ابدأي بالprinciple، ثم equipment/control، ثم Safety/SOP.</p><p><b>Practical:</b> Batch OOS → Hold → Investigate → QA approval؛ لا تعيدي التحليل لمجرد الحصول على pass.</p><button class="btn" onclick="startMock()">ابدأي محاكاة</button>`);
 else if(id==="plan") app.innerHTML=contentView("Seven-Day Study Plan",`<ol><li>Microbiology Fundamentals</li><li>Bacterial Cultures & Media</li><li>Equipment & Safety</li><li>Experiments & Testing</li><li>Agriculture & Crops</li><li>QC, Standards & Troubleshooting</li><li>Interview & Mock Interviews</li></ol><div class="checklist">${["اليوم الأول","اليوم الثاني","اليوم الثالث","اليوم الرابع","اليوم الخامس","اليوم السادس","اليوم السابع"].map((d,i)=>`<label><input type="checkbox" ${localStorage.getItem("plan"+i)==="1"?"checked":""} onchange="savePlan(${i},this.checked)"> ${d}</label>`).join("")}</div>`);
 else if(id==="glossary") app.innerHTML=contentView("Technical Dictionary",`<table class="table"><tr><th>English</th><th>المصري</th></tr>${[["Culture","مزرعة"],["Inoculation","تلقيح"],["Contamination","تلوث"],["Incubation","تحضين"],["Dilution","تخفيف"],["Sterilization","تعقيم"],["Media","أوساط غذائية"],["Colony","مستعمرة"],["Viability","حيوية"],["Purity","نقاوة"],["Calibration","معايرة"],["Shelf-life","مدة الصلاحية"],["OOS","نتيجة خارج المواصفة أو نطاق الخطة المعتمد"]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>`);
 else if(id==="alqady") app.innerHTML=contentView("Al Qady Case Study",`<p><b>Verified:</b> EL QADY Tea علامة تابعة لـ Royal Food Industries بحسب الموقع الرسمي. المقر المعلن المنصورة.</p><p><b>Unknown:</b> فرعا الإسكندرية والسادات، والهوية القانونية الكاملة والسجل التجاري.</p><p><b>Inference:</b> لا نربطها بشركة خراطيم القاضي أو El Qadi للطاقة من التشابه فقط.</p><p><b>Employer questions:</b> هل هو المصنع? هل توجد مختبرات؟ هل يختبرون CFU أو التلوث؟ هل الفرع في الإسكندرية أو السادات؟</p>`);
 else if(id==="standards") app.innerHTML=contentView("Egyptian Standards",`<p><b>ES 6620/2023:</b> EOS catalogue lists Biofertilizers, 37 pages, obligatory, decision 502/2023, ICS 65.080. Full text not publicly retrieved.</p><p><b>Ministerial Decree 502/2023:</b> public decree text not verified; no limits or methods inferred.</p><p><b>ISO/IEC 17025:</b> laboratory competence; accreditation scope must be checked separately.</p><p><b>ISO 7218:</b> bibliographic identity only; Egyptian mandatory status not verified.</p>`);
 else if(id==="references") app.innerHTML=contentView("References & Sources",`<p>EOS: <a href="https://www.eos.org.eg/en/standard/8833" target="_blank">ES 6620/2023</a></p><p>EGAC: <a href="https://egac.gov.eg/" target="_blank">Official accreditation authority</a></p><p>GOEIC: <a href="https://www.goeic.gov.eg/ar" target="_blank">Export/import control</a></p><p>QCAP/MOALR: <a href="https://moa.gov.eg/" target="_blank">Official Ministry</a></p><p>IPPC: <a href="https://www.ippc.int/en/countries/egypt/" target="_blank">Egypt NPPO</a></p><p>EPPO: <a href="https://www.eppo.int/RESOURCES/eppo_standards" target="_blank">Plant standards</a></p><p>Unsplash image: Louis Reed / laboratory research, used under Unsplash license.</p>`);
 else if(id==="careers") app.innerHTML=simpleView("Career Paths",[["Microbiology Technician","Aseptic technique, media, microscopy, CFU and documentation."],["QC Analyst","Control samples, calibration, OOS, batch review and method SOP."],["QA Specialist","Deviations, CAPA, audits and document control."],["Fermentation Technician","Seed preparation, monitoring, biomass and process records."],["Plant/Soil Analyst","Sampling, pH/EC, tissue or soil analysis and reporting."],["Export Quality Assistant","Traceability, shipment records, phytosanitary and destination requirements."]]);
 else if(id==="trouble") app.innerHTML=simpleView("Laboratory Troubleshooting",[["Low CFU","Check sample, dilution, plates, incubation record, controls and method approval."],["No growth","Verify viable reference, media, incubation, device status and controls."],["Contamination","Stop, isolate area/items, document source and follow CAPA."],["Failed QC batch","Hold batch and start approved OOS/deviation investigation."],["Calibration problem","Do not use; quarantine, verify certificate and escalate."],["Inconsistent result","Compare raw data, sample homogeneity, equipment, person and method."]]);
 else if(id==="qcqa") app.innerHTML=simpleView("QC & QA",[["QC","Testing, controls and batch compliance."],["QA","Systems, documents, deviations and CAPA."],["OOS","Out of Specification; documented and approved investigation."],["Deviation","Departure from approved instruction."],["Chain of Custody","Traceable sample history."],["FMEA","Risk ranking to prevent failure."]]);
 else if(id==="start") app.innerHTML=simpleView("Start Here",[["اقرئي بصدق","لا تدعي خبرة عمل غير موجودة."],["ابدئي بالأساسيات","Microbiology → cultures → equipment → QC."],["اتبعَي SOP","لا توجد حدود قبول أو طريقة خارجية بلا اعتماد."],["سجلي كل شيء","Raw data, device, lot, sample and result."],["قولي لا أعرف","اسألي المشرف ثم تعلمي؛ لا تخميني."]]);
 else if(id==="soil") app.innerHTML=simpleView("Soil Testing",[["pH","Soil acidity/alkalinity; interpret with method."],["EC","Soluble salt indicator."],["Texture","Sand/silt/clay class."],["N/P/K","Nutrient status by accredited extraction."],["Organic matter","Soil organic fraction."],["Microbial count","Matrix-specific viable count only."]]);
 else if(id==="plant") app.innerHTML=simpleView("Plant Testing",[["Tissue analysis","Nutrient concentration by tissue and stage."],["Microscopy","Visual morphology or pathogen signs."],["PCR","Specific DNA detection; controls required."],["ELISA","Antigen/antibody detection."],["Sampling","Representative, uncontaminated and traceable."],["Interpretation","Symptoms plus lab evidence." ]]);
 else if(id==="water") app.innerHTML=simpleView("Water Testing",[["pH","Acidity/alkalinity"],["EC / TDS","Soluble ions and salts"],["Hardness","Calcium/magnesium-related measure"],["Indicator organisms","Environmental or fecal contamination indicators"],["Sampling","Source-specific container and temperature"],["Reporting","Match intended use and standard"]]);
 else if(id==="fertilizer") app.innerHTML=simpleView("Fertilizer Testing",[["Composition","Declared nutrient chemistry"],["Viability","Microbial count for living products"],["CFU","CFU/g or CFU/mL per valid method"],["Purity","Identity and unwanted organism controls"],["Stability","Storage and batch consistency"],["Label","Review composition and claim"]]);
 else if(id==="citrus") app.innerHTML=simpleView("Citrus Applications",[["Diseases","Graft, fungal and bacterial problems require local diagnosis."],["Microbial PGPR","Potential benefits depend on strain and field evidence."],["Soil testing","pH/EC/organic matter/nutrients."],["Plant testing","Visual, tissue, PCR or ELISA as method requires."],["Export","Quarantine and residue requirements vary by destination."]]);
 else if(id==="potato") app.innerHTML=simpleView("Potato Applications",[["Bacterial diseases","Identify with validated methods; morphology alone is insufficient."],["Fungal diseases","Sampling and environment are decisive."],["Tuber/soil tests","Use appropriate accredited or official method."],["Biocontrol","Trichoderma or Bacillus effects require strain/field evidence."],["Storage","Temperature and moisture control." ]]);
 else if(id==="onion") app.innerHTML=simpleView("Red Onion Applications",[["Storage rot","Sampling and moisture/temperature controls."],["Pathogens","Bacterial/fungal identification under validated protocol."],["Soil","pH/EC/nutrients and irrigation water."],["Biological control","Strain and crop evidence required."],["Export","Destination residue and phytosanitary requirements."]]);
 else if(id==="export") app.innerHTML=simpleView("Export Requirements",[["Crop export","Phytosanitary, MRL, residue, microbiology and traceability."],["Biofertilizer export","Identity, viability, purity, shelf-life, registration and labeling."],["Destination","EU/Gulf/Russia requirements differ and must be checked."],["Documents","Certificate, sampling, traceability and transport records."],["Institution","GOEIC/QCAP/CAPQ roles are not interchangeable."]]);
 else if(id==="agri") app.innerHTML=simpleView("Agricultural Biotechnology",[["PGPR","Root-associated growth promotion mechanisms."],["Nitrogen fixation","Rhizobium/Azotobacter/Azospirillum principles."],["Phosphate solubilization","Release of accessible phosphate mechanisms."],["Mycorrhizae","Symbiotic fungi and nutrient uptake."],["Biofertilizer","Living inoculant with defined role and label."],["Biostimulant","Not the same as a biofertilizer or biopesticide."]]);
 else if(id==="biofert") app.innerHTML=simpleView("Biofertilizers",[["Rhizobium","Legume symbiotic nitrogen fixation."],["Azotobacter","Free-living nitrogen-fixing bacteria."],["Azospirillum","Root-associated plant growth."],["Bacillus","PGPR, phosphate/biotic support depending strain."],["Pseudomonas","PGPR and biological functions."],["QC","Identity, viability, purity, stability and shelf-life."]]);
 else if(id==="biopest") app.innerHTML=simpleView("Biopesticides",[["Bacillus thuringiensis","Insecticidal protein modes; use only registered products."],["Trichoderma","Fungal antagonism and root support."],["Entomopathogenic fungi","Target-specific biological insect control."],["Registration","Not every research finding is an approved product."],["Label","Use approved dose/crop/pest claim."],["QC","Identity, purity and viability per method."]]);
 else if(id==="media") app.innerHTML=simpleView("Culture Media",[["Nutrient Agar/Broth","General purpose bacterial growth."],["LB","General molecular microbiology medium."],["MacConkey","Selective/differential for enteric Gram-negative organisms."],["PDA/SDA","Fungal media for general or laboratory use."],["Blood Agar","Enriched media; high-risk use only with approved protocol."],["King's B","Pseudomonas fluorescence medium."]]);
 else if(id==="culture") app.innerHTML=simpleView("Bacterial Cultures",[["Stock/Master/Working","Hierarchy for strain maintenance and routine use."],["Starter","Prepared starting culture for process."],["Inoculum","Measured culture introduced to medium."],["Liquid/Solid","Different process and assay use."],["Carrier-based","Solid carrier product."],["Liquid formulation","No-carrier or suspended microbial product."]]);
 else if(id==="micro") app.innerHTML=simpleView("Microbiology Fundamentals",[["Bacteria/Fungi/Yeast","Three major microbial groups; viruses differ."],["Gram stain","Basic cell-wall grouping."],["Growth curve","Lag, log, stationary and death."],["Aseptic","Technique to prevent contamination."],["Sterilization","Validated destruction/removal."],["Contamination","Unexpected or unwanted microorganism."]]);
 else if(id==="experiments") app.innerHTML=simpleView("Laboratory Experiments",[["Aseptic technique","Technique practice under SOP."],["Streak plate","Purity and isolation."],["Serial dilution","Viable count planning."],["Gram stain","Basic morphology and grouping."],["Growth curve","Turbidity or CFU by time."],["PCR/ELISA","Detection principles and controls."]]);
 else {app.innerHTML=renderDashboard()}
 window.scrollTo(0,0)
}

window.markDone=markDone;
window.savePlan=(i,checked)=>{localStorage.setItem("plan"+i,checked?"1":"0")};
window.startMock=()=>{
 const qa=[
 ["Tell me about yourself","I am a recent Agriculture graduate majoring in Biotechnology..."],
 ["What is aseptic technique?","A set of validated practices that prevents unwanted contamination."],
 ["What would you do with low CFU?","Hold the batch and investigate sample, dilution, media, controls and device."],
 ["What do you do if you do not know?","I do not guess; I check the SOP and ask the supervisor."]
 ];
 let i=0;
 const draw=()=>{app.innerHTML=`${sectionHeader("Interactive Mock Interview",`${i+1}/${qa.length}`)}<article class="card"><h3>${qa[i][0]}</h3><textarea id="mockAnswer" style="width:100%;min-height:110px;border:1px solid var(--line);border-radius:9px;padding:10px" placeholder="اكتبي إجابتك ثم اراجعي النموذج"></textarea><br><button class="btn" onclick="showMock()">اعرض الإجابة النموذجية</button><div id="mockFeedback"></div></article>`};
 window.showMock=()=>{$("#mockFeedback").innerHTML=`<p class="answer"><b>Model:</b> ${qa[i][1]}</p><button class="btn" onclick="nextMock()">السؤال التالي</button>`};
 window.nextMock=()=>{i++;i<qa.length?draw():app.innerHTML=renderDashboard()};
 draw();
};

$("#globalSearch").addEventListener("input",e=>{
 const v=e.target.value.trim();
 if(!v){render(location.hash.slice(1)||"dashboard");return}
 const hits=nav.filter(n=>n.join(" ").includes(v));
 app.innerHTML=sectionHeader("نتائج البحث","قمتِ بالبحث داخل أقسام المنصة")+`<div class="grid">${hits.map(h=>card(h[1],"قسم مباشر في المنصة.",`location.hash='${h[0]}'`)).join("")||"<p>لا توجد نتائج</p>"}</div>`;
});

window.addEventListener("hashchange",()=>render(location.hash.slice(1)||"dashboard"));
render(location.hash.slice(1)||"dashboard");
