export type SolutionCard = { title: string; body: string };
export type SolutionFaq = { question: string; answer: string };
export type EnterpriseSolutionContent = {
  slug: string; number: string; code: string; title: string; lead: string; intro: string;
  audience: string; challengeTitle: string; challengeIntro: string;
  challenges: SolutionCard[]; principles: SolutionCard[]; architecture: SolutionCard[];
  capabilities: SolutionCard[]; scenarios: SolutionCard[]; process: SolutionCard[];
  deliverables: string[]; measures: SolutionCard[]; faqs: SolutionFaq[];
  related: { title: string; href: string; description: string }[];
  ctaTitle: string; ctaBody: string;
  challengeEyebrow?: string; architectureEyebrow?: string; capabilitiesEyebrow?: string;
  scenariosEyebrow?: string; processEyebrow?: string; deliverablesEyebrow?: string;
  measuresEyebrow?: string; faqEyebrow?: string;
  architectureTitle?: string; capabilitiesTitle?: string; capabilitiesIntro?: string;
  scenariosTitle?: string; processTitle?: string; deliverablesTitle?: string;
  measuresTitle?: string; measuresIntro?: string; faqTitle?: string; faqIntro?: string;
  relatedTitle?: string; relatedBody?: string; ctaButtonLabel?: string; footerNote?: string;
};
type Bilingual = { fa: EnterpriseSolutionContent; en: EnterpriseSolutionContent };

