// certificates
import depiCert1 from "../../assets/certificates/depi1.png";
import depiCert2 from "../../assets/certificates/depi2.png";
import odcCert from "../../assets/certificates/orange.png";
import ntiSummerCert from "../../assets/certificates/nti.png";
import tawarCert from "../../assets/certificates/keer.png";

// Project screenshots
import superStoreOverview from "../../assets/projects/Super Store/Super Store Overview.png";
import superStoreModeling from "../../assets/projects/Super Store/super store modeling.png";
import adventureSales from "../../assets/projects/Dashboard/Sales.jpg";
import adventureSales1 from "../../assets/projects/Dashboard/Sales1.jpg";
import adventureSales2 from "../../assets/projects/Dashboard/Sales2.jpg";
import adventureSales3 from "../../assets/projects/Dashboard/Sales3.jpg";
import adventureSales4 from "../../assets/projects/Dashboard/Sales4.jpg";
import adventureSales5 from "../../assets/projects/Dashboard/Sales5.jpg";
import adventureModeling from "../../assets/projects/Dashboard/adventure modling.png";
import electronicOverview from "../../assets/projects/Electronic Sales/Over view.png";
import electronicOrders from "../../assets/projects/Electronic Sales/Orders Analysis.png";
import electronicHome from "../../assets/projects/Electronic Sales/Home Page.png";
import electronicModeling from "../../assets/projects/Electronic Sales/Elctronic Sales Modeling.png";
import ecommercePivots from "../../assets/projects/Ecomerce Sales & profit/Ecommerce Pivots.png";
import ecommerce1 from "../../assets/projects/Ecomerce Sales & profit/Ecommerce1.jpg";
import ecommerce2 from "../../assets/projects/Ecomerce Sales & profit/Ecommerce2.jpg";
import instantDashboard from "../../assets/projects/Sales Dashboard Instant/Excel Dashboard.png";
import instantModeling from "../../assets/projects/Sales Dashboard Instant/Excel Modeling.png";
import instantPivots from "../../assets/projects/Sales Dashboard Instant/Excel Pivots.png";
import telco1 from "../../assets/projects/telco/WhatsApp Image 2026-12-01 at 12.05.58 AM.jpeg";
import telco2 from "../../assets/projects/telco/WhatsApp Image 2026-12-01 at 12.05.58 AM (1).jpeg";
import telco3 from "../../assets/projects/telco/WhatsApp Image 2026-12-01 at 12.05.58 AM (2).jpeg";
import telco4 from "../../assets/projects/telco/WhatsApp Image 2026-12-01 at 12.05.58 AM (3).jpeg";
import telco5 from "../../assets/projects/telco/WhatsApp Image 2026-12-01 at 12.11.57 AM.jpeg";
import starSchemaImage from "../../assets/projects/WhatsApp Image 2026-11-30 at 11.48.18 PM.jpeg";

