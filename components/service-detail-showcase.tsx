import Link from "next/link";
import SiteHeader from "@/components/site-header";
import CurrentYear from "@/components/current-year";
import PublicPageSections from "@/components/public-page-sections";
import { servicePageDefaults as details, type ServiceDetail } from "@/lib/service-page-content";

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
  detail_content?: Partial<ServiceDetail>;
};

;



const servicePrinciples: Record<string, { title: string; body: string }[]> = {
  "network-infrastructure": [
    { title: "ظرفیت و رشد آتی", body: "ظرفیت سوئیچینگ، مسیرهای ارتباطی، پهنای باند و فضای توسعه باید بر اساس تعداد کاربران، سرویس‌های حیاتی و برنامه رشد سازمان ارزیابی شود." },
    { title: "تفکیک و کنترل دسترسی", body: "تقسیم‌بندی منطقی شبکه، سیاست‌های دسترسی بین بخش‌ها و جداسازی تجهیزات حساس، دامنه اثر رخدادها و خطاهای عملیاتی را محدود می‌کند." },
    { title: "تاب‌آوری و تداوم ارتباط", body: "نقاط تک‌خرابی، مسیرهای جایگزین، برق و شرایط محیطی تجهیزات باید در طراحی و مستندات اجرایی دیده شوند." },
    { title: "مدیریت‌پذیری و مستندات", body: "نقشه به‌روز، نام‌گذاری استاندارد، ثبت تنظیمات و پایش شاخص‌های کلیدی، عیب‌یابی و توسعه شبکه را قابل پیش‌بینی‌تر می‌کند." }
  ],
  "security-surveillance": [
    { title: "تحلیل ریسک و سناریو", body: "سطح حساسیت فضا، الگوی تردد و نوع رخدادهای محتمل، مبنای انتخاب نقاط پایش و سطح جزئیات تصویر قرار می‌گیرند." },
    { title: "کیفیت تصویر در شرایط واقعی", body: "نور روز و شب، ضدنور، فاصله، زاویه دید و شرایط محیطی باید پیش از انتخاب تجهیزات بررسی شوند." },
    { title: "ظرفیت ذخیره‌سازی و بازیابی", body: "مدت نگهداری، کیفیت ضبط، تعداد جریان‌ها و روش جست‌وجو و استخراج تصاویر در طراحی ذخیره‌سازی اثر مستقیم دارند." },
    { title: "حریم خصوصی و کنترل دسترسی", body: "سطوح دسترسی اپراتورها، ثبت رویدادهای مشاهده و استخراج، و ضوابط نگهداری اطلاعات باید در بهره‌برداری تعریف شوند." }
  ],
  "software-web-development": [
    { title: "تناسب راهکار با مسئله", body: "پیش از انتخاب فناوری، مسئله کسب‌وکار، ذی‌نفعان، قواعد عملیاتی و شاخص‌های موفقیت به نیازمندی‌های قابل ارزیابی تبدیل می‌شوند." },
    { title: "معماری توسعه‌پذیر", body: "مرزبندی ماژول‌ها، مدل داده، APIها و وابستگی سرویس‌ها به‌گونه‌ای طراحی می‌شوند که توسعه آتی بدون بازنویسی غیرضروری امکان‌پذیر باشد." },
    { title: "امنیت و کیفیت از ابتدا", body: "اعتبارسنجی ورودی، احراز هویت، مجوزدهی، ثبت رخداد، آزمون و بازبینی فنی باید بخشی از چرخه توسعه باشند، نه مرحله‌ای پس از اتمام." },
    { title: "عملکرد و تجربه واقعی کاربر", body: "سرعت بارگذاری، دسترس‌پذیری، واکنش‌گرایی، سادگی مسیرها و رفتار محصول در دستگاه‌های مختلف در کنترل کیفیت لحاظ می‌شوند." }
  ],
  "artificial-intelligence-data": [
    { title: "کیفیت و معنای داده", body: "تعریف شاخص‌ها، پاک‌سازی، سازگاری منابع و شناخت سوگیری‌ها پیش‌نیاز تحلیل معتبر و مدل قابل اتکا هستند." },
    { title: "انتخاب روش متناسب", body: "روش تحلیلی باید با هدف تصمیم‌گیری و بلوغ داده متناسب باشد؛ همیشه پیچیده‌ترین مدل، بهترین انتخاب نیست." },
    { title: "حریم خصوصی و حاکمیت", body: "مالکیت داده، سطح دسترسی، محل پردازش، نگهداری و امکان ممیزی باید در معماری راهکار مشخص شوند." },
    { title: "پایش و ارزیابی مستمر", body: "کیفیت خروجی، خطا، تغییر الگوهای داده و ارزش واقعی ایجادشده باید پس از استقرار نیز ارزیابی شوند." }
  ],
  "servers-datacenter": [
    { title: "ظرفیت‌سنجی منابع", body: "بار پردازشی، حافظه، ذخیره‌سازی، رشد داده و الگوی مصرف سرویس‌ها مبنای طراحی ظرفیت و انتخاب معماری قرار می‌گیرند." },
    { title: "پشتیبان‌گیری قابل بازیابی", body: "نسخه پشتیبان زمانی ارزشمند است که تناوب، نگهداری، جداسازی و آزمون بازیابی آن متناسب با اهمیت سرویس تعریف شده باشد." },
    { title: "افزونگی و نقاط خرابی", body: "وابستگی‌های حیاتی در برق، شبکه، ذخیره‌سازی و میزبان‌ها باید شناسایی و در صورت نیاز با معماری جایگزین مدیریت شوند." },
    { title: "امنیت و پایش عملیاتی", body: "به‌روزرسانی، سخت‌سازی، کنترل دسترسی مدیریتی، ثبت رخداد و پایش سلامت منابع بخشی از چرخه بهره‌برداری هستند." }
  ],
  "enterprise-it-consulting": [
    { title: "شناخت وضع موجود", body: "فرایندها، سامانه‌ها، زیرساخت، مهارت‌ها و محدودیت‌های سازمان بررسی می‌شوند تا تصمیم‌ها بر پایه واقعیت عملیاتی باشند." },
    { title: "هم‌راستایی فناوری و راهبرد", body: "پیشنهادها باید به اهداف سازمان، اولویت‌های مدیریتی و ارزش مورد انتظار متصل باشند و از خرید فناوری بدون مسئله جلوگیری کنند." },
    { title: "نقشه راه و اولویت‌بندی", body: "اقدام‌ها بر اساس اثر، هزینه، ریسک، وابستگی و آمادگی اجرا مرحله‌بندی می‌شوند تا مسیر تحول قابل مدیریت باشد." },
    { title: "حاکمیت و سنجش نتیجه", body: "مسئولیت‌ها، شاخص‌های عملکرد، سازوکار تصمیم‌گیری و گزارش پیشرفت برای راهبری و ارزیابی اثربخشی تعریف می‌شوند." }
  ],
  "it-support-maintenance": [
    { title: "مدیریت رخداد و درخواست", body: "ثبت، دسته‌بندی، اولویت‌بندی، ارجاع و پیگیری درخواست‌ها باعث شفافیت وضعیت خدمات و پاسخ‌گویی بهتر می‌شود." },
    { title: "نگهداری پیشگیرانه", body: "بازبینی دوره‌ای تجهیزات، به‌روزرسانی‌ها، سلامت ذخیره‌سازی و کنترل ظرفیت به شناسایی زودهنگام ریسک‌ها کمک می‌کند." },
    { title: "پایش و تحلیل ریشه‌ای", body: "ثبت رخدادهای تکراری و تحلیل علت ریشه‌ای، راهکار را از رفع موقت مشکل به کاهش احتمال تکرار آن هدایت می‌کند." },
    { title: "دانش فنی و گزارش‌دهی", body: "مستندات، بانک دانش، سوابق تغییر و گزارش شاخص‌ها، وابستگی به حافظه افراد را کاهش می‌دهند." }
  ]
};

