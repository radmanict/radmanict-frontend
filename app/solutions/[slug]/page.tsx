import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import PublicFooter from "@/components/public-footer";
import PublicPageSections from "@/components/public-page-sections";
import { getPublicLocale } from "@/lib/server-locale";

export const instant = false;

const pages = {
  "public-sector": { number:"01", code:"PUBLIC SECTOR", title:"شهرداری‌ها و سازمان‌های عمومی", lead:"زیرساخت فناوری قابل اتکا برای خدمات عمومی هوشمند، امن و پیوسته.", intro:"رادمان با شناخت فرایندهای سازمانی و الزامات خدمات شهری، راهکارهایی یکپارچه برای ارتباطات، نظارت تصویری، امنیت و سامانه‌های عملیاتی ارائه می‌کند.", services:["طراحی و توسعه شبکه‌های سازمانی و بین‌سازمانی","نظارت تصویری، ذخیره‌سازی و مدیریت متمرکز تصاویر","کنترل دسترسی و پایش هوشمند اماکن","پشتیبانی، نگهداری و مدیریت خدمات فناوری اطلاعات"], outcomes:["افزایش پایداری و دسترس‌پذیری خدمات","مدیریت متمرکز و دید عملیاتی بهتر","ارتقای امنیت اطلاعات و زیرساخت","کاهش اختلال و هزینه‌های نگهداری"] },
  enterprise: { number:"02", code:"BUSINESS & ENTERPRISE", title:"شرکت‌ها و کسب‌وکارها", lead:"فناوری هم‌راستا با اهداف تجاری و رشد پایدار کسب‌وکار.", intro:"از زیرساخت امن تا نرم‌افزار اختصاصی، اجزای فناوری را در خدمت بهره‌وری، چابکی عملیاتی و تجربه بهتر مشتری قرار می‌دهیم.", services:["طراحی و مدیریت زیرساخت شبکه و سرور","امنیت اطلاعات، پشتیبان‌گیری و تداوم کسب‌وکار","طراحی وب‌سایت، پرتال و سامانه‌های اختصاصی","هوشمندسازی فرایندها و تحلیل داده"], outcomes:["افزایش بهره‌وری و چابکی سازمان","یکپارچگی سامانه‌ها و جریان اطلاعات","کاهش ریسک‌های عملیاتی و امنیتی","بستر توسعه‌پذیر برای رشد آینده"] },
  "education-health": { number:"03", code:"EDUCATION & HEALTH", title:"مراکز آموزشی و درمانی", lead:"محیطی پایدار و امن برای ارائه خدمات حساس و بدون وقفه.", intro:"در مراکز آموزشی و درمانی، دسترس‌پذیری شبکه، امنیت فیزیکی و اطلاعاتی و پاسخ‌گویی سریع اهمیت حیاتی دارد. راهکارها با توجه به حساسیت محیط طراحی می‌شوند.", services:["شبکه پایدار و پوشش ارتباطی محیط","نظارت تصویری و کنترل دسترسی","زیرساخت سرور و ذخیره‌سازی امن","پشتیبانی دوره‌ای و پاسخ‌گویی به رخدادها"], outcomes:["تداوم خدمات و کاهش زمان قطعی","حفاظت از افراد، تجهیزات و اطلاعات","مدیریت دسترسی و نظارت یکپارچه","پشتیبانی قابل اندازه‌گیری و مستمر"] },
  "infrastructure-projects": { number:"04", code:"INFRASTRUCTURE PROJECTS", title:"پروژه‌های زیرساختی", lead:"از امکان‌سنجی و طراحی مهندسی تا اجرا، تحویل و نگهداری.", intro:"پروژه‌های زیرساختی نیازمند معماری روشن، هماهنگی میان رشته‌ها و کنترل کیفیت در تمام مراحل هستند. رادمان چرخه کامل پروژه را با مستندسازی و انتقال دانش همراهی می‌کند.", services:["بازدید، امکان‌سنجی و تحلیل وضع موجود","طراحی معماری و تهیه اسناد فنی","تأمین، نصب، راه‌اندازی و یکپارچه‌سازی","آزمون، مستندسازی، آموزش و نگهداری"], outcomes:["کاهش ریسک اجرا و دوباره‌کاری","شفافیت محدوده، زمان و تحویل‌دادنی‌ها","استانداردسازی و مستندسازی فنی","قابلیت توسعه و نگهداری بلندمدت"] }
} as const;

