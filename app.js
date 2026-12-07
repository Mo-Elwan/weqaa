/* ==========================================================================
   بيانات العرض التنفيذي التفاعلي: منظومة تداول المبيدات الزراعية - مركز وقاء
   ========================================================================== */

const STAGES_DATA = [
  {
    id: 1,
    stepLabel: "المرحلة الأولى",
    title: "التأهيل والترخيص",
    owner: "بوابة نما (+ بلدي ووقاء)",
    badge: "بوابة التأسيس",
    summary:
      "تأهيل المنشآت والكوادر ومقدمي خدمات المكافحة عبر منصة نما قبل السماح بممارسة أي نشاط تداول أو استخدام للمبيدات الزراعية.",
    chain: [
      "المستثمر / المنشأة",
      "التحقق من الرخصة البلدية (بلدي 477358)",
      "التقديم عبر منصة نما",
      "الاعتماد الفني (وقاء)",
      "إصدار ترخيص النشاط / المهنة / المكافحة"
    ],
    inputs: [
      "رخصة بلدية سارية ومطابقة للاشتراطات المكانية (بلدي).",
      "سجل تجاري وعقد إيجار أو صك ملكية ساري المفعول.",
      "مهندس زراعي على رأس العمل مجتاز للدورة التدريبية المعتمدة."
    ],
    outputs: [
      "ترخيص نشاط تداول المبيدات الزراعية (جملة/تجزئة - 3 سنوات).",
      "رخصة مزاولة مهنة تداول المبيدات للمهندس الزراعي.",
      "تراخيص مقدمي خدمات الصحة النباتية والمكافحة المقيدة."
    ],
    weqaaRole:
      "وضع القواعد والضوابط الفنية للتأهيل والترخيص، واعتماد البرامج التدريبية للكوادر، وتحديد اشتراطات مقدمي خدمات المكافحة المقيدة ومعاملة النخيل."
  },
  {
    id: 2,
    stepLabel: "المرحلة الثانية",
    title: "الاستيراد والفسح",
    owner: "نما ⇄ فسح (+ مرجع المسجلة)",
    badge: "بوابة الدخول",
    summary:
      "حوكمة دخول شحنات المبيدات عبر المنافذ بحيث يبدأ الطلب والتحقق الآلي في نما ويتكامل مباشرة مع منصة فسح لإصدار الفسح النهائي أو الرفض.",
    chain: [
      "طلب إذن استيراد عبر نما",
      "تحقق آلي في نما (الترخيص + المستودع + قاعدة المسجلة)",
      "إصدار إذن الاستيراد",
      "تكامل نما ⇄ فسح عند الوصول",
      "معاينة حجرية وسحب عينات ⟵ فسح نهائي أو رفض"
    ],
    inputs: [
      "ترخيص منشأة ومستودع فعّال + مهندس زراعي مسجل.",
      "تسجيل فعّال للمبيد في قاعدة بيانات اللجنة.",
      "بوليصة الشحن، رقم البيان الجمركي، وشهادة التحليل والمنشأ."
    ],
    outputs: [
      "إذن استيراد إلكتروني مقيد بالكمية والمنفذ.",
      "قرار الفسح الجمركي النهائي أو الحجز/الرفض وإعادة التصدير.",
      "تغذية سجل المخزون لدى وقاء ببيانات التشغيلات المفسوحة."
    ],
    weqaaRole:
      "استلام بيانات الشحنات المفسوحة لتأسيس الرصيد الأولي (العهدة) في منظومة التداول والرقابة، والمشاركة في المعاينة الحجرية وضبط الحالات المرفوضة."
  },
  {
    id: 3,
    stepLabel: "المرحلة الثالثة",
    title: "التخزين والتداول الإلكتروني",
    owner: "مركز وقاء (خدمة تسجيل التداول)",
    badge: "نواة التتبع",
    summary:
      "توثيق مسار المبيد من لحظة دخوله المستودع برقم التشغيلة وتاريخ الصلاحية حتى وصوله للمزرعة أو مقدم الخدمة، مع تقييد صرف المبيدات المقيدة.",
    chain: [
      "دخول الشحنة للمستودع (تشغيلة + صلاحية + QR مقترح)",
      "انتقال مسجل لمحال الجملة / التجزئة",
      "توصية / وصفة مهندس مرخص للمبيدات المقيدة",
      "صرف لمزرعة أو مقدم خدمة مؤهل",
      "توثيق كل حركة عبر الخدمة الإلكترونية لتسجيل التداول"
    ],
    inputs: [
      "بيانات الشحنة المفسوحة أو المنتجة محلياً (رقم التشغيلة وتاريخ الانتهاء).",
      "بيانات المنشأة المستلمة ورخصة المهندس الزراعي.",
      "وصفة/توصية إلكترونية وسجل زراعي أو رخصة مكافحة عند صرف المقيدات."
    ],
    outputs: [
      "سجل تداول ومخزون لحظي لكل مستودع ومحل بيع.",
      "توثيق إلكتروني لصرف المبيدات المقيدة والكميات المنصرفة.",
      "تنبيهات استباقية بقرب انتهاء الصلاحية أو التكدس غير المبرر."
    ],
    weqaaRole:
      "تشغيل وحوكمة الخدمة الإلكترونية لتسجيل التداول، ضبط تداول المبيدات المقيدة وقصرها على الوصفات المعتمدة والجهات المؤهلة، ومراقبة أرصدة المخزون."
  },
  {
    id: 4,
    stepLabel: "المرحلة الرابعة",
    title: "الاستخدام والرقابة والرصد",
    owner: "مفتشو وقاء (+ إنذارات MRLs)",
    badge: "الضبط الميداني والمخبري",
    summary:
      "رقابة ميدانية ومخبرية مستمرة على التداول والاستخدام وجودة التركيبات، وربط نتائج رصد متبقيات المبيدات في الأسواق بتتبع المصدر الزراعي.",
    chain: [
      "جولات مفتشي وقاء (المستودعات، المحال، المزارع، مقدمي الخدمات)",
      "فحص جودة التركيبات وكشف الغش",
      "رصد تجاوز الحدود القصوى للمتبقيات (MRLs) في الأسواق",
      "تتبع وقاء للمصدر الزراعي",
      "تصحيح الممارسة أو سحب التشغيلة (Recall)"
    ],
    inputs: [
      "خطط التفتيش المبنية على المخاطر وبلاغات المستفيدين.",
      "نتائج التحليل المخبري لعينات التركيبات الكيميائية.",
      "إنذارات تجاوز الحدود القصوى للمتبقيات (MRLs) الواردة من الأسواق."
    ],
    outputs: [
      "تقارير الامتثال ومحاضر الضبط والحجز التحفظي.",
      "قرارات سحب وإيقاف تداول التشغيلات المخالفة أو المغشوشة.",
      "إرشاد وتصحيح الممارسات الزراعية وفترات الأمان (PHI)."
    ],
    weqaaRole:
      "المباشرة الميدانية الكاملة عبر مفتشي وقاء، سحب عينات التركيبات، قيادة عمليات تتبع المصدر الزراعي عند تجاوز المتبقيات، وتنفيذ الاستدعاء الفوري."
  },
  {
    id: 5,
    stepLabel: "المرحلة الخامسة",
    title: "الإتلاف الآمن وإقفال العهدة",
    owner: "وقاء ⇄ مركز موان",
    badge: "إغلاق الدورة",
    summary:
      "التخلص النظامي والآمن من المبيدات منتهية الصلاحية أو التالفة أو المصادرة وعبواتها الخطرة بالتكامل مع موان، وإقفال عهدتها نهائياً من سجل وقاء.",
    chain: [
      "رصد منتهي الصلاحية / التالف / المصادر",
      "رفع طلب الحصر والاعتماد لدى وقاء",
      "الإحالة بالتكامل إلى مركز موان",
      "نقل ومعالجة عبر شركة نفايات خطرة مرخصة",
      "صدور شهادة الإتلاف ⟵ إقفال العهدة من سجل وقاء"
    ],
    inputs: [
      "بيان الحصر بالكميات والتشغيلات وأسباب الإتلاف (منتهي، تالف، مصادر).",
      "محضر اعتماد اللجنة/المفتش المختص في وقاء.",
      "ترخيص الناقل ومنشأة المعالجة في موان."
    ],
    outputs: [
      "إذن إتلاف معتمد وبوليصة نقل نفايات خطرة (Manifest).",
      "شهادة إتلاف آمن موثقة.",
      "تصفير وإقفال العهدة نهائياً من سجل المخزون لدى وقاء."
    ],
    weqaaRole:
      "اعتماد قوائم الحصر للمبيدات الواجب إتلافها، الإحالة والمتابعة عبر التكامل مع موان، ومنع تسرب المنتهي أو المصادر للسوق عبر إقفال العهدة رقمياً."
  }
];

