import Link from "next/link";

const promos = [
  { id: "01", type: "featured", eyebrow: "FEATURED COURSES", title: "مهارتت را به سطح بعدی ببر.", text: "دوره‌های تخصصی و پروژه‌محور رادمان؛ از برنامه‌نویسی و هوش مصنوعی تا شبکه و مدیریت فناوری.", href: "/academy/courses", action: "کشف دوره‌های آموزشی", tag: "دوره‌های منتخب", icon: "play" },
  { id: "02", type: "instructor", eyebrow: "BECOME AN INSTRUCTOR", title: "مدرس آکادمی رادمان شو.", text: "تجربه و تخصصت را به یک فرصت حرفه‌ای تبدیل کن؛ درخواست همکاری ثبت کن تا پس از ارزیابی، مسیر انتشار دوره‌ات آغاز شود.", href: "/academy/teach", action: "درخواست همکاری مدرس", tag: "ویژه متخصصان", icon: "cap" },
  { id: "03", type: "live", eyebrow: "LIVE LEARNING", title: "در کلاس، فقط تماشاچی نباش.", text: "در کلاس‌های آنلاین تعاملی شرکت کن، سؤال بپرس و با راهنمایی مدرس پیش برو.", href: "/academy/online", action: "مشاهده آموزش آنلاین", tag: "تعامل زنده", icon: "live" },
  { id: "04", type: "enterprise", eyebrow: "CORPORATE ACADEMY", title: "توسعه مهارت در مقیاس سازمان.", text: "برای تیم و سازمان خود مسیر آموزشی اختصاصی، محتوای هدفمند و برنامه توانمندسازی طراحی کنید.", href: "/academy/corporate", action: "درخواست آموزش سازمانی", tag: "ویژه سازمان‌ها", icon: "building" },
];

function PromoIcon({ name }: { name: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.65, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "play") return <svg viewBox="0 0 24 24" className="h-6 w-6" {...common}><rect x="3" y="4" width="18" height="16" rx="4"/><path d="m10 8 6 4-6 4V8Z" fill="currentColor" stroke="none"/></svg>;
  if (name === "cap") return <svg viewBox="0 0 24 24" className="h-6 w-6" {...common}><path d="m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z"/><path d="M6 11v5c3.5 3 8.5 3 12 0v-5M21.5 9v6"/></svg>;
  if (name === "live") return <svg viewBox="0 0 24 24" className="h-6 w-6" {...common}><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3V9ZM7 2v3M17 2v3"/></svg>;
  return <svg viewBox="0 0 24 24" className="h-6 w-6" {...common}><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-5h6v5M8 9h.01M16 9h.01M8 12h.01M16 12h.01"/></svg>;
}

export default function AcademySection() {
  return (
    <section id="academy" dir="rtl" className="relative isolate overflow-hidden border-y border-white/[.08] bg-[#080F19] py-20 text-white sm:py-28 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 82% 14%, rgba(196,154,101,.2), transparent 34%), radial-gradient(ellipse at 8% 92%, rgba(32,94,126,.19), transparent 38%)" }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.07]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)", backgroundSize: "52px 52px", maskImage: "linear-gradient(to bottom, black, transparent 92%)" }} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3 text-[10px] font-black tracking-[.24em] text-[#D2AD7D]" dir="ltr"><span className="h-px w-9 bg-[#D2AD7D]"/> RADMAN ACADEMY <span className="text-white/25">/</span> LEARN · BUILD · LEAD</div>
            <h2 className="text-3xl font-black leading-[1.7] tracking-tight sm:text-4xl lg:text-[3.15rem]">دانش، سرمایه‌ای برای <span className="bg-gradient-to-l from-[#E8CDA9] to-[#B58149] bg-clip-text text-transparent">ساختن آینده.</span></h2>
            <p className="mt-4 max-w-2xl text-sm leading-8 text-[#A7B0B9] sm:text-[15px]">آکادمی رادمان؛ پیوند آموزش تخصصی، تجربه حرفه‌ای و فرصت رشد. چه به‌دنبال یادگیری باشی، چه بخواهی آموزش بدهی یا توانمندی تیم سازمانت را توسعه دهی.</p>
          </div>
          <Link href="/academy" className="group inline-flex w-fit shrink-0 items-center gap-4 rounded-full border border-[#D2AD7D]/45 bg-[#D2AD7D] px-6 py-3.5 text-xs font-extrabold text-[#171918] shadow-[0_12px_40px_rgba(155,106,45,.18)] transition hover:-translate-y-1 hover:bg-[#E8CDA9]">ورود به آکادمی مستقل <span className="text-lg transition group-hover:-translate-x-1">←</span></Link>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {promos.map((item) => (
            <Link key={item.id} href={item.href} className={`group relative flex min-h-[285px] flex-col overflow-hidden rounded-[26px] border p-6 transition duration-500 hover:-translate-y-1.5 sm:p-8 ${item.type === "featured" ? "border-[#D2AD7D]/35 bg-gradient-to-br from-[#29271F] via-[#1B2226] to-[#111A25] lg:col-span-6" : "border-white/[.09] bg-[#111C29]/80 hover:border-[#D2AD7D]/45 hover:bg-[#172433] lg:col-span-2"}`}>
              <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full border border-white/[.06] transition duration-700 group-hover:scale-125 group-hover:border-[#D2AD7D]/25"/>
              {item.type === "featured" && <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-40 w-2/3 opacity-30" style={{ background: "radial-gradient(ellipse at bottom left, rgba(210,173,125,.42), transparent 70%)" }}/>}
              <div className="relative flex items-center justify-between gap-3">
                <span className="text-[9px] font-black tracking-[.17em] text-[#D2AD7D]" dir="ltr">{item.eyebrow}</span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[.045] text-[#DCC09A] transition duration-300 group-hover:border-[#D2AD7D]/45 group-hover:bg-[#D2AD7D] group-hover:text-[#171918]"><PromoIcon name={item.icon}/></span>
              </div>
              <div className="relative mt-auto pt-9">
                <span className="inline-flex rounded-full border border-white/10 bg-white/[.04] px-2.5 py-1 text-[9px] font-bold text-white/55">{item.tag}</span>
                <span className="mr-2 text-[9px] font-bold text-white/25" dir="ltr">{item.id} / 04</span>
                <h3 className={`mt-4 font-black leading-[1.8] text-white ${item.type === "featured" ? "text-2xl sm:text-[27px]" : "text-lg"}`}>{item.title}</h3>
                <p className="mt-2 text-[11px] leading-7 text-[#A7B0B9]">{item.text}</p>
                <div className="mt-6 flex items-center gap-2 text-[11px] font-extrabold text-[#DCC09A]">{item.action}<span className="transition group-hover:-translate-x-1">←</span></div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[.08] bg-white/[.025] px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[10px] font-semibold text-[#A7B0B9]"><span><b className="ml-2 text-[#D2AD7D]">01</b> دوره‌های ویدیویی فصل‌بندی‌شده</span><span><b className="ml-2 text-[#D2AD7D]">02</b> آموزش زنده و آنلاین</span><span><b className="ml-2 text-[#D2AD7D]">03</b> فرصت تدریس و همکاری</span><span><b className="ml-2 text-[#D2AD7D]">04</b> آموزش اختصاصی سازمانی</span></div>
          <span className="text-[9px] font-bold tracking-[.18em] text-white/30" dir="ltr">A PLACE TO GROW</span>
        </div>
      </div>
    </section>
  );
}
