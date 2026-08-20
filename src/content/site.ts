export type Content = {
  brand: { name: string; tagline: string };
  nav: {
    home: string;
    about: string;
    programs: string;
    services: string;
    why: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    body: string;
    primary: string;
    secondary: string;
  };
  about: {
    eyebrow: string;
    title: string;
    body: string[];
    stats: { value: string; label: string }[];
  };
  programs: {
    eyebrow: string;
    title: string;
    lead: string;
    cta: string;
    durationLabel: string;
    items: {
      name: string;
      description: string;
      category: string;
      duration: string;
    }[];
  };
  services: {
    eyebrow: string;
    title: string;
    lead: string;
    items: { name: string; description: string }[];
  };
  why: {
    eyebrow: string;
    title: string;
    lead: string;
    items: { name: string; description: string }[];
  };
  cta: { title: string; body: string; primary: string; secondary: string };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    submit: string;
    success: string;
    details: { phone: string; email: string; location: string; hours: string };
    labels: { phone: string; email: string; location: string; hours: string };
  };
  footer: { about: string; nav: string; reach: string; rights: string };
  langLabel: { en: string; ar: string };
};

const en: Content = {
  brand: { name: "Regent Sama Al-Najah", tagline: "Institute of Professional Excellence" },
  nav: {
    home: "Home",
    about: "About Us",
    programs: "Programs",
    services: "Services",
    why: "Why Choose Us",
    contact: "Contact Us",
  },
  hero: {
    eyebrow: "Executive Education · Riyadh, Saudi Arabia",
    title: "Shaping leaders of",
    titleAccent: "consequence",
    body: "Regent Sama Al-Najah delivers accredited executive training and professional development for organisations that measure progress in outcomes, not attendance.",
    primary: "Explore Our Programs",
    secondary: "Contact Us",
  },
  about: {
    eyebrow: "About the Institute",
    title: "A discipline of standards, not shortcuts",
    body: [
      "Regent Sama Al-Najah is a professional institute built for the ambitions of Saudi Vision 2030 — advancing national talent through rigorous, internationally benchmarked training.",
      "Our faculty combines seasoned practitioners with academic specialists, delivering programs in leadership, governance, finance and operational excellence. Every engagement is designed around measurable capability, verified assessment and long-term institutional impact.",
    ],
    stats: [
      { value: "12+", label: "Years of practice" },
      { value: "9,400+", label: "Professionals trained" },
      { value: "180+", label: "Corporate partners" },
      { value: "96%", label: "Client retention" },
    ],
  },
  programs: {
    eyebrow: "Programs & Courses",
    title: "Curricula built for senior responsibility",
    lead: "Selected certificates and intensives, delivered in-person in Riyadh or in-house at your organisation.",
    cta: "Program details",
    durationLabel: "Duration",
    items: [
      {
        name: "Executive Leadership Certificate",
        description:
          "Strategic decision-making, board communication and organisational stewardship for senior management.",
        category: "Leadership",
        duration: "8 weeks",
      },
      {
        name: "Corporate Governance & Compliance",
        description:
          "Regulatory frameworks, risk oversight and boardroom practice aligned to Saudi and international standards.",
        category: "Governance",
        duration: "6 weeks",
      },
      {
        name: "Strategic Financial Management",
        description:
          "Capital planning, valuation and performance analytics for finance leaders and decision-makers.",
        category: "Finance",
        duration: "10 weeks",
      },
      {
        name: "Project Management Professional Prep",
        description:
          "Structured preparation for global project management certification with applied case work.",
        category: "Project Management",
        duration: "5 weeks",
      },
      {
        name: "Human Capital & Talent Strategy",
        description:
          "Workforce planning, succession architecture and performance systems for HR executives.",
        category: "Human Capital",
        duration: "7 weeks",
      },
      {
        name: "Digital Transformation Leadership",
        description:
          "Operating models, data governance and change execution for technology-enabled institutions.",
        category: "Technology",
        duration: "6 weeks",
      },
    ],
  },
  services: {
    eyebrow: "Our Services",
    title: "Capability, delivered end to end",
    lead: "From diagnosis to accreditation, we operate as a long-term partner to your institution.",
    items: [
      {
        name: "Corporate Training",
        description:
          "Tailored in-house programs designed around your sector, maturity and strategic priorities.",
      },
      {
        name: "Professional Certification",
        description:
          "Accredited pathways and examination preparation with verified assessment and credentials.",
      },
      {
        name: "Executive Consulting",
        description:
          "Advisory engagements on structure, governance and performance for leadership teams.",
      },
      {
        name: "Talent Assessment",
        description:
          "Competency mapping, capability audits and development planning at individual and team level.",
      },
      {
        name: "Workshops & Masterclasses",
        description:
          "Focused sessions led by practitioners on current regulatory and commercial subjects.",
      },
      {
        name: "Learning Advisory",
        description:
          "Design of internal academies, learning frameworks and long-term development roadmaps.",
      },
    ],
  },
  why: {
    eyebrow: "Why Choose Us",
    title: "The standard our clients return for",
    lead: "Precision in design, seniority in delivery, evidence in outcome.",
    items: [
      {
        name: "Accredited quality",
        description:
          "Programs benchmarked to international frameworks and reviewed by an independent academic board.",
      },
      {
        name: "Practitioner faculty",
        description:
          "Instructors with executive careers behind them — not theory alone.",
      },
      {
        name: "Bilingual delivery",
        description: "Full Arabic and English instruction, materials and assessment.",
      },
      {
        name: "Measured outcomes",
        description:
          "Pre- and post-program assessment with reporting to sponsors and stakeholders.",
      },
      {
        name: "Discreet, senior cohorts",
        description: "Limited intake sizes that protect candour and peer exchange.",
      },
      {
        name: "Vision 2030 alignment",
        description: "Content mapped to national localisation and capability objectives.",
      },
    ],
  },
  cta: {
    title: "Begin a conversation with our advisory team",
    body: "Tell us where your organisation is heading. We will design the capability required to arrive there.",
    primary: "Request a consultation",
    secondary: "View programs",
  },
  contact: {
    eyebrow: "Contact Us",
    title: "Speak with the institute",
    lead: "Our advisory desk responds to all enquiries within one business day.",
    name: "Full name",
    email: "Email address",
    phone: "Phone number",
    subject: "Area of interest",
    message: "Message",
    submit: "Send enquiry",
    success: "Thank you — your enquiry has been received.",
    details: {
      phone: "+966 11 000 0000",
      email: "info@regentsamaalnajah.com",
      location: "King Fahd Road, Al Olaya, Riyadh, Saudi Arabia",
      hours: "Sunday – Thursday, 8:30 – 17:30",
    },
    labels: { phone: "Phone", email: "Email", location: "Location", hours: "Office hours" },
  },
  footer: {
    about:
      "A Saudi professional institute advancing leadership, governance and technical capability through accredited executive education.",
    nav: "Navigate",
    reach: "Reach us",
    rights: "All rights reserved.",
  },
  langLabel: { en: "English", ar: "العربية" },
};

