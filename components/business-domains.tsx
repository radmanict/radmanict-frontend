import Link from "next/link";
import { getPublicLocale } from "@/lib/server-locale";

type Domain = { number: string; slug: string; code: string; title: string; description: string; services: string[]; icon: "network" | "shield" | "code" | "data" | "server" | "compass" | "support"; accent: "cyan" | "emerald" | "violet" | "blue" | "amber" | "rose"; featured?: boolean };

const domains: Domain[] = [
  {
    number: "01",
    slug: "network-infrastructure",
    code: "INFRASTRUCTURE",
    title: "شبکه و زیرساخت",
    description: "طراحی و پیاده‌سازی زیرساخت‌های ارتباطی پایدار، شبکه‌های سازمانی و معماری امن برای جریان بی‌وقفه اطلاعات.",
    services: ["طراحی شبکه", "امنیت زیرساخت", "پشتیبانی سازمانی"],
    icon: "network",
    accent: "cyan",
    featured: true,
  },
  {
    number: "02",
    slug: "security-surveillance",
    code: "CYBER SECURITY",
    title: "امنیت و نظارت هوشمند",
    description: "راهکارهای یکپارچه حفاظت فیزیکی و دیجیتال؛ از دوربین‌های نظارتی تا کنترل دسترسی و پایش هوشمند.",
    services: ["CCTV", "کنترل تردد", "مانیتورینگ"],
    icon: "shield",
    accent: "emerald",
    featured: true,
  },
  {
    number: "03",
    slug: "software-web-development",
    code: "SOFTWARE & WEB",
    title: "توسعه نرم‌افزار و وب",
    description: "طراحی تجربه‌های دیجیتال و توسعه سامانه‌های اختصاصی متناسب با فرایندهای واقعی کسب‌وکار.",
    services: ["طراحی وب‌سایت", "سامانه اختصاصی", "توسعه API"],
    icon: "code",
    accent: "violet",
  },
  {
    number: "04",
    slug: "artificial-intelligence-data",
    code: "AI & DATA",
    title: "هوش مصنوعی و داده",
    description: "تبدیل داده به بینش کاربردی با تحلیل هوشمند، اتوماسیون و راهکارهای داده‌محور.",
    services: ["تحلیل داده", "هوش مصنوعی", "اتوماسیون"],
    icon: "data",
    accent: "blue",
  },
  {
    number: "05",
    slug: "servers-datacenter",
    code: "SERVERS & CLOUD",
    title: "سرور و دیتاسنتر",
    description: "استقرار، نگهداری و بهینه‌سازی سرویس‌های حیاتی، سرورها و بسترهای ذخیره‌سازی سازمانی.",
    services: ["مجازی‌سازی", "ذخیره‌سازی", "پایش سرویس"],
    icon: "server",
    accent: "amber",
  },
  {
    number: "06",
    slug: "enterprise-it-consulting",
    code: "ENTERPRISE IT",
    title: "مشاوره و راهکار سازمانی",
    description: "همراهی در تصمیم‌های فناوری؛ از ارزیابی و نقشه راه تا انتخاب، استقرار و پشتیبانی راهکارها.",
    services: ["مشاوره IT", "نقشه راه فناوری", "مدیریت پروژه"],
    icon: "compass",
    accent: "violet",
  },
  {
    number: "07",
    slug: "it-support-maintenance",
    code: "MANAGED IT SUPPORT",
    title: "پشتیبانی و نگهداری فناوری اطلاعات",
    description: "پشتیبانی تخصصی و مستمر برای حفظ پایداری تجهیزات و سرویس‌ها؛ از پاسخ‌گویی و عیب‌یابی تا نگهداری پیشگیرانه و پایش زیرساخت.",
    services: ["Help Desk", "نگهداری پیشگیرانه", "پایش و پشتیبانی"],
    icon: "support",
    accent: "rose",
  },
] as const;