const INTEGRATION_MATRIX = [
  {
    entity: "بلدي",
    filterKey: "balady",
    path: "بلدي ← نما",
    stage: "المرحلة 1 (التأهيل والترخيص)",
    outbound: "إشعارات إيقاف النشاط أو الإغلاق الفني للمنشأة المخالفة، والاشتراطات المكانية المحدّثة.",
    inbound: "التحقق الفوري من سريان الرخصة البلدية (النشاط 477358)، الإحداثيات الجغرافية، والمساحة.",
    purpose: "منع إصدار أو تجديد أي ترخيص تداول أو مستودع دون استيفاء الاشتراطات البلدية والمكانية.",
    mode: "API استعلام لحظي"
  },
  {
    entity: "فسح",
    filterKey: "fasah",
    path: "نما ⇄ فسح",
    stage: "المرحلة 2 (الاستيراد والفسح)",
    outbound: "إذن الاستيراد المسبق بعد التحقق من الترخيص وقاعدة المسجلة، وقرار الفسح النهائي أو الرفض.",
    inbound: "إشعار وصول الإرسالية للمنفذ، رقم البيان الجمركي، بوليصة الشحن، وطلب المعاينة الحجرية.",
    purpose: "إحكام السيطرة على المنافذ ومنع دخول أي شحنة غير مسجلة أو قبل استيفاء المعاينة والفحص.",
    mode: "API ثنائي مع النافذة الموحدة"
  },
  {
    entity: "نما",
    filterKey: "naama",
    path: "نما ⇄ وقاء",
    stage: "الجسر بين (1–2) و (3–5)",
    outbound: "المخالفات الميدانية، تعليق التراخيص، قرارات سحب التشغيلات، وتحديث حالة العهدة والامتثال.",
    inbound: "بيانات التراخيص السارية (منشآت، مهندسين، مكافحة) + بيانات الشحنات المفسوحة نهائياً لتأسيس المخزون.",
    purpose: "تغذية سجل التداول في وقاء فور الفسح، وضمان انعكاس الجزاءات الميدانية على التراخيص وأذون الاستيراد.",
    mode: "API تبادل لحظي موحد"
  },
  {
    entity: "الغذاء والدواء",
    filterKey: "sfda",
    path: "الغذاء والدواء ⇄ وقاء",
    stage: "المرحلة 4 (الرصد والمتبقيات)",
    outbound: "نتائج تتبع المصدر الزراعي، إجراءات تصحيح الممارسات، وسحب التشغيلات المخالفة.",
    inbound: "إنذارات تجاوز الحدود القصوى للمتبقيات (MRLs) في الأسواق + قوائم مبيدات الصحة العامة لمنع التداخل.",
    purpose: "ربط رصد الأسواق بمصدر الإنتاج الزراعي وسد الفجوة الرقابية بين المزرعة والسوق.",
    mode: "API إنذارات + مزامنة دورية"
  },
  {
    entity: "موان",
    filterKey: "mwan",
    path: "وقاء ⇄ موان",
    stage: "المرحلة 5 (الإتلاف الآمن)",
    outbound: "بيان الحصر المعتمد للمبيدات المنتهية أو التالفة أو المصادرة وطلب الإتلاف الآمن.",
    inbound: "التحقق من الناقل والمعالج المرخص، وثيقة النقل (Manifest)، وشهادة الإتلاف الآمن.",
    purpose: "ضمان التخلص البيئي الآمن من المخلفات الخطرة وإقفال عهدتها نهائياً من سجل مخزون وقاء.",
    mode: "API ربط بوثيقة النقل والشهادات"
  }
];

