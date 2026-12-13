import type { Metadata } from "next";
import Link from "next/link";
import AcademyPreferences from "@/components/academy-preferences";
import "./academy.css";

export const metadata: Metadata = {
  title: "آکادمی رادمان | یادگیری مهارت‌های آینده",
  description: "دوره‌های تخصصی آنلاین و ویدیویی در فناوری، برنامه‌نویسی، شبکه، داده و مدیریت.",
};

const nav = [
  { href: "/academy", label: "صفحه اصلی" },
  { href: "/academy/courses", label: "دوره‌های آموزشی" },
  { href: "/academy/online", label: "کلاس‌های آنلاین" },
  { href: "/academy/categories", label: "مسیرهای یادگیری" },
  { href: "/academy/instructors", label: "مدرس‌ها" },
  { href: "/academy/membership", label: "عضویت ویژه" },
];

export default function AcademyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div lang="fa" dir="rtl" className="academy-root min-h-screen bg-[#F7F7F4] text-[#171918] antialiased">
      <header className="academy-header relative z-50 mx-auto mt-5 w-[calc(100%-1.5rem)] max-w-[1320px] overflow-visible rounded-[30px] border border-slate-200/80 bg-white/85 text-slate-800 shadow-[0_24px_70px_rgba(15,23,42,.13),0_1px_0_rgba(255,255,255,.9)_inset] backdrop-blur-2xl sm:mt-7 sm:w-[calc(100%-3rem)] lg:w-[calc(100%-5rem)]">
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-[#00D4FF]/70 to-transparent" />
        <div className="pointer-events-none absolute -left-16 -top-20 h-44 w-44 rounded-full bg-[#00D4FF]/[.07] blur-3xl" />
        <div className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-[#D4AF37]/[.08] blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-7 lg:px-9">
        <div className="flex min-h-[68px] flex-wrap items-center justify-between gap-3 py-2">
          <Link href="/academy" className="flex shrink-0 items-center gap-3" aria-label="آکادمی رادمان">
            <span className="academy-brand-mark grid h-11 w-11 place-items-center rounded-2xl bg-[#171918] text-xl font-black text-[#E8D9C6]">R</span>
            <span className="flex flex-col leading-none"><span className="text-[17px] font-black tracking-[.12em] text-[#171918]" dir="ltr">RADMAN<span className="text-[#9B6A2D]">.</span></span><span className="mt-1.5 text-[9px] font-bold tracking-[.28em] text-[#738996]" dir="ltr">ACADEMY</span></span>
          </Link>
          <nav aria-label="منوی آکادمی" className="hidden items-center gap-8 lg:flex">
            {nav.map((item, i) => <Link key={item.href} href={item.href} className={`academy-nav-link ${i === 0 ? "academy-nav-active" : ""}`}>{item.label}</Link>)}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <AcademyPreferences />
            <Link href="/academy/membership?mode=login" className="academy-login-link inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-extrabold" aria-label="ورود">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 17l5-5-5-5M15 12H3m9-8h6a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-6"/></svg>
              <span>ورود</span>
            </Link>
            <Link href="/academy/membership?mode=register" className="academy-register-link inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold" aria-label="ثبت نام">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m7-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm10-3v6m-3-3h6"/></svg>
              <span>ثبت نام</span>
              <span className="academy-register-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <nav aria-label="منوی موبایل آکادمی" className="flex gap-2 overflow-x-auto border-t border-[#171918]/[.06] px-5 py-2.5 lg:hidden">
          {nav.map(item => <Link key={item.href} href={item.href} className="shrink-0 rounded-full bg-white/70 px-4 py-1.5 text-[10px] font-bold text-[#58615F]">{item.label}</Link>)}
        </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="academy-footer">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
          <div><div className="text-lg font-black tracking-[.14em] text-white" dir="ltr">RADMAN<span className="text-[#D2A66B]">.</span> ACADEMY</div><p className="mt-4 max-w-sm text-xs leading-8 text-white/55">یادگیری هدفمند برای ساختن مهارت‌های واقعی؛ از آموزش تا تجربه و از تجربه تا آینده حرفه‌ای.</p></div>
          <div><h2 className="text-xs font-extrabold text-white">دسترسی سریع</h2><div className="mt-4 flex flex-col gap-3 text-xs text-white/55"><Link href="/academy/courses">همه دوره‌ها</Link><Link href="/academy/online">کلاس‌های آنلاین</Link><Link href="/academy/membership">عضویت ویژه و اشتراک‌ها</Link><Link href="/academy/teach">همکاری با ما به‌عنوان مدرس</Link></div></div>
          <div><h2 className="text-xs font-extrabold text-white">ارتباط با آکادمی</h2><a href="mailto:academy@radmanict.ir" className="mt-4 inline-block text-xs text-[#D2A66B]" dir="ltr">academy@radmanict.ir</a><p className="mt-3 text-[10px] text-white/40">بخشی از خانواده Radman ICT</p></div>
        </div>
        <div className="border-t border-white/10 px-5 py-5 text-center text-[10px] text-white/35">© 2026 Radman Academy. All rights reserved.</div>
      </footer>
    </div>
  );
}