const accentStyles = {
  cyan: "hover:border-cyan-400/40 hover:bg-cyan-400/[.045] group-hover:text-cyan-200",
  emerald: "hover:border-emerald-400/40 hover:bg-emerald-400/[.045] group-hover:text-emerald-200",
  violet: "hover:border-violet-400/40 hover:bg-violet-400/[.045] group-hover:text-violet-200",
  blue: "hover:border-blue-400/40 hover:bg-blue-400/[.045] group-hover:text-blue-200",
  amber: "hover:border-amber-300/40 hover:bg-amber-300/[.045] group-hover:text-amber-100",
  rose: "hover:border-rose-400/40 hover:bg-rose-400/[.045] group-hover:text-rose-200",
} as const;

const accentIconStyles = {
  cyan: "text-[#62DCEB] group-hover:text-[#8BEAF4]",
  emerald: "text-[#62DCEB] group-hover:text-[#8BEAF4]",
  violet: "text-[#62DCEB] group-hover:text-[#8BEAF4]",
  blue: "text-[#62DCEB] group-hover:text-[#8BEAF4]",
  amber: "text-[#62DCEB] group-hover:text-[#8BEAF4]",
  rose: "text-[#62DCEB] group-hover:text-[#8BEAF4]",
} as const;

function DomainIcon({ name }: { name: (typeof domains)[number]["icon"] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.45,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-8 w-8">
      {name === "network" && <g {...common}><rect x="18" y="4" width="12" height="10" rx="2" /><rect x="4" y="34" width="12" height="10" rx="2" /><rect x="32" y="34" width="12" height="10" rx="2" /><path d="M24 14v9M10 34v-7h28v7M24 23H10M24 23h14" /><circle cx="24" cy="23" r="3" /></g>}
      {name === "shield" && <g {...common}><path d="M24 4 39 10v11c0 10-6.5 17-15 23C15.5 38 9 31 9 21V10L24 4Z" /><path d="m17 24 5 5 10-11" /><path d="M24 4v8" opacity=".45" /></g>}
      {name === "code" && <g {...common}><path d="m17 14-11 10 11 10M31 14l11 10-11 10M28 9l-8 30" /></g>}
      {name === "data" && <g {...common}><path d="M7 38V10M7 38h35" /><path d="m12 31 8-9 7 4 12-15" /><circle cx="20" cy="22" r="2" /><circle cx="27" cy="26" r="2" /><circle cx="39" cy="11" r="2" /></g>}
      {name === "server" && <g {...common}><rect x="7" y="6" width="34" height="11" rx="2.5" /><rect x="7" y="21" width="34" height="11" rx="2.5" /><rect x="7" y="36" width="34" height="7" rx="2" /><path d="M13 11.5h.1M13 26.5h.1M13 39.5h.1M19 11.5h15M19 26.5h15" strokeWidth="2.4" /></g>}
      {name === "compass" && <g {...common}><circle cx="24" cy="24" r="18" /><path d="m30 18-4 10-10 4 4-10 10-4Z" /><circle cx="24" cy="24" r="2" /></g>}
      {name === "support" && <g {...common}><path d="M8 25v-3a16 16 0 0 1 32 0v3" /><rect x="6" y="23" width="8" height="13" rx="3" /><rect x="34" y="23" width="8" height="13" rx="3" /><path d="M38 36c-2 4-6 6-12 6h-3M23 42h-3" /></g>}
    </svg>
  );
}