const ar: Content = {
  brand: { name: "ريجنت سما النجاح", tagline: "معهد التميّز المهني" },
  nav: {
    home: "الرئيسية",
    about: "عن المعهد",
    programs: "البرامج",
    services: "خدماتنا",
    why: "لماذا نحن",
    contact: "اتصل بنا",
  },
  hero: {
    eyebrow: "التعليم التنفيذي · الرياض، المملكة العربية السعودية",
    title: "نصنع قادةً",
    titleAccent: "ذوي أثر",
    body: "يقدّم معهد ريجنت سما النجاح برامج تدريب تنفيذي معتمدة وتطويراً مهنياً للمؤسسات التي تقيس التقدّم بالنتائج لا بالحضور.",
    primary: "استكشف برامجنا",
    secondary: "اتصل بنا",
  },
  about: {
    eyebrow: "عن المعهد",
    title: "انضباط في المعايير، لا اختصار في الطريق",
    body: [
      "ريجنت سما النجاح معهد مهني تأسّس ليواكب طموحات رؤية المملكة 2030، من خلال تطوير الكفاءات الوطنية ببرامج صارمة تُقاس بالمعايير الدولية.",
      "يجمع فريقنا بين ممارسين تنفيذيين وخبراء أكاديميين، ويقدّم برامج في القيادة والحكومة والمالية والتميّز التشغيلي. كل برنامج مبني على قدرات قابلة للقياس وتقييم موثّق وأثر مؤسسي طويل المدى.",
    ],
    stats: [
      { value: "+12", label: "عاماً من الخبرة" },
      { value: "+9,400", label: "مهني تم تدريبه" },
      { value: "+180", label: "شريك مؤسسي" },
      { value: "96%", label: "نسبة استمرار العملاء" },
    ],
  },
  programs: {
    eyebrow: "البرامج والدورات",
    title: "مناهج مصمّمة للمسؤوليات القيادية",
    lead: "نخبة من الشهادات والبرامج المكثّفة، تُقدَّم حضورياً في الرياض أو داخل مؤسستكم.",
    cta: "تفاصيل البرنامج",
    durationLabel: "المدة",
    items: [
      {
        name: "شهادة القيادة التنفيذية",
        description: "اتخاذ القرار الاستراتيجي والتواصل مع المجالس وقيادة المؤسسات للإدارة العليا.",
        category: "القيادة",
        duration: "8 أسابيع",
      },
      {
        name: "الحوكمة المؤسسية والالتزام",
        description: "الأطر التنظيمية والإشراف على المخاطر وممارسات المجالس وفق المعايير السعودية والدولية.",
        category: "الحوكمة",
        duration: "6 أسابيع",
      },
      {
        name: "الإدارة المالية الاستراتيجية",
        description: "التخطيط الرأسمالي والتقييم وتحليلات الأداء لقادة الإدارات المالية.",
        category: "المالية",
        duration: "10 أسابيع",
      },
      {
        name: "التحضير لاحتراف إدارة المشاريع",
        description: "إعداد منهجي للشهادات الدولية في إدارة المشاريع مع دراسات حالة تطبيقية.",
        category: "إدارة المشاريع",
        duration: "5 أسابيع",
      },
      {
        name: "رأس المال البشري واستراتيجية المواهب",
        description: "تخطيط القوى العاملة وبناء التعاقب الوظيفي وأنظمة الأداء لقيادات الموارد البشرية.",
        category: "الموارد البشرية",
        duration: "7 أسابيع",
      },
      {
        name: "قيادة التحوّل الرقمي",
        description: "أنماط التشغيل وحوكمة البيانات وإدارة التغيير للمؤسسات المعتمدة على التقنية.",
        category: "التقنية",
        duration: "6 أسابيع",
      },
    ],
  },
  services: {
    eyebrow: "خدماتنا",
    title: "بناء القدرات من البداية إلى الاعتماد",
    lead: "من التشخيص حتى الاعتماد، نعمل كشريك طويل الأمد لمؤسستكم.",
    items: [
      { name: "التدريب المؤسسي", description: "برامج داخلية مصمّمة وفق قطاعكم ومستوى نضجكم وأولوياتكم الاستراتيجية." },
      { name: "الشهادات المهنية", description: "مسارات معتمدة وإعداد للاختبارات مع تقييم موثّق وشهادات معترف بها." },
      { name: "الاستشارات التنفيذية", description: "خدمات استشارية في الهيكلة والحوكمة والأداء لفرق القيادة." },
      { name: "تقييم الكفاءات", description: "قياس الجدارات وتحليل القدرات وخطط التطوير على مستوى الفرد والفريق." },
      { name: "ورش وماستر كلاس", description: "جلسات مركّزة يقودها ممارسون في المواضيع التنظيمية والتجارية الراهنة." },
      { name: "الاستشارات التعليمية", description: "تصميم الأكاديميات الداخلية وأطر التعلّم وخطط التطوير طويلة المدى." },
    ],
  },
  why: {
    eyebrow: "لماذا نحن",
    title: "المعيار الذي يعود إليه عملاؤنا",
    lead: "دقة في التصميم، خبرة في التنفيذ، دليل في النتيجة.",
    items: [
      { name: "جودة معتمدة", description: "برامج مقارنة بالأطر الدولية ومراجعة من مجلس أكاديمي مستقل." },
      { name: "نخبة من الممارسين", description: "مدربون يمتلكون مسيرة تنفيذية حقيقية، لا نظرية فقط." },
      { name: "تقديم بلغتين", description: "تدريب ومواد وتقييم كامل بالعربية والإنجليزية." },
      { name: "نتائج قابلة للقياس", description: "تقييم قبل البرنامج وبعده مع تقارير للجهات الراعية." },
      { name: "مجموعات قيادية محدودة", description: "أعداد مقيّدة تحفظ الصراحة وتبادل الخبرات بين النظراء." },
      { name: "توافق مع رؤية 2030", description: "محتوى مرتبط بأهداف التوطين وبناء القدرات الوطنية." },
    ],
  },
  cta: {
    title: "ابدأ الحوار مع فريقنا الاستشاري",
    body: "أخبرنا إلى أين تتجه مؤسستكم، ونحن نصمّم القدرات اللازمة للوصول.",
    primary: "اطلب استشارة",
    secondary: "استعرض البرامج",
  },
  contact: {
    eyebrow: "اتصل بنا",
    title: "تواصل مع المعهد",
    lead: "يستجيب مكتبنا الاستشاري لجميع الطلبات خلال يوم عمل واحد.",
    name: "الاسم الكامل",
    email: "البريد الإلكتروني",
    phone: "رقم الجوال",
    subject: "مجال الاهتمام",
    message: "الرسالة",
    submit: "إرسال الطلب",
    success: "شكراً لك — تم استلام طلبك.",
    details: {
      phone: "+966 11 000 0000",
      email: "info@regentsamaalnajah.com",
      location: "طريق الملك فهد، العليا، الرياض، المملكة العربية السعودية",
      hours: "الأحد – الخميس، 8:30 – 17:30",
    },
    labels: { phone: "الهاتف", email: "البريد", location: "الموقع", hours: "ساعات العمل" },
  },
  footer: {
    about: "معهد مهني سعودي يطوّر القيادة والحوكمة والقدرات التقنية عبر تعليم تنفيذي معتمد.",
    nav: "التنقل",
    reach: "تواصل معنا",
    rights: "جميع الحقوق محفوظة.",
  },
  langLabel: { en: "English", ar: "العربية" },
};

export const content = { en, ar };