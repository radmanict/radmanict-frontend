import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import PublicPageSections from "@/components/public-page-sections";
import ServiceDetailShowcase from "@/components/service-detail-showcase";
import PublicFooter from "@/components/public-footer";
import { getPublicLocale } from "@/lib/server-locale";

export const instant = false;

const services = {
  "network-infrastructure": {
    number:"01", code:"NETWORK & INFRASTRUCTURE", title:"شبکه و زیرساخت", lead:"زیرساخت ارتباطی پایدار، پایه عملکرد مطمئن هر سازمان است.", description:"رادمان با تحلیل نیازهای عملیاتی و طراحی معماری متناسب، شبکه‌ای امن، توسعه‌پذیر و قابل مدیریت برای سازمان شما ایجاد می‌کند؛ از طراحی و کابل‌کشی تا راه‌اندازی و مستندسازی.", items:["طراحی و پیاده‌سازی شبکه‌های LAN، WAN و Wi-Fi سازمانی","طراحی ساختار کابل‌کشی و رک، تجهیزات اکتیو و پسیو","تفکیک شبکه، VLAN و بهینه‌سازی عملکرد","مستندسازی، پایش و پشتیبانی زیرساخت"], outcome:"ارتباط پایدارتر، مدیریت ساده‌تر و آمادگی برای رشد آینده"
  },
  "security-surveillance": {
    number:"02", code:"SECURITY & SMART SURVEILLANCE", title:"امنیت و نظارت هوشمند", lead:"امنیت مؤثر با دید یکپارچه و کنترل هوشمند آغاز می‌شود.", description:"راهکارهای نظارت تصویری و کنترل دسترسی رادمان با توجه به فضا، سطح ریسک و الزامات بهره‌برداری طراحی می‌شوند تا حفاظت فیزیکی و امنیت عملیاتی در کنار هم قرار گیرند.", items:["طراحی و اجرای سامانه‌های دوربین مداربسته","سامانه‌های کنترل تردد و دسترسی","ذخیره‌سازی، مشاهده و مدیریت تصاویر","یکپارچه‌سازی و پشتیبانی سامانه‌های نظارتی"], outcome:"افزایش آگاهی محیطی، کنترل بهتر و کاهش ریسک‌های امنیتی"
  },
  "software-web-development": {
    number:"03", code:"SOFTWARE & WEB DEVELOPMENT", title:"توسعه نرم‌افزار و وب", lead:"فرایندهای پیچیده را به تجربه‌های دیجیتال ساده و کارآمد تبدیل می‌کنیم.", description:"از وب‌سایت حرفه‌ای تا پرتال و سامانه اختصاصی، راهکارها بر اساس نیاز واقعی کسب‌وکار طراحی می‌شوند؛ با معماری توسعه‌پذیر، تجربه کاربری دقیق و قابلیت اتصال به سامانه‌های دیگر.", items:["طراحی UI/UX و توسعه وب‌سایت‌های سازمانی","توسعه پرتال‌ها و سامانه‌های اختصاصی","طراحی و پیاده‌سازی API و یکپارچه‌سازی سرویس‌ها","بهینه‌سازی عملکرد، امنیت و تجربه کاربری"], outcome:"فرایندهای دیجیتال سریع‌تر، دقیق‌تر و قابل توسعه"
  },
  "artificial-intelligence-data": {
    number:"04", code:"ARTIFICIAL INTELLIGENCE & DATA", title:"هوش مصنوعی و داده", lead:"داده‌های سازمان را به بینش و تصمیم‌های قابل اتکا تبدیل کنید.", description:"رادمان به سازمان‌ها کمک می‌کند داده‌های پراکنده را به اطلاعات معنادار تبدیل کنند؛ از تحلیل و داشبورد تا اتوماسیون هوشمند و بررسی کاربردهای عملی هوش مصنوعی.", items:["تحلیل داده و طراحی داشبوردهای مدیریتی","مدل‌سازی و پیش‌بینی داده‌محور","ارزیابی و پیاده‌سازی کاربردهای هوش مصنوعی","اتوماسیون فرایندها و استخراج بینش از داده"], outcome:"تصمیم‌گیری آگاهانه‌تر و بهره‌وری بالاتر"
  },
  "servers-datacenter": {
    number:"05", code:"SERVERS & DATA CENTER", title:"سرور و دیتاسنتر", lead:"سرویس‌های حیاتی سازمان باید همیشه آماده و در دسترس باشند.", description:"طراحی و نگهداری بسترهای پردازشی و ذخیره‌سازی با تمرکز بر پایداری، امنیت، توسعه‌پذیری و بازیابی‌پذیری انجام می‌شود تا سرویس‌های سازمان با اطمینان بیشتری فعالیت کنند.", items:["راه‌اندازی و پیکربندی سرورها و سرویس‌های سازمانی","مجازی‌سازی و مدیریت منابع پردازشی","طراحی ذخیره‌سازی و پشتیبان‌گیری","پایش، نگهداری و برنامه‌ریزی بازیابی"], outcome:"کاهش توقف سرویس‌ها و افزایش تاب‌آوری زیرساخت"
  },
  "enterprise-it-consulting": {
    number:"06", code:"ENTERPRISE IT CONSULTING", title:"مشاوره و راهکار سازمانی", lead:"فناوری زمانی ارزشمند است که با هدف‌های سازمان هم‌راستا باشد.", description:"با شناخت وضعیت موجود و اولویت‌های سازمان، مسیر تحول فناوری را واقع‌بینانه طراحی می‌کنیم؛ از ارزیابی و تدوین نقشه راه تا انتخاب راهکار، نظارت بر اجرا و سنجش نتایج.", items:["ارزیابی بلوغ و نیازهای فناوری اطلاعات","تدوین نقشه راه و معماری راهکار","مشاوره انتخاب تجهیزات و سامانه‌ها","مدیریت، نظارت و ارزیابی پروژه‌های فناوری"], outcome:"سرمایه‌گذاری هدفمندتر و تصمیم‌های فناورانه روشن‌تر"
  },
  "it-support-maintenance": {
    number:"07", code:"MANAGED IT SUPPORT", title:"پشتیبانی و نگهداری فناوری اطلاعات", lead:"پایداری فناوری با پشتیبانی پیوسته و نگهداری پیشگیرانه حفظ می‌شود.", description:"رادمان با رویکردی منظم و پاسخ‌گو، پشتیبانی کاربران و تجهیزات، رسیدگی به رخدادها و پایش سرویس‌ها را انجام می‌دهد تا اختلال‌ها سریع‌تر رفع و از تکرار مشکلات جلوگیری شود.", items:["پشتیبانی کاربران و میز خدمت (Help Desk)","عیب‌یابی و نگهداری پیشگیرانه تجهیزات","پایش شبکه، سرورها و سرویس‌های سازمانی","مدیریت رخدادها، گزارش‌دهی و مستندسازی"], outcome:"کاهش زمان اختلال و تمرکز بیشتر سازمان بر فعالیت اصلی"
  }
} as const;

