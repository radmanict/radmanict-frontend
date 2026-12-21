import Link from "next/link";
import { getPublicLocale } from "@/lib/server-locale";

const solutions = [
  { n:"01", href:"/solutions/public-sector", title:"شهرداری‌ها و سازمان‌های عمومی", en:"PUBLIC SECTOR", text:"زیرساخت ارتباطی امن، نظارت تصویری یکپارچه و سامانه‌های متناسب با فرایندهای خدمات شهری و سازمانی.", tags:["شبکه امن","نظارت تصویری","سامانه‌های سازمانی"], icon:"⌘" },
  { n:"02", href:"/solutions/enterprise", title:"شرکت‌ها و کسب‌وکارها", en:"BUSINESS & ENTERPRISE", text:"فناوری قابل اتکا برای چابکی عملیات، امنیت اطلاعات و رشد هوشمند کسب‌وکار.", tags:["زیرساخت IT","امنیت اطلاعات","تحول دیجیتال"], icon:"↗" },
  { n:"03", href:"/solutions/education-health", title:"مراکز آموزشی و درمانی", en:"EDUCATION & HEALTH", text:"راهکارهای پایدار برای محیط‌هایی که دسترس‌پذیری، امنیت و تداوم خدمت در آن‌ها حیاتی است.", tags:["شبکه پایدار","کنترل دسترسی","پشتیبانی"], icon:"✳" },
  { n:"04", href:"/solutions/infrastructure-projects", title:"پروژه‌های زیرساختی", en:"INFRASTRUCTURE PROJECTS", text:"از امکان‌سنجی و طراحی معماری تا اجرا، یکپارچه‌سازی و نگهداری بلندمدت.", tags:["طراحی مهندسی","اجرا","نگهداری"], icon:"⌁" },
];

