import Link from "next/link";

const solutions = [
  { n:"01", title:"شهرداری‌ها و سازمان‌های عمومی", en:"PUBLIC SECTOR", text:"زیرساخت ارتباطی امن، نظارت تصویری یکپارچه و سامانه‌های متناسب با فرایندهای خدمات شهری و سازمانی.", tags:["شبکه امن","نظارت تصویری","سامانه‌های سازمانی"], icon:"⌘" },
  { n:"02", title:"شرکت‌ها و کسب‌وکارها", en:"BUSINESS & ENTERPRISE", text:"فناوری قابل اتکا برای چابکی عملیات، امنیت اطلاعات و رشد هوشمند کسب‌وکار.", tags:["زیرساخت IT","امنیت اطلاعات","تحول دیجیتال"], icon:"↗" },
  { n:"03", title:"مراکز آموزشی و درمانی", en:"EDUCATION & HEALTH", text:"راهکارهای پایدار برای محیط‌هایی که دسترس‌پذیری، امنیت و تداوم خدمت در آن‌ها حیاتی است.", tags:["شبکه پایدار","کنترل دسترسی","پشتیبانی"], icon:"✳" },
  { n:"04", title:"پروژه‌های زیرساختی", en:"INFRASTRUCTURE PROJECTS", text:"از امکان‌سنجی و طراحی معماری تا اجرا، یکپارچه‌سازی و نگهداری بلندمدت.", tags:["طراحی مهندسی","اجرا","نگهداری"], icon:"⌁" },
];

export default function HomeEnterpriseSolutions() {
  return (
    <section id="enterprise-solutions" aria-labelledby="enterprise-solutions-title" className="home-enterprise-section relative isolate overflow-hidden border-y py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-cyan-400/[.07] blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[#D4AF37]/[.055] blur-[130px]" />
        <div className="absolute inset-0 opacity-[.10]" style={{backgroundImage:"linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px)",backgroundSize:"68px 68px",maskImage:"linear-gradient(to bottom,transparent,black 20%,black 80%,transparent)"}} />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="home-enterprise-heading mb-12 flex flex-col justify-between gap-7 lg:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="home-enterprise-eyebrow mb-5 flex items-center gap-3"><span className="home-enterprise-rule h-px w-9" /><span dir="ltr" className="home-enterprise-kicker text-[10px] font-bold tracking-[.32em]">ENTERPRISE SOLUTIONS</span></div>
            <h2 id="enterprise-solutions-title" className="home-enterprise-title text-3xl font-bold leading-[1.65] tracking-tight sm:text-4xl lg:text-[2.8rem]">راهکارهایی برای <span className="home-enterprise-accent">مقیاس و پیچیدگی سازمان شما</span></h2>
            <p className="home-enterprise-intro mt-5 max-w-2xl text-sm leading-9 sm:text-[15px]">هر سازمان مسئله، اولویت و مسیر متفاوتی دارد. رادمان با نگاه یکپارچه به فناوری، راهکار را از نیاز واقعی شما آغاز می‌کند؛ نه از یک نسخه آماده.</p>
          </div>
          <Link href="/solutions" className="home-enterprise-more group inline-flex w-fit shrink-0 items-center gap-4 rounded-full px-5 py-3.5 text-xs font-semibold transition">مشاهده راهکارهای سازمانی <span className="home-enterprise-arrow text-base transition-transform group-hover:-translate-x-1">←</span></Link>
        </div>

        <div className="home-enterprise-grid grid gap-4 lg:grid-cols-12">
          <Link href="/solutions" className="home-enterprise-feature group relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-[26px] border p-7 transition duration-500 hover:-translate-y-1 sm:p-9 lg:col-span-5 lg:row-span-2 lg:min-h-[510px]">
            <div aria-hidden="true" className="home-enterprise-orbit absolute -left-20 -top-20 h-72 w-72 rounded-full border transition duration-700 group-hover:scale-110" />
            <div aria-hidden="true" className="home-enterprise-orbit absolute -left-10 -top-10 h-52 w-52 rounded-full border" />
            <div className="relative">
              <div className="flex items-center justify-between"><span className="home-enterprise-feature-icon grid h-12 w-12 place-items-center rounded-2xl border text-xl">⌘</span><span dir="ltr" className="home-enterprise-overline text-[9px] tracking-[.24em]">RADMAN / 01</span></div>
              <p dir="ltr" className="home-enterprise-feature-kicker mt-12 text-[9px] font-semibold tracking-[.25em]">ONE PARTNER. CONNECTED SOLUTIONS.</p>
              <h3 className="home-enterprise-feature-title mt-4 max-w-md text-2xl font-black leading-[1.8] sm:text-3xl">فناوری سازمانی؛ از زیرساخت تا بهره‌برداری</h3>
              <p className="home-enterprise-feature-copy mt-4 max-w-md text-sm leading-8">نگاه کل‌نگر به شبکه، امنیت، نرم‌افزار و پشتیبانی؛ برای عملکردی پایدار و قابل توسعه.</p>
            </div>
            <div className="home-enterprise-feature-footer relative mt-10 flex items-center justify-between border-t pt-5"><span className="home-enterprise-feature-copy text-[11px]">راهکار متناسب با نیاز شما</span><span className="home-enterprise-feature-link grid h-10 w-10 place-items-center rounded-full border text-lg transition group-hover:-translate-x-1">←</span></div>
          </Link>

          {solutions.map((item) => (
            <Link href="/solutions" key={item.n} className="home-enterprise-card group relative overflow-hidden rounded-[22px] border p-6 transition duration-300 hover:-translate-y-1 sm:p-7 lg:col-span-7">
              <div className="flex items-start gap-5">
                <span className="home-enterprise-card-icon grid h-11 w-11 shrink-0 place-items-center rounded-xl border text-lg transition">{item.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2"><span dir="ltr" className="home-enterprise-card-en text-[8px] font-semibold tracking-[.2em]">{item.en}</span><span dir="ltr" className="home-enterprise-card-number text-[10px] tracking-[.16em]">{item.n}</span></div>
                  <h3 className="home-enterprise-card-title mt-2 text-base font-bold sm:text-lg">{item.title}</h3>
                  <p className="home-enterprise-card-copy mt-2 text-xs leading-7">{item.text}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{item.tags.map(tag=><span key={tag} className="home-enterprise-tag rounded-full border px-2.5 py-1 text-[9px]">{tag}</span>)}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="home-enterprise-bottom mt-8 flex flex-col justify-between gap-3 border-t pt-6 sm:flex-row sm:items-center"><p className="home-enterprise-bottom-copy text-xs leading-7">از شناخت نیاز تا طراحی، اجرا و پشتیبانی؛ یک مسیر روشن و مسئولانه.</p><Link href="/solutions" className="home-enterprise-bottom-link inline-flex items-center gap-2 text-xs font-semibold transition hover:gap-3">با رویکرد اجرایی رادمان آشنا شوید <span>←</span></Link></div>
      </div>
    </section>
  );
}
