const courses = [
  { title: "توسعه وب با Laravel", category: "توسعه وب", level: "متوسط تا پیشرفته", format: "ویدیویی", lessons: "فصل‌بندی‌شده", tone: "from-[#8B5CF6]/30 via-[#312E81]/20 to-[#0B1726]", mark: "LARAVEL", number: "01" },
  { title: "طراحی و مدیریت زیرساخت شبکه", category: "شبکه و زیرساخت", level: "کاربردی", format: "ویدیویی", lessons: "فصل‌بندی‌شده", tone: "from-[#0EA5E9]/30 via-[#164E63]/20 to-[#0B1726]", mark: "NETWORK", number: "02" },
  { title: "هوش مصنوعی در کسب‌وکار", category: "هوش مصنوعی", level: "مقدماتی تا کاربردی", format: "آنلاین", lessons: "جلسات تعاملی", tone: "from-[#D4AF37]/25 via-[#854D0E]/20 to-[#0B1726]", mark: "AI & DATA", number: "03" },
];

function AcademyMark({ type }: { type: "online" | "video" }) {
  return type === "online" ? (
    <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" aria-hidden="true"><rect x="5" y="8" width="38" height="27" rx="6" stroke="currentColor" strokeWidth="1.8"/><path d="m20 17 11 5-11 5V17Z" fill="currentColor"/><path d="M17 41h14M24 35v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
  ) : (
    <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" aria-hidden="true"><rect x="7" y="6" width="34" height="36" rx="7" stroke="currentColor" strokeWidth="1.8"/><path d="M15 16h18M15 23h18M15 30h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="m30 29 6 4-6 4v-8Z" fill="currentColor"/></svg>
  );
}

