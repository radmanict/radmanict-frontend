import Link from "next/link";

const programs = [
  { id: "01", kind: "courses", eyebrow: "LEARN WITH RADMAN", title: "یادگیری عمیق؛ برای کار واقعی.", description: "دوره‌های تخصصی و پروژه‌محور در برنامه‌نویسی، هوش مصنوعی، شبکه و مدیریت فناوری.", href: "/academy/courses", link: "مشاهده دوره‌ها", icon: "↗", featured: true },
  { id: "02", kind: "instructors", eyebrow: "TEACH WITH US", title: "دانشت را به تجربه‌ای ماندگار تبدیل کن.", description: "اگر در حوزه تخصصی خود تجربه داری، برای تدریس و انتشار دوره در آکادمی رادمان درخواست همکاری ثبت کن.", href: "/academy/teach", link: "همکاری به‌عنوان مدرس", icon: "＋" },
  { id: "03", kind: "live", eyebrow: "LIVE CLASSROOM", title: "آموزش زنده و تعاملی", description: "در کلاس‌های آنلاین شرکت کن؛ بپرس، تمرین کن و همراه مدرس پیش برو.", href: "/academy/online", link: "برنامه کلاس‌ها", icon: "↗" },
  { id: "04", kind: "enterprise", eyebrow: "FOR ORGANIZATIONS", title: "یادگیری متناسب با سازمان شما", description: "مسیرهای آموزشی اختصاصی برای توسعه مهارت و توانمندسازی تیم‌ها.", href: "/academy/corporate", link: "راهکارهای سازمانی", icon: "↗" },
];

export default function AcademySection() {
  return (
    <section id="academy" dir="rtl" className="academy-home relative isolate overflow-hidden bg-[#0B1118] py-20 text-white sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 82% 18%, rgba(181,137,83,.12), transparent 36%), linear-gradient(115deg, transparent 48%, rgba(255,255,255,.018) 48.1%, transparent 48.3%)" }}/>
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-7 border-b border-white/[.12] pb-9 lg:flex-row lg:items-end lg:pb-11">
          <div className="max-w-[760px]">
            <div className="mb-5 flex items-center gap-3 text-[9px] font-bold tracking-[.25em] text-[#C6A477]" dir="ltr"><span className="h-px w-8 bg-[#C6A477]"/> RADMAN ACADEMY</div>
            <h2 className="keep-heading-layout max-w-[700px] text-3xl font-semibold leading-[1.65] tracking-[-.04em] text-white sm:text-4xl lg:text-[3.25rem]">دانش را به <span className="text-[#C6A477]">توانمندی</span> تبدیل کنید.</h2>
            <p className="mt-4 max-w-[620px] text-[13px] leading-8 text-[#A3ADB7] sm:text-sm">فضایی برای یادگیری تخصصی، انتقال تجربه و رشد حرفه‌ای؛ برای افراد و سازمان‌هایی که به آینده فکر می‌کنند.</p>
          </div>
          <Link href="/academy" className="group inline-flex w-fit items-center gap-5 border-b border-[#C6A477]/60 pb-3 text-xs font-bold text-[#E1C49B] transition hover:border-white hover:text-white">ورود به آکادمی <span className="text-lg transition-transform group-hover:-translate-x-1">←</span></Link>
        </div>

        <div className="mt-8 grid gap-3 lg:grid-cols-12 lg:gap-4">
          {programs.map((item) => (
            <Link key={item.id} href={item.href} className={`academy-home-card group relative flex min-h-[220px] flex-col justify-between overflow-hidden border border-white/[.10] p-6 transition duration-500 hover:border-[#C6A477]/55 sm:p-8 ${item.featured ? "min-h-[330px] bg-[#171F27] lg:col-span-7 lg:row-span-2 lg:min-h-[465px] lg:p-10" : "bg-[#101922] lg:col-span-5"}`}>
              {item.featured && <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 h-[390px] w-[390px] rounded-full border border-[#C6A477]/10 transition duration-700 group-hover:scale-105"/ >}
              {item.featured && <div aria-hidden="true" className="pointer-events-none absolute -left-5 top-8 select-none text-[170px] font-black leading-none tracking-[-.12em] text-white/[.025] sm:text-[230px]" dir="ltr">RA</div>}
              <div className="relative flex items-center justify-between gap-3">
                <span className="text-[9px] font-bold tracking-[.2em] text-[#C6A477]" dir="ltr">{item.eyebrow}</span>
                <span className="text-[11px] font-medium text-white/35" dir="ltr">{item.id} / 04</span>
              </div>
              <div className="relative mt-12 max-w-[580px] lg:mt-auto">
                <h3 className={`keep-heading-layout font-semibold leading-[1.8] tracking-[-.025em] text-white ${item.featured ? "text-2xl sm:text-3xl lg:text-[2.15rem]" : "text-lg sm:text-xl"}`}>{item.title}</h3>
                <p className="mt-3 max-w-[520px] text-[11px] leading-7 text-[#A5AFB8] sm:text-xs sm:leading-8">{item.description}</p>
                <div className="mt-7 flex items-center justify-between border-t border-white/[.10] pt-4 text-[11px] font-semibold text-[#D8B88C]">
                  <span>{item.link}</span><span className="text-base transition-transform duration-300 group-hover:-translate-x-1">{item.icon}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 text-[9px] font-medium text-white/40">
          <span>آموزش ویدیویی فصل‌بندی‌شده <span className="mx-2 text-[#C6A477]">/</span> کلاس آنلاین <span className="mx-2 text-[#C6A477]">/</span> همکاری مدرس <span className="mx-2 text-[#C6A477]">/</span> آموزش سازمانی</span>
          <span className="tracking-[.2em]" dir="ltr">LEARN · SHARE · GROW</span>
        </div>
      </div>
      <style>{`
        .academy-home-card { box-shadow: inset 0 1px 0 rgba(255,255,255,.025); }
        .academy-home-card:hover { background-color: #18232d; transform: translateY(-3px); }
        .academy-home-card:focus-visible { outline: 2px solid #C6A477; outline-offset: 4px; }
        @media (prefers-reduced-motion: reduce) { .academy-home-card { transition-duration: .01ms !important; } }
      `}</style>
    </section>
  );
}