function ServiceVisual({ detail, number }: { detail: ServiceDetail; number: string }) {
  return <div className="radman-service-visual relative mx-auto w-full max-w-[560px]">
    <div className="absolute -inset-8 rounded-[42px] bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,212,255,.15),transparent_65%)] blur-2xl"/>
    <div className="radman-service-visual-panel relative overflow-hidden rounded-[30px] border border-white/10 bg-[#0e1b2b]/90 p-5 shadow-[0_35px_100px_rgba(0,0,0,.4)] backdrop-blur-xl sm:p-7">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div><p dir="ltr" className="text-[9px] font-bold tracking-[.24em] text-cyan-300">RADMAN / SYSTEM VIEW</p><p className="mt-2 text-sm font-bold text-white">{detail.visualTitle}</p></div>
        <span dir="ltr" className="rounded-full border border-emerald-300/20 bg-emerald-300/[.08] px-3 py-1.5 text-[9px] font-bold tracking-wider text-emerald-200">● ACTIVE</span>
      </div>
      <p className="mt-5 text-[11px] text-slate-400">{detail.visualSubtitle}</p>
      <div className="relative mt-5 space-y-3">
        {detail.visualNodes.map((node, i) => <div key={node} className="radman-service-visual-node relative flex items-center gap-3">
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
  const detail = details[service.slug] ? { ...details[service.slug], ...(service.detail_content || {}) } as ServiceDetail : null;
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

  return <main dir="rtl" className="radman-service-page relative min-h-screen overflow-hidden bg-[#071522] text-[#edf4fa]">
    <SiteHeader/>
    <section className="radman-service-hero relative isolate overflow-hidden border-b border-white/[.07]">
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

    <section className="radman-service-principles relative overflow-hidden border-y border-white/[.06] bg-[linear-gradient(115deg,rgba(13,31,48,.96),rgba(7,22,36,.96))] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 max-w-3xl">
          <p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-[#00c5b5]">ENGINEERING PRINCIPLES / RADMAN METHOD</p>
          <h2 className="mt-4 text-2xl font-black leading-[1.8] sm:text-3xl">ملاحظات کلیدی در طراحی و اجرای این راهکار</h2>
          <p className="mt-4 text-sm leading-9 text-slate-400">کیفیت یک راهکار تخصصی در جزئیاتی مشخص می‌شود که از مرحله شناخت تا طراحی، اجرا و بهره‌برداری به‌صورت پیوسته مدیریت می‌شوند.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {(servicePrinciples[service.slug] || []).map((item, i) => <article key={item.title} className="radman-service-card group relative isolate overflow-hidden rounded-[24px] border border-white/[.08] p-6">
            <span dir="ltr" className="text-4xl font-extralight tracking-[-.08em] text-cyan-100/20 transition-colors group-hover:text-cyan-100/55">0{i+1}</span>
            <h3 className="mt-6 text-base font-extrabold text-white">{item.title}</h3>
            <p className="mt-3 text-xs leading-8 text-slate-400">{item.body}</p>
          </article>)}
        </div>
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
          {detail.capabilities.map((item, i) => <article key={item.title} className="radman-service-card group relative isolate overflow-hidden rounded-[26px] border border-white/[.08] bg-[#102235] p-7">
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
              <div className="flex items-center justify-between"><span className="text-sm font-extrabold text-cyan-200">مرحله {new Intl.NumberFormat("fa-IR").format(i+1)}</span><span className="h-px w-12 bg-gradient-to-l from-cyan-200/60 to-transparent transition-all group-hover:w-20"/></div>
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
          {detail.process.map((item, i) => <article key={item.title} className="radman-service-row relative flex gap-5 rounded-[24px] border border-white/[.07] bg-white/[.025] p-5 sm:gap-7 sm:p-7">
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
          {detail.deliverables.map((item, i) => <div key={item} className="radman-service-output flex items-start gap-3 rounded-2xl border border-white/[.07] bg-white/[.025] p-5"><span dir="ltr" className="mt-0.5 text-[10px] font-black text-[#00c5b5]">0{i+1}</span><p className="text-xs leading-7 text-white/70">{item}</p></div>)}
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