export default function AcademySection() {
  return (
    <section id="academy" dir="rtl" className="relative isolate overflow-hidden border-y border-white/[.07] bg-[#0A1422] py-24 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-70" style={{ backgroundImage: "radial-gradient(ellipse at 12% 18%, rgba(212,175,55,.10), transparent 34%), radial-gradient(ellipse at 88% 72%, rgba(14,165,233,.09), transparent 32%)" }} />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-[11px] font-semibold tracking-[.32em] text-[#D4AF37]" dir="ltr">RADMAN ACADEMY / LEARN & GROW</p>
            <h2 className="text-3xl font-black leading-[1.65] text-white sm:text-4xl lg:text-5xl">دانش را به <span className="text-[#D4AF37]">مهارت</span> تبدیل کنید.</h2>
            <p className="mt-5 max-w-xl text-sm leading-8 text-white/50 sm:text-base">یادگیری هدفمند فناوری، از آموزش‌های تخصصی آنلاین تا دوره‌های ویدیویی فصل‌بندی‌شده؛ مسیری روشن برای رشد فردی و سازمانی.</p>
          </div>
          <a href="#academy-courses" className="inline-flex w-fit items-center gap-3 rounded-full border border-white/15 px-5 py-3 text-xs font-bold text-white/75 transition hover:border-[#D4AF37]/50 hover:text-[#E8CD79]">ورود به آکادمی <span aria-hidden="true">←</span></a>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <a href="#academy-courses" className="group relative isolate min-h-[260px] overflow-hidden rounded-[1.7rem] border border-[#D4AF37]/20 bg-gradient-to-br from-[#1C2937] via-[#172333] to-[#101B29] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:shadow-[0_24px_70px_rgba(0,0,0,.25)] sm:p-9">
            <div aria-hidden="true" className="absolute -left-12 -top-16 -z-10 h-64 w-64 rounded-full border border-[#D4AF37]/10 transition duration-500 group-hover:scale-110" /><div aria-hidden="true" className="absolute -left-2 -top-7 -z-10 h-44 w-44 rounded-full border border-[#D4AF37]/10" />
            <div className="flex h-full flex-col justify-between gap-10">
              <div className="flex items-center justify-between"><span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/20 bg-[#D4AF37]/10 text-[#E8CD79]"><AcademyMark type="online" /></span><span className="rounded-full border border-emerald-300/20 bg-emerald-300/[.07] px-3 py-1.5 text-[10px] font-bold text-emerald-200">یادگیری تعاملی</span></div>
              <div><p className="mb-2 text-[10px] font-semibold tracking-[.22em] text-[#D4AF37]" dir="ltr">LIVE LEARNING</p><h3 className="text-2xl font-black text-white">آموزش آنلاین</h3><p className="mt-3 max-w-md text-sm leading-7 text-white/50">در کلاس‌های آنلاین شرکت کنید، با مدرس در ارتباط باشید و مهارت‌ها را در مسیر یادگیری تعاملی توسعه دهید.</p><span className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#E8CD79]">مشاهده کلاس‌ها <span className="transition group-hover:-translate-x-1">←</span></span></div>
            </div>
          </a>
          <a href="#academy-courses" className="group relative isolate min-h-[260px] overflow-hidden rounded-[1.7rem] border border-sky-300/15 bg-gradient-to-br from-[#172B3B] via-[#142536] to-[#101B29] p-7 transition duration-300 hover:-translate-y-1 hover:border-sky-300/40 hover:shadow-[0_24px_70px_rgba(0,0,0,.25)] sm:p-9">
            <div aria-hidden="true" className="absolute -left-12 -top-16 -z-10 h-64 w-64 rounded-full border border-sky-300/10 transition duration-500 group-hover:scale-110" /><div aria-hidden="true" className="absolute -left-2 -top-7 -z-10 h-44 w-44 rounded-full border border-sky-300/10" />
            <div className="flex h-full flex-col justify-between gap-10">
              <div className="flex items-center justify-between"><span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-300/20 bg-sky-300/10 text-sky-200"><AcademyMark type="video" /></span><span className="rounded-full border border-sky-300/20 bg-sky-300/[.07] px-3 py-1.5 text-[10px] font-bold text-sky-200">یادگیری با زمان دلخواه</span></div>
              <div><p className="mb-2 text-[10px] font-semibold tracking-[.22em] text-sky-200" dir="ltr">ON-DEMAND COURSES</p><h3 className="text-2xl font-black text-white">آموزش ویدیویی</h3><p className="mt-3 max-w-md text-sm leading-7 text-white/50">دوره‌های ضبط‌شده را فصل‌به‌فصل دنبال کنید؛ هر زمان خواستید به جلسات برگردید و با برنامه خودتان پیش بروید.</p><span className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-sky-200">مشاهده دوره‌های ویدیویی <span className="transition group-hover:-translate-x-1">←</span></span></div>
            </div>
          </a>
        </div>

        <div id="academy-courses" className="mb-7 mt-20 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div><p className="mb-3 text-[10px] font-semibold tracking-[.28em] text-[#D4AF37]" dir="ltr">CURATED FOR YOUR NEXT STEP</p><h3 className="text-2xl font-black text-white sm:text-3xl">آخرین دوره‌ها</h3><p className="mt-2 text-xs leading-6 text-white/40">منتخب آموزش‌های تخصصی آکادمی رادمان</p></div>
          <a href="#academy-courses" className="inline-flex w-fit items-center gap-2 text-xs font-bold text-[#E8CD79] transition hover:text-white">مشاهده همه دوره‌ها <span>←</span></a>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <article key={course.number} className="group overflow-hidden rounded-[1.5rem] border border-white/[.08] bg-[#111E2D] transition duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_24px_65px_rgba(0,0,0,.25)]">
              <div className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-gradient-to-br ${course.tone}`}>
                <div aria-hidden="true" className="absolute inset-0 opacity-[.14]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
                <span className="relative text-3xl font-black tracking-[.18em] text-white/80 sm:text-4xl" dir="ltr">{course.mark}</span>
                <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-[#0B1220]/60 px-3 py-1.5 text-[10px] font-semibold text-white/80 backdrop-blur">{course.category}</span>
                <span className="absolute bottom-4 left-4 text-xs font-semibold text-white/40" dir="ltr">RADMAN ACADEMY / {course.number}</span>
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 text-[10px] text-white/45"><span>{course.format}</span><span>{course.level}</span></div>
                <h4 className="mt-4 text-lg font-extrabold leading-8 text-white transition group-hover:text-[#E8CD79]">{course.title}</h4>
                <div className="mt-5 flex items-center justify-between border-t border-white/[.07] pt-4"><span className="text-[11px] text-white/40">{course.lessons}</span><a href="#academy-courses" className="inline-flex items-center gap-2 text-xs font-bold text-[#E8CD79]">جزئیات دوره <span>←</span></a></div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-[10px] leading-6 text-white/30">نمایش دوره‌ها در این مرحله نمونه طراحی است؛ اطلاعات واقعی، وضعیت انتشار و تصاویر دوره‌ها از پنل مدیریت و API تأمین خواهند شد.</p>
      </div>
    </section>
  );
}
