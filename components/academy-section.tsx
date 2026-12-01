import Link from "next/link";

export default function AcademySection() {
  return (
    <section id="academy" dir="rtl" className="relative isolate overflow-hidden border-y border-[#171918]/10 bg-[#F0F1EE] py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:px-10">
        <div>
          <p className="mb-4 text-[10px] font-black tracking-[.22em] text-[#9B6A2D]" dir="ltr">RADMAN ACADEMY / LEARN & GROW</p>
          <h2 className="text-3xl font-black leading-[1.6] text-[#171918] sm:text-4xl">مهارت‌های تازه، <span className="text-[#9B6A2D]">فرصت‌های بزرگ‌تر.</span></h2>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-[#68716F]">آکادمی مستقل رادمان؛ دوره‌های تخصصی، کلاس‌های آنلاین و مسیرهای یادگیری هدفمند برای ساختن مهارت‌های واقعی.</p>
          <div className="mt-6 flex flex-wrap gap-2 text-[11px] text-[#65706B]"><span className="rounded-full border border-[#171918]/10 bg-white px-3 py-2">آموزش آنلاین</span><span className="rounded-full border border-[#171918]/10 bg-white px-3 py-2">دوره‌های ویدیویی</span><span className="rounded-full border border-[#171918]/10 bg-white px-3 py-2">همکاری با مدرس‌ها</span></div>
        </div>
        <Link href="/academy" className="group inline-flex w-fit items-center gap-4 rounded-xl bg-[#171918] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#9B6A2D]">ورود به آکادمی رادمان <span className="text-lg transition group-hover:-translate-x-1">←</span></Link>
      </div>
    </section>
  );
}