const SERVICES_CATALOG = [
  // ========================
  // المحور 1: تسجيل التداول
  // ========================
  {
    id: 1,
    owner: "weqaa",
    track: "trading",
    trackName: "تسجيل التداول",
    phase: "mvp",
    phaseLabel: "المرحلة 1",
    status: "مستحدثة - أساسية",
    title: "الخدمة الإلكترونية لتسجيل التداول والمخزون",
    desc: "استلام رصيد الشحنات المفسوحة من نما، ومتابعة حركة المخزون والبيع برقم التشغيلة وتاريخ الصلاحية.",
    beneficiary: "المستودعات ومحال الجملة والتجزئة",
    tags: ["وقاء", "رقم التشغيلة", "الصلاحية"],
    details: "تؤسس عهدة المخزون الأولية فور الفسح وتوثق كل انتقال وبيع للمبيدات من المستودع حتى المستهلك النهائي."
  },
  {
    id: 2,
    owner: "weqaa",
    track: "trading",
    trackName: "تسجيل التداول",
    phase: "mvp",
    phaseLabel: "المرحلة 1",
    status: "مستحدثة - أساسية",
    title: "الوصفة الزراعية الإلكترونية للمبيدات المقيدة",
    desc: "تقييد صرف المبيدات المقيدة بتوصية/وصفة مهندس زراعي مرخص لمزرعة أو مقدم خدمة مكافحة مؤهل.",
    beneficiary: "المحال، المهندسون، المزارعون",
    tags: ["وقاء", "مبيدات مقيدة", "وصفة إلكترونية"],
    details: "تمنع الصرف العشوائي للمبيدات المقيدة وتحدد الكمية والمحصول والآفة وفترة الأمان قبل الحصاد."
  },
  {
    id: 3,
    owner: "weqaa",
    track: "trading",
    trackName: "تسجيل التداول",
    phase: "phase2",
    phaseLabel: "المرحلة 2",
    status: "تطوير متقدم",
    title: "التتبع الرقمي للعبوات برمز الاستجابة السريعة (QR)",
    desc: "ربط حركة المخزون والتشغيلات بترميز QR لتتبع العبوة لحظياً ومنع الغش والتهريب.",
    beneficiary: "كافة أطراف السلسلة",
    tags: ["وقاء", "QR", "مكافحة الغش"],
    details: "امتداد للخدمة الإلكترونية لتسجيل التداول يتيح التحقق الفوري من أصالة العبوة ومسارها عبر الماسح الضوئي."
  },

  // ========================
  // المحور 2: الرقابة الميدانية وفحص التركيبات
  // ========================
  {
    id: 4,
    owner: "weqaa",
    track: "inspection",
    trackName: "الرقابة الميدانية وفحص التركيبات",
    phase: "mvp",
    phaseLabel: "المرحلة 1",
    status: "رقابية - ميدانية",
    title: "الرقابة الميدانية على المنشآت والمزارع ومقدمي الخدمات",
    desc: "جولات مفتشي وقاء على المستودعات والمحال والمزارع ومقدمي الخدمات لضبط الامتثال وتحرير المخالفات.",
    beneficiary: "مفتشو مركز وقاء",
    tags: ["وقاء", "ضبط ميداني", "المخالفات"],
    details: "تغطي التحقق من التراخيص السارية، اشتراطات التخزين، مطابقة سجل التداول، وضبط المبيدات المنتهية والمحظورة."
  },
  {
    id: 5,
    owner: "weqaa",
    track: "inspection",
    trackName: "الرقابة الميدانية وفحص التركيبات",
    phase: "phase2",
    phaseLabel: "المرحلة 2",
    status: "رقابية - مخبرية",
    title: "فحص جودة التركيبات وسحب العينات المخبري",
    desc: "سحب عينات من الأسواق والمستودعات لفحص جودة التركيبات الكيميائية ومطابقة المادة الفعالة.",
    beneficiary: "الرقابة والمختبرات",
    tags: ["وقاء", "المختبرات", "جودة التركيبات"],
    details: "تربط كود العينة بنتائج التحليل المخبري لاكتشاف الغش التجاري ونقص التركيز واتخاذ القرار الرقابي آلياً."
  },

  // ========================
  // المحور 3: تتبع المصدر والسحب وإدارة الإتلاف
  // ========================
  {
    id: 6,
    owner: "weqaa",
    track: "disposal",
    trackName: "تتبع المصدر والسحب وإدارة الإتلاف",
    phase: "phase3",
    phaseLabel: "المرحلة 3",
    status: "تكامل الرصد",
    title: "تتبع المصدر الزراعي عند تجاوز المتبقيات (MRLs)",
    desc: "استقبال إنذارات تجاوز الحدود القصوى للمتبقيات في الأسواق وتتبع المزرعة لتصحيح الممارسة الزراعية.",
    beneficiary: "وقاء والغذاء والدواء",
    tags: ["وقاء", "الغذاء والدواء", "MRLs"],
    details: "تربط إنذارات الأسواق بسجل التداول والاستخدام في وقاء لتحديد المزرعة المعنية وإيقاف الممارسات المخالفة."
  },
  {
    id: 7,
    owner: "weqaa",
    track: "disposal",
    trackName: "تتبع المصدر والسحب وإدارة الإتلاف",
    phase: "phase2",
    phaseLabel: "المرحلة 2",
    status: "استجابة سريعة",
    title: "سحب التشغيلات المخالفة من الأسواق (Recall)",
    desc: "إيقاف تداول تشغيلة مخالفة أو مغشوشة وسحبها من نقاط البيع والمستودعات فوراً عبر سجل التداول.",
    beneficiary: "وقاء والشركات ونقاط البيع",
    tags: ["وقاء", "سحب تشغيلة", "سجل التداول"],
    details: "تحدد عبر سجل التداول كافة المستودعات والمحال المستلمة للتشغيلة وتُلزمها بتجميد البيع وإرجاع الكميات."
  },
  {
    id: 8,
    owner: "weqaa",
    track: "disposal",
    trackName: "تتبع المصدر والسحب وإدارة الإتلاف",
    phase: "phase2",
    phaseLabel: "المرحلة 2",
    status: "تكامل وقاء ⇄ موان",
    title: "اعتماد حصر الإتلاف الآمن وإقفال العهدة",
    desc: "اعتماد حصر المنتهي أو التالف أو المصادر لدى وقاء، إحالته عبر موان، وإقفال العهدة بشهادة الإتلاف.",
    beneficiary: "المنشآت، المزارع، ومفتشو وقاء",
    tags: ["وقاء", "موان", "إقفال العهدة"],
    details: "تُحال الكميات المعتمدة لناقل ومعالج نفايات خطرة مرخص من موان، وعند صدور شهادة الإتلاف تُقفل العهدة نهائياً من سجل وقاء."
  }
];

