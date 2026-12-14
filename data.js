/* ===========================================================
   data.js — نظام البيانات المركزي
   المحتوى الافتراضي للنسخة العامة من الموقع
   =========================================================== */

const STORAGE_KEY = 'crowncraft_site_content_v6';

/* ---------- المحتوى الافتراضي ---------- */
const DEFAULT_CONTENT = {
  brand: {
    name: { ar: 'CrownCraft Web', en: 'CrownCraft Web' },
    tagline: { ar: 'Crafting Digital Excellence', en: 'Crafting Digital Excellence' }
  },

  marquee: [
    'HTML',
    'CSS',
    'JavaScript',
    'UI/UX',
    'Responsive Design',
    'Mobile-first'
  ],

  hero: {
    badge: { ar: 'متاح لمشاريع مختارة', en: 'Open for selected projects' },
    title1: { ar: 'مواقع تخدم', en: 'Websites built' },
    title2: { ar: 'أهداف أعمالك', en: 'around your business' },
    subtitle: {
      ar: 'أصمم وأطوّر مواقع تعريفية وصفحات هبوط واضحة ومتجاوبة، تساعد عملاءك على فهم خدماتك والتواصل معك بسهولة. تعمل مباشرة معي من أول نقاش حتى التسليم.',
      en: 'I design and build clear, responsive business websites and landing pages that help customers understand your services and contact you easily. You work directly with me from the first conversation to handover.'
    },
    ctaPrimary: { ar: 'استعرض الأعمال', en: 'View selected work' },
    ctaSecondary: { ar: 'تواصل معي', en: 'Get in touch' },
    stats: []
  },

  about: {
    eyebrow: { ar: 'نبذة عني', en: 'About me' },
    heading: { ar: 'تطوير مستقل، بتواصل مباشر', en: 'Independent development, direct communication' },
    paragraphs: [
      { ar: 'أنا محمد، مطور مواقع مستقل وأعمل تحت اسم CrownCraft Web. أتعاون مباشرة مع أصحاب المشاريع لفهم احتياجاتهم وتحويلها إلى موقع واضح وسهل الاستخدام.', en: "I'm Mohammed, an independent web developer working under the name CrownCraft Web. I work directly with business owners to understand their needs and turn them into clear, easy-to-use websites." },
      { ar: 'أركز على مواقع الشركات والصفحات التعريفية وتجديد المواقع القائمة. قبل البدء، نتفق على الصفحات والوظائف والتكلفة والموعد، وأوضح ما يمكن تنفيذه ضمن نطاق المشروع.', en: 'My focus is on business websites, landing pages and website refreshes. Before work begins, we agree on the pages, features, price and timeline, and I explain what can realistically be delivered within the project scope.' }
    ],
    bullets: [
      { ar: 'تواصل مباشر معي طوال المشروع', en: 'Direct communication with me throughout the project' },
      { ar: 'نطاق عمل وتكلفة واضحان قبل البدء', en: 'Clear scope and pricing before work starts' },
      { ar: 'مراجعة التصميم والتجاوب قبل التسليم', en: 'Design and responsive-layout review before handover' }
    ],
    info: [
      { label: { ar: 'الصفة', en: 'Role' }, value: { ar: 'مطور مواقع مستقل', en: 'Independent web developer' } },
      { label: { ar: 'التركيز', en: 'Focus' }, value: { ar: 'مواقع الشركات والصفحات التعريفية', en: 'Business websites and landing pages' } },
      { label: { ar: 'التقنيات الأساسية', en: 'Core technologies' }, value: { ar: 'HTML · CSS · JavaScript', en: 'HTML · CSS · JavaScript' } },
      { label: { ar: 'التواصل', en: 'Communication' }, value: { ar: 'مباشر مع المطور', en: 'Direct with the developer' }, highlight: true }
    ]
  },

  services: {
    eyebrow: { ar: 'الخدمات', en: 'Services' },
    heading: { ar: 'ما أقدّمه', en: 'What I offer' },
    intro: {
      ar: 'خدمات واضحة للمشاريع التي تحتاج إلى حضور رقمي مرتب وتجربة استخدام سهلة.',
      en: 'Focused services for businesses that need a clear online presence and an easy-to-use website.'
    },
    items: [
      {
        title: { ar: 'مواقع الشركات والخدمات', en: 'Business Websites' },
        desc: { ar: 'موقع تعريفي مرتب يساعد الزائر على فهم خدماتك والتعرف على نشاطك والوصول إليك بسهولة.', en: 'A clear business website that helps visitors understand your services, learn about your business and contact you easily.' },
        tags: ['HTML', 'CSS', 'JavaScript', 'Responsive']
      },
      {
        title: { ar: 'الصفحات التعريفية وصفحات الهبوط', en: 'Landing Pages' },
        desc: { ar: 'صفحات مركزة لخدمة أو حملة محددة، برسالة واضحة ودعوة مباشرة للتواصل أو طلب عرض سعر.', en: 'Focused pages for a specific service or campaign, with a clear message and a direct call to enquire or request a quote.' },
        tags: ['Landing Pages', 'Mobile-first', 'Contact CTA']
      },
      {
        title: { ar: 'تجديد المواقع الحالية', en: 'Website Refresh' },
        desc: { ar: 'تحسين مظهر الموقع الحالي وتنظيم محتواه وتجربة استخدامه على الهاتف والكمبيوتر.', en: 'Improve the look, content structure and user experience of an existing website across mobile and desktop.' },
        tags: ['Redesign', 'Responsive UI', 'Content Structure']
      }
    ]
  },

  skills: {
    eyebrow: { ar: 'القدرات التقنية', en: 'Capabilities' },
    heading: { ar: 'تركيز على أساسيات الويب', en: 'Focused on the web essentials' },
    cards: [
      {
        icon: 'design',
        title: { ar: 'تنسيق وتجربة الواجهة', en: 'Interface & Layout' },
        desc: { ar: 'تنظيم المحتوى والأقسام لبناء تجربة واضحة ومتناسقة وسهلة التصفح.', en: 'Organising content and page sections into a clear, consistent and easy-to-navigate experience.' },
        tags: ['Layout', 'Responsive Design', 'UI']
      },
      {
        icon: 'frontend',
        title: { ar: 'تطوير الواجهة الأمامية', en: 'Front-end Development' },
        desc: { ar: 'بناء صفحات الويب باستخدام HTML وCSS وJavaScript مع الاهتمام بالتوافق مع الشاشات المختلفة.', en: 'Building web pages with HTML, CSS and JavaScript, with attention to different screen sizes.' },
        tags: ['HTML5', 'CSS3', 'JavaScript']
      },
      {
        icon: 'mobile',
        title: { ar: 'التجاوب والاختبار', en: 'Responsive Checks' },
        desc: { ar: 'مراجعة العرض والتنقل والروابط على أحجام شاشات مختلفة قبل تسليم الموقع.', en: 'Reviewing layout, navigation and links across screen sizes before handover.' },
        tags: ['Mobile', 'Desktop', 'Browser Checks']
      }
    ],
    bars: []
  },

  work: {
    eyebrow: { ar: 'نماذج تصميمية', en: 'Concept projects' },
    heading: { ar: 'أفكار ونماذج تجريبية', en: 'Explorations & concepts' },
    intro: { ar: 'هذه نماذج تصميمية توضيحية وليست مشاريع عملاء. أستخدمها لعرض أسلوبي في تنظيم الصفحات وبناء الواجهات.', en: 'These are illustrative concepts, not client projects. They demonstrate my approach to page structure and interface design.' },
    projects: [
      {
        id: 'p1',
        tag: 'E-commerce',
        title: { ar: 'نموذج متجر إلكتروني', en: 'E-commerce Concept' },
        desc: { ar: 'نموذج تجريبي لواجهة متجر يوضح تنظيم المنتجات والتنقل بين الأقسام؛ ليس مشروع عميل.', en: 'An experimental storefront concept showing product organization and category navigation; not a client project.' },
        tech: ['HTML', 'CSS', 'JavaScript'],
        image: '',
        link: '',
        mockup: 'chart'
      },
      {
        id: 'p2',
        tag: 'Corporate',
        title: { ar: 'نموذج موقع عقاري', en: 'Real Estate Concept' },
        desc: { ar: 'نموذج تجريبي لموقع عقاري يركز على عرض الوحدات بوضوح وسهولة التصفح؛ ليس مشروع عميل.', en: 'An experimental real-estate concept focused on clear listings and easy browsing; not a client project.' },
        tech: ['HTML', 'CSS', 'JavaScript'],
        image: '',
        link: '',
        mockup: 'phone'
      },
      {
        id: 'p3',
        tag: 'Web Application',
        title: { ar: 'نموذج نظام حجوزات', en: 'Booking System Concept' },
        desc: { ar: 'نموذج تجريبي لواجهة حجوزات يوضح تدفق الحجز ولوحة معلومات مبسطة؛ ليس مشروع عميل.', en: 'An experimental booking interface showing a sample booking flow and simple dashboard; not a client project.' },
        tech: ['HTML', 'CSS', 'JavaScript'],
        image: '',
        link: '',
        mockup: 'grid'
      }
    ]
  },

  process: {
    eyebrow: { ar: 'منهجية العمل', en: 'Methodology' },
    heading: { ar: 'أربع مراحل واضحة', en: 'Four clear stages' },
    steps: [
      { title: { ar: 'التخطيط والتحليل', en: 'Planning' }, desc: { ar: 'تحديد الهدف والجمهور والمحتوى، وحصر الصفحات والوظائف قبل بدء أي عمل تصميمي.', en: 'Defining the objective, audience and content, and mapping pages and features before any design work begins.' } },
      { title: { ar: 'التصميم', en: 'Design' }, desc: { ar: 'إعداد نموذج أولي ثم تصميم نهائي متجاوب، يُعتمد رسمياً قبل كتابة أول سطر من الكود.', en: 'A prototype followed by the final responsive design, formally approved before the first line of code.' } },
      { title: { ar: 'التنفيذ والمراجعة', en: 'Build & Review' }, desc: { ar: 'تحويل التصميم إلى صفحات فعلية ومراجعة التنسيق والروابط والتجاوب على الشاشات المختلفة.', en: 'Turning the approved design into working pages and reviewing layout, links and responsiveness across screen sizes.' } },
      { title: { ar: 'التسليم والإطلاق', en: 'Handover & Launch' }, desc: { ar: 'تسليم الملفات أو نشر الموقع حسب الاتفاق، مع توضيح ما يشمله التسليم وأي خدمات إضافية.', en: 'Handing over the files or publishing the website as agreed, with a clear explanation of what is included and any optional extras.' } }
    ]
  },

  testimonials: {
    eyebrow: { ar: 'آراء العملاء', en: 'Testimonials' },
    heading: { ar: 'آراء العملاء', en: 'Client feedback' },
    items: []
  },

  contact: {
    eyebrow: { ar: 'تواصل', en: 'Contact' },
    heading: { ar: 'لنبدأ مشروعك القادم', en: 'Let’s start your next project' },
    subtitle: { ar: 'أرسل نبذة عن مشروعك والصفحات التي تحتاجها والموعد المتوقع، وسأراجع التفاصيل وأرد عليك لمناقشة نطاق العمل والتكلفة.', en: 'Tell me about your project, the pages you need and your preferred timeline. I will review the details and reply to discuss the scope and pricing.' },
    email: 'mohammed.webuk@gmail.com',
    whatsapp: ''
  },

  footer: {
    copy: { ar: '© 2026 CrownCraft Web. جميع الحقوق محفوظة.', en: '© 2026 CrownCraft Web. All rights reserved.' }
  },

  settings: {
    theme: 'dark',
    accent: '#8b5cf6',
    showAdminLink: false
  }
};