export const ar = {
  header: {
    logo: "يوسف عواد",
    navLinks: [
      { name: "الرئيسية", href: "#hero" },
      { name: "عني", href: "#about" },
      { name: "المهارات", href: "#skills" },
      { name: "المشاريع", href: "#projects" },
      { name: "رحلتي", href: "#journey" },
      { name: "التعليم", href: "#education" },
      { name: "تواصل معي", href: "#contact" },
    ],
    langBtn: "English",
  },

  hero: {
    isAvailable: true,
    availableText: "متاح للعمل الحر والوظائف",
    notAvailableText: "غير متاح حالياً",
    greeting: "أهلاً بك، أنا",
    name: "يوسف عواد",
    title: "محلل بيانات | Data Analyst",
    description:
      "أحوّل البيانات الخام إلى رؤى واضحة ولوحات تحكم تفاعلية تدعم اتخاذ القرار باستخدام Power BI و SQL و Python و Excel، مع التركيز على دقة البيانات ومنطق الأعمال.",
    contactBtnText: "تواصل معي",
    downloadCV: "تحميل السيرة الذاتية",
    githubBtnText: "GitHub",
    linkedinBtnText: "LinkedIn",
  },

  about: {
    title: "نبذة عني",
    subtitle: "تعرّف عليّ",
    bio: "محلل بيانات متخصص في مساعدة الشركات الصغيرة والمتوسطة ورواد الأعمال على فهم أرقامهم بوضوح. أركز على تنفيذ دورة تحليل البيانات المتكاملة بدءاً من تنظيف البيانات ونمذجتها لضمان دقة النتائج، وصولاً إلى تصميم لوحات تحكم تفاعلية تجيب على أسئلة الإدارة وتكشف فرص النمو والربحية.",
    highlights: [
      {
        icon: "HiOutlineRocketLaunch",
        title: "لوحات تحكم تفاعلية",
        desc: "تصميم تقارير احترافية عبر Power BI و Excel تلخص مؤشرات الأداء الرئيسية (KPIs) وتدعم اتخاذ القرار السريع.",
      },
      {
        icon: "HiOutlineCpuChip",
        title: "دقة البيانات ونمذجتها",
        desc: "الاهتمام بتنظيف البيانات وبناء نماذج علاقات سليمة باستخدام SQL و Power Query لضمان أرقام موثوقة.",
      },
      {
        icon: "HiOutlineSparkles",
        title: "تحليل استكشافي وتنبؤي",
        desc: "استخدام Python لاكتشاف الأنماط الخفية، تحليل أسباب تسرب العملاء (Churn)، وتقديم حلول عملية قابلة للتطبيق.",
      },
    ],
    statsLabels: {
      yearsExperience: "شهادات وتدريبات متخصصة",
      projectsCompleted: "مشروع تحليل بيانات متكامل",
      technologiesUsed: "أداة وتقنية تحليلية",
    },
  },

  skills: {
    title: "المهارات والأدوات",
    subtitle: "الأدوات والتقنيات التي أستخدمها في تحليل البيانات",
    categories: [
      {
        name: "تحليل البيانات والتصور البصري",
        items: [
          "Microsoft Power BI",
          "DAX",
          "Power Query",
          "Data Modeling",
          "Microsoft Excel",
          "Pivot Tables & Slicers",
          "Exploratory Data Analysis (EDA)",
          "KPI Design",
        ],
      },
      {
        name: "قواعد البيانات ونمذجة البيانات",
        items: [
          "SQL Server (T-SQL)",
          "Stored Procedures & Views",
          "Oracle SQL",
          "MySQL",
          "Star Schema Modeling",
          "ETL & Layered Schema (Bronze/Silver/Gold)",
          "ERD Design",
        ],
      },
      {
        name: "البرمجة والتحليل الإحصائي",
        items: [
          "Python",
          "Pandas & NumPy",
          "Scikit-Learn",
          "Streamlit",
          "Statistical Imputation",
          "C++",
          "Java",
          "Git & GitHub",
        ],
      },
    ],
  },

  projects: {
    title: "المشاريع المميزة",
    subtitle: "نماذج من مشاريع تحليل البيانات ولوحات التحكم التفاعلية التي قمت بتنفيذها",
    items: [
      {
        id: 1,
        filter: "power-bi",
        image: superStoreOverview,
        images: [superStoreOverview, superStoreModeling],
        link: "https://gamma.app/docs/Yousef-Awaad-94ph3hlqoxzwkud",
        github: "#",
        title: "لوحة تحكم مبيعات وأرباح Super Store",
        subDescription: "Power BI, DAX, Decomposition Tree, تحليل المبيعات والأرباح للفترة 2023–2026",
        role: "محلل بيانات (Data Analyst)",
        date: "نوفمبر 2026",
        description:
          "تصميم لوحة تحكم تفاعلية متكاملة لمتابعة إجمالي المبيعات (2.33 مليون) وصافي الأرباح (292.30 ألف) عبر 804 عملاء و5.11 ألف طلب. تتضمن تحليلاً تفاعلياً لتوزيع المبيعات حسب الفئة وشريحة العملاء وتطور الأداء الشهري.",
        tags: ["Power BI", "DAX", "Power Query", "KPIs"],
      },
      {
        id: 2,
        filter: "power-bi",
        image: adventureSales,
        images: [adventureSales, adventureSales1, adventureSales2, adventureSales3, adventureSales4, adventureSales5, adventureModeling],
        link: "https://gamma.app/docs/Yousef-Awaad-94ph3hlqoxzwkud",
        github: "#",
        title: "لوحة تحكم الأداء العالمي لشركة AdventureWorks",
        subDescription: "Power BI, Star Schema, DAX, تحليل متعدد الصفحات للمبيعات والعملاء والمناطق الجغرافية",
        role: "محلل بيانات (Data Analyst) - مشروع تخرج DEPI",
        date: "سبتمبر 2026",
        description:
          "تطوير تقرير تفاعلي متعدد الصفحات يحلل إيرادات بقيمة 24.91 مليون وصافي أرباح 10.46 مليون عبر 25 ألف طلب و17 ألف عميل نشط. يشمل تتبع نمو المبيعات الشهري، تحليل ربحية وتكلفة كل قسم، وتوزيع المبيعات جغرافياً عبر القارات.",
        tags: ["Power BI", "DAX", "Data Modeling", "SQL"],
      },
      {
        id: 3,
        filter: "power-bi",
        image: electronicOverview,
        images: [electronicOverview, electronicOrders, electronicHome, electronicModeling],
        link: "https://gamma.app/docs/Yousef-Awaad-94ph3hlqoxzwkud",
        github: "#",
        title: "لوحة تحكم مبيعات الإلكترونيات وتحليل الإلغاءات",
        subDescription: "Power BI, Decomposition Tree, تحليل أسباب إلغاء الطلبات وتفضيلات الدفع والشحن",
        role: "محلل بيانات (Data Analyst)",
        date: "أكتوبر 2026",
        description:
          "بناء لوحة تحكم تفاعلية لمتجر إلكترونيات بإجمالي إيرادات 43.47 مليون و20 ألف طلب. ساعد التحليل في تشخيص نسبة إلغاء الطلبات البالغة 32.84% (بإيرادات مفقودة 21.38 مليون) وتحديد أسبابها حسب نوع المنتج وطريقة الدفع والشحن.",
        tags: ["Power BI", "Root-Cause Analysis", "DAX"],
      },
      {
        id: 4,
        filter: "excel",
        image: ecommercePivots,
        images: [ecommercePivots, ecommerce1, ecommerce2, instantDashboard, instantModeling, instantPivots],
        link: "https://gamma.app/docs/Yousef-Awaad-94ph3hlqoxzwkud",
        github: "#",
        title: "لوحتا تحكم مبيعات وأرباح التجارة الإلكترونية (Excel)",
        subDescription: "Microsoft Excel, Pivot Tables, Slicers, مؤشرات أداء تفاعلية للمبيعات والأرباح",
        role: "محلل بيانات (Data Analyst)",
        date: "نوفمبر 2026",
        description:
          "تنفيذ مشروع تحليل بيانات متكامل لمتجر إلكتروني باستخدام Excel لمتابعة مبيعات بقيمة 23.16 مليون وأرباح 2.61 مليون عبر 46.5 ألف عميل، مع رصد اختناقات الشحن وتحديد الفئات والمدن الأكثر تحقيقاً للأرباح.",
        tags: ["Excel", "Pivot Tables", "Dashboards", "Data Cleaning"],
      },
      {
        id: 5,
        filter: "python-sql",
        image: telco1,
        images: [telco1, telco2, telco3, telco4, telco5],
        link: "https://gamma.app/docs/Yousef-Awaad-94ph3hlqoxzwkud",
        github: "#",
        title: "نظام التنبؤ بتسرب العملاء (Telco Churn Prediction)",
        subDescription: "Python, Pandas, Scikit-Learn, Streamlit, تطبيق ويب تفاعلي للتنبؤ بالعملاء المعرضين للمغادرة",
        role: "محلل بيانات (Data Analyst) - تدريب NTI",
        date: "نوفمبر 2026",
        description:
          "تنفيذ خطة عمل متكاملة لتنظيف وهندسة بيانات عملاء الاتصالات وتدريب نماذج تعلم آلي (Gradient Boosting و Logistic Regression) لتحديد العوامل المؤدية لتسرب العملاء، مع نشر النموذج في تطبيق ويب تفاعلي عبر Streamlit.",
        tags: ["Python", "Scikit-Learn", "Pandas", "Streamlit"],
      },
      {
        id: 6,
        filter: "python-sql",
        image: starSchemaImage,
        images: [starSchemaImage],
        link: "https://gamma.app/docs/Yousef-Awaad-94ph3hlqoxzwkud",
        github: "#",
        title: "مشروع نمذجة البيانات وبناء طبقات التقارير (SQL)",
        subDescription: "SQL Server (SSMS), T-SQL, Stored Procedures, Star Schema, Bronze/Silver/Gold Layers",
        role: "محلل بيانات (Data Analyst) - تدريب NTI",
        date: "نوفمبر 2026",
        description:
          "تصميم نموذج Star Schema لتنظيم بيانات المشاريع وتنفيذ دورة إعداد بيانات من ثلاث طبقات (Bronze, Silver, Gold) باستخدام إجراءات مخزنة (Stored Procedures) لتنظيف البيانات وتجهيزها للتقارير التحليلية.",
        tags: ["SQL Server", "T-SQL", "Star Schema", "ETL"],
      },
    ],
  },

  journey: {
    title: "رحلتي ومساري التعلّمي",
    subtitle: "محطات التدريب المكثف والشهادات المعتمدة في تحليل البيانات",
    items: [
      {
        id: "nti-ml",
        period: "الحالي",
        title: "مسار تعلم الآلة لتحليل البيانات (Machine Learning for Data Analysis)",
        subtitle: "المعهد القومي للاتصالات (NTI) - مركز إبداع مصر الرقمية (Creativa Benha)",
        description:
          "تدريب مكثف شمل إعداد البيانات، بناء نماذج التنبؤ، وتطبيق مشروع متكامل لتحليل وتوقع تسرب العملاء (Telco Churn) ونشره كتطبيق تفاعلي.",
        type: "training",
        badge: "شهادة معتمدة",
        certificates: []
      },
      {
        id: "depi-da",
        period: "ديسمبر 2025 - سبتمبر 2026",
        title: "مبادرة رواد مصر الرقمية (DEPI) - مسار تحليل البيانات",
        subtitle: "وزارة الاتصالات وتكنولوجيا المعلومات (تنفيذ شركة NXT)",
        description:
          "التخرج من مسار أخصائي تحليل البيانات بعد إتقان Power BI و Excel و SQL و Python والإحصاء التطبيقي، وتنفيذ مشاريع تخرج متكاملة في تحليل سلاسل الإمداد والمبيعات.",
        type: "diploma",
        badge: "خريج DEPI",
        certificates: [
          {
            id: "depi-cert-data",
            title: "شهادة التخرج في مسار تحليل البيانات - مبادرة رواد مصر الرقمية (DEPI)",
            image: depiCert1,
            studentId: "",
            link: "#",
          },
          {
            id: "depi-cert-business-english",
            title: "شهادة التخرج في مسار اللغه بزنس انجلش - مبادرة رواد مصر الرقمية (DEPI)",
            image: depiCert2,
            studentId: "",
            link: "#",
          },
        ],
      },
      {
        id: "odc-ai",
        period: "أغسطس 2026",
        title: "برنامج تحليل البيانات باستخدام الذكاء الاصطناعي (بدرجة 95%)",
        subtitle: "مركز أورنج الرقمي (ODC) وشركة Instant Software Solutions",
        description:
          "إتمام البرنامج التدريبي المكثف في الدقي بتقدير 95%، مع التركيز على تسريع عمليات تنظيف البيانات واستخراج الرؤى التحليلية وبناء التقارير.",
        type: "training",
        badge: "تقدير 95%",
        certificates: [
          {
            id: "odc-cert",
            title: "شهادة تحليل البيانات باستخدام الذكاء الاصطناعي (95%) - ODC & Instant",
            image: odcCert,
            studentId: "",
            link: "#",
          },
        ],
      },
      {
        id: "tawar-mcit",
        period: "أكتوبر 2025",
        title: "منحة طور وغير لتحليل البيانات و Power BI",
        subtitle: "مايكروسوفت مصر ووزارة الاتصالات وتكنولوجيا المعلومات (MCIT)",
        description:
          "تدريب عملي مكثف على بناء لوحات التحكم التفاعلية، كتابة معادلات DAX، ونمذجة البيانات باستخدام Microsoft Power BI.",
        type: "bootcamp",
        badge: "منحة تدريبية",
        certificates: [
          {
            id: "tawar-cert",
            title: "شهادة منحة طور وغير لتحليل البيانات - Microsoft & MCIT",
            image: tawarCert,
            studentId: "",
            link: "#",
          },
        ],
      },
      {
        id: "nti-summer",
        period: "يونيو 2025 - يوليو 2025",
        title: "التدريب الصيفي المكثف لتحليل البيانات (120 ساعة)",
        subtitle: "المعهد القومي للاتصالات (NTI) وهيئة تنمية صناعة تكنولوجيا المعلومات (ITIDA)",
        description:
          "إتمام 120 ساعة تدريبية (90 ساعة تقنية + 30 ساعة عمل حر) بدرجة 84.5%، شملت قواعد بيانات SQL، تحليل البيانات بـ Python (Pandas & NumPy)، وتصميم نماذج Star Schema.",
        type: "training",
        badge: "درجة 84.5%",
        certificates: [
          {
            id: "nti-summer-cert",
            title: "شهادة التدريب الصيفي في تحليل البيانات (120 ساعة) - NTI & ITIDA",
            image: ntiSummerCert,
            studentId: "",
            link: "#",
          },
        ],
      },
    ],
  },

  education: {
    title: "التعليم والشهادات",
    subtitle: "الخلفية الأكاديمية والاعتمادات المهنية",
    degrees: [
      {
        title: "بكالوريوس علوم الحاسب والذكاء الاصطناعي",
        institution: "كلية الحاسبات والذكاء الاصطناعي، جامعة بنها",
        date: "قسم علوم الحاسب والذكاء الاصطناعي",
        location: "بنها، القليوبية، مصر",
        description:
          "دراسة تصميم قواعد البيانات، Oracle SQL، بحوث العمليات، الإحصاء، وهياكل البيانات والخوارزميات.",
      },
    ],
    courses: [
      {
        name: "مسار تعلم الآلة لتحليل البيانات (Machine Learning)",
        provider: "المعهد القومي للاتصالات (NTI) - بنها",
        date: "نوفمبر 2026",
        location: "بنها، القليوبية",
      },
      {
        name: "مسار أخصائي تحليل البيانات (DEPI Graduate)",
        provider: "مبادرة رواد مصر الرقمية (DEPI)",
        date: "سبتمبر 2026",
        location: "مصر",
      },
      {
        name: "تحليل البيانات باستخدام الذكاء الاصطناعي (95%)",
        provider: "Orange Digital Center (ODC) & Instant",
        date: "أغسطس 2026",
        location: "الدقي، الجيزة",
      },
      {
        name: "شهادات مسار Python وتحليل البيانات",
        provider: "منصة DataCamp (منحة Flashat)",
        date: "2025 - 2026",
        location: "أونلاين",
      },
      {
        name: "التدريب الصيفي لتحليل البيانات (120 ساعة)",
        provider: "NTI Egypt & ITIDA",
        date: "يوليو 2025",
        location: "مصر",
      },
    ],
    languages: [
      { name: "العربية", level: "اللغة الأم" },
      { name: "الإنجليزية", level: "جيد جداً (Upper-Intermediate / B2–C1)" },
    ],
  },

  contact: {
    title: "تواصل معي",
    subtitle: "متاح لمشاريع تحليل البيانات والفرص الوظيفية",
    email: "y.awaad122@gmail.com",
    phone: "+201034947170",
    location: "القليوبية، مصر",
    form: {
      namePlaceholder: "الاسم بالكامل",
      emailPlaceholder: "البريد الإلكتروني",
      phonePlaceholder: "رقم الهاتف",
      messagePlaceholder: "تفاصيل مشروعك أو رسالتك...",
      submitBtn: "إرسال الرسالة",
    },
  },

  footer: {
    rights: "جميع الحقوق محفوظة © يوسف عواد ",
    backToTop: "للأعلى",
  },
};