export default async function HomeEnterpriseSolutions() {
  const english = (await getPublicLocale()) === "en";
  const englishSolutions = [
    {title:"Municipalities & Public Sector",text:"Secure communications, integrated video surveillance and platforms tailored to municipal and public-service operations.",tags:["Secure networking","Video surveillance","Public-sector platforms"]},
    {title:"Businesses & Enterprises",text:"Reliable technology for operational agility, information security and sustainable business growth.",tags:["IT infrastructure","Information security","Digital transformation"]},
    {title:"Education & Healthcare",text:"Resilient solutions for environments where availability, security and continuity of service are essential.",tags:["Resilient networks","Access control","Ongoing support"]},
    {title:"Infrastructure Projects",text:"From feasibility and architecture to delivery, integration and long-term maintenance.",tags:["Engineering design","Delivery","Maintenance"]}
  ];
  return (
    <section id="enterprise-solutions" aria-labelledby="enterprise-solutions-title" className="home-enterprise-section relative isolate overflow-hidden border-y py-16 sm:py-20 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-cyan-400/[.07] blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[#D4AF37]/[.055] blur-[130px]" />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="home-enterprise-heading mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="home-enterprise-eyebrow mb-4 flex items-center gap-3"><span className="home-enterprise-rule h-px w-9" /><span dir="ltr" className="home-enterprise-kicker text-[10px] font-bold tracking-[.32em]">ENTERPRISE SOLUTIONS</span></div>
            <h2 id="enterprise-solutions-title" className="home-enterprise-title text-3xl font-bold leading-[1.65] tracking-tight sm:text-4xl lg:text-[2.65rem]">{english ? "Solutions for" : "راهکارهایی برای"} <span className="home-enterprise-accent">{english ? "your organization’s scale and complexity" : "مقیاس و پیچیدگی سازمان شما"}</span></h2>
            <p className="home-enterprise-intro mt-4 max-w-2xl text-sm leading-8 sm:text-[15px]">{english ? "Every organization has distinct challenges, priorities and ambitions. Radman takes an integrated view of technology and starts with your real needs — never a one-size-fits-all template." : "هر سازمان مسئله، اولویت و مسیر متفاوتی دارد. رادمان با نگاه یکپارچه به فناوری، راهکار را از نیاز واقعی شما آغاز می‌کند؛ نه از یک نسخه آماده."}</p>
          </div>
          <Link href={english ? "/en/solutions" : "/solutions"} className="home-enterprise-more group inline-flex w-fit shrink-0 items-center gap-4 rounded-full px-5 py-3.5 text-xs font-semibold transition">{english ? "Explore enterprise solutions" : "مشاهده راهکارهای سازمانی"} <span className="home-enterprise-arrow text-base transition-transform group-hover:-translate-x-1">←</span></Link>
        </div>

        <Link href="/solutions" className="home-enterprise-feature group relative mb-5 grid overflow-hidden rounded-[26px] border p-6 transition duration-500 hover:-translate-y-1 sm:p-8 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-8 lg:px-10">
          <div aria-hidden="true" className="home-enterprise-orbit absolute -left-20 -top-24 h-72 w-72 rounded-full border transition duration-700 group-hover:scale-110" />
          <div className="relative flex items-center gap-4">
            <span className="home-enterprise-feature-icon grid h-14 w-14 shrink-0 place-items-center rounded-2xl border text-2xl">⌘</span>
            <div><span dir="ltr" className="home-enterprise-overline block text-[9px] tracking-[.22em]">RADMAN / 01</span><span dir="ltr" className="home-enterprise-feature-kicker mt-1 block text-[9px] font-semibold tracking-[.18em]">ONE PARTNER. CONNECTED SOLUTIONS.</span></div>
          </div>
          <div className="relative mt-5 lg:mt-0">
            <h3 className="home-enterprise-feature-title text-xl font-black leading-[1.8] sm:text-2xl">{english ? "Enterprise technology — from infrastructure to operations" : "فناوری سازمانی؛ از زیرساخت تا بهره‌برداری"}</h3>
            <p className="home-enterprise-feature-copy mt-2 max-w-3xl text-sm leading-8">{english ? "A connected approach to networking, security, software and support — built for reliable, scalable operations." : "نگاه کل‌نگر به شبکه، امنیت، نرم‌افزار و پشتیبانی؛ برای عملکردی پایدار و قابل توسعه."}</p>
          </div>
          <span className="home-enterprise-feature-link relative mt-5 grid h-11 w-11 shrink-0 place-items-center rounded-full border text-lg transition group-hover:-translate-x-1 lg:mt-0">←</span>
        </Link>

        <div className="home-enterprise-grid grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {solutions.map((item) => (
            <Link href={english ? "/en" + item.href : item.href} key={item.n} className="home-enterprise-card group relative flex min-w-0 flex-col overflow-hidden rounded-[22px] border p-5 transition duration-300 hover:-translate-y-1 sm:p-6">
              <span aria-hidden="true" className="pointer-events-none absolute -left-10 -top-12 h-44 w-44 rounded-full border border-white/[.035] transition duration-700 group-hover:scale-125 group-hover:border-[#D4AF37]/10" />
              <span aria-hidden="true" className="pointer-events-none absolute -left-5 -top-5 h-28 w-28 rounded-full border border-white/[.035] transition duration-700 group-hover:scale-125" />
              <div className="flex items-center justify-between gap-3">
                <span className="home-enterprise-card-icon grid h-11 w-11 shrink-0 place-items-center rounded-xl border text-lg transition">{item.icon}</span>
              </div>
              <div className="mt-5 flex-1">
                <span dir="ltr" className="home-enterprise-card-en block text-[8px] font-semibold tracking-[.16em]">{item.en}</span>
                <h3 className="home-enterprise-card-title mt-2 text-base font-bold leading-7">{english ? englishSolutions[Number(item.n)-1].title : item.title}</h3>
                <p className="home-enterprise-card-copy mt-3 text-xs leading-7">{english ? englishSolutions[Number(item.n)-1].text : item.text}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">{(english ? englishSolutions[Number(item.n)-1].tags : item.tags).map(tag=><span key={tag} className="home-enterprise-tag rounded-full border px-2.5 py-1 text-[9px]">{tag}</span>)}</div>
              <span className="home-enterprise-card-bottom mt-5 flex items-center justify-between border-t pt-4 text-[10px] font-semibold"><span>{english ? "Explore solution" : "مشاهده راهکار"}</span><span className="transition group-hover:-translate-x-1">←</span></span>
            </Link>
          ))}
        </div>
        <div className="home-enterprise-bottom mt-8 flex flex-col justify-between gap-3 border-t pt-6 sm:flex-row sm:items-center"><p className="home-enterprise-bottom-copy text-xs leading-7">{english ? "One accountable journey — from discovery and design to delivery and ongoing support." : "از شناخت نیاز تا طراحی، اجرا و پشتیبانی؛ یک مسیر روشن و مسئولانه."}</p><Link href="/solutions" className="home-enterprise-bottom-link inline-flex items-center gap-2 text-xs font-semibold transition hover:gap-3">{english ? "Discover Radman’s delivery approach" : "با رویکرد اجرایی رادمان آشنا شوید"} <span>←</span></Link></div>
      </div>
    </section>
  );
}