export function generateStaticParams() { return Object.keys(pages).map((slug) => ({ slug })); }

const englishSolutionCopy: Record<string,{title:string;lead:string;intro:string;services:string[];outcomes:string[]}> = {
  "public-sector":{title:"Municipalities & Public Sector",lead:"Technology that strengthens public services and urban operations.",intro:"Secure communications, integrated surveillance and purpose-built digital platforms help public organizations deliver dependable services and coordinate complex operations.",services:["Secure network and communications infrastructure","Integrated video surveillance and monitoring","Public-service portals and workflow platforms","Managed support and operational continuity"],outcomes:["More reliable public services","Better operational visibility","Stronger security and continuity"]},
  "enterprise":{title:"Businesses & Enterprises",lead:"Technology built to make business operations more agile, secure and scalable.",intro:"From infrastructure and cybersecurity to custom software, Radman connects technology decisions with business priorities and measurable operational outcomes.",services:["Enterprise IT infrastructure","Information security and access control","Custom software and digital platforms","Managed support and technology consulting"],outcomes:["Operational agility","Stronger information security","Scalable digital capabilities"]},
  "education-health":{title:"Education & Healthcare",lead:"Resilient technology for environments where every service matters.",intro:"We design dependable network, access-control and surveillance solutions for education and healthcare environments where availability, privacy and continuity are essential.",services:["Reliable network infrastructure","Access control and identity management","Video surveillance and monitoring","Maintenance and responsive support"],outcomes:["Improved service availability","Safer environments","More dependable operations"]},
  "infrastructure-projects":{title:"Infrastructure Projects",lead:"Engineering partnership throughout the full project lifecycle.",intro:"From feasibility and architecture to procurement, implementation, integration and maintenance, Radman supports infrastructure projects with clear engineering practices and accountable delivery.",services:["Feasibility studies and solution architecture","Equipment sourcing and implementation","Systems integration and commissioning","Documentation and long-term maintenance"],outcomes:["Lower delivery risk","Clearer project handover","Scalable infrastructure"]}
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const fallback = pages[slug as keyof typeof pages];
  const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  const payload = await fetch(apiUrl + "/api/v1/solutions", { cache: "no-store" }).then((response) => response.ok ? response.json() : null).catch(() => null);
  const live = Array.isArray(payload?.data) ? payload.data.find((entry: { slug: string }) => entry.slug === slug) : null;

  if (Array.isArray(payload?.data) && !live) {
    return { title: "صفحه پیدا نشد | Radman ICT", robots: { index: false, follow: false } };
  }

  return {
    title: live?.seo_title || (fallback ? fallback.title + " | Radman ICT" : "راهکارهای سازمانی | Radman ICT"),
    description: live?.seo_description || live?.description || fallback?.intro || "راهکارهای سازمانی رادمان",
  };
}

