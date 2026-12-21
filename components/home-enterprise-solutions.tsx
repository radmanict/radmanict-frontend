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
    <section id="enterprise-solutions" dir={english ? "ltr" : "rtl"} aria-labelledby="enterprise-solutions-title" className="home-enterprise-section relative isolate overflow-hidden border-y border-white/[.08] py-24 sm:py-28 lg:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10"><div className="absolute -left-48 top-0 h-[36rem] w-[36rem] rounded-full bg-cyan-400/[.055] blur-[140px]"/><div className="absolute -right-48 bottom-0 h-[34rem] w-[34rem] rounded-full bg-[#D4AF37]/[.045] blur-[140px]"/></div>
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:mb-20">
          <div className="max-w-4xl">
            <div className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[.32em] text-[#D4AF37]"><span className="h-px w-10 bg-current"/><span dir="ltr">RADMAN / INDUSTRIES</span></div>
            <h2 id="enterprise-solutions-title" className="home-enterprise-editorial-title text-4xl font-black leading-[1.55] tracking-tight text-white sm:text-5xl lg:text-[3.8rem]">{english ? <>Solutions shaped by <span className="text-cyan-200">your world.</span></> : <>راهکارهایی متناسب با <span className="text-cyan-200">دنیای شما.</span></>}</h2>
            <p className="home-enterprise-editorial-intro mt-6 max-w-2xl text-sm leading-[2.2] text-slate-300/60 sm:text-base">{english ? "Different environments demand different thinking. We align infrastructure, security and digital capabilities with the way your organization works." : "هر محیط، الزامات و پیچیدگی‌های خودش را دارد. ما زیرساخت، امنیت و توانمندی‌های دیجیتال را با واقعیت کاری سازمان شما هماهنگ می‌کنیم."}</p>
          </div>
          <Link href={english ? "/en/solutions" : "/solutions"} className="group inline-flex w-fit items-center gap-4 border-b border-[#D4AF37]/50 pb-3 text-xs font-bold text-[#D4AF37] transition hover:gap-6 hover:border-cyan-200 hover:text-cyan-100">{english ? "Explore all solutions" : "بررسی همه راهکارها"} <span className="text-lg">←</span></Link>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="absolute bottom-8 top-8 right-[1.8rem] hidden w-px bg-gradient-to-b from-transparent via-cyan-200/25 to-transparent lg:block"/>
          {solutions.map((item,index)=>(
            <Link href={english ? "/en"+item.href : item.href} key={item.n} className="group relative grid gap-5 border-t border-white/10 py-8 transition-colors hover:border-cyan-200/35 sm:py-10 lg:grid-cols-[5.5rem_minmax(0,1fr)_minmax(15rem,.65fr)_3rem] lg:items-center lg:gap-8 lg:py-11">
              <span dir="ltr" className="home-enterprise-editorial-number text-3xl font-extralight tracking-[-.09em] text-white/25 transition-colors group-hover:text-[#D4AF37]">{item.n}</span>
              <span className="min-w-0">
                <span dir="ltr" className="home-enterprise-editorial-meta block text-[9px] font-semibold tracking-[.22em] text-cyan-100/45">{item.en}</span>
                <span className="home-enterprise-editorial-row-title mt-2 block text-xl font-bold leading-[1.8] text-white transition-colors group-hover:text-cyan-100 sm:text-2xl">{english ? englishSolutions[index].title : item.title}</span>
              </span>
              <span className="min-w-0">
                <span className="home-enterprise-editorial-row-copy block max-w-xl text-xs leading-8 text-slate-400/75 sm:text-sm">{english ? englishSolutions[index].text : item.text}</span>
                <span className="home-enterprise-editorial-tags mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[9px] text-white/35">{(english ? englishSolutions[index].tags : item.tags).map(tag=><span key={tag}>{tag}</span>)}</span>
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white/45 transition duration-500 group-hover:-translate-x-1 group-hover:border-cyan-200/40 group-hover:bg-cyan-200/[.07] group-hover:text-cyan-100">↗</span>
            </Link>
          ))}
          <div className="home-enterprise-editorial-footnote border-t border-white/10 pt-6 text-[10px] text-white/35">{english ? "A connected delivery model — from discovery to long-term operations." : "مدلی یکپارچه برای تحویل؛ از شناخت مسئله تا بهره‌برداری بلندمدت."}</div>
        </div>
      </div>
    </section>
  );
}
