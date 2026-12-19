import Link from "next/link";
import SiteHeader from "@/components/site-header";
import CurrentYear from "@/components/current-year";
import PublicPageSections from "@/components/public-page-sections";

type ServiceProps = {
  slug: string;
  number: string;
  code: string;
  title: string;
  lead: string;
  description: string;
  items: readonly string[];
  outcome: string;
  page_sections?: import("@/lib/admin-api").PageSection[];
};

type Detail = {
  eyebrow: string;
  heroTitle: string;
  heroLead: string;
  proof: string[];
  challengeTitle: string;
  challenge: string;
  solutionTitle: string;
  solution: string;
  capabilities: { title: string; body: string; tag: string }[];
  process: { title: string; body: string }[];
  deliverables: string[];
  sectors: string[];
  faqs: { q: string; a: string }[];
  visualTitle: string;
  visualSubtitle: string;
  visualNodes: string[];
  visualMetric: string;
};

const details: Record<string, Detail> = {
  "network-infrastructure": {
    eyebrow: "ENTERPRISE NETWORK ARCHITECTURE",
    heroTitle: "زیرساختی که سازمان روی آن با اطمینان حرکت می‌کند",
    heroLead: "طراحی و اجرای شبکه‌های سازمانی، از لایه فیزیکی و کابل‌کشی ساخت‌یافته تا معماری منطقی، امنیت، پایش و مستندسازی؛ متناسب با ابعاد و مسیر رشد هر مجموعه.",
    proof: ["طراحی مبتنی بر نیازسنجی", "توسعه‌پذیر و مستندسازی‌شده", "امنیت و پایداری در طراحی"],
    challengeTitle: "شبکه فقط اتصال چند دستگاه نیست",
    challenge: "کندی ارتباط، قطعی‌های تکرارشونده، توسعه دشوار، نقاط کور پوشش بی‌سیم و نبود مستندات، معمولاً نشانه‌هایی از طراحی جزیره‌ای زیرساخت هستند. راهکار پایدار از شناخت کاربران، سرویس‌ها، مسیرهای ارتباطی و سطح اهمیت هر بخش آغاز می‌شود.",
    solutionTitle: "از نقشه فیزیکی تا معماری قابل مدیریت",
    solution: "رادمان زیرساخت را به‌صورت یک سامانه یکپارچه طراحی می‌کند؛ به‌گونه‌ای که مسیر کابل، رک، تجهیزات فعال، آدرس‌دهی، تفکیک ترافیک، دسترسی‌ها و پایش در کنار هم دیده شوند. نتیجه باید قابل توسعه، قابل عیب‌یابی و قابل تحویل به تیم بهره‌بردار باشد.",
    capabilities: [
      { title: "طراحی LAN / WAN سازمانی", body: "طراحی توپولوژی، ظرفیت‌سنجی، ارتباط بین ساختمان‌ها و شعب، انتخاب مسیرهای ارتباطی و تدوین طرح اجرایی متناسب با نیاز عملیاتی.", tag: "NETWORK DESIGN" },
      { title: "کابل‌کشی ساخت‌یافته و رک", body: "طراحی مسیرها و نقاط شبکه، آرایش رک، پچ‌پنل، لیبل‌گذاری و رعایت اصول نظم، ایمنی و توسعه‌پذیری زیرساخت فیزیکی.", tag: "STRUCTURED CABLING" },
      { title: "شبکه بی‌سیم سازمانی", body: "بررسی محیط، جانمایی نقاط دسترسی، طراحی پوشش، مدیریت تداخل و تعریف سیاست‌های اتصال برای کاربران و تجهیزات.", tag: "ENTERPRISE WI-FI" },
      { title: "تفکیک و کنترل ترافیک", body: "طراحی VLAN، طرح آدرس‌دهی، کنترل دسترسی بین بخش‌ها، اولویت‌بندی ترافیک و کاهش دامنه اثر اختلال‌ها.", tag: "SEGMENTATION" },
      { title: "تجهیزات اکتیو و پسیو", body: "ارزیابی و انتخاب سوئیچ، روتر، فایروال، ماژول‌ها و ملزومات پسیو بر اساس ظرفیت، سازگاری و هزینه چرخه عمر.", tag: "INFRASTRUCTURE" },
      { title: "پایش و مستندسازی", body: "تهیه نقشه شبکه، شناسنامه تجهیزات، تنظیمات کلیدی، نقاط اتصال و شاخص‌های پایش برای تحویل‌پذیری و نگهداری بهتر.", tag: "OPERATIONS READY" }
    ],
    process: [
      { title: "شناخت و برداشت", body: "بررسی وضع موجود، تعداد کاربران و تجهیزات، سرویس‌های حیاتی، محدودیت‌های محیطی و نیازهای توسعه." },
      { title: "طراحی و ظرفیت‌سنجی", body: "تهیه نقشه فیزیکی و منطقی، تعیین ظرفیت، معماری دسترسی و الزامات امنیت و افزونگی." },
      { title: "اجرا و راه‌اندازی", body: "پیاده‌سازی مرحله‌ای، پیکربندی، آزمون ارتباطات و کنترل کیفیت در نقاط تحویل." },
      { title: "مستندسازی و پشتیبانی", body: "تحویل نقشه‌ها و تنظیمات، آموزش بهره‌بردار و تعریف برنامه پایش و نگهداری." }
    ],
    deliverables: ["نقشه توپولوژی فیزیکی و منطقی شبکه", "فهرست تجهیزات و مشخصات فنی پیشنهادی", "طرح آدرس‌دهی و تفکیک شبکه", "مستندات رک، کابل‌کشی و نقاط اتصال", "گزارش آزمون و صورت‌جلسه تحویل", "برنامه پایش و نگهداری زیرساخت"],
    sectors: ["شهرداری‌ها و سازمان‌های عمومی", "ساختمان‌های اداری و چندسایته", "شرکت‌ها و مجموعه‌های صنعتی", "مراکز آموزشی و درمانی"],
    faqs: [
      { q: "آیا امکان بهینه‌سازی شبکه موجود بدون تعویض کامل تجهیزات وجود دارد؟", a: "بله. ابتدا وضعیت تجهیزات، توپولوژی، ظرفیت و نقاط گلوگاهی ارزیابی می‌شود. سپس اصلاحات اولویت‌بندی می‌شوند تا در صورت امکان، با حفظ تجهیزات قابل استفاده، عملکرد و قابلیت مدیریت شبکه بهبود یابد." },
      { q: "طراحی شبکه برای چند ساختمان یا شعب چگونه انجام می‌شود؟", a: "پس از بررسی موقعیت‌ها، سرویس‌های موردنیاز، مسیرهای ارتباطی و سطح دسترس‌پذیری، معماری ارتباط بین سایت‌ها و سیاست‌های دسترسی طراحی و مستند می‌شود." },
      { q: "آیا مستندات فنی پس از اجرا تحویل داده می‌شود؟", a: "بله؛ نقشه‌ها، فهرست تجهیزات، اطلاعات پیکربندی توافق‌شده و مستندات موردنیاز بهره‌برداری در محدوده پروژه تهیه و تحویل می‌شوند." }
    ],
    visualTitle: "نقشه یک زیرساخت یکپارچه",
    visualSubtitle: "از لایه دسترسی تا هسته شبکه",
    visualNodes: ["CORE / DISTRIBUTION", "ACCESS SWITCHING", "SECURE WI-FI", "USERS & SERVICES"],
    visualMetric: "END-TO-END"
  },
  "security-surveillance": {
    eyebrow: "PHYSICAL SECURITY & VIDEO INTELLIGENCE",
    heroTitle: "نظارت هوشمند؛ از ثبت تصویر تا آگاهی عملیاتی",
    heroLead: "طراحی سامانه‌های نظارت تصویری، کنترل تردد و مدیریت دسترسی با نگاه یکپارچه به فضا، ریسک، کیفیت تصویر، ذخیره‌سازی و نیازهای بهره‌برداری.",
    proof: ["پوشش متناسب با سطح ریسک", "مدیریت متمرکز و دسترسی کنترل‌شده", "ذخیره‌سازی متناسب با نیاز"],
    challengeTitle: "تصویر بیشتر، الزاماً امنیت بیشتر نیست",
    challenge: "تعداد زیاد دوربین بدون جانمایی اصولی، کیفیت تصویر مناسب، زمان نگهداری مشخص و فرآیند واکنش، می‌تواند هزینه ایجاد کند بی‌آنکه دید مؤثری به مجموعه بدهد. طراحی درست از سناریوهای امنیتی و نقاط حساس آغاز می‌شود.",
    solutionTitle: "طراحی بر پایه سناریوی امنیتی",
    solution: "در هر پروژه، محدوده‌های تحت پوشش، شرایط نور، زاویه دید، سطح جزئیات موردنیاز، ظرفیت ذخیره‌سازی، کاربران مجاز و فرآیند مشاهده و بازیابی تصویر بررسی می‌شود. سامانه نهایی باید در زمان رخداد، اطلاعات قابل استفاده و قابل پیگیری فراهم کند.",
    capabilities: [
      { title: "نظارت تصویری و CCTV", body: "طراحی جانمایی دوربین‌ها، انتخاب نوع و قابلیت تصویر متناسب با محیط، نور، فاصله و سناریوی پایش.", tag: "VIDEO SURVEILLANCE" },
      { title: "کنترل تردد و دسترسی", body: "تعریف نقاط ورود و خروج، سطوح مجوز، ثبت رویداد و سازوکار مدیریت دسترسی افراد و مراجعان.", tag: "ACCESS CONTROL" },
      { title: "ذخیره‌سازی و نگهداری", body: "محاسبه ظرفیت ذخیره‌سازی بر اساس تعداد دوربین، کیفیت، نرخ فریم، الگوی ضبط و مدت نگهداری موردنیاز.", tag: "VIDEO STORAGE" },
      { title: "مرکز پایش و مشاهده", body: "طراحی نمایشگرها، کنسول اپراتوری، سطوح دسترسی و چیدمان مشاهده برای مدیریت مؤثرتر رخدادها.", tag: "CONTROL ROOM" },
      { title: "یکپارچه‌سازی سامانه‌ها", body: "بررسی امکان اتصال سامانه‌های تصویری، کنترل تردد و تجهیزات مرتبط در چارچوب قابلیت‌های فنی و امنیتی آن‌ها.", tag: "INTEGRATION" },
      { title: "بازبینی و نگهداری", body: "کنترل سلامت تجهیزات، کیفیت تصویر، وضعیت ذخیره‌سازی، دسترسی‌ها و آمادگی سامانه برای بهره‌برداری مستمر.", tag: "SYSTEM HEALTH" }
    ],
    process: [
      { title: "ارزیابی محیط و ریسک", body: "شناسایی نقاط حساس، مسیرهای تردد، شرایط نور، محدودیت‌های نصب و سناریوهای رخداد." },
      { title: "طراحی پوشش و ظرفیت", body: "جانمایی دوربین و تجهیزات، تعیین سطح جزئیات، محاسبه ذخیره‌سازی و طراحی دسترسی." },
      { title: "نصب و تنظیم", body: "اجرای زیرساخت، نصب، تنظیم زاویه و کیفیت تصویر و آزمون سناریوهای عملیاتی." },
      { title: "تحویل و بهره‌برداری", body: "تعریف کاربران، آموزش اپراتور، مستندسازی و برنامه بازبینی و نگهداری." }
    ],
    deliverables: ["نقشه جانمایی و محدوده پوشش دوربین‌ها", "جدول مشخصات فنی و تجهیزات", "محاسبات ظرفیت ذخیره‌سازی و نگهداری", "ماتریس کاربران و سطوح دسترسی", "سناریوهای مشاهده و بازیابی تصاویر", "چک‌لیست آزمون و تحویل سامانه"],
    sectors: ["ساختمان‌ها و محوطه‌های اداری", "مراکز عمومی و پرتردد", "مجموعه‌های صنعتی و انبارها", "مراکز آموزشی و درمانی"],
    faqs: [
      { q: "تعداد و محل نصب دوربین‌ها چگونه تعیین می‌شود؟", a: "بر اساس ارزیابی ریسک، ابعاد فضا، مسیرهای تردد، نور محیط، فاصله و سطح جزئیات موردنیاز. هدف پوشش مؤثر نقاط مهم است، نه صرفاً افزایش تعداد دوربین." },
      { q: "مدت نگهداری تصاویر چطور محاسبه می‌شود؟", a: "تعداد دوربین، وضوح تصویر، نرخ فریم، فشرده‌سازی، ساعات ضبط و مدت نگهداری مورد انتظار در محاسبه ظرفیت ذخیره‌سازی لحاظ می‌شوند." },
      { q: "آیا کنترل دسترسی هم در کنار دوربین‌ها قابل اجراست؟", a: "بله. در صورت تناسب نیاز و سازگاری فنی، سامانه کنترل تردد و ثبت رویداد می‌تواند در کنار نظارت تصویری طراحی و یکپارچه شود." }
    ],
    visualTitle: "دید یکپارچه از محیط",
    visualSubtitle: "پوشش، کنترل و ثبت رخداد",
    visualNodes: ["CAMERA LAYER", "ACCESS EVENTS", "VIDEO MANAGEMENT", "CONTROL CENTER"],
    visualMetric: "360° VISIBILITY"
  },
  "software-web-development": {
    eyebrow: "DIGITAL PRODUCTS & ENGINEERING",
    heroTitle: "نرم‌افزاری متناسب با منطق واقعی کسب‌وکار شما",
    heroLead: "تحلیل، طراحی تجربه کاربری و توسعه وب‌سایت‌ها، پرتال‌ها و سامانه‌های اختصاصی؛ با معماری قابل توسعه، امنیت، یکپارچگی و تمرکز بر نیاز کاربران.",
    proof: ["طراحی مبتنی بر فرایند", "توسعه‌پذیری و یکپارچگی", "تجربه کاربری سنجیده"],
    challengeTitle: "فرایندهای سازمانی نباید اسیر ابزارهای نامتناسب بمانند",
    challenge: "فرم‌های پراکنده، ورود چندباره اطلاعات، گردش کارهای دستی و سامانه‌های جدا از هم، زمان و دقت عملیات را کاهش می‌دهند. نقطه شروع توسعه موفق، شناخت نقش کاربران، قواعد کسب‌وکار و جریان واقعی داده است.",
    solutionTitle: "از تحلیل مسئله تا محصول قابل اتکا",
    solution: "تیم توسعه با تبدیل نیازها به سناریوهای کاربری، طراحی رابط و معماری فنی، راهکاری می‌سازد که بتوان آن را مرحله‌ای توسعه داد، آزمود و به سرویس‌های دیگر متصل کرد. کیفیت فقط ظاهر نیست؛ امنیت، کارایی، نگهداری و تجربه استفاده نیز بخشی از محصول‌اند.",
    capabilities: [
      { title: "وب‌سایت‌های حرفه‌ای", body: "طراحی و توسعه وب‌سایت‌های شرکتی و سازمانی با ساختار محتوا، تجربه کاربری، واکنش‌گرایی و ملاحظات فنی SEO.", tag: "CORPORATE WEB" },
      { title: "پرتال و سامانه اختصاصی", body: "تحلیل و پیاده‌سازی پنل‌ها، گردش کارها، فرم‌ها، نقش‌ها و فرایندهای اختصاصی متناسب با عملیات مجموعه.", tag: "CUSTOM PLATFORMS" },
      { title: "طراحی UI/UX", body: "معماری اطلاعات، وایرفریم، طراحی رابط، نمونه‌سازی و ارزیابی مسیرهای کاربری برای کاهش پیچیدگی استفاده.", tag: "PRODUCT DESIGN" },
      { title: "API و یکپارچه‌سازی", body: "طراحی رابط‌های تبادل داده، اتصال سامانه‌ها و مدیریت خطا و دسترسی در ارتباط بین سرویس‌ها.", tag: "API & INTEGRATION" },
      { title: "امنیت و کیفیت نرم‌افزار", body: "توجه به اعتبارسنجی ورودی، کنترل دسترسی، مدیریت نشست، ثبت رخداد و آزمون عملکرد در چرخه توسعه.", tag: "SECURE ENGINEERING" },
      { title: "نگهداری و توسعه مستمر", body: "بهبود نسخه‌ای، رفع اشکال، پایش، مستندسازی و افزودن قابلیت‌ها بر اساس بازخورد کاربران و تغییر نیازها.", tag: "PRODUCT EVOLUTION" }
    ],
    process: [
      { title: "کشف و تحلیل", body: "جلسات نیازسنجی، شناخت ذی‌نفعان، مستندسازی فرایند و تعریف دامنه و اولویت‌ها." },
      { title: "طراحی محصول", body: "معماری اطلاعات، مسیرهای کاربری، طراحی رابط و تصمیم‌های معماری فنی." },
      { title: "توسعه و آزمون", body: "پیاده‌سازی مرحله‌ای، بازبینی کد، آزمون قابلیت‌ها و ارزیابی امنیت و کارایی." },
      { title: "استقرار و تکامل", body: "انتقال به محیط بهره‌برداری، آموزش، مستندات و برنامه بهبود و پشتیبانی." }
    ],
    deliverables: ["سند نیازمندی‌ها و دامنه محصول", "نقشه مسیر کاربر و طرح رابط", "معماری فنی و مدل داده", "نسخه قابل آزمون و نسخه عملیاتی", "مستندات API و راهنمای بهره‌برداری", "برنامه پشتیبانی و توسعه آتی"],
    sectors: ["سازمان‌ها و نهادهای عمومی", "شرکت‌ها و کسب‌وکارها", "سامانه‌های خدماتی و عملیاتی", "پلتفرم‌های آموزشی و محتوایی"],
    faqs: [
      { q: "آیا امکان طراحی وب‌سایت با هویت بصری اختصاصی برند وجود دارد؟", a: "بله. طراحی از شناخت برند، مخاطبان و اهداف ارتباطی آغاز می‌شود؛ سپس ساختار صفحات، زبان بصری، تایپوگرافی، رنگ‌ها، اجزای رابط و نسخه واکنش‌گرا به‌صورت هماهنگ طراحی می‌شوند." },
      { q: "آیا وب‌سایت از نظر سئو و سرعت نیز بهینه می‌شود؟", a: "ملاحظات سئوی فنی از مرحله معماری و پیاده‌سازی در نظر گرفته می‌شود؛ از ساختار معنایی صفحات و متادیتا تا بهینه‌سازی تصاویر، بارگذاری منابع، ساختار URL و داده‌های ساختاریافته متناسب با نوع وب‌سایت. جایگاه در نتایج جست‌وجو به عوامل متعدد و استمرار فعالیت محتوایی نیز وابسته است." },
      { q: "آیا امکان مدیریت محتوا توسط تیم خود سازمان وجود دارد؟", a: "بله. با توجه به نیاز پروژه می‌توان پنل مدیریت محتوا، نقش‌های کاربری، گردش تأیید و ساختار انتشار تعریف کرد تا تیم سازمان بتواند صفحات، خبرها، خدمات و محتوای وب‌سایت را مدیریت کند." },
      { q: "آیا امکان اتصال وب‌سایت به سامانه‌های دیگر وجود دارد؟", a: "در صورت فراهم بودن API یا مسیر تبادل داده مناسب، اتصال به CRM، سامانه‌های مالی، درگاه پرداخت، سرویس پیامکی، ابزارهای تحلیل و سایر سامانه‌های سازمانی بررسی و پیاده‌سازی می‌شود." },
      { q: "آیا امکان توسعه سامانه بر اساس فرایندهای خاص سازمان وجود دارد؟", a: "بله. پس از تحلیل فرایندها و نقش‌ها، قابلیت‌ها و گردش کارها متناسب با نیاز واقعی طراحی می‌شوند و دامنه پروژه به‌صورت شفاف تعریف می‌شود." },
      { q: "آیا سامانه قابلیت اتصال به نرم‌افزارهای موجود را دارد؟", a: "در صورت وجود رابط فنی یا امکان تعریف آن، اتصال از طریق API، تبادل فایل یا روش مناسب دیگر بررسی و طراحی می‌شود." },
      { q: "پس از تحویل، امکان توسعه و پشتیبانی وجود دارد؟", a: "بله. ساختار توسعه مرحله‌ای و مستندات فنی کمک می‌کند محصول پس از استقرار نیز قابل نگهداری و گسترش باشد." }
    ],
    visualTitle: "چرخه ساخت محصول دیجیتال",
    visualSubtitle: "از مسئله تا تجربه قابل استفاده",
    visualNodes: ["DISCOVERY", "UX / UI", "ENGINEERING", "DEPLOYMENT"],
    visualMetric: "PRODUCT-LED"
  },
  "artificial-intelligence-data": {
    eyebrow: "DATA INTELLIGENCE & APPLIED AI",
    heroTitle: "از داده‌های پراکنده تا تصمیم‌های هوشمندانه",
    heroLead: "تحلیل داده، هوش تجاری، مدل‌سازی و کاربردهای عملی هوش مصنوعی برای تبدیل داده‌های سازمانی به بینش قابل اقدام؛ با توجه به کیفیت داده، ارزش کسب‌وکار و امکان‌پذیری اجرا.",
    proof: ["مسئله‌محور و قابل سنجش", "توجه به کیفیت و حاکمیت داده", "استقرار متناسب با بلوغ سازمان"],
    challengeTitle: "داده بدون زمینه، فقط انباشت اطلاعات است",
    challenge: "گزارش‌های جزیره‌ای، داده‌های ناسازگار، شاخص‌های مبهم و تصمیم‌گیری مبتنی بر حدس، مانع استفاده واقعی از ظرفیت داده می‌شوند. پیش از انتخاب الگوریتم یا ابزار هوش مصنوعی باید مسئله، داده در دسترس و معیار موفقیت روشن باشد.",
    solutionTitle: "هوش مصنوعی از مسئله درست شروع می‌شود",
    solution: "رادمان با ارزیابی منابع داده و نیاز تصمیم‌گیرندگان، مسیر مناسب را انتخاب می‌کند؛ گاهی یک داشبورد دقیق بیش از یک مدل پیچیده ارزش دارد. در پروژه‌های پیشرفته‌تر، امکان تحلیل پیش‌بینانه، طبقه‌بندی، پردازش متن و اتوماسیون هوشمند بررسی و با معیارهای روشن ارزیابی می‌شود.",
    capabilities: [
      { title: "تحلیل و آماده‌سازی داده", body: "شناخت منابع، پاک‌سازی، یکپارچه‌سازی، تعریف کیفیت و آماده‌سازی داده برای گزارش‌گیری و مدل‌سازی.", tag: "DATA FOUNDATION" },
      { title: "هوش تجاری و داشبورد", body: "طراحی شاخص‌های کلیدی، مدل گزارش‌گیری و داشبوردهای مدیریتی برای مشاهده وضعیت و روندها.", tag: "BUSINESS INTELLIGENCE" },
      { title: "مدل‌سازی و پیش‌بینی", body: "تحلیل روند، پیش‌بینی، دسته‌بندی و امتیازدهی متناسب با مسئله و کیفیت داده موجود.", tag: "PREDICTIVE ANALYTICS" },
      { title: "کاربردهای هوش مصنوعی", body: "ارزیابی کاربردهایی مانند پردازش زبان، جست‌وجوی هوشمند، استخراج اطلاعات و دستیارهای سازمانی.", tag: "APPLIED AI" },
      { title: "اتوماسیون داده‌محور", body: "کاهش فعالیت‌های تکراری با قواعد و مدل‌های هوشمند، همراه با کنترل انسانی و ثبت‌پذیری تصمیم‌ها.", tag: "INTELLIGENT AUTOMATION" },
      { title: "ارزیابی و پایش مدل", body: "تعریف معیارهای ارزیابی، بررسی خطا و سوگیری، پایش کیفیت خروجی و بازبینی عملکرد در طول زمان.", tag: "MODEL GOVERNANCE" }
    ],
    process: [
      { title: "تعریف مسئله و ارزش", body: "تعیین تصمیم یا فرایندی که باید بهبود یابد و تعریف شاخص موفقیت قابل سنجش." },
      { title: "ارزیابی داده", body: "شناسایی منابع، کیفیت، دسترسی، محدودیت‌های محرمانگی و آمادگی داده." },
      { title: "نمونه‌سازی و ارزیابی", body: "ساخت نمونه اولیه، مقایسه روش‌ها و سنجش کیفیت در برابر معیارهای توافق‌شده." },
      { title: "استقرار و پایش", body: "اتصال به فرایند واقعی، آموزش کاربران و پایش کیفیت و ارزش ایجادشده." }
    ],
    deliverables: ["تعریف مسئله و شاخص‌های موفقیت", "گزارش ارزیابی کیفیت و آمادگی داده", "مدل داده و داشبورد تحلیلی", "نمونه اولیه یا مدل ارزیابی‌شده", "مستندات محدودیت‌ها و ملاحظات استفاده", "برنامه پایش و بهبود راهکار"],
    sectors: ["مدیریت و برنامه‌ریزی سازمانی", "خدمات شهری و عمومی", "عملیات و زنجیره تأمین", "آموزش و خدمات مشتریان"],
    faqs: [
      { q: "آیا برای شروع پروژه هوش مصنوعی به حجم بسیار زیادی داده نیاز است؟", a: "نه لزوماً. مقدار و کیفیت داده به مسئله بستگی دارد. در مرحله ارزیابی مشخص می‌شود داده موجود برای تحلیل، نمونه‌سازی یا مدل‌سازی کافی است یا ابتدا باید فرایند جمع‌آوری و کیفیت داده اصلاح شود." },
      { q: "آیا همه مسائل سازمانی به هوش مصنوعی نیاز دارند؟", a: "خیر. گاهی اصلاح شاخص‌ها، یکپارچه‌سازی داده یا ساخت داشبورد مدیریتی راهکار ساده‌تر و اثربخش‌تری است. انتخاب فناوری باید تابع ارزش و مسئله باشد." },
      { q: "محرمانگی داده‌ها چگونه در نظر گرفته می‌شود؟", a: "سطح دسترسی، محل پردازش، حداقل‌سازی داده و الزامات محرمانگی باید از ابتدای طراحی مشخص شوند و در معماری و قرارداد پروژه لحاظ شوند." }
    ],
    visualTitle: "مسیر تبدیل داده به بینش",
    visualSubtitle: "داده معتبر، تحلیل، تصمیم",
    visualNodes: ["DATA SOURCES", "DATA QUALITY", "ANALYTICS / AI", "ACTIONABLE INSIGHT"],
    visualMetric: "INSIGHT → ACTION"
  },
  "servers-datacenter": {
    eyebrow: "COMPUTE, STORAGE & RESILIENCE",
    heroTitle: "زیرساخت پردازشی مطمئن برای سرویس‌های حیاتی",
    heroLead: "طراحی و راه‌اندازی سرورها، مجازی‌سازی، ذخیره‌سازی، پشتیبان‌گیری و برنامه بازیابی؛ با تمرکز بر دسترس‌پذیری، امنیت و تداوم خدمات سازمان.",
    proof: ["ظرفیت‌سنجی متناسب با بار کاری", "پشتیبان‌گیری و بازیابی برنامه‌ریزی‌شده", "پایش سلامت سرویس‌ها"],
    challengeTitle: "سرور سالم، فقط سروری نیست که روشن باشد",
    challenge: "کمبود منابع، رشد کنترل‌نشده ذخیره‌سازی، پشتیبان‌گیری آزمون‌نشده، وابستگی به یک نقطه خرابی و نبود مستندات بازیابی می‌توانند سرویس‌های مهم را در معرض توقف قرار دهند.",
    solutionTitle: "طراحی برای تداوم، نه فقط راه‌اندازی",
    solution: "معماری سرور و ذخیره‌سازی باید بر اساس بار کاری، حساسیت سرویس، رشد مورد انتظار و زمان بازیابی قابل قبول طراحی شود. رادمان ظرفیت، مجازی‌سازی، سیاست نسخه پشتیبان، کنترل دسترسی و پایش را در یک طرح عملیاتی به هم متصل می‌کند.",
    capabilities: [
      { title: "راه‌اندازی سرورهای سازمانی", body: "انتخاب و پیکربندی بستر پردازشی، سیستم‌عامل و سرویس‌های موردنیاز بر اساس بار کاری و نیاز بهره‌برداری.", tag: "SERVER DEPLOYMENT" },
      { title: "مجازی‌سازی", body: "طراحی میزبان‌ها، ماشین‌های مجازی، تخصیص منابع و تفکیک بارهای کاری برای استفاده بهینه و مدیریت ساده‌تر.", tag: "VIRTUALIZATION" },
      { title: "ذخیره‌سازی سازمانی", body: "بررسی ظرفیت، کارایی، افزونگی و سیاست نگهداری داده برای طراحی فضای ذخیره‌سازی متناسب با سرویس‌ها.", tag: "STORAGE" },
      { title: "پشتیبان‌گیری و بازیابی", body: "تعریف دامنه نسخه پشتیبان، تناوب، نگهداری، کنترل دسترسی و آزمون دوره‌ای بازیابی.", tag: "BACKUP & RECOVERY" },
      { title: "امنیت و دسترس‌پذیری", body: "سخت‌سازی، تفکیک دسترسی، مدیریت وصله‌ها و بررسی وابستگی‌ها و نقاط خرابی در محدوده زیرساخت.", tag: "RESILIENCE" },
      { title: "پایش و نگهداری", body: "پایش منابع و سلامت سرویس، هشداردهی، بررسی ظرفیت و برنامه نگهداری پیشگیرانه.", tag: "INFRASTRUCTURE OPS" }
    ],
    process: [
      { title: "شناخت سرویس‌ها", body: "فهرست‌برداری از سرویس‌های حیاتی، وابستگی‌ها، بار کاری و سطح اهمیت هر سامانه." },
      { title: "طراحی معماری", body: "ظرفیت‌سنجی پردازش و ذخیره‌سازی، مجازی‌سازی، امنیت، پشتیبان‌گیری و بازیابی." },
      { title: "پیاده‌سازی و مهاجرت", body: "راه‌اندازی کنترل‌شده، انتقال داده و سرویس با برنامه بازگشت و آزمون صحت عملکرد." },
      { title: "پایش و آزمون بازیابی", body: "تحویل مستندات، پایش شاخص‌ها و آزمون سناریوهای بازیابی در بازه‌های توافق‌شده." }
    ],
    deliverables: ["معماری و فهرست منابع پردازشی", "طرح مجازی‌سازی و تخصیص منابع", "طرح ذخیره‌سازی و ظرفیت", "سیاست پشتیبان‌گیری و نگهداری", "سناریو و گزارش آزمون بازیابی", "مستندات سرویس‌ها و برنامه پایش"],
    sectors: ["سازمان‌های چندواحدی", "مراکز داده و اتاق سرور", "سامانه‌های عملیاتی و مالی", "شرکت‌های دارای سرویس‌های حیاتی"],
    faqs: [
      { q: "آیا می‌توان سرورهای فیزیکی را به محیط مجازی منتقل کرد؟", a: "امکان‌سنجی به سازگاری نرم‌افزارها، منابع سخت‌افزاری، وابستگی‌ها و پنجره توقف مجاز بستگی دارد. ابتدا ارزیابی و سپس برنامه مهاجرت و بازگشت تهیه می‌شود." },
      { q: "داشتن نسخه پشتیبان چه تفاوتی با آمادگی بازیابی دارد؟", a: "نسخه پشتیبان تنها بخشی از راهکار است. آمادگی بازیابی نیازمند آزمون بازگردانی، مستندات، دسترسی به نسخه‌ها و شناخت زمان و ترتیب بازگشت سرویس‌هاست." },
      { q: "آیا ظرفیت سرور را می‌توان برای رشد آینده پیش‌بینی کرد؟", a: "بله. با بررسی روند مصرف منابع، بارهای کاری و برنامه توسعه، ظرفیت فعلی و مسیر ارتقا برآورد می‌شود." }
    ],
    visualTitle: "لایه‌های زیرساخت حیاتی",
    visualSubtitle: "پردازش، ذخیره‌سازی و بازیابی",
    visualNodes: ["COMPUTE CLUSTER", "VIRTUALIZATION", "BACKUP REPOSITORY", "MONITORING"],
    visualMetric: "SERVICE RESILIENCE"
  },
  "enterprise-it-consulting": {
    eyebrow: "IT STRATEGY & ENTERPRISE ARCHITECTURE",
    heroTitle: "تصمیم‌های فناورانه، هم‌راستا با اهداف سازمان",
    heroLead: "ارزیابی وضع موجود، تحلیل نیازها، تدوین نقشه راه فناوری، معماری راهکار و راهبری پروژه؛ برای سرمایه‌گذاری سنجیده و اجرای قابل کنترل.",
    proof: ["نگاه کسب‌وکارمحور", "نقشه راه اولویت‌بندی‌شده", "تصمیم‌سازی مبتنی بر شواهد"],
    challengeTitle: "خرید فناوری، معادل تحول سازمانی نیست",
    challenge: "پروژه‌های فناوری زمانی از مسیر خارج می‌شوند که مسئله و دامنه روشن نباشد، نیاز واحدها شنیده نشود، هزینه چرخه عمر دیده نشود یا معیار تحویل و موفقیت تعریف نشده باشد.",
    solutionTitle: "از شناخت وضع موجود تا نقشه راه اجرایی",
    solution: "مشاوره مؤثر باید میان اهداف سازمان، فرایندها، فناوری، منابع و محدودیت‌های اجرایی ارتباط برقرار کند. خروجی، مجموعه‌ای از توصیه‌های کلی نیست؛ بلکه اولویت‌ها، گزینه‌ها، ریسک‌ها، وابستگی‌ها و گام‌های قابل پیگیری است.",
    capabilities: [
      { title: "ارزیابی وضع موجود IT", body: "بررسی زیرساخت، سامانه‌ها، فرایندهای پشتیبانی، ساختار تصمیم‌گیری، ریسک‌ها و نقاط قابل بهبود.", tag: "CURRENT STATE" },
      { title: "نقشه راه فناوری", body: "تبدیل اهداف سازمان به ابتکارهای اولویت‌بندی‌شده با وابستگی‌ها، زمان‌بندی سطح بالا و ملاحظات منابع.", tag: "IT ROADMAP" },
      { title: "معماری راهکار", body: "تعریف اجزای راهکار، جریان اطلاعات، ارتباط سامانه‌ها، الزامات امنیتی و اصول توسعه‌پذیری.", tag: "SOLUTION ARCHITECTURE" },
      { title: "مشاوره انتخاب فناوری", body: "تدوین معیارهای ارزیابی، مقایسه گزینه‌ها، بررسی تناسب فنی و عملیاتی و هزینه مالکیت.", tag: "TECHNOLOGY ADVISORY" },
      { title: "مدیریت و راهبری پروژه", body: "پایش دامنه، زمان، کیفیت، ریسک، تغییرات و هماهنگی ذی‌نفعان در پروژه‌های فناوری.", tag: "PROJECT GOVERNANCE" },
      { title: "سنجش عملکرد و بلوغ", body: "تعریف شاخص‌ها، ارزیابی نتایج و ارائه پیشنهادهای بهبود برای تصمیم‌گیری مرحله بعد.", tag: "PERFORMANCE REVIEW" }
    ],
    process: [
      { title: "مصاحبه و شناخت", body: "گفت‌وگو با ذی‌نفعان، بررسی اسناد و شناخت اهداف، محدودیت‌ها و مسائل اصلی." },
      { title: "تحلیل و اولویت‌بندی", body: "تحلیل شکاف، ریسک و گزینه‌ها و تعیین اولویت بر اساس ارزش، فوریت و امکان اجرا." },
      { title: "تدوین نقشه راه", body: "تعریف ابتکارها، وابستگی‌ها، منابع موردنیاز، معیارهای تصمیم و مسیر اجرا." },
      { title: "راهبری و ارزیابی", body: "پایش پیشرفت، مدیریت تغییر و سنجش تحقق خروجی‌ها و منافع مورد انتظار." }
    ],
    deliverables: ["گزارش ارزیابی وضع موجود و شکاف‌ها", "ماتریس نیازمندی‌ها و ذی‌نفعان", "نقشه راه و سبد ابتکارهای فناوری", "معماری سطح کلان راهکار", "ماتریس ارزیابی گزینه‌ها و ریسک‌ها", "داشبورد شاخص‌ها و گزارش پیشرفت"],
    sectors: ["شهرداری‌ها و نهادهای عمومی", "سازمان‌های بزرگ و چندواحدی", "شرکت‌های در حال تحول دیجیتال", "پروژه‌های فناوری چندذی‌نفعی"],
    faqs: [
      { q: "خروجی مشاوره فناوری اطلاعات چیست؟", a: "بسته به دامنه، می‌تواند شامل ارزیابی وضع موجود، تحلیل شکاف، نقشه راه، معماری پیشنهادی، معیارهای انتخاب فناوری و برنامه اجرایی باشد." },
      { q: "آیا مشاوره فقط برای سازمان‌های بزرگ کاربرد دارد؟", a: "خیر. مقیاس فعالیت متفاوت است، اما هر سازمانی که با تصمیم‌های فناورانه، محدودیت منابع یا پیچیدگی فرایند روبه‌روست می‌تواند از ارزیابی و اولویت‌بندی بهره ببرد." },
      { q: "آیا رادمان می‌تواند در مرحله اجرا هم همراه سازمان باشد؟", a: "بله. در صورت تعریف دامنه و نقش‌ها، راهبری، پایش پیشرفت، مدیریت ریسک و ارزیابی تحویل پروژه نیز قابل ارائه است." }
    ],
    visualTitle: "نقشه راه تحول فناوری",
    visualSubtitle: "هم‌راستاسازی هدف، سرمایه‌گذاری و اجرا",
    visualNodes: ["BUSINESS GOALS", "CURRENT STATE", "TARGET ARCHITECTURE", "DELIVERY ROADMAP"],
    visualMetric: "STRATEGY → DELIVERY"
  },
  "it-support-maintenance": {
    eyebrow: "MANAGED IT SERVICES & OPERATIONS",
    heroTitle: "فناوری پایدار، با پشتیبانی منظم و پیشگیرانه",
    heroLead: "پشتیبانی کاربران، نگهداری تجهیزات، پایش سرویس‌ها و مدیریت رخدادها با رویکردی ساخت‌یافته؛ برای کاهش اختلال و افزایش قابلیت اتکای عملیات روزمره.",
    proof: ["فرایند مشخص رسیدگی", "نگهداری پیشگیرانه", "گزارش‌پذیری و مستندسازی"],
    challengeTitle: "رفع خرابی کافی نیست؛ باید از تکرار آن جلوگیری کرد",
    challenge: "پشتیبانی واکنشی و بدون ثبت سوابق، باعث تکرار خطا، وابستگی به افراد و نبود تصویر روشن از وضعیت فناوری می‌شود. سازمان به فرایندی نیاز دارد که درخواست‌ها را ثبت، اولویت‌بندی، پیگیری و تحلیل کند.",
    solutionTitle: "پشتیبانی به‌عنوان یک خدمت قابل مدیریت",
    solution: "با تعریف کانال دریافت درخواست، دسته‌بندی رخداد، سطح اولویت، مسئول رسیدگی و گزارش عملکرد، پشتیبانی از فعالیتی موردی به فرایندی شفاف تبدیل می‌شود. پایش و نگهداری پیشگیرانه نیز به شناسایی زودهنگام مشکلات کمک می‌کند.",
    capabilities: [
      { title: "میز خدمت و پشتیبانی کاربران", body: "دریافت و ثبت درخواست، دسته‌بندی، اولویت‌بندی، پیگیری و اطلاع‌رسانی وضعیت تا زمان تعیین تکلیف.", tag: "SERVICE DESK" },
      { title: "پشتیبانی تجهیزات", body: "عیب‌یابی و نگهداری رایانه‌ها، تجهیزات جانبی و ملزومات فناوری در محدوده توافق‌شده خدمت.", tag: "ENDPOINT SUPPORT" },
      { title: "پایش شبکه و سرویس‌ها", body: "بررسی دسترس‌پذیری و شاخص‌های سلامت زیرساخت و سرویس‌ها و پیگیری هشدارهای مهم.", tag: "IT MONITORING" },
      { title: "نگهداری پیشگیرانه", body: "بازبینی دوره‌ای، کنترل وضعیت تجهیزات، به‌روزرسانی‌های برنامه‌ریزی‌شده و کاهش ریسک خرابی.", tag: "PREVENTIVE CARE" },
      { title: "مدیریت رخداد و مشکل", body: "ثبت رخداد، تحلیل علت‌های تکرارشونده، مستندسازی راه‌حل و پیشنهاد اقدام اصلاحی.", tag: "INCIDENT MANAGEMENT" },
      { title: "گزارش و بهبود خدمت", body: "گزارش روند درخواست‌ها، زمان رسیدگی، موارد پرتکرار و پیشنهادهای بهبود بر اساس داده عملیاتی.", tag: "SERVICE REPORTING" }
    ],
    process: [
      { title: "شناخت و توافق سطح خدمت", body: "تعیین دامنه تجهیزات و سرویس‌ها، ساعات پوشش، کانال‌ها، اولویت‌ها و مسئولیت‌ها." },
      { title: "ثبت و رسیدگی", body: "دریافت درخواست، ثبت اطلاعات، تشخیص اولیه، ارجاع و پیگیری تا رفع یا تعیین تکلیف." },
      { title: "پایش و پیشگیری", body: "بازبینی‌های دوره‌ای، پایش شاخص‌ها و رسیدگی به نشانه‌های اختلال پیش از تبدیل به رخداد." },
      { title: "گزارش و بهبود", body: "ارائه گزارش دوره‌ای، تحلیل رخدادهای پرتکرار و پیشنهاد اصلاح فرایند یا زیرساخت." }
    ],
    deliverables: ["فهرست دارایی‌ها و دامنه پشتیبانی", "ماتریس اولویت و مسیر ارجاع", "سوابق درخواست‌ها و رخدادها", "چک‌لیست نگهداری پیشگیرانه", "گزارش عملکرد و مسائل پرتکرار", "پیشنهادهای اصلاحی و برنامه بهبود"],
    sectors: ["سازمان‌های دارای کاربران متعدد", "دفاتر و شعب پراکنده", "مراکز آموزشی و درمانی", "شرکت‌های متکی بر سرویس‌های IT"],
    faqs: [
      { q: "آیا ساعات و سطح پاسخ‌گویی پشتیبانی قابل تعریف است؟", a: "بله. ساعات پوشش، اولویت رخدادها، زمان هدف پاسخ و مسیر ارجاع باید متناسب با اهمیت سرویس‌ها در توافق سطح خدمت مشخص شود." },
      { q: "آیا پشتیبانی فقط شامل تعمیر تجهیزات است؟", a: "خیر. بسته به دامنه قرارداد می‌تواند پشتیبانی کاربران، تجهیزات، شبکه، سرورها، سرویس‌ها، پایش، نگهداری پیشگیرانه و گزارش‌دهی را دربرگیرد." },
      { q: "چطور کیفیت پشتیبانی سنجیده می‌شود؟", a: "با شاخص‌هایی مانند تعداد و نوع درخواست‌ها، زمان پاسخ و رسیدگی، رخدادهای تکراری، میزان تحقق توافق سطح خدمت و رضایت کاربران." }
    ],
    visualTitle: "چرخه مدیریت خدمات فناوری",
    visualSubtitle: "ثبت، رسیدگی، پایش و بهبود",
    visualNodes: ["SERVICE REQUEST", "TRIAGE & PRIORITY", "RESOLUTION", "CONTINUOUS IMPROVEMENT"],
    visualMetric: "IT OPERATIONS"
  }
};