// ==========================================================================
// تهيئة الصفحة والتفاعلات
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderStage(1);
  renderIntegrationTable("all");
  renderServices();
  setupNavigation();
  setupPresentationMode();
  setupModal();
});

/* --- 1. تفاعل المراحل الخمس لرحلة المبيد --- */
function renderStage(stageId) {
  const stage = STAGES_DATA.find((s) => s.id === stageId);
  if (!stage) return;

  document.querySelectorAll(".stage-tab").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.stage) === stageId);
  });

  const panel = document.getElementById("stage-detail-panel");
  if (!panel) return;

  const chainHtml = stage.chain
    .map((node, idx) => {
      const arrow = idx < stage.chain.length - 1 ? `<span class="flow-arrow">←</span>` : "";
      return `<div class="flow-node">${node}</div>${arrow}`;
    })
    .join("");

  const inputsHtml = stage.inputs.map((item) => `<li>${item}</li>`).join("");
  const outputsHtml = stage.outputs.map((item) => `<li>${item}</li>`).join("");

  panel.innerHTML = `
    <div class="stage-detail-top">
      <div>
        <span class="badge badge-green" style="margin-bottom:8px;">${stage.stepLabel} • ${stage.owner}</span>
        <h3>${stage.title}</h3>
        <p style="margin-top:6px; color: var(--text-paragraph); max-width: 780px;">${stage.summary}</p>
      </div>
      <span class="badge badge-blue">${stage.badge}</span>
    </div>
    <div class="stage-flow-chain" aria-label="تسلسل التدفق">${chainHtml}</div>
    <div class="stage-meta-grid">
      <div class="stage-meta-card">
        <h4>المدخلات والاشتراطات</h4>
        <ul class="clean-list">${inputsHtml}</ul>
      </div>
      <div class="stage-meta-card">
        <h4>المخرجات والقرارات</h4>
        <ul class="clean-list">${outputsHtml}</ul>
      </div>
      <div class="stage-meta-card" style="background: var(--bg-mint-50); border-color: rgba(27,131,84,0.28);">
        <h4>دور مركز وقاء</h4>
        <p>${stage.weqaaRole}</p>
      </div>
    </div>
  `;
}