export default async function BusinessDomains() {
  const english = (await getPublicLocale()) === "en";
  const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  const payload = await fetch(apiUrl + "/api/v1/services?locale=" + (english ? "en" : "fa"), { cache: "no-store" }).then((r) => r.ok ? r.json() : null).catch(() => null);
  const liveDomains = Array.isArray(payload?.data) && payload.data.length > 0 ? payload.data : null;
  const visibleDomains: Domain[] = liveDomains ? liveDomains.map((item: any, index: number): Domain => {
    const fallback = domains.find((domain) => domain.slug === item.slug) || domains[index % domains.length];
    return { ...fallback, number: String(item.sort_order || index + 1).padStart(2, "0"), slug: item.slug, code: item.english_title || fallback.code, title: english ? (item.title_en || (({ "network-infrastructure":"Network & Infrastructure","security-surveillance":"Security & Smart Surveillance","software-web-development":"Software & Web Development","artificial-intelligence-data":"Artificial Intelligence & Data","servers-datacenter":"Servers & Data Centers","enterprise-it-consulting":"Enterprise IT Consulting","it-support-maintenance":"Managed IT Support" } as Record<string,string>)[item.slug] || item.title)) : item.title, description: english ? (item.description_en || (({ "network-infrastructure":"Design and delivery of resilient communications infrastructure, enterprise networks and secure architectures for uninterrupted information flow.","security-surveillance":"Integrated physical and digital protection — from video surveillance to access control and intelligent monitoring.","software-web-development":"Digital experiences and custom platforms designed around real business processes.","artificial-intelligence-data":"Turn data into actionable insight through analytics, intelligent automation and data-driven solutions.","servers-datacenter":"Deployment, maintenance and optimization of mission-critical services, servers and enterprise storage.","enterprise-it-consulting":"Technology decision support, from assessment and roadmaps to solution selection, delivery and ongoing support.","it-support-maintenance":"Specialist, proactive support that keeps equipment and services reliable through troubleshooting, preventive maintenance and infrastructure monitoring." } as Record<string,string>)[item.slug] || item.description)) : item.description, services: english ? (({ "network-infrastructure":["Network design","Infrastructure security","Enterprise support"],"security-surveillance":["CCTV","Access control","Monitoring"],"software-web-development":["Web design","Custom platforms","API development"],"artificial-intelligence-data":["Data analytics","AI solutions","Automation"],"servers-datacenter":["Virtualization","Storage","Service monitoring"],"enterprise-it-consulting":["IT consulting","Technology roadmap","Project management"],"it-support-maintenance":["Help desk","Preventive maintenance","Monitoring & support"] } as Record<string,string[]>)[item.slug] || fallback.services) : (item.features?.length ? item.features.slice(0, 4) : fallback.services) };
  }) : domains;
  const featured = visibleDomains[0];
  const supporting = visibleDomains.slice(1);
  return (
    <section id="services" dir={english ? "ltr" : "rtl"} aria-labelledby="business-domains-title" className="business-domains relative isolate overflow-hidden border-y border-[#cbd5df]/15 bg-[#0b1725] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-48 -top-40 h-[42rem] w-[42rem] rounded-full bg-cyan-400/[.09] blur-[140px]" />
        <div className="absolute -left-48 bottom-0 h-[34rem] w-[34rem] rounded-full bg-indigo-500/[.08] blur-[130px]" />
        <div className="absolute inset-0 opacity-[.12]" style={{backgroundImage:"linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px)",backgroundSize:"76px 76px",maskImage:"linear-gradient(to bottom,transparent,#000 18%,#000 82%,transparent)"}} />
      </div>
      <div className="mx-auto max-w-[1380px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
          <div className="max-w-4xl">
            <div className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[.34em] text-[#D4AF37]"><span className="h-px w-10 bg-current" /><span dir="ltr">RADMAN / CAPABILITIES</span></div>
            <h2 id="business-domains-title" className="max-w-4xl text-4xl font-black leading-[1.55] tracking-tight sm:text-5xl lg:text-[4.15rem]">
              {english ? <>Technology, <span className="bg-gradient-to-r from-cyan-300 via-[#D4AF37] to-cyan-100 bg-clip-text text-transparent">engineered around you.</span></> : <>فناوری، <span className="bg-gradient-to-l from-cyan-300 via-[#D4AF37] to-cyan-100 bg-clip-text text-transparent">متناسب با مأموریت شما.</span></>}
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-[2.25] text-slate-300/65 sm:text-base">{english ? "Seven connected disciplines. One accountable partner to design, deliver and sustain the technology your organization depends on." : "هفت حوزه تخصصی در کنار یکدیگر؛ یک همراه مسئولیت‌پذیر برای طراحی، اجرا و پایداری فناوری‌ای که سازمان شما به آن متکی است."}</p>
          </div>
          <div className="flex items-center gap-5 border-t border-white/15 pt-5 lg:border-r lg:border-t-0 lg:pr-8 lg:pt-0">
            <span dir="ltr" className="text-6xl font-extralight leading-none tracking-[-.09em] text-white">07</span>
            <div><p className="text-xs font-bold text-white/80">{english ? "Areas of expertise" : "حوزه تخصصی"}</p><p dir="ltr" className="mt-2 text-[9px] tracking-[.24em] text-cyan-200/50">ONE CONNECTED VISION</p></div>
          </div>
        </div>

        <div className="grid items-stretch gap-12 lg:grid-cols-[1.02fr_.98fr] lg:gap-20">
          <div className="relative flex min-h-[440px] flex-col justify-between overflow-hidden border-y border-white/15 py-9 sm:py-12">
            <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-20 h-[27rem] w-[27rem] rounded-full border border-cyan-200/10 shadow-[0_0_0_34px_rgba(0,212,255,.025),0_0_0_84px_rgba(64,85,223,.025)]" />
            <div className="relative flex items-center justify-between gap-4">
              <span dir="ltr" className="text-[10px] font-semibold tracking-[.25em] text-cyan-200/65">01 / FEATURED DISCIPLINE</span>
              <span className="grid h-12 w-12 place-items-center rounded-full border border-cyan-200/25 bg-cyan-200/[.06] text-cyan-100"><DomainIcon name={featured.icon} /></span>
            </div>
            <div className="relative mt-20">
              <p dir="ltr" className="mb-4 text-[9px] font-semibold tracking-[.25em] text-[#D4AF37]">{featured.code}</p>
              <h3 className="max-w-xl text-3xl font-black leading-[1.7] sm:text-4xl lg:text-[2.8rem]">{featured.title}</h3>
              <p className="mt-5 max-w-xl text-sm leading-[2.25] text-slate-300/65">{featured.description}</p>
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[10px] text-cyan-100/65">{featured.services.map((service)=><span key={service} className="inline-flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-[#D4AF37]" />{service}</span>)}</div>
            </div>
            <Link href={`${english ? "/en" : ""}/services/${featured.slug}`} className="group relative mt-10 inline-flex w-fit items-center gap-5 border-b border-cyan-200/35 pb-3 text-xs font-bold text-cyan-100 transition hover:border-[#D4AF37] hover:text-[#D4AF37]">
              {english ? "Explore this capability" : "آشنایی با این تخصص"} <span className="text-lg transition-transform group-hover:-translate-x-1">←</span>
            </Link>
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 -translate-y-1/4 text-[12rem] font-black leading-none tracking-[-.12em] text-white/[.025]" dir="ltr">01</span>
          </div>

          <div className="flex flex-col">
            <div className="mb-3 flex items-center justify-between text-[9px] font-semibold tracking-[.22em] text-white/35"><span>{english ? "THE FULL SPECTRUM" : "طیف کامل توانمندی‌ها"}</span><span dir="ltr">02 — 07</span></div>
            {supporting.map((domain,index)=>(
              <Link href={`${english ? "/en" : ""}/services/${domain.slug}`} key={domain.slug} className="group relative grid grid-cols-[3.5rem_minmax(0,1fr)_2.5rem] items-start gap-4 border-t border-white/10 py-6 transition-colors hover:border-cyan-200/35 sm:grid-cols-[4.5rem_minmax(0,1fr)_2.75rem] sm:py-7">
                <span dir="ltr" className="pt-1 text-2xl font-extralight tracking-[-.08em] text-white/25 transition-colors group-hover:text-[#D4AF37]">{domain.number}</span>
                <span className="min-w-0">
                  <span dir="ltr" className="block text-[8px] font-semibold tracking-[.2em] text-cyan-100/45">{domain.code}</span>
                  <span className="mt-2 block text-base font-bold leading-7 text-white/90 transition-colors group-hover:text-cyan-100 sm:text-lg">{domain.title}</span>
                  <span className="mt-2 block max-w-xl text-xs leading-7 text-slate-400/75">{domain.description}</span>
                  <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[9px] text-white/35">{domain.services.map(service=><span key={service}>{service}</span>)}</span>
                </span>
                <span className="mt-1 grid h-9 w-9 place-items-center rounded-full border border-white/10 text-sm text-white/40 transition duration-500 group-hover:-translate-x-1 group-hover:border-cyan-200/35 group-hover:text-cyan-100">↗</span>
              </Link>
            ))}
            <div className="mt-auto border-t border-white/10 pt-6">
              <Link href={english ? "/en/services" : "/services"} className="inline-flex items-center gap-3 text-xs font-bold text-[#D4AF37] transition hover:gap-5">{english ? "View all services" : "مشاهده همه خدمات رادمان"} <span>←</span></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
