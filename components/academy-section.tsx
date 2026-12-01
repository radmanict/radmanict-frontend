import Link from "next/link";

export default function AcademySection() {
  return (
    <section id="academy" dir="rtl" className="relative isolate overflow-hidden border-y border-white/[.07] bg-[#0A1422] py-20 sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70" style={{ backgroundImage: "radial-gradient(ellipse at 12% 18%, rgba(212,175,55,.10), transparent 34%), radial-gradient(ellipse at 88% 72%, rgba(14,165,233,.09), transparent 32%)" }} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:px-10">
        <div>
          <p className="mb-4 text-[10px] font-bold tracking-[.3em] text-[#D4AF37]" dir="ltr">RADMAN ACADEMY / LEARN & GROW</p>
          <h2 className="text-3xl font-black leading-[1.6] text-white sm:text-4xl">دانش را به <span className="text-[#D4AF37]">مهارت</span> تبدیل کنید.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-white/55">آکادمی مستقل رادمان؛ مسیرهای یادگیری تخصصی، دوره‌های آنلاین و آموزش‌های ویدیویی فصل‌بندی‌شده در یک تجربه آموزشی یکپارچه.</p>
          <div className="mt-6 flex flex-wrap gap-3 text-[11px] text-white/50"><span className="rounded-full border border-white/10 px-3 py-2">آموزش آنلاین</span><span className="rounded-full border border-white/10 px-3 py-2">دوره‌های ویدیویی</span><span className="rounded-full border border-white/10 px-3 py-2">همکاری با مدرس‌ها</span></div>
        </div>
        <Link href="/academy" className="group inline-flex w-fit items-center gap-4 rounded-xl bg-gradient-to-l from-[#E8CD79] to-[#C9A84C] px-7 py-4 text-sm font-extrabold text-[#111B27] shadow-lg shadow-[#D4AF37]/10 transition hover:-translate-y-1 hover:shadow-xl">ورود به آکادمی رادمان <span className="text-lg transition group-hover:-translate-x-1">←</span></Link>
      </div>
    </section>
  );
}