async function SolutionDetailContent({ params }: { params: Promise<{slug:string}> }) {
  const {slug}=await params;
  const english=(await getPublicLocale())==="en";
  const localeHref=(href:string)=>(english?"/en":"/fa")+(href==="/"?"":href);
  const fallback=pages[slug as keyof typeof pages];
  const apiUrl=(process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  const payload=await fetch(apiUrl+"/api/v1/solutions?locale="+(english?"en":"fa"),{cache:"no-store"}).then(r=>r.ok?r.json():null).catch(()=>null);
  const live=Array.isArray(payload?.data)?payload.data.find((entry:{slug:string})=>entry.slug===slug):null;
  if(Array.isArray(payload?.data) && !live) notFound();
  const baseItem = fallback
    ? {
        ...fallback,
        ...(live ? {
          number: String(live.sort_order || fallback.number).padStart(2, "0"),
          code: live.english_title || fallback.code,
          title: live.title || fallback.title,
          lead: live.lead || fallback.lead,
          intro: live.description || fallback.intro,
          services: Array.isArray(live.services) && live.services.length ? live.services : fallback.services,
          outcomes: Array.isArray(live.outcomes) && live.outcomes.length ? live.outcomes : fallback.outcomes,
        } : {}),
      }
    : live
      ? {
          number: String(live.sort_order || "01").padStart(2, "0"),
          code: live.english_title || "ENTERPRISE SOLUTION",
          title: live.title || "",
          lead: live.lead || "",
          intro: live.description || "",
          services: Array.isArray(live.services) ? live.services : [],
          outcomes: Array.isArray(live.outcomes) ? live.outcomes : [],
        }
      : undefined;
  const item=english&&baseItem?{...baseItem,...(englishSolutionCopy[slug]||{})}:baseItem;
  if(!item) return <main dir={english?"ltr":"rtl"} className="min-h-screen bg-[#0b1220] text-white"><SiteHeader/><div className="mx-auto max-w-4xl px-6 py-28 text-center"><h1 className="text-3xl font-bold">{english?"Page not found":"صفحه موردنظر پیدا نشد"}</h1><Link href={localeHref("/solutions")} className="mt-8 inline-block text-cyan-300">{english?"Back to enterprise solutions":"بازگشت به راهکارهای سازمانی"}</Link></div></main>;
  return <main dir={english?"ltr":"rtl"} className="min-h-screen bg-[#0b1220] text-slate-100"><SiteHeader/>
    <section className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 lg:px-10 lg:pt-24">
      <Link href="/solutions" className="text-xs text-cyan-300 transition-colors duration-500 hover:text-amber-300">{english?"All enterprise solutions →":"← همه راهکارهای سازمانی"}</Link>
      <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
        <div><p dir="ltr" className="text-[10px] font-bold tracking-[.28em] text-cyan-300">{item.code} / RADMAN ICT</p><h1 className="mt-6 text-3xl font-black leading-[1.6] sm:text-4xl lg:text-5xl">{item.title}</h1><p className="mt-6 text-lg font-semibold leading-9 text-cyan-100/85">{item.lead}</p><p className="mt-5 text-sm leading-9 text-slate-400">{item.intro}</p><Link href={english?"/en/#contact":"/#contact"} className="mt-8 inline-flex rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-bold text-slate-950 transition-all duration-500 hover:-translate-y-1 hover:bg-[#e6c96d]">{english?"Request an expert consultation ↖":"درخواست مشاوره تخصصی ↖"}</Link></div>
        <div className="relative overflow-hidden rounded-[30px] border border-cyan-300/15 bg-gradient-to-br from-[#18344a] to-[#101d2b] p-8 sm:p-10"><div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-cyan-200/10"/><span className="text-6xl font-black text-cyan-100/15">{item.number}</span><div className="mt-10 grid grid-cols-2 gap-3">{item.outcomes.map((v: string,i: number)=><div key={v} className="rounded-2xl border border-white/10 bg-white/[.04] p-4"><span className="text-[10px] text-amber-300">0{i+1}</span><p className="mt-3 text-xs leading-7 text-slate-200">{v}</p></div>)}</div></div>
      </div>
    </section>
    <section className="border-y border-white/[.07] bg-white/[.02] py-20"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><p dir="ltr" className="text-[10px] font-bold tracking-[.25em] text-cyan-300">SCOPE OF SOLUTIONS</p><h2 className="mt-4 text-2xl font-black sm:text-3xl">{english?"Solution scope & capabilities":"دامنه خدمات و تخصص‌ها"}</h2><div className="mt-10 grid gap-3 sm:grid-cols-2">{item.services.map((v: string,i: number)=><div key={v} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#111f30] p-5"><span className="text-xs text-amber-300">0{i+1}</span><p className="text-sm leading-7 text-slate-200">{v}</p></div>)}</div></div></section>
    <PublicPageSections sections={live?.page_sections || []} />
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10"><Link href="/solutions" className="text-sm font-semibold text-cyan-300 transition-colors duration-500 hover:text-amber-300">{english?"Back to enterprise solutions ←":"بازگشت به راهکارهای سازمانی ←"}</Link></div>
    <PublicFooter site="main" />
  </main>;
}

export default function SolutionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={
      <main dir="rtl" className="min-h-screen bg-[#0b1220] text-slate-100">
        <SiteHeader />
        <section className="mx-auto max-w-7xl animate-pulse px-5 py-28 sm:px-8">
          <div className="mb-10 h-3 w-44 rounded bg-white/10" />
          <div className="h-14 max-w-2xl rounded-xl bg-white/[.06]" />
          <div className="mt-8 h-5 max-w-xl rounded bg-white/[.05]" />
          <div className="mt-16 grid gap-5 lg:grid-cols-2"><div className="h-56 rounded-3xl bg-white/[.04]" /><div className="h-56 rounded-3xl bg-white/[.04]" /></div>
        </section>
      </main>
    }>
      <SolutionDetailContent params={params} />
    </Suspense>
  );
}