const solutions: Record<string, Bilingual> = {
  "public-sector": {
    fa: {
      slug:"public-sector", number:"01", code:"PUBLIC SECTOR • SMART GOVERNMENT",
      title:"فناوری قابل اتکا برای شهری هوشمندتر و خدمات عمومی پاسخ‌گوتر",
      lead:"راهکارهای یکپارچه فناوری اطلاعات برای شهرداری‌ها، سازمان‌های عمومی و نهادهایی که تداوم خدمت، امنیت اطلاعات و هماهنگی میان واحدها در آن‌ها اهمیت حیاتی دارد.",
      intro:"در سازمان‌های عمومی، فناوری فقط ابزار پشتیبان نیست؛ بخشی از زنجیره ارائه خدمت به شهروندان است. رادمان با شناخت ساختارهای چندواحدی، پراکندگی جغرافیایی، محدودیت‌های اجرایی و حساسیت داده‌های عمومی، زیرساخت و سامانه‌هایی طراحی می‌کند که ارتباط میان ساختمان‌ها و واحدها را پایدارتر، عملیات را قابل مشاهده‌تر و مدیریت فناوری را قابل سنجش‌تر سازد.",
      audience:"شهرداری‌ها، مناطق و نواحی شهری، سازمان‌ها و شرکت‌های وابسته، مراکز خدمات شهروندی، مجموعه‌های عملیاتی و نهادهای عمومی",
      challengeTitle:"چالش‌های فناوری در سازمان‌های عمومی",
      challengeIntro:"راهکار مؤثر باید با واقعیت کار سازمانی هماهنگ باشد؛ از پراکندگی ساختمان‌ها و سامانه‌های جزیره‌ای تا الزامات پاسخ‌گویی، حفاظت از اطلاعات و استمرار خدمات عمومی.",
      challenges:[
        {title:"پراکندگی جغرافیایی و ارتباطات ناپایدار",body:"اتصال ساختمان‌های مرکزی، مناطق، نواحی، مراکز خدماتی و سایت‌های عملیاتی به شبکه‌ای امن و قابل مدیریت نیاز دارد؛ بدون طراحی ظرفیت و مسیر جایگزین، اختلال یک نقطه می‌تواند چند خدمت را متأثر کند."},
        {title:"سامانه‌های جزیره‌ای و گردش کارهای دستی",body:"تکرار ورود اطلاعات، نبود تبادل داده و فرآیندهای غیرشفاف، زمان پاسخ‌گویی را افزایش می‌دهد. یکپارچگی باید از شناخت مالکیت داده و جریان واقعی کار آغاز شود."},
        {title:"امنیت فیزیکی و اطلاعاتی اماکن عمومی",body:"محیط‌های پرتردد و ساختمان‌های متعدد به کنترل دسترسی، نظارت تصویری هدفمند، مدیریت کاربران و ثبت رویداد نیاز دارند؛ همراه با رعایت حریم خصوصی و ضوابط نگهداری داده."},
        {title:"تداوم خدمت و پاسخ‌گویی قابل ارزیابی",body:"وابستگی خدمات عمومی به شبکه، سرور و سامانه‌ها، برنامه پشتیبان‌گیری، بازیابی، پایش و رسیدگی مستند به رخدادها را به بخشی از طراحی تبدیل می‌کند."}
      ],
      principles:[
        {title:"خدمت‌محوری",body:"اولویت‌بندی سامانه‌ها و زیرساخت بر اساس اثر آن‌ها بر خدمت شهروندی و عملیات سازمان، نه صرفاً بر مبنای فهرست تجهیزات."},
        {title:"معماری چندسایتی",body:"طراحی ارتباطات، دسترسی‌ها و مدیریت متمرکز با درنظرگرفتن تفاوت نیاز مناطق، ساختمان‌ها و مراکز عملیاتی."},
        {title:"امنیت و حریم خصوصی",body:"تفکیک شبکه‌ها، حداقل‌سازی سطح دسترسی، ثبت رویداد و تعیین ضوابط مشاهده و نگهداری داده متناسب با نقش‌ها."},
        {title:"پاسخ‌گویی و شفافیت",body:"تعریف محدوده خدمات، مسئولیت‌ها، شاخص‌های پایش، مستندات تحویل و روال رسیدگی به درخواست‌ها و رخدادها."}
      ],
      architecture:[
        {title:"لایه ارتباطات و زیرساخت",body:"شبکه‌های LAN/WAN، ارتباط امن بین سایت‌ها، فیبر و کابل‌کشی ساخت‌یافته، Wi-Fi سازمانی، رک و تجهیزات فعال؛ با ظرفیت‌سنجی، تفکیک منطقی و پیش‌بینی توسعه."},
        {title:"لایه امنیت و حفاظت",body:"مرزبندی شبکه، کنترل دسترسی، مدیریت هویت و مجوزها، نظارت تصویری، ثبت رویداد و سیاست‌های حفاظت از اطلاعات و تجهیزات."},
        {title:"لایه سامانه‌ها و داده",body:"پرتال‌ها و سامانه‌های سازمانی، گردش کار، مدیریت اسناد و درخواست‌ها، API و تبادل داده؛ با تعریف مالکیت، کیفیت و سطح دسترسی اطلاعات."},
        {title:"لایه بهره‌برداری و تاب‌آوری",body:"پایش زیرساخت، مدیریت رخداد و تغییر، پشتیبان‌گیری، سناریوهای بازیابی، مستندسازی و پشتیبانی دوره‌ای برای حفظ تداوم خدمت."}
      ],
      capabilities:[
        {title:"شبکه و ارتباطات بین‌سازمانی",body:"طراحی و توسعه شبکه چندسایتی، ارتباط امن میان ساختمان‌ها، تفکیک ترافیک واحدها، پوشش بی‌سیم و مدیریت ظرفیت ارتباطی."},
        {title:"مرکز نظارت و پایش تصویری",body:"طراحی پوشش دوربین بر اساس سناریو و سطح ریسک، ذخیره‌سازی متناسب، مدیریت متمرکز تصویر و کنترل دسترسی اپراتورها."},
        {title:"سامانه‌ها و پرتال‌های خدماتی",body:"تحلیل و توسعه پرتال‌ها، فرم‌های الکترونیکی، گردش کارهای سازمانی و سامانه‌های اختصاصی برای کاهش فرآیندهای دستی و افزایش قابلیت پیگیری."},
        {title:"زیرساخت سرور و ذخیره‌سازی",body:"طراحی سرویس‌های پایه، مجازی‌سازی متناسب با نیاز، ذخیره‌سازی، پشتیبان‌گیری و برنامه بازیابی برای سامانه‌های اولویت‌دار."},
        {title:"امنیت و مدیریت دسترسی",body:"بازبینی دسترسی کاربران و پیمانکاران، تفکیک شبکه‌های حساس، کنترل دسترسی فیزیکی و منطقی و ثبت رویدادهای قابل پیگیری."},
        {title:"پشتیبانی و مدیریت خدمات IT",body:"تعریف سطوح خدمت، ثبت و اولویت‌بندی درخواست‌ها، نگهداری پیشگیرانه، مدیریت دارایی و گزارش‌دهی دوره‌ای."}
      ],
      scenarios:[
        {title:"اتصال مناطق و ساختمان‌های متعدد",body:"ایجاد معماری ارتباطی امن و قابل توسعه برای ساختمان مرکزی، مناطق، نواحی و مراکز وابسته؛ با مدیریت متمرکز و مسیرهای جایگزین متناسب با اهمیت سرویس."},
        {title:"نوسازی مرکز کنترل و نظارت",body:"بازطراحی پوشش تصویری و فضای اپراتوری، ظرفیت ذخیره‌سازی، سطوح دسترسی و فرآیند بازیابی شواهد، همراه با ملاحظات حریم خصوصی."},
        {title:"دیجیتالی‌سازی درخواست‌ها و مکاتبات",body:"تحلیل فرآیندهای پرتکرار و تبدیل آن‌ها به فرم و گردش کار دیجیتال با نقش‌ها، وضعیت‌ها، اعلان‌ها و ردپای قابل ممیزی."},
        {title:"افزایش تاب‌آوری سامانه‌های حیاتی",body:"طبقه‌بندی سرویس‌ها، تعیین اولویت بازیابی، طراحی پشتیبان‌گیری و آزمون دوره‌ای بازیابی برای کاهش اثر قطعی و خطای انسانی."}
      ],
      process:[
        {title:"شناخت سازمان و ذی‌نفعان",body:"جلسه با واحدهای فناوری، بهره‌برداران و مدیران خدمت؛ شناسایی سایت‌ها، سرویس‌های حیاتی، محدودیت‌های بودجه‌ای و اجرایی و مسائل جاری."},
        {title:"برداشت وضع موجود و تحلیل شکاف",body:"تهیه فهرست دارایی‌ها، نقشه ارتباطات، وضعیت سامانه‌ها، مجوزها، ظرفیت‌ها، ریسک‌ها و وابستگی‌های بین واحدی."},
        {title:"طراحی گزینه‌ها و نقشه راه",body:"تدوین معماری هدف، اولویت‌بندی پروژه‌ها، تعیین وابستگی‌ها، برآورد سطح بالا، معیارهای پذیرش و برنامه اجرای مرحله‌ای."},
        {title:"اجرا، یکپارچه‌سازی و کنترل کیفیت",body:"پیاده‌سازی در بسته‌های قابل کنترل، هماهنگی با بهره‌برداران، مدیریت تغییر، آزمون فنی و عملیاتی و ثبت انحراف‌ها."},
        {title:"تحویل، انتقال دانش و بهبود",body:"تحویل مستندات و دارایی‌ها، آموزش مسئولان، تعریف شاخص‌های پایش، برنامه نگهداری و بازبینی منظم سطح خدمت."}
      ],
      deliverables:[
        "گزارش شناخت سازمان، ذی‌نفعان و سرویس‌های اولویت‌دار",
        "فهرست دارایی‌های فناوری، سایت‌ها و وابستگی‌های عملیاتی",
        "نقشه وضع موجود شبکه، سامانه‌ها و ارتباطات بین‌سایتی",
        "سند معماری هدف و اصول طراحی زیرساخت و امنیت",
        "نقشه راه اجرایی، اولویت‌بندی و بسته‌های کاری پیشنهادی",
        "ماتریس نقش‌ها، سطوح دسترسی و مسئولیت‌های بهره‌برداری",
        "مشخصات فنی، فهرست اقلام و معیارهای پذیرش پروژه",
        "گزارش آزمون، صورت‌جلسه تحویل و مستندات چون‌ساخت",
        "راهنمای بهره‌برداری، آموزش و برنامه نگهداری",
        "الگوی گزارش پایش، رخدادها و شاخص‌های سطح خدمت"
      ],
      measures:[
        {title:"دسترس‌پذیری خدمات",body:"پایش دسترس‌پذیری سرویس‌ها و لینک‌های حیاتی در بازه توافق‌شده و تحلیل علت قطعی‌ها."},
        {title:"زمان رسیدگی به رخداد",body:"اندازه‌گیری زمان ثبت، پاسخ اولیه، رفع یا راه‌حل موقت بر اساس اولویت و سطح خدمت تعریف‌شده."},
        {title:"پوشش و کیفیت نظارت",body:"ارزیابی پوشش نقاط حساس، کیفیت تصویر، قابلیت بازیابی و انطباق دسترسی‌ها با نقش‌های مجاز."},
        {title:"پیشرفت نقشه راه",body:"مقایسه وضعیت اجرای بسته‌های کاری، ریسک‌ها، وابستگی‌ها و تحقق خروجی‌های مورد توافق."}
      ],
      faqs:[
        {question:"آیا امکان اجرای مرحله‌ای در مناطق و ساختمان‌های مختلف وجود دارد؟",answer:"بله. پس از شناسایی وابستگی‌ها و اولویت سرویس‌ها، پروژه به بسته‌های اجرایی قابل کنترل تقسیم می‌شود. می‌توان یک سایت یا خدمت را به‌عنوان مرحله آغازین انتخاب کرد و پس از ارزیابی نتایج، الگو را توسعه داد."},
        {question:"اگر سازمان زیرساخت یا تجهیزات موجود داشته باشد، آیا باید همه‌چیز جایگزین شود؟",answer:"خیر. ابتدا وضعیت، سازگاری، عمر مفید، ظرفیت، امنیت و هزینه نگهداری دارایی‌های موجود ارزیابی می‌شود. پیشنهاد نهایی می‌تواند ترکیبی از حفظ، ارتقا، یکپارچه‌سازی یا جایگزینی هدفمند باشد."},
        {question:"چگونه از اطلاعات و تصاویر اماکن عمومی محافظت می‌شود؟",answer:"با تعریف هدف و محدوده جمع‌آوری، سطح دسترسی مبتنی بر نقش، ثبت رویدادهای مشاهده و استخراج، حفاظت از ذخیره‌سازی و تعیین دوره نگهداری و فرآیند پاسخ‌گویی مطابق ضوابط کارفرما و قوانین مربوط."},
        {question:"آیا رادمان می‌تواند پس از تحویل نیز پشتیبانی ارائه کند؟",answer:"بله. دامنه پشتیبانی می‌تواند شامل پایش، نگهداری پیشگیرانه، رسیدگی به رخداد، مدیریت تغییر، بازبینی دسترسی‌ها و گزارش دوره‌ای باشد؛ سطح خدمت و مسئولیت‌ها در قرارداد مشخص می‌شوند."},
        {question:"برای شروع همکاری چه اطلاعاتی لازم است؟",answer:"شرح مسئله و اهداف، فهرست تقریبی سایت‌ها و سرویس‌های مهم، وضعیت موجود در حد دسترس، محدودیت‌های اجرایی و نماینده‌های فنی و بهره‌بردار برای جلسه شناخت اولیه کافی است."}
      ],
      related:[
        {title:"شبکه و زیرساخت",href:"/services/network-infrastructure",description:"ارتباطات پایدار و معماری چندسایتی"},
        {title:"امنیت و نظارت هوشمند",href:"/services/security-surveillance",description:"پایش تصویری و حفاظت دسترسی"},
        {title:"توسعه نرم‌افزار و وب",href:"/services/software-web-development",description:"پرتال‌ها و گردش کارهای سازمانی"},
        {title:"پشتیبانی و نگهداری IT",href:"/services/it-support-maintenance",description:"تداوم خدمت و مدیریت عملیات"}
      ],
      ctaTitle:"برای خدمات عمومی، زیرساختی بسازیم که قابل اتکا و پاسخ‌گو باشد",
      ctaBody:"در یک جلسه شناخت، محدوده مسئله، سایت‌ها، سرویس‌های اولویت‌دار و مسیر منطقی اجرا را با هم روشن می‌کنیم."
    },
    en: {
      slug:"public-sector", number:"01", code:"PUBLIC SECTOR • SMART GOVERNMENT",
      title:"Dependable technology for smarter cities and more responsive public services",
      lead:"Integrated IT solutions for municipalities, public organizations and institutions where service continuity, information security and coordination across departments are mission-critical.",
      intro:"In the public sector, technology is part of the service-delivery chain. Radman considers multi-department structures, distributed locations, operational constraints and sensitive public data to design infrastructure and systems that strengthen connectivity, operational visibility and accountable IT management.",
      audience:"Municipalities, urban districts, public agencies, affiliated organizations, citizen-service centers and field operations",
      challengeTitle:"Technology challenges across public organizations",
      challengeIntro:"Effective solutions must reflect operational reality: distributed facilities, siloed systems, accountability requirements, information protection and uninterrupted public services.",
      challenges:[
        {title:"Distributed locations and fragile connectivity",body:"Headquarters, districts, service centers and field sites need secure, manageable connectivity. Without capacity planning and suitable alternatives, one failure can affect multiple services."},
        {title:"Siloed systems and manual workflows",body:"Repeated data entry and disconnected applications slow service delivery. Integration must begin with data ownership and a clear understanding of real workflows."},
        {title:"Physical and information security",body:"Public facilities require risk-based surveillance, access control, user management and event records, while respecting privacy and retention requirements."},
        {title:"Service continuity and accountability",body:"Dependence on networks, servers and applications makes monitoring, backup, recovery and documented incident handling part of the solution design."}
      ],
      principles:[
        {title:"Service-led priorities",body:"Prioritize systems and infrastructure by their impact on citizen services and operations, not simply by equipment lists."},
        {title:"Multi-site architecture",body:"Design connectivity, access and centralized management around the different needs of buildings, districts and operational sites."},
        {title:"Security and privacy",body:"Segment networks, apply least-privilege access, record relevant events and define role-based rules for data access and retention."},
        {title:"Transparency and accountability",body:"Define service scope, responsibilities, monitoring measures, handover documentation and incident workflows."}
      ],
      architecture:[
        {title:"Connectivity and infrastructure",body:"LAN/WAN, secure site-to-site links, fiber and structured cabling, enterprise Wi-Fi, racks and active equipment, with capacity planning and logical segmentation."},
        {title:"Security and protection",body:"Network boundaries, access control, identity and permissions, video surveillance, event logging and information-protection policies."},
        {title:"Applications and data",body:"Portals, workflow systems, document and request management, APIs and data exchange, with clear ownership, quality and access rules."},
        {title:"Operations and resilience",body:"Infrastructure monitoring, incident and change management, backup, recovery scenarios, documentation and preventive support."}
      ],
      capabilities:[
        {title:"Inter-agency networking",body:"Design and extend multi-site networks, secure building connectivity, segment departmental traffic, provide wireless coverage and manage capacity."},
        {title:"Video monitoring and control rooms",body:"Risk-based camera coverage, fit-for-purpose storage, centralized video management and controlled operator access."},
        {title:"Public-service portals",body:"Analyze and develop portals, digital forms and organizational workflows that reduce manual steps and improve traceability."},
        {title:"Server and storage infrastructure",body:"Design foundational services, fit-for-purpose virtualization, storage, backup and recovery for priority systems."},
        {title:"Security and access management",body:"Review employee and contractor access, segment sensitive networks, control physical and logical access and record relevant events."},
        {title:"Managed IT services",body:"Define service levels, register and prioritize requests, perform preventive maintenance, manage assets and report periodically."}
      ],
      scenarios:[
        {title:"Connecting multiple districts and facilities",body:"A secure, scalable architecture for headquarters, districts and affiliated sites, with centralized management and alternatives appropriate to service criticality."},
        {title:"Modernizing monitoring operations",body:"Redesign camera coverage, operator workflows, storage capacity, access permissions and evidence retrieval with privacy considerations."},
        {title:"Digitizing requests and correspondence",body:"Convert recurring processes into digital forms and workflows with roles, statuses, notifications and auditable history."},
        {title:"Improving critical-service resilience",body:"Classify services, set recovery priorities, design backups and test restoration to reduce outages and human-error impact."}
      ],
      process:[
        {title:"Organization and stakeholder discovery",body:"Engage IT teams, service owners and managers; identify sites, critical services, budget and delivery constraints and current pain points."},
        {title:"Current-state assessment",body:"Inventory assets, map connectivity and applications, and assess capacity, permissions, risks and cross-department dependencies."},
        {title:"Options and roadmap design",body:"Define target architecture, prioritize initiatives, map dependencies, estimate effort, set acceptance criteria and sequence delivery."},
        {title:"Implementation and quality control",body:"Deliver in controlled work packages, coordinate with service owners, manage change, test technical and operational outcomes and record deviations."},
        {title:"Handover and continuous improvement",body:"Transfer documentation and asset records, train operators, define monitoring measures and establish maintenance and service reviews."}
      ],
      deliverables:["Stakeholder, organization and priority-service discovery report","Technology asset, site and operational-dependency inventory","Current-state network, application and inter-site maps","Target architecture and infrastructure/security design principles","Prioritized delivery roadmap and proposed work packages","Role, access and operational-responsibility matrix","Technical specifications, bill of materials and acceptance criteria","Test reports, handover records and as-built documentation","Operations guide, training and maintenance plan","Service-level, incident and monitoring report templates"],
      measures:[
        {title:"Service availability",body:"Track availability of agreed critical services and links, then analyze outage causes."},
        {title:"Incident handling time",body:"Measure registration, first response and resolution against agreed priorities and service levels."},
        {title:"Monitoring coverage and quality",body:"Review coverage of sensitive areas, image quality, retrieval capability and role-based permissions."},
        {title:"Roadmap progress",body:"Track work packages, dependencies, risks and delivery of agreed outputs."}
      ],
      faqs:[
        {question:"Can delivery be phased across multiple facilities?",answer:"Yes. After mapping dependencies and service priorities, the work can be divided into controlled packages. A site or service can serve as an initial phase before the approach is extended."},
        {question:"Must existing infrastructure and equipment be replaced?",answer:"No. Existing assets are assessed for compatibility, useful life, capacity, security and operating cost. Recommendations may combine retention, upgrades, integration and targeted replacement."},
        {question:"How are public-facility images and information protected?",answer:"Through defined collection purposes, role-based access, logging of viewing and export, protected storage and retention rules aligned with the client’s policies and applicable requirements."},
        {question:"Can Radman provide support after handover?",answer:"Yes. Support can include monitoring, preventive maintenance, incident handling, change management, access reviews and periodic reporting, with responsibilities and service levels defined contractually."},
        {question:"What is needed to start?",answer:"A brief description of goals, approximate site and service lists, available current-state information, delivery constraints and nominated technical and service contacts are enough for an initial discovery session."}
      ],
      related:[
        {title:"Network & Infrastructure",href:"/services/network-infrastructure",description:"Resilient multi-site connectivity"},
        {title:"Security & Smart Surveillance",href:"/services/security-surveillance",description:"Video monitoring and access protection"},
        {title:"Software & Web Development",href:"/services/software-web-development",description:"Portals and organizational workflows"},
        {title:"IT Support & Maintenance",href:"/services/it-support-maintenance",description:"Service continuity and operations"}
      ],
      ctaTitle:"Build public-service infrastructure that is dependable and accountable",
      ctaBody:"A discovery session can clarify the challenge, locations, priority services and a practical delivery path."
    }
  },
  enterprise: {
    fa: {
      slug:"enterprise", number:"02", code:"BUSINESS & ENTERPRISE • DIGITAL OPERATIONS",
      title:"فناوری هم‌راستا با کسب‌وکار؛ از زیرساخت مطمئن تا عملیات هوشمند",
      lead:"راهکارهای فناوری برای شرکت‌ها و کسب‌وکارهایی که می‌خواهند بهره‌وری، امنیت، تجربه مشتری و توان رشد خود را با تصمیم‌های درست فناوری تقویت کنند.",
      intro:"هر سرمایه‌گذاری فناوری باید به یک نیاز واقعی کسب‌وکار پاسخ دهد: کاهش اصطکاک عملیات، کوتاه‌شدن زمان انجام کار، حفاظت از دارایی‌های اطلاعاتی، بهبود تجربه مشتری یا آماده‌سازی برای رشد. رادمان با پیوند دادن زیرساخت، امنیت، نرم‌افزار و داده، از طراحی نقشه راه تا پیاده‌سازی و پشتیبانی کنار سازمان قرار می‌گیرد.",
      audience:"شرکت‌های کوچک و متوسط، هلدینگ‌ها، دفاتر مرکزی و شعب، شرکت‌های خدماتی، بازرگانی، تولیدی و سازمان‌های در حال رشد",
      challengeTitle:"رشد کسب‌وکار بدون انباشت پیچیدگی فناوری",
      challengeIntro:"وقتی ابزارها بدون معماری مشترک رشد می‌کنند، هزینه پنهان، ریسک امنیتی و وابستگی عملیاتی افزایش می‌یابد. هدف، ساخت یک هسته دیجیتال منسجم و قابل توسعه است.",
      challenges:[
        {title:"زیرساخت ناهمگون و بدهی فنی",body:"تجهیزات و سامانه‌های پراکنده، نبود استاندارد پیکربندی و مستندات ناقص، توسعه را کند و عیب‌یابی را پرهزینه می‌کند."},
        {title:"ریسک سایبری و دسترسی‌های انباشته",body:"حساب‌های مشترک، دسترسی‌های قدیمی، دستگاه‌های مدیریت‌نشده و نبود دید متمرکز می‌توانند سطح حمله را افزایش دهند."},
        {title:"فرآیندهای دستی و داده‌های جداافتاده",body:"ورود تکراری اطلاعات میان فروش، مالی، منابع انسانی و عملیات، کیفیت تصمیم‌گیری و تجربه مشتری را تضعیف می‌کند."},
        {title:"هزینه فناوری بدون شفافیت ارزش",body:"نبود اولویت‌بندی سرمایه‌گذاری، پایش مصرف و سنجش نتایج، تشخیص پروژه‌های ضروری از هزینه‌های کم‌اثر را دشوار می‌کند."}
      ],
      principles:[
        {title:"هم‌راستایی با اهداف تجاری",body:"هر اقدام به هدف، مالک کسب‌وکار، شاخص نتیجه و دامنه روشن متصل می‌شود."},
        {title:"معماری ماژولار و قابل توسعه",body:"سامانه‌ها و زیرساخت‌ها به‌گونه‌ای انتخاب و طراحی می‌شوند که رشد مرحله‌ای و یکپارچگی آینده ممکن باشد."},
        {title:"امنیت در تمام لایه‌ها",body:"هویت، دستگاه، شبکه، برنامه و داده در طراحی کنترل‌ها دیده می‌شوند؛ امنیت به یک تجهیز یا دیواره آتش محدود نمی‌شود."},
        {title:"شفافیت هزینه و عملکرد",body:"هزینه مالکیت، اولویت ریسک، ظرفیت، کیفیت خدمت و نتیجه عملیاتی مبنای تصمیم و گزارش‌دهی قرار می‌گیرند."}
      ],
      architecture:[
        {title:"Digital Core و زیرساخت",body:"شبکه، سرور، ابر یا محیط ترکیبی، ذخیره‌سازی، پشتیبان‌گیری و بسترهای توسعه؛ متناسب با حساسیت داده و الگوی بار کاری."},
        {title:"هویت، امنیت و اعتماد",body:"مدیریت هویت و دسترسی، احراز هویت چندمرحله‌ای در صورت نیاز، تفکیک شبکه، حفاظت نقاط پایانی، ثبت رخداد و آمادگی پاسخ به حادثه."},
        {title:"برنامه‌ها و یکپارچگی",body:"وب‌سایت، پرتال، سامانه‌های اختصاصی و APIها برای اتصال جریان‌های کاری و کاهش ورود مجدد داده."},
        {title:"داده، تحلیل و اتوماسیون",body:"تعریف منابع داده، کیفیت و مالکیت، داشبوردهای مدیریتی و اتوماسیون فرآیندهای تکرارشونده بر اساس ارزش و آمادگی داده."}
      ],
      capabilities:[
        {title:"ارزیابی و نقشه راه فناوری",body:"تحلیل وضع موجود، بلوغ فناوری، ریسک‌ها، هزینه‌ها و وابستگی‌ها؛ سپس تدوین نقشه راه اولویت‌بندی‌شده با گام‌های قابل اجرا."},
        {title:"شبکه، سرور و محیط ابری",body:"طراحی و نوسازی زیرساخت داخلی، ارتباط شعب، مجازی‌سازی، ذخیره‌سازی و معماری ابری یا ترکیبی متناسب با نیاز."},
        {title:"امنیت سایبری و تداوم کسب‌وکار",body:"بازبینی سطح حمله، هویت و دسترسی، حفاظت داده، پشتیبان‌گیری، سناریوهای بازیابی و برنامه واکنش به رخداد."},
        {title:"نرم‌افزار و سامانه‌های اختصاصی",body:"طراحی تجربه کاربری و توسعه پرتال‌ها، پنل‌ها، گردش کارها و محصولات دیجیتال متصل به عملیات کسب‌وکار."},
        {title:"یکپارچه‌سازی و مدیریت داده",body:"اتصال سامانه‌ها از طریق API، کاهش سیلوهای اطلاعاتی، تعریف قواعد داده و ایجاد گزارش‌های مدیریتی قابل اتکا."},
        {title:"پشتیبانی و بهینه‌سازی عملیات IT",body:"مدیریت درخواست و رخداد، نگهداری پیشگیرانه، مدیریت دارایی، پایش ظرفیت و بازبینی مستمر هزینه و کیفیت."}
      ],
      scenarios:[
        {title:"یکپارچه‌سازی دفتر مرکزی و شعب",body:"اتصال امن شعب، مدیریت متمرکز کاربران و تجهیزات، دسترسی کنترل‌شده به سامانه‌ها و تجربه کاری یکنواخت."},
        {title:"دیجیتالی‌سازی فرآیند فروش و خدمات",body:"اتصال فرم‌های وب، پرتال مشتری، CRM یا سامانه‌های داخلی در صورت وجود؛ برای کاهش ورود داده و افزایش قابلیت پیگیری."},
        {title:"افزایش آمادگی در برابر اختلال و حمله",body:"شناسایی سرویس‌های حیاتی، کنترل دسترسی، پشتیبان‌گیری، آزمون بازیابی و تعریف نقش‌ها و مسیر ارتباط در زمان رخداد."},
        {title:"داشبورد مدیریتی و تصمیم‌گیری داده‌محور",body:"تجمیع داده‌های موردنیاز از منابع معتبر، تعریف شاخص‌های مشترک و ارائه دید مدیریتی بدون ادعای جایگزینی سامانه‌های تخصصی موجود."}
      ],
      process:[
        {title:"کشف اهداف و مدل عملیاتی",body:"شناخت مدل درآمدی و خدمت، فرآیندهای کلیدی، نقش کاربران، نقاط اصطکاک و اهداف کوتاه‌مدت و میان‌مدت."},
        {title:"ارزیابی فناوری و ریسک",body:"فهرست‌برداری دارایی‌ها و سامانه‌ها، بررسی شبکه و امنیت، ظرفیت، هزینه، قراردادها و وابستگی به تأمین‌کنندگان."},
        {title:"طراحی معماری و اولویت سرمایه‌گذاری",body:"تعریف وضعیت هدف، گزینه‌های فنی، هزینه و ریسک هر گزینه، نقشه راه و شاخص‌های سنجش ارزش."},
        {title:"پیاده‌سازی و یکپارچه‌سازی",body:"اجرای مرحله‌ای، آزمون، مدیریت تغییر، انتقال داده و سرویس و همراهی با کاربران برای پذیرش راهکار."},
        {title:"پایش و تکامل",body:"اندازه‌گیری شاخص‌ها، رسیدگی به رخدادها، بهینه‌سازی ظرفیت و هزینه و بازنگری نقشه راه بر اساس تغییر کسب‌وکار."}
      ],
      deliverables:[
        "گزارش ارزیابی وضع موجود و بلوغ فناوری",
        "نقشه دارایی‌ها، سامانه‌ها، وابستگی‌ها و ریسک‌های کلیدی",
        "نقشه راه فناوری و اولویت‌بندی سرمایه‌گذاری",
        "معماری هدف شبکه، زیرساخت، برنامه و داده",
        "ماتریس هویت، نقش‌ها و سطوح دسترسی",
        "طرح تداوم کسب‌وکار و الزامات پشتیبان‌گیری و بازیابی",
        "مشخصات فنی و معیارهای پذیرش راهکارها",
        "مستندات یکپارچگی، API و جریان تبادل داده",
        "گزارش آزمون، آموزش و مستندات بهره‌برداری",
        "داشبورد شاخص‌های عملکرد و برنامه بهبود مستمر"
      ],
      measures:[
        {title:"بهره‌وری فرآیند",body:"زمان چرخه فرآیند، تعداد گام‌های دستی، دوباره‌کاری و میزان استفاده از راهکار جدید."},
        {title:"ریسک و امنیت",body:"وضعیت دارایی‌های شناخته‌شده، دسترسی‌های بازبینی‌شده، رخدادها و زمان پاسخ‌گویی."},
        {title:"کیفیت و دسترس‌پذیری IT",body:"دسترس‌پذیری سرویس، نرخ رخداد تکراری، زمان بازیابی و کیفیت تجربه کاربران."},
        {title:"هزینه و ارزش",body:"هزینه مالکیت، مصرف منابع، ظرفیت بلااستفاده و میزان تحقق منافع مورد توافق."}
      ],
      faqs:[
        {question:"آیا راهکارها برای شرکت‌های متوسط هم قابل استفاده‌اند؟",answer:"بله. معماری و دامنه پروژه بر اساس اندازه، پیچیدگی و توان سرمایه‌گذاری سازمان تنظیم می‌شود. می‌توان با یک ارزیابی محدود و چند اقدام با اولویت بالا آغاز کرد."},
        {question:"آیا لازم است سامانه‌های فعلی مانند CRM یا ERP کنار گذاشته شوند؟",answer:"خیر. ابتدا قابلیت‌ها، کیفیت داده، APIها، هزینه نگهداری و تناسب سامانه‌های موجود بررسی می‌شود. در بسیاری از موارد، یکپارچه‌سازی یا اصلاح فرآیند از جایگزینی کامل منطقی‌تر است."},
        {question:"چطور می‌توان بازگشت سرمایه پروژه فناوری را سنجید؟",answer:"در ابتدای کار خط مبنا و شاخص‌هایی مانند زمان فرآیند، هزینه عملیاتی، نرخ خطا، دسترس‌پذیری و رضایت کاربران تعریف می‌شوند. ارزیابی باید با داده واقعی و در بازه توافق‌شده انجام شود."},
        {question:"امنیت سایبری در این راهکارها چگونه لحاظ می‌شود؟",answer:"با رویکرد مبتنی بر ریسک و چرخه‌ای شامل راهبری، شناسایی، حفاظت، کشف، پاسخ و بازیابی. کنترل‌ها با حساسیت داده و اهمیت سرویس متناسب می‌شوند و به ابزار خاصی محدود نیستند."},
        {question:"آیا رادمان پس از اجرای پروژه مسئولیت پشتیبانی را می‌پذیرد؟",answer:"امکان تعریف قرارداد پشتیبانی و بهبود مستمر وجود دارد. محدوده سامانه‌ها، ساعات پوشش، اولویت رخداد، زمان پاسخ و مسئولیت طرفین در توافق سطح خدمت مشخص می‌شود."}
      ],
      related:[
        {title:"مشاوره و راهکار سازمانی",href:"/services/enterprise-it-consulting",description:"ارزیابی فناوری و نقشه راه"},
        {title:"شبکه و زیرساخت",href:"/services/network-infrastructure",description:"زیرساخت امن و توسعه‌پذیر"},
        {title:"هوش مصنوعی و داده",href:"/services/artificial-intelligence-data",description:"تحلیل و بهره‌گیری مسئولانه از داده"},
        {title:"توسعه نرم‌افزار و وب",href:"/services/software-web-development",description:"محصولات و فرآیندهای دیجیتال"}
      ],
      ctaTitle:"فناوری را از یک مرکز هزینه به توانمندساز رشد تبدیل کنید",
      ctaBody:"از یک ارزیابی روشن شروع کنیم؛ اهداف کسب‌وکار، وضعیت فناوری، ریسک‌ها و اولویت‌هایی که بیشترین ارزش را ایجاد می‌کنند."
    },
    en: {
      slug:"enterprise", number:"02", code:"BUSINESS & ENTERPRISE • DIGITAL OPERATIONS",
      title:"Technology aligned with business — from dependable infrastructure to intelligent operations",
      lead:"Technology solutions for organizations seeking to improve productivity, security, customer experience and growth through better technology decisions.",
      intro:"Every technology investment should address a business need: reducing operational friction, shortening cycle times, protecting information assets, improving customer experience or preparing for growth. Radman connects infrastructure, security, software and data from roadmap design through implementation and support.",
      audience:"Small and mid-sized companies, groups, headquarters and branches, service, trading and manufacturing businesses, and growing organizations",
      challengeTitle:"Grow without accumulating technology complexity",
      challengeIntro:"When tools evolve without a shared architecture, hidden costs, security exposure and operational dependency increase. The goal is a coherent, extensible digital core.",
      challenges:[
        {title:"Fragmented infrastructure and technical debt",body:"Inconsistent equipment, configuration and incomplete documentation slow change and make troubleshooting costly."},
        {title:"Cyber risk and accumulated permissions",body:"Shared accounts, stale access, unmanaged devices and limited visibility can expand the attack surface."},
        {title:"Manual processes and disconnected data",body:"Repeated entry across sales, finance, HR and operations weakens decisions and customer experience."},
        {title:"Technology spend without value visibility",body:"Without investment priorities, consumption monitoring and outcome measures, essential work is hard to distinguish from low-impact spend."}
      ],
      principles:[
        {title:"Business alignment",body:"Every initiative is linked to an objective, business owner, outcome measure and clear scope."},
        {title:"Modular architecture",body:"Systems and infrastructure are designed to support phased growth and future integration."},
        {title:"Security across layers",body:"Identity, devices, networks, applications and data are considered together; security is not limited to a single appliance."},
        {title:"Cost and performance transparency",body:"Total cost of ownership, risk priority, capacity, service quality and operational outcomes inform decisions."}
      ],
      architecture:[
        {title:"Digital core and infrastructure",body:"Networks, servers, cloud or hybrid environments, storage, backup and development platforms aligned to data sensitivity and workload."},
        {title:"Identity, security and trust",body:"Identity and access management, context-appropriate MFA, network segmentation, endpoint protection, event logging and incident readiness."},
        {title:"Applications and integration",body:"Websites, portals, custom platforms and APIs that connect workflows and reduce duplicate data entry."},
        {title:"Data, insight and automation",body:"Data sources, ownership and quality, management dashboards and automation based on value and data readiness."}
      ],
      capabilities:[
        {title:"Technology assessment and roadmap",body:"Assess current state, maturity, risks, costs and dependencies; then define a prioritized, actionable roadmap."},
        {title:"Network, server and cloud",body:"Design and modernize on-premises infrastructure, branch connectivity, virtualization, storage and cloud or hybrid architecture."},
        {title:"Cybersecurity and business continuity",body:"Review attack surface, identity and access, data protection, backups, recovery scenarios and incident response."},
        {title:"Custom software and platforms",body:"Design user experiences and build portals, dashboards, workflows and digital products connected to business operations."},
        {title:"Integration and data management",body:"Connect systems through APIs, reduce information silos, define data rules and create reliable management reporting."},
        {title:"IT operations and optimization",body:"Manage requests and incidents, preventive maintenance, assets, capacity and continuous cost and service reviews."}
      ],
      scenarios:[
        {title:"Connecting headquarters and branches",body:"Secure branch connectivity, centralized user and device management and consistent access to business applications."},
        {title:"Digitizing sales and service workflows",body:"Connect web forms, customer portals, CRM or internal systems where present to reduce duplicate entry and improve traceability."},
        {title:"Improving resilience against disruption",body:"Identify critical services, strengthen access controls, back up data, test recovery and define incident roles and communications."},
        {title:"Management dashboards and data-led decisions",body:"Bring together relevant data from trusted sources and define shared measures without pretending to replace specialist systems."}
      ],
      process:[
        {title:"Business and operating-model discovery",body:"Understand business model, key processes, user roles, friction points and near- and mid-term goals."},
        {title:"Technology and risk assessment",body:"Inventory assets and systems; review networks, security, capacity, cost, contracts and supplier dependencies."},
        {title:"Architecture and investment priorities",body:"Define target state, technical options, cost and risk, roadmap and value measures."},
        {title:"Implementation and integration",body:"Deliver in phases, test, manage change and data migration, and support user adoption."},
        {title:"Monitoring and evolution",body:"Measure outcomes, handle incidents, optimize capacity and cost, and revisit the roadmap as the business changes."}
      ],
      deliverables:["Current-state and technology-maturity assessment","Inventory of assets, systems, dependencies and key risks","Technology roadmap and investment priorities","Target architecture for network, infrastructure, applications and data","Identity, role and access matrix","Business continuity, backup and recovery requirements","Technical specifications and acceptance criteria","Integration, API and data-flow documentation","Test reports, training and operations documentation","Performance dashboard and continuous-improvement plan"],
      measures:[
        {title:"Process productivity",body:"Cycle time, manual steps, rework and adoption of the new solution."},
        {title:"Risk and security",body:"Asset visibility, reviewed permissions, incident trends and response time."},
        {title:"IT quality and availability",body:"Service availability, repeat incidents, recovery time and user experience."},
        {title:"Cost and value",body:"Total cost of ownership, resource consumption, unused capacity and agreed benefits."}
      ],
      faqs:[
        {question:"Are these solutions suitable for mid-sized businesses?",answer:"Yes. Architecture and scope are tailored to organizational size, complexity and investment capacity. A focused assessment and a few high-priority actions can be a sensible starting point."},
        {question:"Do existing CRM or ERP systems need to be replaced?",answer:"No. Capabilities, data quality, APIs, operating cost and fit are assessed first. Integration or process improvement is often more practical than wholesale replacement."},
        {question:"How can technology ROI be measured?",answer:"Establish a baseline and measures such as process time, operating cost, error rate, availability and user satisfaction. Evaluate against real data over an agreed period."},
        {question:"How is cybersecurity incorporated?",answer:"Through a risk-based lifecycle covering governance, identification, protection, detection, response and recovery. Controls are tailored to data sensitivity and service criticality."},
        {question:"Can Radman support the solution after implementation?",answer:"Ongoing support and improvement can be defined contractually. Systems in scope, coverage hours, incident priorities, response targets and responsibilities are agreed in a service-level arrangement."}
      ],
      related:[
        {title:"Enterprise IT Consulting",href:"/services/enterprise-it-consulting",description:"Technology assessment and roadmap"},
        {title:"Network & Infrastructure",href:"/services/network-infrastructure",description:"Secure, scalable foundations"},
        {title:"AI & Data",href:"/services/artificial-intelligence-data",description:"Responsible data capabilities"},
        {title:"Software & Web Development",href:"/services/software-web-development",description:"Digital products and workflows"}
      ],
      ctaTitle:"Turn technology from a cost center into an engine for growth",
      ctaBody:"Start with a clear assessment of business goals, technology, risk and the priorities that can create the most value."
    }
  },
  "education-health": {
    fa: {
      slug:"education-health", number:"03", code:"EDUCATION & HEALTHCARE • TRUSTED ENVIRONMENTS",
      title:"زیرساخت امن و پایدار برای محیط‌هایی که هر دقیقه خدمت اهمیت دارد",
      lead:"راهکارهای شبکه، امنیت، نظارت و سامانه‌های دیجیتال برای مدارس، دانشگاه‌ها، مراکز آموزشی، درمانگاه‌ها، بیمارستان‌ها و مجموعه‌های سلامت.",
      intro:"در محیط آموزشی و درمانی، اختلال فناوری می‌تواند مستقیماً بر تجربه یادگیری، دسترسی به خدمات و هماهنگی کارکنان اثر بگذارد. طراحی باید هم‌زمان به دسترس‌پذیری، حریم خصوصی، امنیت فیزیکی، تنوع کاربران و تجهیزات متصل توجه کند. رادمان راهکار را بر پایه حساسیت محیط، طبقه‌بندی سرویس‌ها و الزامات بهره‌برداری طراحی می‌کند.",
      audience:"مدارس و دانشگاه‌ها، مراکز مهارت‌آموزی، درمانگاه‌ها، بیمارستان‌ها، آزمایشگاه‌ها، مراکز تصویربرداری و مجموعه‌های سلامت",
      challengeTitle:"محیط‌های حساس به راهکارهای حساس نیاز دارند",
      challengeIntro:"یک شبکه مشترک و بدون تفکیک، دسترسی نامحدود یا نظارت بدون سیاست روشن، می‌تواند ریسک ایجاد کند. راهکار باید از ابتدا با نقش‌ها، داده‌ها و سطح حساسیت هر فضا هماهنگ شود.",
      challenges:[
        {title:"تداوم سرویس‌های آموزشی و درمانی",body:"سامانه‌های ثبت‌نام، آموزش، پرونده، نوبت‌دهی و ارتباطات باید در ساعات حساس در دسترس باشند و وابستگی‌های زیرساختی آن‌ها شناخته شود."},
        {title:"حفاظت از اطلاعات شخصی و حساس",body:"اطلاعات دانش‌آموزان، دانشجویان، بیماران و کارکنان نیازمند دسترسی مبتنی بر نقش، حفاظت داده و ثبت رویدادهای مهم است."},
        {title:"تنوع دستگاه‌ها و کاربران",body:"کارکنان، دانشجویان، مراجعان، تجهیزات هوشمند و دستگاه‌های تخصصی نباید بدون کنترل در یک دامنه ارتباطی قرار گیرند."},
        {title:"پوشش فیزیکی و کنترل تردد",body:"ورودی‌ها، فضاهای عمومی، آزمایشگاه‌ها، داروخانه‌ها و فضاهای محدود باید بر اساس کاربری و سطح ریسک، سیاست دسترسی و نظارت متناسب داشته باشند."}
      ],
      principles:[
        {title:"دسترس‌پذیری متناسب با اهمیت خدمت",body:"سرویس‌های حیاتی از سرویس‌های عمومی تفکیک و برای هر گروه، سطح پایداری و بازیابی مورد انتظار تعریف می‌شود."},
        {title:"حریم خصوصی از مرحله طراحی",body:"کمینه‌سازی دسترسی، محدودکردن مشاهده و استخراج اطلاعات و تعیین قواعد نگهداری و حذف، بخشی از معماری است."},
        {title:"تفکیک و اعتماد مبتنی بر هویت",body:"شبکه کاربران، مهمان، کارکنان، تجهیزات و سامانه‌های حساس بر اساس نیاز ارتباطی و سطح اعتماد تفکیک می‌شوند."},
        {title:"ایمنی و قابلیت بهره‌برداری",body:"تغییرات با هماهنگی مسئولان محیط و در پنجره‌های اجرایی مناسب انجام می‌شود؛ مستندات و آموزش برای بهره‌برداری روزمره ضروری است."}
      ],
      architecture:[
        {title:"شبکه چندبخشی و بی‌سیم",body:"تفکیک شبکه اداری، آموزشی، درمانی، مهمان و تجهیزات؛ پوشش بی‌سیم بر اساس تراکم و نقشه محیط و مدیریت امن دسترسی."},
        {title:"سامانه‌ها و تجهیزات تخصصی",body:"اتصال کنترل‌شده سامانه‌های آموزشی و درمانی، تجهیزات متصل و نرم‌افزارهای تخصصی؛ با بررسی سازگاری و وابستگی پیش از هر تغییر."},
        {title:"امنیت فیزیکی و منطقی",body:"کنترل دسترسی به فضاها و سامانه‌ها، نظارت تصویری متناسب با کاربری، مدیریت هویت و ثبت رخدادهای ضروری."},
        {title:"پایداری، ذخیره‌سازی و بازیابی",body:"پشتیبان‌گیری، حفاظت از داده، پایش سلامت زیرساخت و برنامه بازیابی برای سرویس‌های اولویت‌دار."}
      ],
      capabilities:[
        {title:"شبکه امن و پوشش سازمانی",body:"طراحی شبکه کابلی و بی‌سیم برای کلاس‌ها، بخش‌های اداری، درمانی و فضاهای عمومی با تفکیک دسترسی و مدیریت ظرفیت."},
        {title:"زیرساخت سرور و ذخیره‌سازی",body:"طراحی سرویس‌های پایه، ذخیره‌سازی و پشتیبان‌گیری با توجه به حساسیت و حجم داده و نیاز بازیابی."},
        {title:"نظارت تصویری و کنترل تردد",body:"پوشش هدفمند ورودی‌ها و فضاهای مجاز، کنترل دسترسی افراد و ثبت رویداد با رعایت سیاست‌های حریم خصوصی."},
        {title:"یکپارچگی سامانه‌ها",body:"بررسی و پیاده‌سازی اتصال میان پرتال‌ها، سامانه‌های آموزشی یا درمانی و سرویس‌های سازمانی از مسیرهای امن و مستند."},
        {title:"امنیت و مدیریت هویت",body:"بازبینی نقش‌ها، حساب‌ها، دسترسی پیمانکاران و کاربران موقت، تفکیک تجهیزات و پایش رخدادهای امنیتی."},
        {title:"پشتیبانی حساس به زمان خدمت",body:"تعریف اولویت رخداد بر اساس اثر بر خدمت، برنامه نگهداری خارج از ساعات حساس و مسیر escalation روشن."}
      ],
      scenarios:[
        {title:"شبکه دانشگاه یا مجموعه آموزشی",body:"تفکیک شبکه اعضای هیئت علمی، کارکنان، دانشجویان، مهمان و آزمایشگاه‌ها؛ پوشش بی‌سیم متناسب با تراکم و مدیریت دسترسی."},
        {title:"زیرساخت مرکز درمانی",body:"شناخت سرویس‌های حیاتی، جداسازی شبکه اداری و تجهیزات تخصصی، پشتیبان‌گیری و برنامه تغییر کنترل‌شده برای کاهش اختلال."},
        {title:"کنترل دسترسی فضاهای حساس",body:"تعریف نقش و مجوز برای فضاهایی مانند آزمایشگاه، اتاق سرور، انبار یا بخش‌های محدود و ثبت رویدادهای ورود."},
        {title:"پایش و نگهداری پیشگیرانه",body:"پایش لینک‌ها و تجهیزات، شناسایی ظرفیت‌های بحرانی، برنامه سرویس دوره‌ای و گزارش سلامت زیرساخت."}
      ],
      process:[
        {title:"شناخت فضا و حساسیت خدمات",body:"بازدید و گفت‌وگو با فناوری اطلاعات، مدیران آموزشی یا درمانی، مسئولان ایمنی و بهره‌برداران برای شناسایی فضاها و سرویس‌های حساس."},
        {title:"طبقه‌بندی داده، کاربر و دستگاه",body:"شناسایی گروه‌های کاربری، سامانه‌ها، تجهیزات متصل، داده‌های حساس، مسیرهای تبادل و سطوح دسترسی موردنیاز."},
        {title:"طراحی شبکه و کنترل‌ها",body:"تدوین معماری تفکیک، پوشش بی‌سیم، دسترسی، نظارت، ذخیره‌سازی و سناریوهای پایداری و بازیابی."},
        {title:"اجرای مرحله‌ای و آزمون",body:"هماهنگی تغییرات با برنامه فعالیت مرکز، اجرای مرحله‌ای، آزمون دسترسی و کارایی و کنترل عدم اختلال در سرویس‌های اولویت‌دار."},
        {title:"آموزش و پایش مستمر",body:"تحویل مستندات، آموزش مسئولان، تعریف مسیر اعلام رخداد و برنامه بازبینی دوره‌ای امنیت و سلامت زیرساخت."}
      ],
      deliverables:[
        "گزارش بازدید، نقشه فضاها و سرویس‌های حساس",
        "ماتریس کاربران، دستگاه‌ها و سطح دسترسی",
        "نقشه تفکیک شبکه و طرح پوشش بی‌سیم",
        "معماری اتصال سامانه‌ها و تجهیزات تخصصی",
        "سیاست‌های دسترسی، ثبت رویداد و حفاظت اطلاعات",
        "طرح نظارت تصویری و کنترل تردد متناسب با کاربری",
        "برنامه پشتیبان‌گیری و بازیابی سرویس‌های اولویت‌دار",
        "برنامه تغییر، آزمون و معیارهای پذیرش",
        "مستندات بهره‌برداری و آموزش مسئولان",
        "چک‌لیست نگهداری و گزارش پایش دوره‌ای"
      ],
      measures:[
        {title:"دسترس‌پذیری سرویس‌های حساس",body:"پایش سرویس‌های اولویت‌دار و ثبت زمان و علت اختلال با توجه به ساعات و چرخه فعالیت مرکز."},
        {title:"کنترل دسترسی و حریم خصوصی",body:"بازبینی دوره‌ای مجوزها، حساب‌های موقت، دسترسی پیمانکاران و سوابق مشاهده اطلاعات."},
        {title:"سلامت زیرساخت",body:"پایش ظرفیت، خطاهای ارتباطی، سلامت ذخیره‌سازی و وضعیت پشتیبان‌گیری."},
        {title:"کیفیت پاسخ‌گویی",body:"اندازه‌گیری زمان پاسخ و رفع رخدادها بر اساس شدت اثر بر خدمت آموزشی یا درمانی."}
      ],
      faqs:[
        {question:"آیا می‌توان شبکه دانشجویان، کارکنان و تجهیزات تخصصی را جدا کرد؟",answer:"بله. طراحی منطقی شبکه می‌تواند دسترسی کاربران، مهمانان، کارکنان و تجهیزات را بر اساس نیاز ارتباطی و سطح اعتماد تفکیک کند و فقط ارتباط‌های ضروری را مجاز بداند."},
        {question:"برای مرکز درمانی چگونه از اختلال سرویس‌های حساس جلوگیری می‌شود؟",answer:"ابتدا وابستگی‌ها و اولویت سرویس‌ها شناسایی می‌شوند. سپس تغییرات در پنجره‌های هماهنگ‌شده، با برنامه بازگشت، آزمون پیش و پس از اجرا و مسیر ارتباط اضطراری انجام می‌شود."},
        {question:"آیا رادمان سامانه‌های تخصصی پزشکی یا آموزشی را جایگزین می‌کند؟",answer:"تمرکز این راهکار بر زیرساخت، امنیت، اتصال و پشتیبانی فناوری است. هرگونه توسعه یا یکپارچه‌سازی سامانه تخصصی پس از بررسی نیاز، استانداردهای تبادل داده و مسئولیت تأمین‌کنندگان تعریف می‌شود."},
        {question:"چگونه حریم خصوصی بیماران و دانش‌آموزان رعایت می‌شود؟",answer:"با محدودکردن دسترسی بر اساس نقش و ضرورت، ثبت دسترسی‌های حساس، حفاظت از داده در انتقال و ذخیره‌سازی و تعیین قواعد نگهداری و اشتراک‌گذاری مطابق ضوابط کارفرما و قوانین مربوط."},
        {question:"آیا اجرای پروژه در زمان فعالیت مرکز امکان‌پذیر است؟",answer:"در بسیاری از موارد می‌توان اجرا را مرحله‌ای و در بازه‌های کم‌ترافیک برنامه‌ریزی کرد. روش نهایی پس از بررسی سرویس‌های حساس، محدودیت‌های محیط و امکان مسیر جایگزین تعیین می‌شود."}
      ],
      related:[
        {title:"شبکه و زیرساخت",href:"/services/network-infrastructure",description:"شبکه امن و پوشش قابل اتکا"},
        {title:"امنیت و نظارت هوشمند",href:"/services/security-surveillance",description:"حفاظت فضاها و کنترل دسترسی"},
        {title:"سرور و دیتاسنتر",href:"/services/servers-datacenter",description:"ذخیره‌سازی و پایداری سرویس"},
        {title:"پشتیبانی و نگهداری IT",href:"/services/it-support-maintenance",description:"پشتیبانی متناسب با حساسیت خدمت"}
      ],
      ctaTitle:"محیطی بسازید که فناوری در آن پشتوانه آرامش و تداوم خدمت باشد",
      ctaBody:"با شناخت فضاها، سرویس‌های حساس و گروه‌های کاربری، می‌توان معماری امن و مرحله‌ای متناسب با مرکز شما طراحی کرد."
    },
    en: {
      slug:"education-health", number:"03", code:"EDUCATION & HEALTHCARE • TRUSTED ENVIRONMENTS",
      title:"Secure, resilient foundations for environments where every minute of service matters",
      lead:"Network, security, surveillance and digital-system solutions for schools, universities, training centers, clinics, hospitals and healthcare organizations.",
      intro:"In education and healthcare, technology disruption can directly affect learning, access to care and staff coordination. Design must address availability, privacy, physical security, diverse users and connected devices together. Radman tailors solutions to the sensitivity of each environment, service classification and operational requirements.",
      audience:"Schools, universities, training centers, clinics, hospitals, laboratories, imaging centers and healthcare groups",
      challengeTitle:"Sensitive environments require carefully designed solutions",
      challengeIntro:"A flat shared network, unrestricted access or surveillance without clear policy can create risk. Solutions must align with roles, data and the sensitivity of each space from the outset.",
      challenges:[
        {title:"Continuity of education and care",body:"Enrollment, learning, records, appointments and communications depend on available services and understood infrastructure dependencies."},
        {title:"Protection of personal and sensitive data",body:"Student, patient and employee information requires role-based access, data protection and records of important events."},
        {title:"Diverse devices and users",body:"Staff, students, visitors, connected equipment and specialist devices should not share unrestricted network access."},
        {title:"Physical coverage and access control",body:"Entrances, public areas, laboratories, pharmacies and restricted spaces need controls appropriate to their use and risk."}
      ],
      principles:[
        {title:"Availability based on service criticality",body:"Separate critical services from general services and define expected availability and recovery for each group."},
        {title:"Privacy by design",body:"Minimize access, restrict viewing and export of sensitive information, and define retention and deletion rules."},
        {title:"Segmentation and identity-based trust",body:"Separate user, guest, staff, equipment and sensitive-system networks according to communication needs and trust."},
        {title:"Safe, operable change",body:"Coordinate changes with facility owners and suitable maintenance windows; documentation and training are essential."}
      ],
      architecture:[
        {title:"Segmented and wireless networks",body:"Separate administrative, educational, clinical, guest and device networks; design wireless coverage around density and secure access."},
        {title:"Specialist systems and devices",body:"Connect education and healthcare systems and connected devices through controlled paths after compatibility and dependency checks."},
        {title:"Physical and logical security",body:"Control access to spaces and systems, deploy use-appropriate surveillance, manage identities and record necessary events."},
        {title:"Resilience, storage and recovery",body:"Backups, data protection, infrastructure monitoring and recovery plans for priority services."}
      ],
      capabilities:[
        {title:"Secure network and campus coverage",body:"Design wired and wireless networks for classrooms, offices, clinical areas and public spaces with segmentation and capacity management."},
        {title:"Server and storage infrastructure",body:"Design foundational services, storage and backups based on data sensitivity, volume and recovery needs."},
        {title:"Video surveillance and access control",body:"Targeted coverage of permitted areas, access management and event records with privacy policies."},
        {title:"System integration",body:"Assess and implement secure, documented connections between portals, learning or healthcare systems and organizational services."},
        {title:"Identity and security management",body:"Review roles, accounts, contractor and temporary access, device segmentation and security-event monitoring."},
        {title:"Service-sensitive support",body:"Prioritize incidents by service impact, schedule maintenance around critical hours and define clear escalation paths."}
      ],
      scenarios:[
        {title:"University or education network",body:"Segment faculty, staff, student, guest and laboratory networks; design wireless coverage for density and manage access."},
        {title:"Healthcare facility infrastructure",body:"Identify critical services, isolate administrative and specialist-device networks, and plan backups and controlled changes."},
        {title:"Access control for sensitive spaces",body:"Define roles and permissions for laboratories, server rooms, stores and restricted departments, with entry-event records."},
        {title:"Monitoring and preventive maintenance",body:"Monitor links and equipment, identify capacity risks, schedule service and report infrastructure health."}
      ],
      process:[
        {title:"Facility and service discovery",body:"Meet IT, education or clinical managers, safety owners and operators to identify sensitive spaces and services."},
        {title:"Classify data, users and devices",body:"Identify user groups, systems, connected devices, sensitive data, exchange paths and required access levels."},
        {title:"Design networks and controls",body:"Define segmentation, wireless coverage, access, surveillance, storage, resilience and recovery scenarios."},
        {title:"Phased implementation and testing",body:"Coordinate with facility schedules, deliver in phases and test access and performance while protecting priority services."},
        {title:"Training and continuous monitoring",body:"Transfer documentation, train owners, define incident reporting and review security and infrastructure health periodically."}
      ],
      deliverables:["Facility survey and sensitive-service map","User, device and access-level matrix","Network segmentation and wireless coverage plan","Integration architecture for specialist systems and devices","Access, event logging and information-protection policies","Use-appropriate surveillance and access-control design","Backup and recovery plan for priority services","Change plan, test plan and acceptance criteria","Operations documentation and owner training","Maintenance checklist and periodic monitoring report"],
      measures:[
        {title:"Critical-service availability",body:"Monitor priority services and record outage time and cause in the context of facility operating hours."},
        {title:"Access and privacy controls",body:"Periodically review permissions, temporary accounts, contractor access and sensitive-data access history."},
        {title:"Infrastructure health",body:"Monitor capacity, connectivity errors, storage health and backup status."},
        {title:"Response quality",body:"Measure incident response and resolution against impact on education or care services."}
      ],
      faqs:[
        {question:"Can student, staff and specialist-device networks be separated?",answer:"Yes. Logical network design can separate users, guests, staff and devices by communication need and trust, allowing only necessary connections."},
        {question:"How can disruption to critical healthcare services be reduced?",answer:"Map dependencies and priorities first. Then schedule changes, define rollback plans, test before and after implementation and maintain an emergency communication path."},
        {question:"Does Radman replace specialist medical or education systems?",answer:"The focus is infrastructure, security, connectivity and IT support. Any specialist-system development or integration is scoped after reviewing needs, data-exchange standards and vendor responsibilities."},
        {question:"How is patient and student privacy considered?",answer:"By restricting access by role and necessity, logging sensitive access, protecting data in transit and at rest, and defining retention and sharing rules consistent with applicable requirements."},
        {question:"Can implementation take place while the facility is operating?",answer:"Often, delivery can be phased into lower-traffic windows. The approach is set after reviewing critical services, facility constraints and available alternatives."}
      ],
      related:[
        {title:"Network & Infrastructure",href:"/services/network-infrastructure",description:"Secure, dependable networks"},
        {title:"Security & Smart Surveillance",href:"/services/security-surveillance",description:"Facility protection and access control"},
        {title:"Servers & Data Centers",href:"/services/servers-datacenter",description:"Storage and service resilience"},
        {title:"IT Support & Maintenance",href:"/services/it-support-maintenance",description:"Support aligned to service criticality"}
      ],
      ctaTitle:"Create an environment where technology supports calm, continuous service",
      ctaBody:"By understanding spaces, critical services and user groups, we can design a secure, phased architecture for your facility."
    }
  },
  "infrastructure-projects": {
    fa: {
      slug:"infrastructure-projects", number:"04", code:"INFRASTRUCTURE PROJECTS • ENGINEERING DELIVERY",
      title:"از امکان‌سنجی تا بهره‌برداری؛ اجرای مهندسی‌شده پروژه‌های زیرساختی",
      lead:"همراهی فنی و اجرایی در پروژه‌های شبکه، امنیت، ارتباطات، سرور و سامانه‌های فناوری؛ با تمرکز بر طراحی قابل دفاع، کنترل کیفیت و تحویل مستند.",
      intro:"موفقیت یک پروژه زیرساختی فقط به نصب تجهیزات وابسته نیست. شناخت دقیق محدوده، برداشت وضع موجود، طراحی قابل اجرا، مشخصات فنی شفاف، مدیریت ریسک، کنترل تغییرات، آزمون و مستندسازی تعیین می‌کنند که نتیجه نهایی تا چه اندازه قابل بهره‌برداری و توسعه باشد. رادمان چرخه پروژه را از تعریف مسئله تا تحویل و پشتیبانی به‌صورت منسجم دنبال می‌کند.",
      audience:"پروژه‌های عمرانی و ساختمانی، توسعه و نوسازی شبکه، مراکز داده، سامانه‌های نظارت، ساختمان‌های اداری و مجموعه‌های چندسایتی",
      challengeTitle:"ریسک‌های رایج در پروژه‌های زیرساختی",
      challengeIntro:"ابهام در محدوده و معیار پذیرش، هماهنگی ناکافی میان رشته‌ها و مستندات ناقص می‌تواند هزینه و زمان پروژه را افزایش دهد و بهره‌برداری را دشوار کند.",
      challenges:[
        {title:"نیازمندی و محدوده مبهم",body:"اگر دامنه، فرضیات، مرز مسئولیت‌ها و معیار پذیرش از ابتدا روشن نباشد، تغییرات پی‌درپی و اختلاف در تحویل محتمل می‌شود."},
        {title:"طراحی جدا از شرایط واقعی اجرا",body:"نقشه‌ای که محدودیت مسیرها، فضا، برق، تهویه، توسعه آتی و سرویس‌های فعال را لحاظ نکند، در اجرا به دوباره‌کاری منجر می‌شود."},
        {title:"وابستگی‌های بین‌رشته‌ای",body:"شبکه، برق، معماری، امنیت فیزیکی، سامانه‌ها و عملیات باید هماهنگ شوند؛ تأخیر یک بخش می‌تواند مسیر بحرانی پروژه را جابه‌جا کند."},
        {title:"تحویل بدون مستندات و آزمون کافی",body:"بدون آزمون عملکرد، نقشه چون‌ساخت، فهرست دارایی و آموزش، مسئولیت نگهداری و توسعه آینده مبهم خواهد ماند."}
      ],
      principles:[
        {title:"طراحی پیش از تأمین",body:"انتخاب تجهیزات و برآوردها پس از تثبیت نیازمندی، ظرفیت، محیط نصب، سازگاری و معیارهای پذیرش انجام می‌شود."},
        {title:"قابلیت ردیابی تصمیم‌ها",body:"نیازمندی، طراحی، اقلام، آزمون و تحویل به یکدیگر متصل می‌شوند تا تغییرات و تصمیم‌ها قابل پیگیری باشند."},
        {title:"کنترل کیفیت مرحله‌ای",body:"بازرسی و آزمون در نقاط کنترل مشخص انجام می‌شود؛ ایرادها پیش از پوشیده‌شدن یا انتقال به مرحله بعد شناسایی می‌شوند."},
        {title:"تحویل برای بهره‌برداری واقعی",body:"نقشه چون‌ساخت، شناسنامه تجهیزات، تنظیمات توافق‌شده، آموزش و برنامه نگهداری بخشی از خروجی پروژه است."}
      ],
      architecture:[
        {title:"تعریف و امکان‌سنجی",body:"شناخت هدف، ذی‌نفعان، سایت، محدودیت‌های فیزیکی و عملیاتی، گزینه‌ها، ریسک‌ها و امکان اجرای مرحله‌ای."},
        {title:"طراحی و مهندسی",body:"تهیه معماری، نقشه‌ها، محاسبات ظرفیت، مشخصات فنی، فهرست اقلام، الزامات نصب و معیارهای آزمون و پذیرش."},
        {title:"تأمین و اجرا",body:"برنامه‌ریزی خرید و تحویل، نصب و پیکربندی، هماهنگی پیمانکاران و کنترل انطباق اجرا با اسناد مصوب."},
        {title:"آزمون و تحویل",body:"آزمون یکپارچه، رفع نواقص، ثبت نتایج، تهیه مستندات چون‌ساخت، آموزش و انتقال مسئولیت به بهره‌بردار."}
      ],
      capabilities:[
        {title:"مطالعات و برداشت وضع موجود",body:"بازدید فنی، بررسی نقشه‌ها و مسیرها، فهرست‌برداری تجهیزات، تحلیل محدودیت‌ها و ثبت نیازهای بهره‌برداری."},
        {title:"طراحی معماری و اسناد فنی",body:"تهیه نقشه‌های فیزیکی و منطقی، دیاگرام‌ها، محاسبات ظرفیت، مشخصات فنی و معیارهای کنترل کیفیت."},
        {title:"برآورد و اسناد تأمین",body:"تهیه فهرست اقلام و مقادیر، الزامات سازگاری، مشخصات قابل ارزیابی و مبانی برآورد؛ بدون وابستگی غیرضروری به برند."},
        {title:"مدیریت اجرا و یکپارچه‌سازی",body:"هماهنگی فعالیت‌ها، کنترل نقاط اتصال، مدیریت تغییر، پیگیری ریسک و نظارت بر انطباق اجرا با طراحی."},
        {title:"آزمون، راه‌اندازی و رفع نقص",body:"تهیه سناریوهای آزمون، کنترل عملکرد، ثبت مغایرت‌ها، پیگیری اصلاحات و تأیید معیارهای پذیرش."},
        {title:"مستندسازی و پشتیبانی",body:"تهیه نقشه چون‌ساخت، شناسنامه دارایی، راهنمای بهره‌برداری، آموزش و برنامه نگهداری پس از تحویل."}
      ],
      scenarios:[
        {title:"نوسازی شبکه ساختمان یا پردیس",body:"برداشت مسیرها و رک‌ها، طراحی شبکه پسیو و اکتیو، زمان‌بندی اجرا در محیط فعال و آزمون لینک‌ها و پوشش."},
        {title:"احداث یا توسعه اتاق سرور",body:"بررسی نیازهای محاسباتی و ذخیره‌سازی، رک و چیدمان، برق و سرمایش در محدوده تخصص پروژه، امنیت فیزیکی و پایش."},
        {title:"پروژه نظارت تصویری چندسایتی",body:"طراحی پوشش، شبکه انتقال، ذخیره‌سازی، مرکز مشاهده، دسترسی کاربران و آزمون سناریوهای ضبط و بازیابی."},
        {title:"یکپارچه‌سازی چند سامانه",body:"شناخت رابط‌ها و وابستگی‌ها، تعریف جریان داده، طراحی آزمون انتهابه‌انتها و مستندسازی مسئولیت هر سامانه."}
      ],
      process:[
        {title:"تعریف پروژه و امکان‌سنجی",body:"تعیین هدف، محدوده، ذی‌نفعان، محدودیت‌ها، فرضیات، ریسک‌های اولیه و معیار موفقیت."},
        {title:"برداشت و طراحی تفصیلی",body:"بازدید، برداشت اطلاعات، طراحی معماری، نقشه‌ها، محاسبات، مشخصات فنی و فهرست اقلام."},
        {title:"برنامه‌ریزی تأمین و اجرا",body:"توالی فعالیت‌ها، نقاط کنترل، نیازهای دسترسی و ایمنی، وابستگی‌ها، برنامه تحویل و مدیریت تغییر."},
        {title:"نصب، یکپارچه‌سازی و آزمون",body:"اجرای کنترل‌شده، بازرسی، آزمون اجزا و کل سامانه، ثبت نواقص و تأیید معیارهای پذیرش."},
        {title:"تحویل و تثبیت بهره‌برداری",body:"مستندات چون‌ساخت، آموزش، تحویل دارایی‌ها و تنظیمات، برنامه نگهداری و رفع مسائل دوره آغاز بهره‌برداری."}
      ],
      deliverables:[
        "سند تعریف پروژه، اهداف، محدوده و فرضیات",
        "گزارش بازدید و برداشت وضع موجود",
        "ماتریس ذی‌نفعان، مسئولیت‌ها و وابستگی‌ها",
        "نقشه‌ها، دیاگرام‌ها و معماری فیزیکی و منطقی",
        "محاسبات ظرفیت و مشخصات فنی قابل ارزیابی",
        "فهرست مقادیر و اقلام موردنیاز (BoQ) در محدوده توافق‌شده",
        "برنامه زمان‌بندی سطح فعالیت و نقاط کنترل",
        "دفتر ثبت ریسک، تغییرات، مسائل و تصمیم‌ها",
        "روش اجرایی نصب، بازرسی و کنترل کیفیت",
        "برنامه و گزارش آزمون، راه‌اندازی و رفع نقص",
        "نقشه چون‌ساخت و شناسنامه تجهیزات و دارایی‌ها",
        "صورت‌جلسه تحویل، آموزش و برنامه نگهداری"
      ],
      measures:[
        {title:"انطباق با محدوده",body:"تعداد و اثر تغییرات، مغایرت‌ها و کارهای خارج از محدوده نسبت به مبنای مصوب."},
        {title:"پیشرفت و وابستگی‌ها",body:"وضعیت فعالیت‌های مسیر بحرانی، نقاط عطف، تأخیرها و موانع بین‌رشته‌ای."},
        {title:"کیفیت اجرا",body:"نتایج بازرسی، آزمون‌های قبول‌شده، نواقص باز و نرخ رفع در بازه توافق‌شده."},
        {title:"آمادگی تحویل",body:"تکمیل نقشه چون‌ساخت، فهرست دارایی، آموزش، مدارک آزمون و تأیید بهره‌بردار."}
      ],
      faqs:[
        {question:"آیا رادمان فقط اجراکننده است یا طراحی و نظارت فنی هم انجام می‌دهد؟",answer:"دامنه همکاری می‌تواند از مطالعات و طراحی تا تأمین، اجرا، یکپارچه‌سازی، آزمون و پشتیبانی تعریف شود. نقش‌ها و مرز مسئولیت‌ها باید متناسب با ساختار پروژه در ابتدای کار مشخص شوند."},
        {question:"آیا امکان تهیه مشخصات فنی بدون وابستگی به برند خاص وجود دارد؟",answer:"بله. مشخصات می‌توانند بر اساس عملکرد، ظرفیت، سازگاری، استانداردهای موردنیاز و معیارهای پذیرش نوشته شوند تا ارزیابی گزینه‌های تأمین شفاف‌تر باشد."},
        {question:"چگونه تغییرات حین اجرا مدیریت می‌شوند؟",answer:"هر تغییر باید دلیل، اثر بر محدوده، هزینه، زمان، ریسک و مستندات را مشخص کند و پس از بررسی و تأیید مسئول مجاز وارد مبنای اجرا شود."},
        {question:"چه مدارکی هنگام تحویل پروژه ارائه می‌شود؟",answer:"بسته به محدوده، نقشه چون‌ساخت، فهرست تجهیزات و شماره دارایی، تنظیمات توافق‌شده، گزارش آزمون، راهنمای بهره‌برداری، آموزش و برنامه نگهداری تحویل می‌شود."},
        {question:"آیا پروژه در ساختمان یا سایت فعال قابل اجراست؟",answer:"پس از بررسی محدودیت‌ها، فعالیت‌ها به مراحل و پنجره‌های اجرایی تقسیم می‌شوند. برنامه باید مسیرهای جایگزین، ایمنی، هماهنگی با بهره‌بردار و روش بازگشت را در نظر بگیرد."}
      ],
      related:[
        {title:"شبکه و زیرساخت",href:"/services/network-infrastructure",description:"طراحی و اجرای زیرساخت ارتباطی"},
        {title:"سرور و دیتاسنتر",href:"/services/servers-datacenter",description:"زیرساخت پردازش و ذخیره‌سازی"},
        {title:"امنیت و نظارت هوشمند",href:"/services/security-surveillance",description:"امنیت فیزیکی و سامانه‌های نظارتی"},
        {title:"پشتیبانی و نگهداری IT",href:"/services/it-support-maintenance",description:"تثبیت و نگهداری پس از تحویل"}
      ],
      ctaTitle:"پروژه را با طراحی روشن شروع کنید و با تحویل قابل اتکا به پایان برسانید",
      ctaBody:"برای بررسی اولیه، محدوده، نقشه‌ها و اطلاعات موجود پروژه را مرور می‌کنیم و مسیر فنی و اجرایی مناسب را پیشنهاد می‌دهیم."
    },
    en: {
      slug:"infrastructure-projects", number:"04", code:"INFRASTRUCTURE PROJECTS • ENGINEERING DELIVERY",
      title:"From feasibility to operations — engineered delivery for infrastructure projects",
      lead:"Technical and delivery partnership across networking, security, communications, servers and IT systems, focused on defensible design, quality control and documented handover.",
      intro:"Infrastructure success depends on more than equipment installation. Clear scope, site assessment, buildable design, technical specifications, risk management, change control, testing and documentation determine whether the outcome is operable and extensible. Radman supports the project lifecycle from problem definition through handover and support.",
      audience:"Construction and building projects, network upgrades, data centers, surveillance systems, office buildings and multi-site facilities",
      challengeTitle:"Common risks in infrastructure delivery",
      challengeIntro:"Unclear scope and acceptance criteria, weak coordination across disciplines and incomplete documentation can increase cost and schedule risk and complicate operations.",
      challenges:[
        {title:"Unclear requirements and scope",body:"Without clear scope, assumptions, responsibility boundaries and acceptance criteria, repeated changes and handover disputes become more likely."},
        {title:"Design disconnected from site conditions",body:"Plans that ignore routes, space, power, cooling, future growth and live services can lead to rework during implementation."},
        {title:"Cross-discipline dependencies",body:"Networking, power, architecture, physical security, applications and operations must be coordinated; a delay in one area can shift the critical path."},
        {title:"Handover without sufficient testing",body:"Without performance tests, as-built drawings, asset records and training, future maintenance and expansion responsibilities remain unclear."}
      ],
      principles:[
        {title:"Design before procurement",body:"Equipment selection and estimates follow validated requirements, capacity, environment, compatibility and acceptance criteria."},
        {title:"Traceable decisions",body:"Requirements, design, materials, testing and handover are connected so changes and decisions can be tracked."},
        {title:"Stage-gated quality",body:"Inspections and tests occur at defined checkpoints so issues are identified before work is concealed or passed forward."},
        {title:"Handover for real operations",body:"As-built drawings, asset records, agreed configurations, training and maintenance planning are part of project outputs."}
      ],
      architecture:[
        {title:"Definition and feasibility",body:"Understand objectives, stakeholders, site, physical and operational constraints, options, risks and phased-delivery feasibility."},
        {title:"Engineering design",body:"Prepare architecture, drawings, capacity calculations, specifications, bill of materials, installation requirements and test criteria."},
        {title:"Procurement and implementation",body:"Plan sourcing and delivery, installation and configuration, contractor coordination and conformance with approved documents."},
        {title:"Testing and handover",body:"Run integration tests, close defects, record results, prepare as-built documents, train operators and transfer ownership."}
      ],
      capabilities:[
        {title:"Site survey and current-state assessment",body:"Technical visits, drawing and route reviews, equipment inventory, constraint analysis and operator requirements."},
        {title:"Architecture and technical documents",body:"Physical and logical diagrams, capacity calculations, specifications and quality-control criteria."},
        {title:"Estimation and procurement documents",body:"Bills of materials, compatibility requirements, evaluable specifications and estimate assumptions without unnecessary brand lock-in."},
        {title:"Delivery management and integration",body:"Coordinate activities and interfaces, control changes, track risks and verify implementation against design."},
        {title:"Testing, commissioning and defect closure",body:"Prepare test scenarios, verify performance, record non-conformities, track fixes and confirm acceptance criteria."},
        {title:"Documentation and support",body:"Prepare as-built drawings, asset records, operations guides, training and post-handover maintenance plans."}
      ],
      scenarios:[
        {title:"Building or campus network modernization",body:"Survey routes and racks, design passive and active networks, schedule work in live facilities and test links and coverage."},
        {title:"Server-room construction or expansion",body:"Assess compute and storage needs, rack layout, power and cooling within the agreed project scope, physical security and monitoring."},
        {title:"Multi-site video surveillance",body:"Design coverage, transport network, storage, control room, user access and recording and retrieval tests."},
        {title:"Integration of multiple systems",body:"Map interfaces and dependencies, define data flows, design end-to-end tests and document system responsibilities."}
      ],
      process:[
        {title:"Project definition and feasibility",body:"Set objectives, scope, stakeholders, constraints, assumptions, initial risks and success criteria."},
        {title:"Survey and detailed design",body:"Visit the site, collect data and prepare architecture, drawings, calculations, specifications and materials lists."},
        {title:"Procurement and delivery planning",body:"Sequence activities, define checkpoints, access and safety needs, dependencies, handover plan and change control."},
        {title:"Installation, integration and testing",body:"Implement in a controlled manner, inspect, test components and the whole system, record defects and verify acceptance."},
        {title:"Handover and operational stabilization",body:"Transfer as-built documents, training, asset and configuration records, maintenance plans and early-life support."}
      ],
      deliverables:["Project definition, objectives, scope and assumptions","Site survey and current-state assessment report","Stakeholder, responsibility and dependency matrix","Physical and logical drawings, diagrams and architecture","Capacity calculations and evaluable technical specifications","Bill of quantities (BoQ) within the agreed scope","Activity-level schedule and control milestones","Risk, change, issue and decision log","Installation, inspection and quality-control method","Test, commissioning and defect-closure reports","As-built drawings and equipment/asset register","Handover record, training and maintenance plan"],
      measures:[
        {title:"Scope conformance",body:"Number and impact of changes, deviations and out-of-scope work against the approved baseline."},
        {title:"Progress and dependencies",body:"Critical-path activities, milestones, delays and cross-discipline blockers."},
        {title:"Implementation quality",body:"Inspection results, passed tests, open defects and closure rates within agreed periods."},
        {title:"Handover readiness",body:"Completion of as-builts, asset records, training, test evidence and operator acceptance."}
      ],
      faqs:[
        {question:"Does Radman only implement, or can it also design and provide technical oversight?",answer:"The engagement can cover feasibility, design, procurement, implementation, integration, testing and support. Roles and responsibility boundaries are agreed at the start."},
        {question:"Can technical specifications avoid dependence on a particular brand?",answer:"Yes. Specifications can be based on performance, capacity, compatibility, required standards and acceptance criteria to support transparent evaluation."},
        {question:"How are changes during implementation managed?",answer:"Each change should document its rationale and impact on scope, cost, schedule, risk and documents, then be approved by the authorized owner before becoming part of the delivery baseline."},
        {question:"What is included in project handover?",answer:"Depending on scope: as-built drawings, equipment and asset lists, agreed configurations, test reports, operations guides, training and a maintenance plan."},
        {question:"Can work be delivered in an occupied building or live site?",answer:"After reviewing constraints, activities can be divided into phases and work windows. Plans should include alternatives, safety, operator coordination and rollback procedures."}
      ],
      related:[
        {title:"Network & Infrastructure",href:"/services/network-infrastructure",description:"Design and delivery of connectivity"},
        {title:"Servers & Data Centers",href:"/services/servers-datacenter",description:"Compute and storage foundations"},
        {title:"Security & Smart Surveillance",href:"/services/security-surveillance",description:"Physical security and monitoring"},
        {title:"IT Support & Maintenance",href:"/services/it-support-maintenance",description:"Stabilization and maintenance after handover"}
      ],
      ctaTitle:"Start with clear engineering and finish with dependable handover",
      ctaBody:"We can review the scope, drawings and available project information, then recommend a practical technical and delivery path."
    }
  }
};

export function getEnterpriseSolutionContent(slug: string, locale: "fa" | "en"): EnterpriseSolutionContent | null {
  const entry = solutions[slug];
  return entry ? entry[locale] : null;
}

export function getEnterpriseSolutionMeta(slug: string) {
  const entry = solutions[slug];
  return entry ? entry.fa : null;
}
