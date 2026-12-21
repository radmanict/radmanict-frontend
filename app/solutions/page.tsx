import { Suspense } from "react";
import SiteHeader from "@/components/site-header";
import Link from "next/link";
import PublicFooter from "@/components/public-footer";
import { getPublicLocale } from "@/lib/server-locale";

const sectors = [
  { n: "01", slug: "public-sector", code: "PUBLIC SECTOR", title: "شهرداری‌ها و سازمان‌های عمومی", desc: "زیرساخت ارتباطی امن، نظارت تصویری یکپارچه و سامانه‌های فناوری متناسب با فرایندهای خدمات شهری و سازمانی.", tags: ["شبکه و ارتباطات", "نظارت هوشمند", "پشتیبانی مستمر"], mark: "◈" },
  { n: "02", slug: "enterprise", code: "ENTERPRISE", title: "شرکت‌ها و کسب‌وکارها", desc: "فناوری را به مزیت عملیاتی تبدیل می‌کنیم؛ از شبکه و امنیت اطلاعات تا توسعه نرم‌افزارهای اختصاصی و بسترهای دیجیتال.", tags: ["زیرساخت IT", "امنیت اطلاعات", "تحول دیجیتال"], mark: "⌘" },
  { n: "03", slug: "education-health", code: "EDUCATION & HEALTH", title: "مراکز آموزشی و درمانی", desc: "راهکارهای پایدار و قابل اتکا برای محیط‌هایی که دسترس‌پذیری، امنیت و تداوم خدمت در آن‌ها اهمیت حیاتی دارد.", tags: ["شبکه پایدار", "کنترل دسترسی", "نظارت تصویری"], mark: "＋" },
  { n: "04", slug: "infrastructure-projects", code: "INFRASTRUCTURE", title: "پروژه‌های زیرساختی", desc: "از امکان‌سنجی و معماری تا تأمین، اجرا، مستندسازی و نگهداری؛ همراهی فنی در تمام چرخه عمر پروژه.", tags: ["طراحی معماری", "اجرا و یکپارچه‌سازی", "نگهداری"], mark: "⌁" },
];
const stages = [
  ["01", "شناخت و کشف", "گفت‌وگو با ذی‌نفعان، بازدید و شناخت دقیق اهداف و محدودیت‌ها."],
  ["02", "تحلیل و طراحی", "ارزیابی وضع موجود و تدوین معماری و نقشه راه متناسب با نیاز."],
  ["03", "اجرا و یکپارچه‌سازی", "پیاده‌سازی مرحله‌ای، کنترل کیفیت و هماهنگی اجزای راهکار."],
  ["04", "تحویل و پشتیبانی", "مستندسازی، انتقال دانش و پشتیبانی برای تداوم عملکرد."],
];
const englishStages = [["01","Discovery","Stakeholder conversations and a clear understanding of goals, context and constraints."],["02","Analysis & Design","Assess the current environment and define an architecture and roadmap that fit the need."],["03","Delivery & Integration","Implement in phases, validate quality and coordinate every part of the solution."],["04","Handover & Support","Document the outcome, transfer knowledge and support long-term operations."]];

