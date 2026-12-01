import Link from "next/link";

const promos = [
  { no: "01", eyebrow: "EXPLORE COURSES", title: "یادگیری مهارت‌های آینده", text: "دوره‌های تخصصی و پروژه‌محور در برنامه‌نویسی، شبکه، هوش مصنوعی و مدیریت.", href: "/academy/courses", action: "مشاهده دوره‌ها", icon: "↗", featured: true },
  { no: "02", eyebrow: "BECOME AN INSTRUCTOR", title: "دانشت را به یک مسیر درآمد تبدیل کن", text: "به جمع مدرسان آکادمی رادمان بپیوند؛ درخواست همکاری ثبت کن و پس از ارزیابی، دوره خودت را منتشر کن.", href: "/academy/teach", action: "درخواست همکاری به‌عنوان مدرس", icon: "✳", featured: false },
  { no: "03", eyebrow: "LIVE & ONLINE LEARNING", title: "کلاس آنلاین، یادگیری تعاملی", text: "در مسیرهای آموزشی زنده شرکت کن، سؤال بپرس و همراه با مدرس پیش برو.", href: "/academy/online", action: "آشنایی با کلاس‌ها", icon: "◉", featured: false },
];

export default function AcademySection() {
  return (
    <section id="academy" dir="rtl" className="relative isolate overflow-hidden border-y border-white/[.08] bg-[#0b111b] py-20 text-white sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60" style={{ background: "radial-gradient(ellipse at 82% 18%, rgba(155,106,45,.22), transparent 34%), radial-gradient(ellipse at 8% 90%, rgba(42,91,112,.2), transparent 38%)" }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.08]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px)", backgroundSize: "54px 54px", maskImage: "linear-gradient(to bottom, black, transparent 88%)" }} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3 text-[10px] font-black tracking-[.24em] text-[#C49A65]" dir="ltr"><span className="h-px w-9 bg-[#C49A65]" /> RADMAN ACADEMY <span className="text-white/25">/</span> LEARN · BUILD · LEAD</div>
            <h2 className="text-3xl font-black leading-[1.65] tracking-tight sm:text-4xl lg:text-[3.2rem]">دانش را به <span className="bg-gradient-to-l from-[#E2C49A] to-[#A9783E] bg-clip-text text-transparent">توانمندی واقعی</span> تبدیل کن.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-8 text-[#A7B0B9] sm:text-[15px]">آکادمی رادمان، جایی برای یادگیری تخصصی، رشد حرفه‌ای و انتقال تجربه؛ با دوره‌های کاربردی، کلاس‌های آنلاین و همراهی مدرسان متخصص.</p>
          </div>
          <Link href="/academy" className="group inline-flex w-fit shrink-0 items-center gap-4 rounded-full border border-[#C49A65]/50 bg-[#C49A65] px-6 py-3.5 text-xs font-extrabold text-[#171918] shadow-[0_12px_40px_rgba(155,106,45,.18)] transition hover:-translate-y-1 hover:bg-[#E2C49A]">ورود به آکادمی مستقل <span className="text-lg transition group-hover:-translate-x-1">←</span></Link>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {promos.map((item, index) => (
            <Link key={item.no} href={item.href} className={`group relative flex min-h-[260px] flex-col overflow-hidden rounded-[26px] border p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C49A65]/50 sm:p-8 ${item.featured ? "border-[#C49A65]/35 bg-gradient-to-br from-[#24251f] via-[#191e20] to-[#111923] lg:col-span-6" : "border-white/10 bg-white/[.035] hover:bg-white/[.065] lg:col-span-3"}`}>
              <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-16 h-48 w-48 rounded-full border border-white/[.06] transition duration-500 group-hover:scale-125 group-hover:border-[#C49A65]/20" />
              <div className="relative flex items-center justify-between"><span className="text-[9px] font-black tracking-[.2em] text-[#C49A65]" dir="ltr">{item.eyebrow}</span><span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[.04] text-lg text-[#D5B487] transition group-hover:border-[#C49A65]/50 group-hover:bg-[#C49A65] group-hover:text-[#171918]">{item.icon}</span></div>
              <div className="relative mt-auto pt-10"><span className="text-[10px] font-bold text-white/25">{item.no} / 03</span><h3 className="mt-3 text-xl font-black leading-[1.8] text-white sm:text-[22px]">{item.title}</h3><p className="mt-2 text-xs leading-7 text-[#A7B0B9]">{item.text}</p><div className="mt-6 flex items-center gap-2 text-xs font-extrabold text-[#D5B487]">{item.action}<span className="transition group-hover:-translate-x-1">{item.icon === "↗" ? "←" : "←"}</span></div></div>
            </Link>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[.08] bg-white/[.025] px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[11px] font-semibold text-[#A7B0B9]"><span><b className="ml-2 text-[#D5B487]">01</b> دوره‌های ویدیویی فصل‌بندی‌شده</span><span><b className="ml-2 text-[#D5B487]">02</b> آموزش زنده و آنلاین</span><span><b className="ml-2 text-[#D5B487]">03</b> مسیر همکاری با مدرس</span></div>
          <span className="text-[9px] font-bold tracking-[.18em] text-white/30" dir="ltr">A PLACE TO GROW</span>
        </div>
      </div>
    </section>
  );
}
