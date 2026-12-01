import type { Metadata } from "next";
import Link from "next/link";
import "./academy.css";

export const metadata: Metadata = {
  title: "آکادمی رادمان | یادگیری برای ساختن آینده",
  description: "آموزش تخصصی فناوری، برنامه‌نویسی، شبکه، داده و مدیریت با مسیرهای یادگیری حرفه‌ای در آکادمی رادمان.",
};

const navigation = [
  { href: "/academy", label: "خانه" },
  { href: "/academy/courses", label: "همه دوره‌ها" },
  { href: "/academy/online", label: "کلاس‌های آنلاین" },
  { href: "/academy/video", label: "آموزش ویدیویی" },
  { href: "/academy/categories", label: "دسته‌بندی‌ها" },
  { href: "/academy/instructors", label: "مدرس‌ها" },
];

export default function AcademyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div lang="fa" dir="rtl" className="academy-root min-h-screen bg-[#081321] text-[#F3F6F8] antialiased">
      <div className="academy-noise pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
      <header className="academy-header sticky top-0 z-50 border-b border-white/[.08] bg-[#081321]/90 backdrop-blur-2xl">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 xl:px-12">
          <Link href="/academy" aria-label="صفحه اصلی آکادمی رادمان" className="group flex shrink-0 items-center gap-3">
            <span className="academy-brand-mark grid h-10 w-10 place-items-center rounded-xl text-[#091321]">R</span>
            <span className="flex flex-col leading-none">
              <span className="text-[17px] font-black tracking-[.13em] text-white" dir="ltr">RADMAN<span className="text-[#D7BD78]">.</span></span>
              <span className="mt-1.5 text-[9px] font-semibold tracking-[.27em] text-[#91A4B8]" dir="ltr">ACADEMY</span>
            </span>
          </Link>
          <nav aria-label="منوی اصلی آکادمی" className="hidden items-center gap-7 lg:flex">
            {navigation.map((item, index) => <Link key={item.href} href={item.href} className={`academy-nav-link ${index === 0 ? "academy-nav-active" : ""}`}>{item.label}</Link>)}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <Link href="/academy/login" className="hidden rounded-xl px-4 py-2.5 text-xs font-bold text-[#C3CED9] transition hover:bg-white/[.06] hover:text-white sm:inline-flex">ورود</Link>
            <Link href="/academy/register" className="academy-button-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold">شروع یادگیری <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <nav aria-label="منوی موبایل آکادمی" className="academy-mobile-nav flex gap-2 overflow-x-auto border-t border-white/[.06] px-5 py-3 lg:hidden">
          {navigation.map((item) => <Link key={item.href} href={item.href} className="shrink-0 rounded-lg border border-white/[.08] px-3 py-2 text-[11px] font-semibold text-[#B6C4D2]">{item.label}</Link>)}
        </nav>
      </header>
      <main className="relative z-10">{children}</main>
      <footer className="relative z-10 border-t border-white/[.08] bg-[#060E19]">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr] xl:px-12">
          <div>
            <div className="text-lg font-black tracking-[.15em] text-white" dir="ltr">RADMAN<span className="text-[#D7BD78]">.</span> ACADEMY</div>
            <p className="mt-4 max-w-sm text-xs leading-8 text-[#8293A6]">یادگیری عمیق، مهارت کاربردی و رشد حرفه‌ای؛ با همراهی رادمان در مسیر ساختن آینده.</p>
          </div>
          <div><h2 className="text-xs font-extrabold text-white">دسترسی سریع</h2><div className="mt-4 flex flex-col gap-3 text-xs text-[#8293A6]"><Link href="/academy/courses" className="hover:text-[#D7BD78]">همه دوره‌ها</Link><Link href="/academy/instructors" className="hover:text-[#D7BD78]">مدرس‌های آکادمی</Link><Link href="/academy/teach" className="hover:text-[#D7BD78]">همکاری به‌عنوان مدرس</Link></div></div>
          <div><h2 className="text-xs font-extrabold text-white">ارتباط با رادمان</h2><a href="mailto:academy@radmanict.ir" className="mt-4 inline-block text-xs text-[#D7BD78]" dir="ltr">academy@radmanict.ir</a><p className="mt-3 text-[10px] text-[#687B90]">بخشی از خانواده Radman ICT</p></div>
        </div>
        <div className="border-t border-white/[.06] px-5 py-5 text-center text-[10px] text-[#62748A]">© {new Date().getFullYear()} Radman Academy. All rights reserved.</div>
      </footer>
    </div>
  );
}