function ServiceVisual({ detail, number }: { detail: Detail; number: string }) {
  return <div className="relative mx-auto w-full max-w-[560px]">
    <div className="absolute -inset-8 rounded-[42px] bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,212,255,.15),transparent_65%)] blur-2xl"/>
    <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#0e1b2b]/90 p-5 shadow-[0_35px_100px_rgba(0,0,0,.4)] backdrop-blur-xl sm:p-7">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div><p dir="ltr" className="text-[9px] font-bold tracking-[.24em] text-cyan-300">RADMAN / SYSTEM VIEW</p><p className="mt-2 text-sm font-bold text-white">{detail.visualTitle}</p></div>
        <span dir="ltr" className="rounded-full border border-emerald-300/20 bg-emerald-300/[.08] px-3 py-1.5 text-[9px] font-bold tracking-wider text-emerald-200">● ACTIVE</span>
      </div>
      <p className="mt-5 text-[11px] text-slate-400">{detail.visualSubtitle}</p>
      <div className="relative mt-5 space-y-3">
        {detail.visualNodes.map((node, i) => <div key={node} className="relative flex items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-200/15 bg-gradient-to-br from-cyan-300/15 to-blue-500/10 text-xs font-black text-cyan-200">{String(i + 1).padStart(2, "0")}</div>
          <div className="min-w-0 flex-1 rounded-xl border border-white/[.08] bg-white/[.035] px-4 py-3">
            <div className="flex items-center justify-between gap-3"><span dir="ltr" className="truncate text-[9px] font-bold tracking-[.13em] text-white/75">{node}</span><span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(0,212,255,.8)]"/></div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[.06]"><div className="h-full rounded-full bg-gradient-to-r from-[#4055df] via-[#00a99d] to-[#ffc857]" style={{ width: (92 - i * 13) + "%" }}/></div>
          </div>
          {i < detail.visualNodes.length - 1 && <span aria-hidden="true" className="absolute -bottom-3 right-[19px] z-10 h-3 w-px bg-gradient-to-b from-cyan-300/50 to-transparent"/>}
        </div>)}
      </div>
      <div className="mt-6 flex items-center justify-between rounded-2xl border border-cyan-200/10 bg-cyan-200/[.045] px-4 py-4">
        <div><p dir="ltr" className="text-[8px] font-bold tracking-[.2em] text-cyan-200/65">RADMAN FRAMEWORK</p><p dir="ltr" className="mt-1 text-[10px] font-extrabold tracking-wider text-white">{detail.visualMetric}</p></div>
        <span dir="ltr" className="text-4xl font-extralight tracking-[-.08em] text-white/15">{number}</span>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-12 h-32 w-32 rounded-full border border-cyan-200/[.07]"/>
    </div>
  </div>;
}