async function SolutionsContent() {
  const english = (await getPublicLocale()) === "en";
  const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  const apiSolutions = await fetch(apiUrl + "/api/v1/solutions", { cache: "no-store" }).then((r) => r.ok ? r.json() : null).catch(() => null);
  const liveSectors = Array.isArray(apiSolutions?.data) ? apiSolutions.data : null;
  const englishSectorCopy: Record<string, {title:string;desc:string;tags:string[]}> = {
    "public-sector":{title:"Municipalities & Public Sector",desc:"Secure communications, integrated video surveillance and technology platforms tailored to municipal and public-service operations.",tags:["Networking","Smart surveillance","Ongoing support"]},
    "enterprise":{title:"Businesses & Enterprises",desc:"Turn technology into an operational advantage — from networking and information security to custom software and digital platforms.",tags:["IT infrastructure","Information security","Digital transformation"]},
    "education-health":{title:"Education & Healthcare",desc:"Resilient, dependable solutions for environments where availability, security and continuity of service are essential.",tags:["Reliable networks","Access control","Video surveillance"]},
    "infrastructure-projects":{title:"Infrastructure Projects",desc:"Technical partnership across the full project lifecycle, from feasibility and architecture to delivery, documentation and maintenance.",tags:["Solution architecture","Delivery & integration","Maintenance"]}
  };
  const visibleSectors = liveSectors ? liveSectors.map((item: any, index: number) => ({ n: String(item.sort_order || index + 1).padStart(2, "0"), slug: item.slug, code: item.english_title || "ENTERPRISE", title: english ? (item.title_en || englishSectorCopy[item.slug]?.title || item.title) : item.title, desc: english ? (item.description_en || englishSectorCopy[item.slug]?.desc || item.description) : item.description, tags: english ? (englishSectorCopy[item.slug]?.tags || item.services || []) : (item.services || []), mark: item.icon || "◈" })) : (english ? sectors.map((item:any)=>({...item,...(englishSectorCopy[item.slug] || {})})) : sectors);
  return (
    <main dir={english ? "ltr" : "rtl"} className="solutions-page min-h-screen overflow-hidden bg-[#091321] text-[#EAF0F6]">
      <SiteHeader />
      <section className="solutions-hero relative mx-auto max-w-[1320px] px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:px-12 lg:pb-28">
        <div className="solutions-glow pointer-events-none absolute -left-24 top-8 h-[420px] w-[420px] rounded-full blur-[110px]" />
        <div className="relative grid items-center gap-14 lg:grid-cols-[1.08fr_.92fr] lg:gap-20">
          <div>
            <div className="mb-7 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[.28em] text-[#69D5E7]" dir="ltr">
              <span className="h-px w-9 bg-[#69D5E7]" /> RADMAN / ENTERPRISE SOLUTIONS
            </div>
            <h1 className="max-w-3xl text-[2.55rem] font-black leading-[1.55] tracking-tight sm:text-5xl lg:text-[4.15rem]">
              {english ? "Technology creates value when it" : "فناوری، وقتی ارزشمند است که"}
              <span className="solutions-accent block">{english ? "solves a real problem." : "مسئله‌ای واقعی را حل کند."}</span>
            </h1>
            <p className="solutions-muted mt-7 max-w-2xl text-sm leading-9 sm:text-base sm:leading-10">
              {english ? "Radman’s enterprise solutions combine business understanding, infrastructure engineering and disciplined delivery;" : "راهکارهای سازمانی رادمان، ترکیبی از شناخت کسب‌وکار، مهندسی زیرساخت و اجرای دقیق است؛"}
              {english ? "for organizations that need dependable, secure and scalable technology." : "برای سازمان‌هایی که به فناوری قابل اتکا، امن و توسعه‌پذیر نیاز دارند."}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="/#contact" className="solutions-primary inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-bold transition hover:-translate-y-1">
                {english ? "Request a consultation" : "درخواست مشاوره"} <span aria-hidden="true">↖</span>
              </a>
              <a href="#sectors" className="solutions-secondary inline-flex items-center gap-2 rounded-full px-5 py-4 text-sm transition hover:gap-3">
                {english ? "Explore sectors" : "بررسی حوزه‌ها"} <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="mt-14 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div><strong className="block text-2xl font-black text-[#D8BD70]">360°</strong><span className="solutions-muted mt-2 block text-[11px]">{english ? "Integrated vision" : "نگاه یکپارچه"}</span></div>
              <div><strong className="block text-2xl font-black text-[#D8BD70]">E2E</strong><span className="solutions-muted mt-2 block text-[11px]">{english ? "Design to support" : "از طراحی تا پشتیبانی"}</span></div>
              <div><strong className="block text-2xl font-black text-[#D8BD70]">IT</strong><span className="solutions-muted mt-2 block text-[11px]">{english ? "Technology engineering" : "مهندسی فناوری"}</span></div>
            </div>
          </div>
          <div className="solutions-blueprint relative mx-auto aspect-square w-full max-w-[510px]">
            <div className="solutions-blueprint-ring absolute inset-[5%] rounded-full border border-dashed border-[#53C8DC]/25" />
            <div className="solutions-blueprint-ring solutions-ring-two absolute inset-[17%] rounded-full border border-[#D8BD70]/25" />
            <div className="absolute inset-[29%] rounded-full border border-[#53C8DC]/20 bg-[#53C8DC]/[.035] shadow-[0_0_100px_rgba(47,184,207,.12)]" />
            <div className="solutions-core absolute inset-[36%] grid place-items-center rounded-full border border-[#75D9E7]/30 bg-gradient-to-br from-[#17364B] to-[#0B1B2B] shadow-[0_25px_90px_rgba(0,0,0,.35)]">
              <div className="text-center"><span className="block text-4xl font-black tracking-[.16em] text-white">R</span><span className="mt-2 block text-[8px] tracking-[.32em] text-[#79D9E8]" dir="ltr">RADMAN ICT</span></div>
            </div>
            <div className="solutions-node absolute right-[8%] top-[17%]"><span>01</span><b>INFRASTRUCTURE</b></div>
            <div className="solutions-node absolute bottom-[16%] right-[4%]"><span>02</span><b>SECURITY</b></div>
            <div className="solutions-node absolute bottom-[13%] left-[5%]"><span>03</span><b>SOFTWARE</b></div>
            <div className="solutions-node absolute left-[7%] top-[18%]"><span>04</span><b>SUPPORT</b></div>
            <span className="absolute left-1/2 top-[1%] h-2 w-2 rounded-full bg-[#D8BD70] shadow-[0_0_18px_#D8BD70]" />
            <span className="absolute bottom-[2%] left-1/2 h-1.5 w-1.5 rounded-full bg-[#53C8DC] shadow-[0_0_16px_#53C8DC]" />
          </div>
        </div>
      </section>

      <section id="sectors" className="solutions-sector-section border-y border-white/[.07] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><p className="solutions-kicker text-[10px] font-bold tracking-[.28em]" dir="ltr">WHO WE WORK WITH</p><h2 className="mt-4 text-3xl font-black sm:text-4xl">{english ? "A solution for" : "برای هر سازمان،"} <span className="solutions-accent">{english ? "every organization" : "راهکار متناسب"}</span></h2></div>
            <p className="solutions-muted max-w-lg text-sm leading-8">{english ? "There is no one-size-fits-all approach. Every solution starts with an organization’s real challenges and priorities." : "نسخه یکسانی برای همه وجود ندارد. راهکار از مسئله و اولویت‌های واقعی هر مجموعه آغاز می‌شود."}</p>
          </div>
          {visibleSectors.length > 0 && (() => {
            const featured = visibleSectors[0];
            return <div className="solutions-sector-composition">
              <Link href={"/solutions/" + featured.slug} className="solutions-sector-feature group relative grid overflow-hidden p-7 transition sm:p-10 lg:grid-cols-[.72fr_1.28fr] lg:items-center lg:gap-12">
                <div className="solutions-sector-feature-visual relative flex min-h-[230px] items-center justify-center overflow-hidden rounded-[24px]">
                  <span className="solutions-sector-feature-orbit" aria-hidden="true" />
                  <span className="relative text-[8rem] font-extralight leading-none tracking-[-.1em]" dir="ltr">{featured.n}</span>
                  <span className="solutions-sector-feature-mark absolute bottom-5 right-5 text-4xl">{featured.mark}</span>
                  <span className="solutions-sector-feature-code absolute bottom-6 left-6 text-[9px] font-bold tracking-[.2em]" dir="ltr">{featured.code}</span>
                </div>
                <div className="relative">
                  <div className="flex items-center gap-3"><span className="solutions-kicker text-[9px] font-bold tracking-[.24em]" dir="ltr">01 / {english ? "FLAGSHIP SECTOR" : "حوزه راهبردی"}</span><span className="solutions-sector-feature-rule h-px w-12" /></div>
                  <h3 className="mt-5 text-2xl font-black leading-[1.55] sm:text-3xl">{featured.title}</h3>
                  <p className="solutions-muted mt-4 max-w-2xl text-sm leading-8">{featured.description || featured.desc}</p>
                  <div className="mt-7 flex flex-wrap gap-2">{featured.tags.map((tag: string) => <span key={tag} className="solutions-tag rounded-full px-3 py-1.5 text-[10px]">{tag}</span>)}</div>
                  <span className="solutions-sector-feature-link mt-8 inline-flex items-center gap-3 text-xs font-bold">{english ? "Explore this solution" : "مشاهده راهکار و معماری پیشنهادی"} <span className="text-lg transition-transform group-hover:-translate-x-1">↖</span></span>
                </div>
              </Link>
              <div className="solutions-sector-secondary-grid mt-5 grid gap-3 md:grid-cols-3">
                {visibleSectors.slice(1).map((sector: any) => <Link href={"/solutions/" + sector.slug} key={sector.id || sector.n} className="solutions-sector-secondary group relative flex min-h-[285px] flex-col overflow-hidden p-6 transition sm:p-7">
                  <div className="flex items-center justify-between"><span className="solutions-sector-mark grid h-11 w-11 place-items-center rounded-2xl text-xl">{sector.mark}</span><span className="solutions-number text-xs tracking-[.18em]" dir="ltr">{sector.n} / 04</span></div>
                  <p className="solutions-kicker mt-7 text-[9px] font-bold tracking-[.2em]" dir="ltr">{sector.code}</p>
                  <h3 className="mt-3 text-lg font-extrabold leading-8">{sector.title}</h3>
                  <p className="solutions-muted mt-3 flex-1 text-xs leading-8">{sector.description || sector.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{sector.tags.slice(0,3).map((tag: string) => <span key={tag} className="solutions-tag rounded-full px-3 py-1.5 text-[9px]">{tag}</span>)}</div>
                  <span className="solutions-sector-feature-link mt-6 inline-flex items-center gap-2 text-xs font-bold">{english ? "Explore solution" : "مشاهده راهکار"} <span className="transition-transform group-hover:-translate-x-1">↖</span></span>
                </Link>)}
              </div>
            </div>;
          })()}
        </div>
      </section>

      <section className="solutions-process-section py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl"><p className="solutions-kicker text-[10px] font-bold tracking-[.28em]" dir="ltr">HOW WE DELIVER</p><h2 className="mt-4 text-3xl font-black sm:text-4xl">{english ? "From challenge to" : "از مسئله تا"} <span className="solutions-accent">{english ? "lasting solutions" : "راهکار پایدار"}</span></h2><p className="solutions-muted mt-5 text-sm leading-8">{english ? "A transparent, phased process that puts quality, security and scalability at the center of every stage." : "فرایندی شفاف و مرحله‌ای که کیفیت، امنیت و قابلیت توسعه را در تمام مسیر در نظر می‌گیرد."}</p></div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {(english ? englishStages : stages).map(([n,title,desc]) => <div key={n} className="solutions-stage relative border-t pt-6"><span className="solutions-number text-xs tracking-[.2em]" dir="ltr">{n}</span><h3 className="mt-7 text-lg font-bold">{title}</h3><p className="solutions-muted mt-3 text-xs leading-8">{desc}</p></div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        <div className="solutions-cta relative overflow-hidden rounded-[30px] border p-8 sm:p-12 lg:p-16">
          <div className="solutions-cta-glow pointer-events-none absolute -left-10 -top-24 h-72 w-72 rounded-full blur-[90px]" />
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div><p className="solutions-kicker text-[10px] font-bold tracking-[.25em]" dir="ltr">LET'S BUILD WHAT'S NEXT</p><h2 className="mt-4 text-2xl font-black sm:text-3xl">{english ? "Let’s design the right foundation for what comes next." : "بیایید زیرساخت آینده را درست طراحی کنیم."}</h2><p className="solutions-muted mt-4 max-w-2xl text-sm leading-8">{english ? "Let’s begin with a discovery conversation to understand your needs and define the right path." : "برای بررسی نیازها و تعریف مسیر مناسب، گفت‌وگو را از یک جلسه شناخت آغاز کنیم."}</p></div>
            <a href="/#contact" className="solutions-primary inline-flex shrink-0 items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-bold transition hover:-translate-y-1">{english ? "Start a conversation" : "شروع گفت‌وگو"} <span aria-hidden="true">↖</span></a>
          </div>
        </div>
      </section>
      <PublicFooter site="main" />
    </main>
  );
}

export default function SolutionsPage() {
  return (
    <Suspense fallback={
      <main dir="rtl" className="solutions-page min-h-screen bg-[#091321] text-[#EAF0F6]">
        <SiteHeader />
        <section className="mx-auto max-w-[1320px] animate-pulse px-5 py-24 sm:px-8 lg:px-12">
          <div className="h-3 w-56 rounded bg-white/10" />
          <div className="mt-8 h-14 max-w-2xl rounded-xl bg-white/[.06]" />
          <div className="mt-6 h-5 max-w-xl rounded bg-white/[.05]" />
          <div className="mt-16 grid gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }, (_, index) => <div key={index} className="h-64 rounded-[26px] border border-white/[.06] bg-white/[.025]" />)}
          </div>
        </section>
      </main>
    }>
      <SolutionsContent />
    </Suspense>
  );
}
