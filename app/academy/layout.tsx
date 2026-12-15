import type { Metadata } from "next";
import Link from "next/link";
import AcademyPreferences from "@/components/academy-preferences";
import { getPublicLocale } from "@/lib/server-locale";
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

export default async function AcademyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const english = (await getPublicLocale()) === "en";
  const localePrefix = english ? "/en" : "/fa";
  const localHref = (href: string) => localePrefix + (href === "/" ? "" : href);
  const localizedNav = english ? [{href:"/academy",label:"Home"},{href:"/academy/courses",label:"Courses"},{href:"/academy/online",label:"Live Classes"},{href:"/academy/categories",label:"Learning Paths"},{href:"/academy/instructors",label:"Instructors"},{href:"/academy/membership",label:"Membership"}] : nav;
  return (
    <div lang={english ? "en" : "fa"} dir={english ? "ltr" : "rtl"} className="academy-root min-h-screen bg-[#F7F7F4] text-[#171918] antialiased">
      <header className="academy-header relative z-50 mx-auto mt-5 w-[calc(100%-1.5rem)] max-w-[1320px] overflow-visible rounded-[30px] border border-slate-200/80 bg-white/85 text-slate-800 shadow-[0_24px_70px_rgba(15,23,42,.13),0_1px_0_rgba(255,255,255,.9)_inset] backdrop-blur-2xl sm:mt-7 sm:w-[calc(100%-3rem)] lg:w-[calc(100%-5rem)]">
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-[#00D4FF]/70 to-transparent" />
        <div className="pointer-events-none absolute -left-16 -top-20 h-44 w-44 rounded-full bg-[#00D4FF]/[.07] blur-3xl" />
        <div className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-[#D4AF37]/[.08] blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-7 lg:px-9">
        <div className="flex min-h-[68px] flex-wrap items-center justify-between gap-3 py-2">
          <Link href={localHref("/academy")} className="flex shrink-0 items-center gap-3" aria-label="آکادمی رادمان">
            <span className="academy-brand-mark grid h-11 w-11 place-items-center rounded-2xl bg-[#171918] text-xl font-black text-[#E8D9C6]">R</span>
            <span className="flex flex-col leading-none"><span className="text-[17px] font-black tracking-[.12em] text-[#171918]" dir="ltr">RADMAN<span className="text-[#9B6A2D]">.</span></span><span className="mt-1.5 text-[9px] font-bold tracking-[.28em] text-[#738996]" dir="ltr">ACADEMY</span></span>
          </Link>
          <nav aria-label="منوی آکادمی" className="hidden items-center gap-8 lg:flex">
            {localizedNav.map((item, i) => <Link key={item.href} href={localHref(item.href)} className={`academy-nav-link ${i === 0 ? "academy-nav-active" : ""}`}>{item.label}</Link>)}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <AcademyPreferences />
            <Link href={localHref("/academy/membership") + "?mode=login"} className="academy-login-link inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-extrabold" aria-label={english ? "Sign in" : "ورود"}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 17l5-5-5-5M15 12H3m9-8h6a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-6"/></svg>
              <span>{english ? "Sign in" : "ورود"}</span>
            </Link>
            <Link href={localHref("/academy/membership") + "?mode=register"} className="academy-register-link inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold" aria-label={english ? "Register" : "ثبت نام"}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m7-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm10-3v6m-3-3h6"/></svg>
              <span>{english ? "Register" : "ثبت نام"}</span>
              <span className="academy-register-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <nav aria-label="منوی موبایل آکادمی" className="flex gap-2 overflow-x-auto border-t border-[#171918]/[.06] px-5 py-2.5 lg:hidden">
          {localizedNav.map(item => <Link key={item.href} href={localHref(item.href)} className="shrink-0 rounded-full bg-white/70 px-4 py-1.5 text-[10px] font-bold text-[#58615F]">{item.label}</Link>)}
        </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="academy-footer academy-footer-premium">
        <div className="academy-footer-orbit academy-footer-orbit-one" aria-hidden="true"/><div className="academy-footer-orbit academy-footer-orbit-two" aria-hidden="true"/>
        <div className="academy-footer-shell mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="academy-footer-promise"><div><span>RADMAN ACADEMY / LEARN WITH PURPOSE</span><h2>{english ? "Your next skill can change your next chapter." : "مهارت بعدی تو، می‌تواند فصل بعدی مسیرت را بسازد."}</h2></div><Link href="/academy/courses">{english ? "Explore learning paths" : "کشف مسیرهای یادگیری"} <b>↗</b></Link></div>
          <div className="academy-footer-grid">
            <div className="academy-footer-identity"><Link href="/academy" className="academy-footer-logo" dir="ltr">RADMAN<span>.</span> ACADEMY</Link><p>{english ? "A learning environment built around practical skills, expert instructors and meaningful progress." : "محیطی برای یادگیری مهارت‌های کاربردی، همراهی مدرس‌های متخصص و پیشرفت واقعی؛ از اولین قدم تا تجربه حرفه‌ای."}</p><div className="academy-footer-socials" aria-label={english ? "Academy social media" : "شبکه‌های اجتماعی آکادمی"}>
              <a href="https://instagram.com/radmanict.ir" target="_blank" rel="noreferrer" aria-label="Instagram">ig</a>
              {process.env.NEXT_PUBLIC_SOCIAL_TELEGRAM_URL && <a href={process.env.NEXT_PUBLIC_SOCIAL_TELEGRAM_URL} target="_blank" rel="noreferrer" aria-label="Telegram">tg</a>}
              {process.env.NEXT_PUBLIC_SOCIAL_WHATSAPP_URL && <a href={process.env.NEXT_PUBLIC_SOCIAL_WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp">wa</a>}
              {process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL && <a href={process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>}
              {process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE_URL && <a href={process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE_URL} target="_blank" rel="noreferrer" aria-label="YouTube">yt</a>}
              {process.env.NEXT_PUBLIC_SOCIAL_APARAT_URL && <a href={process.env.NEXT_PUBLIC_SOCIAL_APARAT_URL} target="_blank" rel="noreferrer" aria-label="Aparat">ap</a>}
            </div></div>
            <div className="academy-footer-column"><h3>{english ? "Learning" : "یادگیری"}</h3><Link href="/academy/courses">{english ? "All courses" : "همه دوره‌ها"}</Link><Link href="/academy/online">{english ? "Live classes" : "کلاس‌های آنلاین"}</Link><Link href="/academy/membership">{english ? "Membership plans" : "اشتراک و عضویت ویژه"}</Link><Link href="/academy">{english ? "Learning paths" : "مسیرهای یادگیری"}</Link></div>
            <div className="academy-footer-column"><h3>{english ? "Community" : "همراهی و همکاری"}</h3><Link href="/academy/instructors">{english ? "Our instructors" : "مدرس‌های آکادمی"}</Link><Link href="/academy/teach">{english ? "Become an instructor" : "همکاری به‌عنوان مدرس"}</Link><Link href="/academy/membership">{english ? "Student account" : "حساب کاربری دانشجو"}</Link><Link href="/blog">{english ? "Radman Journal" : "مجله رادمان"}</Link></div>
            <div className="academy-footer-help"><h3>{english ? "Need a hand?" : "به راهنمایی نیاز دارید؟"}</h3><p>{english ? "For course guidance, learning support or instructor inquiries, contact our team." : "برای انتخاب دوره، راهنمایی آموزشی یا پیگیری درخواست تدریس با تیم آکادمی در ارتباط باشید."}</p><a href="mailto:academy@radmanict.ir" dir="ltr">academy@radmanict.ir <b>↗</b></a><span>{english ? "A part of Radman ICT" : "عضوی از خانواده توسعه فناوری رادمان"}</span></div>
          </div>
          <div className="academy-footer-bottom"><span>© {new Date().getFullYear()} RADMAN ACADEMY. {english ? "ALL RIGHTS RESERVED." : "تمامی حقوق محفوظ است."}</span><Link href="/">{english ? "RADMAN ICT MAIN SITE ↗" : "وب‌سایت اصلی رادمان ↗"}</Link><span>{english ? "LEARN. BUILD. EVOLVE." : "یاد بگیر. بساز. رشد کن."}</span></div>
        </div>
      </footer>
    </div>
  );
}