type ServiceSlug = keyof typeof services;

const englishServiceCopy: Record<string, {title:string;lead:string;description:string;items:string[];outcome:string}> = {
  "network-infrastructure": {title:"Network & Infrastructure",lead:"Reliable connectivity is the foundation of every high-performing organization.",description:"Radman designs secure, scalable and manageable networks around your operational needs — from architecture and structured cabling to deployment, documentation and support.",items:["Design and implementation of enterprise LAN, WAN and Wi-Fi networks","Structured cabling, racks, and active and passive equipment","Network segmentation, VLANs and performance optimization","Infrastructure documentation, monitoring and support"],outcome:"More reliable connectivity, simpler operations and a foundation ready for future growth."},
  "security-surveillance": {title:"Security & Smart Surveillance",lead:"Effective security starts with unified visibility and intelligent control.",description:"Our video surveillance and access-control solutions are designed around your environment, risk profile and operational requirements — bringing physical protection and operational security together.",items:["Design and deployment of CCTV systems","Access-control and visitor-management systems","Video storage, viewing and management","Integration and support of surveillance platforms"],outcome:"Greater situational awareness, stronger control and reduced security exposure."},
  "software-web-development": {title:"Software & Web Development",lead:"We turn complex processes into simple, effective digital experiences.",description:"From corporate websites to custom portals and business applications, we build scalable solutions around real workflows, thoughtful user experience and integration requirements.",items:["UI/UX design and corporate website development","Custom portals and business applications","API design and service integration","Performance, security and user-experience optimization"],outcome:"Faster, more accurate and more scalable digital operations."},
  "artificial-intelligence-data": {title:"Artificial Intelligence & Data",lead:"Turn organizational data into insight and confident decisions.",description:"We help organizations transform fragmented data into meaningful intelligence through analytics, dashboards, automation and practical applications of artificial intelligence.",items:["Data analytics and management dashboards","Predictive and data-driven modeling","Evaluation and delivery of AI use cases","Process automation and insight extraction"],outcome:"Better-informed decisions and higher organizational productivity."},
  "servers-datacenter": {title:"Servers & Data Centers",lead:"Mission-critical services must remain ready, resilient and accessible.",description:"We design and maintain compute and storage environments with a focus on reliability, security, scalability and recoverability — so essential services can operate with confidence.",items:["Deployment and configuration of enterprise servers","Virtualization and compute-resource management","Storage architecture and backup design","Monitoring, maintenance and recovery planning"],outcome:"Less service disruption and stronger infrastructure resilience."},
  "enterprise-it-consulting": {title:"Enterprise IT Consulting",lead:"Technology creates value when it is aligned with organizational goals.",description:"We assess the current environment and priorities, then shape a practical technology roadmap — from solution selection and architecture to delivery oversight and outcome measurement.",items:["IT maturity and needs assessment","Technology roadmaps and solution architecture","Equipment and platform selection advisory","Technology project governance and evaluation"],outcome:"More purposeful investment and clearer technology decisions."},
  "it-support-maintenance": {title:"Managed IT Support",lead:"Technology stays reliable through responsive support and preventive care.",description:"Radman provides structured user and equipment support, incident response and service monitoring to resolve issues faster and prevent recurring disruption.",items:["User support and IT service desk","Troubleshooting and preventive equipment maintenance","Network, server and service monitoring","Incident management, reporting and documentation"],outcome:"Reduced downtime and more time for your organization’s core work."}
};

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const english = (await getPublicLocale()) === "en";
  const fallback = services[slug as ServiceSlug];
  const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  const payload = await fetch(apiUrl + "/api/v1/services?locale=" + (english ? "en" : "fa"), { cache: "no-store" }).then((response) => response.ok ? response.json() : null).catch(() => null);
  const live = Array.isArray(payload?.data) ? payload.data.find((entry: { slug: string }) => entry.slug === slug) : null;

  if (Array.isArray(payload?.data) && !live) {
    return { title: "صفحه پیدا نشد | Radman ICT", robots: { index: false, follow: false } };
  }

  return {
    title: live?.seo_title || (fallback ? fallback.title + " | Radman ICT" : "خدمات تخصصی | Radman ICT"),
    description: live?.seo_description || live?.description || fallback?.description || "خدمات تخصصی فناوری اطلاعات رادمان",
  };
}