document.addEventListener("click", (e) => {
  const tab = e.target.closest(".stage-tab");
  if (tab) {
    renderStage(Number(tab.dataset.stage));
  }
});

/* --- 2. تصفية مصفوفة التكامل --- */
function renderIntegrationTable(filterKey) {
  const tbody = document.getElementById("integration-tbody");
  if (!tbody) return;

  const rows =
    filterKey === "all"
      ? INTEGRATION_MATRIX
      : INTEGRATION_MATRIX.filter((item) => item.filterKey === filterKey);

  tbody.innerHTML = rows
    .map(
      (row) => `
      <tr>
        <td><strong>${row.entity}</strong><br><span class="badge badge-green" style="margin-top:6px;">${row.path}</span></td>
        <td>${row.stage}</td>
        <td>${row.outbound}</td>
        <td>${row.inbound}</td>
        <td>${row.purpose}</td>
        <td><span class="badge badge-blue">${row.mode}</span></td>
      </tr>
    `
    )
    .join("");
}

document.addEventListener("click", (e) => {
  const filterBtn = e.target.closest("[data-int-filter]");
  if (!filterBtn) return;

  document.querySelectorAll("[data-int-filter]").forEach((b) => b.classList.remove("active"));
  filterBtn.classList.add("active");
  renderIntegrationTable(filterBtn.dataset.intFilter);
});

