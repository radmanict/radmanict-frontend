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
  const liveDomains = Array.isArray(payload?.data) ? payload.data : null;
  const visibleDomains: Domain[] = liveDomains ? liveDomains.map((item: any, index: number): Domain => {
    const fallback = domains.find((domain) => domain.slug === item.slug) || domains[index % domains.length];
    return { ...fallback, number: String(item.sort_order || index + 1).padStart(2, "0"), slug: item.slug, code: item.english_title || fallback.code, title: english ? (item.title_en || (({ "network-infrastructure":"Network & Infrastructure","security-surveillance":"Security & Smart Surveillance","software-web-development":"Software & Web Development","artificial-intelligence-data":"Artificial Intelligence & Data","servers-datacenter":"Servers & Data Centers","enterprise-it-consulting":"Enterprise IT Consulting","it-support-maintenance":"Managed IT Support" } as Record<string,string>)[item.slug] || item.title)) : item.title, description: english ? (item.description_en || (({ "network-infrastructure":"Design and delivery of resilient communications infrastructure, enterprise networks and secure architectures for uninterrupted information flow.","security-surveillance":"Integrated physical and digital protection — from video surveillance to access control and intelligent monitoring.","software-web-development":"Digital experiences and custom platforms designed around real business processes.","artificial-intelligence-data":"Turn data into actionable insight through analytics, intelligent automation and data-driven solutions.","servers-datacenter":"Deployment, maintenance and optimization of mission-critical services, servers and enterprise storage.","enterprise-it-consulting":"Technology decision support, from assessment and roadmaps to solution selection, delivery and ongoing support.","it-support-maintenance":"Specialist, proactive support that keeps equipment and services reliable through troubleshooting, preventive maintenance and infrastructure monitoring." } as Record<string,string>)[item.slug] || item.description)) : item.description, services: english ? (({ "network-infrastructure":["Network design","Infrastructure security","Enterprise support"],"security-surveillance":["CCTV","Access control","Monitoring"],"software-web-development":["Web design","Custom platforms","API development"],"artificial-intelligence-data":["Data analytics","AI solutions","Automation"],"servers-datacenter":["Virtualization","Storage","Service monitoring"],"enterprise-it-consulting":["IT consulting","Technology roadmap","Project management"],"it-support-maintenance":["Help desk","Preventive maintenance","Monitoring & support"] } as Record<string,string[]>)[item.slug] || fallback.services) : (item.features?.length ? item.features.slice(0, 4) : fallback.services) };
  }) : domains;
  return (
    <section id="services" aria-labelledby="business-domains-title" className="business-domains bd-section relative isolate overflow-hidden border-y border-white/[.06] bg-[#091321]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full bg-cyan-400/[.09] blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-violet-400/[.075] blur-[120px]" />
        <div className="absolute right-[18%] top-[42%] h-64 w-64 rounded-full bg-amber-300/[.025] blur-[100px]" />
        <div className="absolute inset-0 opacity-[.13]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.055) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)" }} />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="mb-14 grid gap-8 lg:mb-16 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <div className="bd-kicker mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#D4AF37]" />
              <p dir="ltr" className="text-[10px] font-bold tracking-[.34em] text-[#D4AF37]">RADMAN BUSINESS DOMAINS</p>
            </div>
            <h2 id="business-domains-title" className="bd-heading text-3xl font-bold leading-[1.65] tracking-tight text-white sm:text-4xl lg:text-[2.8rem]">
              {english ? "Our expertise," : "تخصص‌های ما،"} <span className="bd-heading-muted">{english ? "building your future." : "زیرساخت آینده شما"}</span>
            </h2>
            <p className="bd-intro mt-5 max-w-2xl text-sm leading-9 text-white/50 sm:text-[15px]">
              {english ? "Seven areas of expertise, one connected vision. We turn technology into a dependable foundation for organizational growth and transformation." : "هفت حوزه تخصصی، یک نگاه یکپارچه؛ رادمان فناوری را به راهکاری قابل اتکا برای رشد و تحول سازمان‌ها تبدیل می‌کند."}
            </p>
          </div>
          <div className="bd-count flex items-center gap-4 border-t border-white/10 pt-5 lg:border-r lg:border-t-0 lg:pr-7 lg:pt-0">
            <span dir="ltr" className="bd-count-number text-5xl font-light tracking-[-.08em] text-white/90">07</span>
            <div>
              <p className="bd-count-label text-xs font-semibold text-white/75">{english ? "Areas of expertise" : "حوزه تخصصی"}</p>
              <p dir="ltr" className="bd-count-note mt-1 text-[9px] tracking-[.2em] text-white/30">ONE CONNECTED VISION</p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-12">
          {visibleDomains.map((domain: Domain) => (
            <Link
              href={`${english ? "/en" : ""}/services/${domain.slug}`}
              key={domain.number}
              className={`domain-card bd-card group relative flex min-h-[285px] flex-col overflow-hidden rounded-[1.35rem] border border-white/[.085] bg-gradient-to-br from-white/[.045] via-white/[.02] to-transparent p-6 shadow-[0_12px_40px_rgba(0,0,0,.10)] transition duration-500 ease-out hover:-translate-y-1 ${accentStyles[domain.accent]} hover:shadow-[0_20px_55px_rgba(0,0,0,.28)] sm:p-7 ${"featured" in domain && domain.featured ? "xl:col-span-6 xl:min-h-[310px]" : domain.number === "06" || domain.number === "07" ? "xl:col-span-6" : "xl:col-span-4"}` }
            >
              <div aria-hidden="true" className="bd-card-glow pointer-events-none absolute -left-10 -top-12 h-52 w-52 rounded-full transition duration-700 group-hover:scale-125" />
              <span aria-hidden="true" className="bd-watermark pointer-events-none absolute bottom-12 left-6 select-none text-[5.5rem] font-black leading-none tracking-[-.1em]">{domain.number}</span>
              <div aria-hidden="true" className="pointer-events-none absolute -left-10 -top-12 h-44 w-44 rounded-full border border-white/[.035] transition duration-700 group-hover:scale-125 group-hover:border-[#D4AF37]/10" />
              <div aria-hidden="true" className="pointer-events-none absolute -left-5 -top-5 h-28 w-28 rounded-full border border-white/[.035] transition duration-700 group-hover:scale-125" />
              <div className="relative flex items-start justify-between">
                <div className={`bd-icon grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[.035] transition duration-500 group-hover:shadow-[0_0_34px_rgba(255,255,255,.09)] ${accentIconStyles[domain.accent]}`}>
                  <DomainIcon name={domain.icon} />
                </div>
                <div className="text-left">
                  <span dir="ltr" className="mt-2 block text-[8px] font-medium tracking-[.18em] text-white/25">{domain.code}</span>
                </div>
              </div>

              <div className="relative mt-8">
                <h3 className="bd-card-title text-xl font-bold tracking-tight text-white sm:text-[1.35rem]">{domain.title}</h3>
                <p className="bd-card-copy mt-3 max-w-2xl text-[12px] leading-8 text-white/45 sm:text-[13px]">{domain.description}</p>
              </div>

              <div className="relative mt-auto flex flex-wrap gap-2 pt-6">
                {domain.services.map((service: string) => (
                  <span key={service} className="bd-chip rounded-full border border-white/[.09] bg-white/[.025] px-3 py-1.5 text-[9px] text-white/45 transition group-hover:border-white/20 group-hover:bg-white/[.07] group-hover:text-white/75">{service}</span>
                ))}
              </div>
              <div aria-hidden="true" className="absolute bottom-0 right-7 h-[2px] w-10 bg-white/25 transition-all duration-500 group-hover:w-24 group-hover:bg-white/80" />
            </Link>
          ))}
        </div>

        <div className="bd-cta mt-9 flex flex-col gap-5 rounded-2xl border border-white/[.07] bg-white/[.018] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="bd-cta-copy text-xs leading-7 text-white/45 sm:text-sm">{english ? "A solution for every challenge — from initial consultation through delivery and ongoing support." : "برای هر چالش، یک راهکار متناسب؛ از مشاوره اولیه تا اجرا و پشتیبانی در کنار شما هستیم."}</p>
          <Link href="#contact" className="bd-cta-link inline-flex w-fit shrink-0 items-center gap-3 text-xs font-bold text-[#D4AF37] transition hover:gap-5 hover:text-[#E8CD78]">
            {english ? "Discuss your organization’s needs" : "گفتگو درباره نیاز سازمان شما"} <span aria-hidden="true" className="text-lg">←</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