async function ServiceDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const english = (await getPublicLocale()) === "en";
  const localeHref = (href: string) => (english ? "/en" : "/fa") + (href === "/" ? "" : href);
  const fallback = services[slug as ServiceSlug];
  const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  const payload = await fetch(apiUrl + "/api/v1/services?locale=" + (english ? "en" : "fa"), { cache: "no-store" }).then((r) => r.ok ? r.json() : null).catch(() => null);
  const live = Array.isArray(payload?.data) ? payload.data.find((entry: {slug:string}) => entry.slug === slug) : null;
  if (Array.isArray(payload?.data) && !live) notFound();
  const rawDetailContent = live?.detail_content as unknown as ({ fa?: import("@/lib/service-page-content").ServiceDetail; en?: import("@/lib/service-page-content").ServiceDetail } | import("@/lib/service-page-content").ServiceDetail | undefined);
  const localizedDetailContent = rawDetailContent && "fa" in rawDetailContent ? (rawDetailContent.fa || undefined) : rawDetailContent;
  const baseService: { number: string; code: string; title: string; lead: string; description: string; items: readonly string[]; outcome: string; page_sections?: import("@/lib/admin-api").PageSection[]; detail_content?: import("@/lib/service-page-content").ServiceDetail } | undefined = live ? { number: String(live.sort_order || "01").padStart(2,"0"), code: live.english_title || "RADMAN SERVICE", title: live.title, lead: live.lead || fallback?.lead || live.description, description: live.content || live.description, items: live.features?.length ? live.features : fallback?.items || [], outcome: live.outcomes?.join(english ? ", " : "، ") || fallback?.outcome || "", page_sections: live.page_sections || [], detail_content: localizedDetailContent } : fallback;
  const service = english && baseService ? { ...baseService, ...(englishServiceCopy[slug] || {}) } : baseService;
  if (!service) return <main dir={english ? "ltr" : "rtl"} className="min-h-screen bg-[#0b1220] text-white"><SiteHeader/><div className="mx-auto max-w-4xl px-6 py-32"><h1 className="text-3xl font-bold">{english ? "Page not found" : "صفحه موردنظر پیدا نشد"}</h1><Link className="mt-8 inline-block text-[#D4AF37]" href={localeHref("/services")}>{english ? "Back to services" : "بازگشت به خدمات"}</Link></div></main>;

  if (!english) return <ServiceDetailShowcase service={{ slug, number: service.number, code: service.code, title: service.title, lead: service.lead, description: service.description, items: service.items, outcome: service.outcome, page_sections: service.page_sections, detail_content: service.detail_content }} />;

  return <main dir="rtl" className="min-h-screen overflow-hidden bg-[#0b1220] text-[#edf2f7]">
    <SiteHeader />
    <section className="relative isolate border-b border-white/10">
      <div className="pointer-events-none absolute -left-24 top-0 -z-10 h-96 w-96 rounded-full bg-cyan-400/[.10] blur-[120px]"/>
      <div className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-500/[.10] blur-[120px]"/>
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 lg:pb-28 lg:pt-24">
        <Link href="/services" className="mb-12 inline-flex items-center gap-2 text-xs text-white/45 transition hover:text-[#D4AF37]">{english ? "All Radman services →" : "← همه خدمات رادمان"}</Link>
        <div className="grid gap-12 lg:grid-cols-[1fr_300px] lg:items-end">
          <div>
            <p dir="ltr" className="mb-6 text-[10px] font-bold tracking-[.32em] text-[#D4AF37]">{service.code}</p>
            <p className="mb-4 text-sm text-cyan-200/75">{english ? "SERVICE AREA " : "حوزه تخصصی "}{service.number}</p>
            <h1 className="max-w-4xl text-4xl font-black leading-[1.55] tracking-tight sm:text-5xl lg:text-6xl">{service.title}</h1>
            <p className="mt-7 max-w-3xl text-lg font-semibold leading-9 text-white/75">{service.lead}</p>
            <p className="mt-5 max-w-3xl text-sm leading-9 text-white/45">{service.description}</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[.035] p-8 backdrop-blur-xl">
            <span dir="ltr" className="text-7xl font-extralight tracking-[-.08em] text-white/15">{service.number}</span>
            <p className="mt-5 text-xs leading-8 text-white/55">{english ? "From discovery and design to delivery and support — one connected path for your organization’s technology." : "از شناخت نیاز تا طراحی، اجرا و پشتیبانی؛ یک مسیر یکپارچه برای زیرساخت فناوری سازمان شما."}</p>
            <Link href={english ? "/en/#contact" : "/#contact"} className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-[#D4AF37]">{english ? "Request a consultation" : "درخواست مشاوره"} <span>←</span></Link>
          </div>
        </div>
      </div>
    </section>
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:py-28">
      <div><p dir="ltr" className="mb-4 text-[10px] font-bold tracking-[.3em] text-[#D4AF37]">WHAT WE DELIVER</p><h2 className="text-3xl font-bold leading-[1.7]">{english ? "What we deliver" : "خدمات این حوزه"}</h2><p className="mt-5 text-sm leading-8 text-white/45">{english ? "Every engagement is tailored to the scale, priorities and operating requirements of the organization." : "راهکارها متناسب با مقیاس، اولویت‌ها و الزامات عملیاتی هر مجموعه انتخاب و اجرا می‌شوند."}</p></div>
      <div className="grid gap-3 sm:grid-cols-2">{service.items.map((item: string,index: number)=><div key={item} className="flex min-h-28 items-start gap-4 rounded-2xl border border-white/[.09] bg-white/[.025] p-5 transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-cyan-300/[.04]"><span dir="ltr" className="pt-1 text-xs text-[#D4AF37]">0{index+1}</span><p className="text-sm font-semibold leading-8 text-white/80">{item}</p></div>)}</div>
    </section>
    <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8"><div className="rounded-[2rem] border border-[#D4AF37]/20 bg-gradient-to-l from-[#172637] to-[#101a29] p-8 sm:p-12"><p dir="ltr" className="text-[10px] font-bold tracking-[.3em] text-[#D4AF37]">THE RADMAN APPROACH</p><h2 className="mt-5 text-2xl font-bold">{english ? "The outcome we pursue" : "نتیجه‌ای که دنبال می‌کنیم"}</h2><p className="mt-4 text-sm leading-8 text-white/65">{service.outcome}</p><Link href="/#contact" className="mt-8 inline-flex rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#101820] transition hover:bg-[#efd477]">{english ? "Talk to Radman" : "شروع گفتگو با رادمان"}</Link></div></section>
    <PublicPageSections sections={service.page_sections} />
    <PublicFooter site="main" />
  </main>;
}

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={
      <main dir="rtl" className="min-h-screen bg-[#0b1220] text-[#edf2f7]">
        <SiteHeader />
        <section className="mx-auto max-w-7xl animate-pulse px-5 py-28 sm:px-8">
          <div className="mb-8 h-3 w-40 rounded bg-white/10" />
          <div className="h-14 max-w-2xl rounded-xl bg-white/[.06]" />
          <div className="mt-8 h-5 max-w-xl rounded bg-white/[.05]" />
          <div className="mt-16 grid gap-4 sm:grid-cols-2"><div className="h-32 rounded-2xl bg-white/[.04]" /><div className="h-32 rounded-2xl bg-white/[.04]" /></div>
        </section>
      </main>
    }>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