/* --- 3. عرض وتصفية كتالوج خدمات مركز وقاء --- */
let currentTrackFilter = "all";
let currentPhaseFilter = "all";

function renderServiceCards(items) {
  return items
    .map((s) => {
      const phaseClass =
        s.phase === "mvp" ? "badge-green" : s.phase === "phase2" ? "badge-blue" : "badge-purple";
      const tagsHtml = s.tags.map((t) => `<span class="naama-tag">${t}</span>`).join("");
      return `
      <article class="naama-service-card">
        <div>
          <div class="card-top-row" style="margin-bottom: 12px;">
            <div class="naama-icon-circle" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22v-9"/>
                <path d="M12 13C12 8 7 5 3 6c0 4 3 7 9 7Z"/>
                <path d="M12 13c0-5 5-8 9-7 0 4-3 7-9 7Z"/>
              </svg>
            </div>
            <span class="badge ${phaseClass}">${s.phaseLabel}</span>
          </div>
          <h3 class="service-title">${s.title}</h3>
          <p class="service-desc">${s.desc}</p>
        </div>
        <div>
          <div class="tags-row" style="margin-bottom: 12px;">
            <span class="naama-tag" style="background: var(--bg-mint-50); color: var(--naama-primary-dark);">${s.trackName}</span>
            ${tagsHtml}
          </div>
          <div class="card-footer-row">
            <span style="font-size:0.78rem; color: var(--text-secondary);">${s.status}</span>
            <button type="button" class="naama-card-btn" data-service-id="${s.id}">
              <span>تفاصيل الخدمة</span>
              <span>←</span>
            </button>
          </div>
        </div>
      </article>
    `;
    })
    .join("");
}