/* ---------- التخزين ---------- */
function deepMerge(base, patch) {
  if (Array.isArray(patch)) return patch;
  if (patch && typeof patch === 'object' && !Array.isArray(base) && base && typeof base === 'object') {
    const out = { ...base };
    Object.keys(patch).forEach(k => { out[k] = deepMerge(base[k], patch[k]); });
    return out;
  }
  return patch === undefined ? base : patch;
}

function loadContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_CONTENT);
    return deepMerge(structuredClone(DEFAULT_CONTENT), JSON.parse(raw));
  } catch (e) {
    console.warn('Failed to load content, using defaults', e);
    return structuredClone(DEFAULT_CONTENT);
  }
}

function saveContent(content) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  window.dispatchEvent(new CustomEvent('content:updated', { detail: content }));
}

function resetContent() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent('content:updated', { detail: structuredClone(DEFAULT_CONTENT) }));
}

let SITE = loadContent();
window.SITE = SITE;

/* لوحة الإدارة غير مضمّنة في نسخة النشر العامة. */

/* ---------- أيقونات المهارات ---------- */
const SKILL_ICONS = {
  design: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
  frontend: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  backend: '<path d="M4 6h16M4 12h16M4 18h10"/><circle cx="18" cy="18" r="3"/>',
  data: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  security: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  deploy: '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h.01M6 17.5h.01"/>',
  cloud: '<path d="M17.5 19a4.5 4.5 0 100-9 6 6 0 00-11.6-1.6A4 4 0 006 19h11.5z"/>',
  mobile: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>'
};