export default function ServiceDetailShowcase({ service }: { service: ServiceProps }) {
  const detail = details[service.slug];
  if (!detail) return null;
  const next = Object.keys(details);
  const index = next.indexOf(service.slug);
  const related = [next[(index + 1) % next.length], next[(index + 2) % next.length]];
  const titleBySlug: Record<string, string> = {
    "network-infrastructure": "شبکه و زیرساخت",
    "security-surveillance": "امنیت و نظارت هوشمند",
    "software-web-development": "توسعه نرم‌افزار و وب",
    "artificial-intelligence-data": "هوش مصنوعی و داده",
    "servers-datacenter": "سرور و دیتاسنتر",
    "enterprise-it-consulting": "مشاوره و راهکار سازمانی",
    "it-support-maintenance": "پشتیبانی و نگهداری IT"
  };

  return <main dir="rtl" className="min-h-screen overflow-hidden bg-[#081321] text-[#edf4fa]">
    <SiteHeader/>
    <section className="relative isolate overflow-hidden border-b border-white/[.07]">
      <div aria-hidden="true" className="site-grid pointer-events-none absolute inset-0 opacity-50"/>
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-cyan-400/[.09] blur-[140px]"/>
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-indigo-500/[.10] blur-[130px]"/>
      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14 lg:pb-32">
        <div className="mb-12 flex flex-wrap items-center gap-2 text-[11px] text-white/40">
          <Link href="/" className="transition hover:text-cyan-200">خانه</Link><span>/</span><Link href="/services" className="transition hover:text-cyan-200">خدمات رادمان</Link><span>/</span><span className="text-cyan-100/80">{service.title}</span>
        </div>
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-16">
          <div>
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-200/15 bg-cyan-200/[.055] px-4 py-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00c6b7] shadow-[0_0_12px_rgba(0,198,183,.8)]"/>
              <span dir="ltr" className="text-[9px] font-extrabold tracking-[.2em] text-cyan-100/80">{detail.eyebrow}</span>
              <span dir="ltr" className="text-[10px] text-white/30">/{service.number}</span>
            </div>
            <h1 className="max-w-3xl text-[2rem] font-black leading-[1.65] tracking-tight sm:text-5xl sm:leading-[1.5] lg:text-[3.55rem]">{detail.heroTitle}</h1>
            <p className="mt-7 max-w-2xl text-sm leading-9 text-slate-300 sm:text-base sm:leading-10">{detail.heroLead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#contact" className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-l from-[#00a99d] to-[#4055df] px-7 py-4 text-sm font-extrabold text-white shadow-[0_14px_38px_rgba(0,120,160,.25)] transition hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(0,169,157,.28)]">درخواست جلسه تخصصی <span className="transition group-hover:-translate-x-1">←</span></Link>
              <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.025] px-6 py-4 text-sm font-bold text-white/75 transition hover:border-cyan-200/30 hover:text-white">مشاهده همه خدمات</Link>
            </div>
            <div className="mt-10 grid gap-3 border-t border-white/10 pt-7 sm:grid-cols-3">
              {detail.proof.map((item, i) => <div key={item} className="flex items-start gap-2.5 text-xs leading-7 text-white/60"><span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-emerald-200/20 bg-emerald-200/[.07] text-[10px] text-emerald-200">✓</span>{item}</div>)}
            </div>
          </div>
          <ServiceVisual detail={detail} number={service.number}/>
        </div>
      </div>
      <div aria-hidden="true" className="absolute bottom-0 right-0 h-px w-2/3 bg-gradient-to-l from-[#00a99d]/70 via-[#4055df]/40 to-transparent"/>
    </section>

    <section className="border-b border-white/[.06] bg-[#0c1a29]">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-7 sm:grid-cols-3 sm:px-8">
        {detail.proof.map((item, i) => <div key={item} className="flex items-center gap-3"><span dir="ltr" className="text-xs font-black text-cyan-300">0{i+1}</span><p className="text-xs font-semibold text-white/65">{item}</p></div>)}
      </div>
    </section>

    <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-[#00c5b5]">THE REAL CHALLENGE</p>
        <h2 className="mt-5 text-2xl font-black leading-[1.8] sm:text-3xl">{detail.challengeTitle}</h2>
      </div>
      <div className="relative rounded-[28px] border border-white/[.08] bg-gradient-to-br from-white/[.055] to-white/[.015] p-7 sm:p-10">
        <span aria-hidden="true" className="absolute right-0 top-8 h-14 w-1 rounded-l-full bg-gradient-to-b from-[#00a99d] to-[#4055df]"/>
        <p className="text-sm leading-9 text-slate-300 sm:text-base sm:leading-10">{detail.challenge}</p>
        <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6"><span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-200/[.08] text-cyan-200">↗</span><p className="text-xs font-bold text-cyan-100/80">{detail.solutionTitle}</p></div>
        <p className="mt-4 text-sm leading-9 text-white/55">{detail.solution}</p>
      </div>
    </section>

    <section className="relative border-y border-white/[.06] bg-[#0c1928] py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-500/[.06] blur-[120px]"/>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-[#00c5b5]">CAPABILITIES / 0{detail.capabilities.length}</p><h2 className="mt-4 text-3xl font-black leading-[1.7] sm:text-4xl">دامنه تخصصی خدمات</h2></div>
          <p className="max-w-lg text-xs leading-8 text-white/45">هر قابلیت بر اساس نیاز واقعی، شرایط محیطی و اولویت‌های عملیاتی سازمان تعریف و در قالب یک راهکار منسجم ارائه می‌شود.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {detail.capabilities.map((item, i) => <article key={item.title} className="group relative overflow-hidden rounded-[24px] border border-white/[.08] bg-[#102235] p-7 transition duration-500 hover:-translate-y-1 hover:border-cyan-200/30 hover:bg-[#132b40] hover:shadow-[0_24px_60px_rgba(0,0,0,.22)]">
            <div className="flex items-center justify-between"><span dir="ltr" className="text-3xl font-extralight tracking-[-.08em] text-white/15">0{i+1}</span><span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-200/15 bg-cyan-200/[.055] text-cyan-200 transition group-hover:rotate-[-8deg] group-hover:bg-cyan-200/[.12]">↗</span></div>
            <p dir="ltr" className="mt-7 text-[8px] font-extrabold tracking-[.2em] text-cyan-300/70">{item.tag}</p>
            <h3 className="mt-3 text-lg font-extrabold text-white">{item.title}</h3>
            <p className="mt-4 text-xs leading-8 text-slate-400">{item.body}</p>
            <div className="mt-7 h-px w-full bg-gradient-to-l from-cyan-300/35 via-white/10 to-transparent"/>
          </article>)}
        </div>
      </div>
    </section>

    {detail.webDesign && <section className="relative overflow-hidden border-y border-cyan-100/[.07] bg-[linear-gradient(125deg,rgba(13,36,54,.96),rgba(8,24,39,.96)_55%,rgba(18,39,62,.94))] py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-[#4055df]/[.12] blur-[120px]"/>
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#00a99d]/[.11] blur-[120px]"/>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-4xl">
          <p dir="ltr" className="text-[9px] font-extrabold tracking-[.3em] text-cyan-200">WEB DESIGN / DIGITAL PRESENCE</p>
          <h2 className="mt-5 text-3xl font-black leading-[1.7] sm:text-4xl">طراحی وب‌سایت؛ از هویت برند تا تجربه‌ای که نتیجه می‌سازد</h2>
          <p className="mt-6 text-sm leading-9 text-slate-300 sm:text-base sm:leading-10">{detail.webDesign.intro}</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {detail.webDesign.types.map((item, i) => <article key={item.title} className="group relative overflow-hidden rounded-[24px] border border-white/[.08] bg-white/[.035] p-6 transition-all duration-700 hover:-translate-y-2 hover:border-cyan-200/30 hover:bg-cyan-100/[.055] hover:shadow-[0_24px_60px_rgba(0,0,0,.24)]">
            <span dir="ltr" className="text-4xl font-extralight tracking-[-.08em] text-white/15 transition-colors duration-500 group-hover:text-cyan-200/50">0{i+1}</span>
            <h3 className="mt-7 text-base font-extrabold text-white">{item.title}</h3>
            <p className="mt-3 text-xs leading-8 text-slate-400 transition-colors group-hover:text-slate-300">{item.body}</p>
            <span className="absolute inset-x-6 bottom-0 h-px origin-right scale-x-0 bg-gradient-to-l from-cyan-200/70 to-blue-400/20 transition-transform duration-700 group-hover:scale-x-100"/>
          </article>)}
        </div>
        <div className="mt-16 grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
          <div><p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-[#00c5b5]">OUR WEB DESIGN METHOD</p><h3 className="mt-4 text-2xl font-black leading-[1.8]">چهار مرحله برای ساخت یک حضور دیجیتال حرفه‌ای</h3><p className="mt-4 text-sm leading-9 text-white/50">هر تصمیم طراحی باید به هدف مشخصی خدمت کند؛ از اولین برداشت مخاطب تا اقدام نهایی و تجربه استفاده روزمره.</p></div>
          <div className="grid gap-3 sm:grid-cols-2">
            {detail.webDesign.stages.map((item, i) => <article key={item.title} className="group rounded-2xl border border-white/[.08] bg-[#071a2a]/55 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-cyan-200/30 hover:bg-cyan-200/[.045]">
              <div className="flex items-center justify-between"><span className="text-sm font-extrabold text-cyan-200">مرحله {String(i+1).toLocaleString("fa-IR")}</span><span className="h-px w-12 bg-gradient-to-l from-cyan-200/60 to-transparent transition-all group-hover:w-20"/></div>
              <h4 className="mt-5 text-sm font-extrabold text-white">{item.title}</h4>
              <p className="mt-3 text-xs leading-8 text-slate-400">{item.body}</p>
            </article>)}
          </div>
        </div>
        <div className="mt-12 rounded-[26px] border border-cyan-100/10 bg-gradient-to-l from-cyan-200/[.07] via-white/[.025] to-blue-300/[.06] p-7 sm:p-9">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-sm"><p dir="ltr" className="text-[9px] font-extrabold tracking-[.25em] text-cyan-200">WEBSITE PROJECT DELIVERABLES</p><h3 className="mt-4 text-xl font-black">در پایان پروژه چه چیزی تحویل می‌گیرید؟</h3></div>
            <div className="grid flex-1 gap-3 sm:grid-cols-2">
              {detail.webDesign.outputs.map((item, i) => <div key={item} className="flex items-start gap-3 text-xs leading-7 text-white/70"><span className="mt-1 text-cyan-200">✦</span>{item}</div>)}
            </div>
          </div>
        </div>
      </div>
    </section>}
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
        <div><p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-[#00c5b5]">HOW WE WORK</p><h2 className="mt-5 text-3xl font-black leading-[1.7]">مسیر همکاری با رادمان</h2><p className="mt-5 text-sm leading-9 text-white/50">فرایند شفاف، از شناخت مسئله تا تحویل و پشتیبانی؛ با خروجی مشخص در هر مرحله.</p></div>
        <div className="relative space-y-4">
          <div aria-hidden="true" className="absolute right-[19px] top-8 bottom-8 w-px bg-gradient-to-b from-cyan-300/50 via-blue-400/25 to-transparent"/>
          {detail.process.map((item, i) => <article key={item.title} className="relative flex gap-5 rounded-2xl border border-white/[.07] bg-white/[.025] p-5 sm:gap-7 sm:p-7">
            <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-200/20 bg-[#0b1a2a] text-xs font-black text-cyan-200">{String(i+1).padStart(2,"0")}</span>
            <div><h3 className="text-base font-extrabold text-white">{item.title}</h3><p className="mt-3 text-xs leading-8 text-slate-400">{item.body}</p></div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="border-y border-white/[.06] bg-[#0c1928] py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
        <div><p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-[#00c5b5]">PROJECT OUTPUTS</p><h2 className="mt-5 text-3xl font-black leading-[1.7]">خروجی‌های قابل تحویل</h2><p className="mt-5 text-sm leading-9 text-white/45">خروجی‌ها با دامنه پروژه و توافق طرفین نهایی می‌شوند؛ هدف، تحویل نتیجه‌ای روشن، قابل ارزیابی و قابل بهره‌برداری است.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">
          {detail.deliverables.map((item, i) => <div key={item} className="flex items-start gap-3 rounded-xl border border-white/[.07] bg-white/[.025] p-4"><span dir="ltr" className="mt-0.5 text-[10px] font-black text-[#00c5b5]">0{i+1}</span><p className="text-xs leading-7 text-white/70">{item}</p></div>)}
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
      <div className="flex flex-col gap-7 rounded-[28px] border border-white/[.08] bg-gradient-to-l from-[#142b3c] via-[#102235] to-[#0d1b2b] p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div><p dir="ltr" className="text-[9px] font-extrabold tracking-[.25em] text-cyan-300">INDUSTRIES & ORGANIZATIONS</p><h2 className="mt-4 text-xl font-black">این راهکار برای چه مجموعه‌هایی طراحی می‌شود؟</h2><div className="mt-6 flex flex-wrap gap-2">{detail.sectors.map(item => <span key={item} className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-[11px] text-white/65">{item}</span>)}</div></div>
        <div className="shrink-0 rounded-2xl border border-cyan-200/15 bg-cyan-200/[.055] p-5 lg:max-w-[230px]"><p className="text-xs font-bold text-cyan-100">راهکار متناسب با سازمان شما</p><p className="mt-2 text-[11px] leading-7 text-white/50">ابعاد پروژه، محدودیت‌ها و اولویت‌ها در جلسه شناخت بررسی می‌شوند.</p></div>
      </div>
    </section>

    <section className="mx-auto max-w-5xl px-5 pb-20 sm:px-8 sm:pb-28">
      <div className="mb-10 text-center"><p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-[#00c5b5]">FREQUENTLY ASKED QUESTIONS</p><h2 className="mt-4 text-3xl font-black">پرسش‌های متداول</h2></div>
      <div className="space-y-3">{detail.faqs.map((faq, i) => <details key={faq.q} className="group rounded-2xl border border-white/[.08] bg-white/[.025] open:border-cyan-200/20 open:bg-cyan-200/[.025]"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 text-sm font-bold text-white/85 marker:hidden sm:px-7"><span>{faq.q}</span><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-lg font-light text-cyan-200 transition group-open:rotate-45">+</span></summary><div className="px-5 pb-6 text-xs leading-8 text-slate-400 sm:px-7">{faq.a}</div></details>)}</div>
    </section>

    <section className="px-5 pb-20 sm:px-8 sm:pb-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-cyan-100/15 bg-[#10283a] px-7 py-12 text-center sm:px-12 sm:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-cyan-300/10 blur-[90px]"/>
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-indigo-400/10 blur-[90px]"/>
        <div className="relative"><p dir="ltr" className="text-[9px] font-extrabold tracking-[.3em] text-cyan-200">LET'S BUILD WHAT'S NEXT</p><h2 className="mx-auto mt-5 max-w-3xl text-2xl font-black leading-[1.8] sm:text-4xl">برای طراحی راهکار متناسب با نیاز سازمانتان آماده‌ایم</h2><p className="mx-auto mt-5 max-w-2xl text-xs leading-8 text-white/55">در یک گفت‌وگوی تخصصی، مسئله، شرایط موجود و مسیرهای قابل اجرا را بررسی می‌کنیم.</p><Link href="/#contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-l from-[#00a99d] to-[#4055df] px-8 py-4 text-sm font-extrabold text-white shadow-xl shadow-cyan-950/30 transition hover:-translate-y-1">درخواست مشاوره <span>←</span></Link></div>
      </div>
    </section>

    {related.length > 0 && <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8"><div className="mb-7 flex items-end justify-between"><div><p dir="ltr" className="text-[9px] font-extrabold tracking-[.25em] text-[#00c5b5]">RELATED EXPERTISE</p><h2 className="mt-3 text-xl font-black">حوزه‌های مکمل رادمان</h2></div><Link href="/services" className="text-xs text-cyan-200">همه خدمات ←</Link></div><div className="grid gap-3 sm:grid-cols-2">{related.map(slug => <Link key={slug} href={"/services/" + slug} className="group flex items-center justify-between rounded-2xl border border-white/[.08] bg-white/[.025] p-5 transition hover:border-cyan-200/25 hover:bg-cyan-200/[.035]"><span className="text-sm font-bold text-white/75 transition group-hover:text-white">{titleBySlug[slug]}</span><span className="text-cyan-200 transition group-hover:-translate-x-1">←</span></Link>)}</div></section>}
    <PublicPageSections sections={service.page_sections}/>
    <footer className="border-t border-white/10 px-5 py-8 text-center text-xs text-white/35">© <CurrentYear/> Radman ICT — شرکت توسعه فناوری رادمان ایرانیان</footer>
  </main>;
}