function renderServices() {
  const container = document.getElementById("services-groups-container");
  if (!container) return;

  const filtered = SERVICES_CATALOG.filter((s) => {
    const matchTrack = currentTrackFilter === "all" || s.track === currentTrackFilter;
    const matchPhase = currentPhaseFilter === "all" || s.phase === currentPhaseFilter;
    return matchTrack && matchPhase;
  });

  if (filtered.length > 0) {
    container.innerHTML = `
      <div class="services-group-block weqaa-group">
        <div class="services-group-header">
          <div class="services-group-title-wrap">
            <img src="./assets/logos/weqaa-logo.svg" alt="مركز وقاء" class="services-group-logo" />
            <div>
              <h3 style="font-size:1.1rem;">خدمات مركز وقاء</h3>
              <p style="font-size:0.84rem; color:var(--text-secondary);">تسجيل التداول، الرقابة الميدانية وفحص التركيبات، وتتبع المصدر والسحب وإدارة الإتلاف</p>
            </div>
          </div>
          <span class="badge badge-green">${filtered.length} خدمة</span>
        </div>
        <div class="services-grid">${renderServiceCards(filtered)}</div>
      </div>
    `;
  } else {
    container.innerHTML = `<div class="services-group-block" style="text-align:center; color:var(--text-secondary);">لا توجد خدمات مطابقة لمعايير التصفية المختارة.</div>`;
  }

  const countEl = document.getElementById("services-count");
  if (countEl) {
    countEl.textContent = `عرض ${filtered.length} من أصل ${SERVICES_CATALOG.length} خدمة`;
  }
}

document.addEventListener("click", (e) => {
  const trackBtn = e.target.closest("[data-track-filter]");
  if (trackBtn) {
    document.querySelectorAll("[data-track-filter]").forEach((b) => b.classList.remove("active"));
    trackBtn.classList.add("active");
    currentTrackFilter = trackBtn.dataset.trackFilter;
    renderServices();
  }

  const phaseBtn = e.target.closest("[data-phase-filter]");
  if (phaseBtn) {
    document.querySelectorAll("[data-phase-filter]").forEach((b) => b.classList.remove("active"));
    phaseBtn.classList.add("active");
    currentPhaseFilter = phaseBtn.dataset.phaseFilter;
    renderServices();
  }
});

/* --- 4. نافذة تفاصيل الخدمة (Modal) --- */
function setupModal() {
  const backdrop = document.getElementById("service-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  if (!backdrop || !closeBtn) return;

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-service-id]");
    if (btn) {
      const id = Number(btn.dataset.serviceId);
      const srv = SERVICES_CATALOG.find((item) => item.id === id);
      if (!srv) return;
      document.getElementById("modal-badge").textContent = `مركز وقاء • ${srv.trackName} • ${srv.phaseLabel}`;
      document.getElementById("modal-title").textContent = srv.title;
      document.getElementById("modal-desc").textContent = srv.desc;
      document.getElementById("modal-beneficiary").textContent = srv.beneficiary;
      document.getElementById("modal-status").textContent = srv.status;
      document.getElementById("modal-details").textContent = srv.details;
      backdrop.classList.add("open");
    }
  });

  closeBtn.addEventListener("click", () => backdrop.classList.remove("open"));
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) backdrop.classList.remove("open");
  });
}

/* --- 5. وضع العرض التقديمي (Presentation Mode) --- */
function setupPresentationMode() {
  const toggleBtn = document.getElementById("toggle-presentation-btn");
  const prevBtn = document.getElementById("pres-prev");
  const nextBtn = document.getElementById("pres-next");
  const exitBtn = document.getElementById("pres-exit");
  const counterEl = document.getElementById("pres-counter");
  const slides = Array.from(document.querySelectorAll(".slide-section"));

  if (!toggleBtn || slides.length === 0) return;

  let currentIndex = 0;

  function updateSlideView() {
    slides.forEach((sec, i) => {
      sec.classList.toggle("active-slide", i === currentIndex);
    });
    if (counterEl) {
      counterEl.textContent = `شريحة ${currentIndex + 1} من ${slides.length}`;
    }
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === slides.length - 1;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function enterPresentation(startIdx = 0) {
    currentIndex = startIdx;
    document.body.classList.add("presentation-mode");
    toggleBtn.textContent = "العودة لعرض الصفحة";
    updateSlideView();
  }

  function exitPresentation() {
    document.body.classList.remove("presentation-mode");
    toggleBtn.textContent = "وضع العرض التقديمي";
    slides.forEach((sec) => sec.classList.remove("active-slide"));
  }

  toggleBtn.addEventListener("click", () => {
    if (document.body.classList.contains("presentation-mode")) {
      exitPresentation();
    } else {
      enterPresentation(0);
    }
  });

  if (exitBtn) exitBtn.addEventListener("click", exitPresentation);
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlideView();
      }
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (currentIndex < slides.length - 1) {
        currentIndex++;
        updateSlideView();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!document.body.classList.contains("presentation-mode")) return;
    if (e.key === "Escape") exitPresentation();
    // في العرض العربي RTL: السهم الأيسر يتقدم للشريحة التالية، والأيمن يعود للسابقة
    if (e.key === "ArrowLeft" && currentIndex < slides.length - 1) {
      currentIndex++;
      updateSlideView();
    }
    if (e.key === "ArrowRight" && currentIndex > 0) {
      currentIndex--;
      updateSlideView();
    }
  });

  // دعم التنقل للشريحة المطلوبة من شريط التنقل أثناء وضع العرض
  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (!document.body.classList.contains("presentation-mode")) return;
      e.preventDefault();
      const targetId = link.getAttribute("href").replace("#", "");
      const idx = slides.findIndex((s) => s.id === targetId);
      if (idx !== -1) {
        currentIndex = idx;
        updateSlideView();
      }
    });
  });
}

/* --- 6. تمييز رابط التنقل النشط أثناء التمرير --- */
function setupNavigation() {
  const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));
  const sections = navLinks
    .map((l) => document.getElementById(l.getAttribute("href").replace("#", "")))
    .filter(Boolean);

  window.addEventListener("scroll", () => {
    if (document.body.classList.contains("presentation-mode")) return;
    const scrollPos = window.scrollY + 140;
    let activeId = sections[0]?.id;
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((l) => {
      l.classList.toggle("active", l.getAttribute("href") === `#${activeId}`);
    });
  });
}
