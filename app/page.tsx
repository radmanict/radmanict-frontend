import { Suspense } from "react";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import ParticleNetwork from "@/components/particle-network";
import CurrentYear from "@/components/current-year";
import HomeHeroText from "@/components/home-hero-text";
import HomeHeroCards from "@/components/home-hero-cards";
import BusinessDomains from "@/components/business-domains";
import HomeEnterpriseSolutions from "@/components/home-enterprise-solutions";
import AcademySection from "@/components/academy-section";
import AcademyBlogActions from "@/components/academy-blog-actions";
const steps = [
  ["01", "شناخت نیاز", "شنیدن، تحلیل و تعریف دقیق مسئله"],
  ["02", "طراحی راهکار", "انتخاب معماری متناسب و آینده‌نگر"],
  ["03", "اجرا و استقرار", "پیاده‌سازی دقیق همراه با مستندسازی"],
  ["04", "پشتیبانی", "همراهی برای پایداری و توسعه مستمر"],
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b1220] text-[#f4f5ef]">
      <ParticleNetwork />
      <div className="site-grid pointer-events-none fixed inset-0 opacity-30" />
      <SiteHeader />

      <section className="radman-hero relative mx-auto w-full max-w-7xl px-4 pb-8 pt-5 sm:px-6 lg:px-10 lg:pt-7">
        <div className="radman-hero-shell relative grid items-center gap-8 overflow-visible py-5 lg:grid-cols-[1.08fr_.92fr] lg:gap-10 lg:py-8">
          <div className="radman-hero-copy relative z-20 text-right">
            <HomeHeroText />
            <HomeHeroCards variant="features" />
          </div>
          <div className="radman-hero-art relative mx-auto flex aspect-[1.02/1] w-full max-w-[650px] items-center justify-center">
            <svg viewBox="0 0 620 560" className="relative z-10 h-full w-full overflow-visible" role="img" aria-label="تصویرسازی اختصاصی رادمان از دنیای طراحی وب، علم داده و آموزش">
              <defs>
                <linearGradient id="foxBody" x1="120" y1="70" x2="490" y2="500" gradientUnits="userSpaceOnUse"><stop stopColor="#CAAFDC"/><stop offset=".52" stopColor="#A37FC2"/><stop offset="1" stopColor="#342855"/></linearGradient>
                <linearGradient id="foxScreen" x1="180" y1="150" x2="430" y2="390" gradientUnits="userSpaceOnUse"><stop stopColor="#1B50B2"/><stop offset="1" stopColor="#342855"/></linearGradient>
                <linearGradient id="foxAccent" x1="100" y1="100" x2="300" y2="450" gradientUnits="userSpaceOnUse"><stop stopColor="#F80C1A"/><stop offset="1" stopColor="#B9293A"/></linearGradient>
                <filter id="softShadow" x="30" y="30" width="560" height="500" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="17"/></filter>
              </defs>
              <ellipse cx="315" cy="462" rx="190" ry="36" fill="#342855" opacity=".13" filter="url(#softShadow)"/>
              <path d="M92 310C80 198 174 82 302 74c129-8 235 87 240 213 5 124-85 219-219 225C187 518 100 429 92 310Z" fill="#CAAFDC" opacity=".22"/>
              <circle cx="450" cy="118" r="44" fill="#F80C1A" opacity=".10"/><circle cx="132" cy="390" r="26" fill="#1B50B2" opacity=".12"/>
              <path d="M135 375 170 176Q176 145 210 145H421Q453 145 457 178L488 375Q493 405 461 410H166Q128 408 135 375Z" fill="url(#foxBody)" opacity=".98"/>
              <path d="M167 181Q170 164 194 164H429Q450 164 454 186L478 354H144L167 181Z" fill="#FDFBFC"/>
              <rect x="177" y="190" width="270" height="148" rx="20" fill="url(#foxScreen)"/>
              <rect x="196" y="208" width="232" height="112" rx="12" fill="#FDFBFC" opacity=".08"/>
              <circle cx="211" cy="224" r="4" fill="#F80C1A"/><circle cx="225" cy="224" r="4" fill="#CAAFDC"/><circle cx="239" cy="224" r="4" fill="#A37FC2"/>
              <path d="M207 255H277M207 273H248M207 291H292" stroke="#CAAFDC" strokeWidth="7" strokeLinecap="round" opacity=".9"/>
              <path d="m325 283 24-23 22 15 31-37" stroke="#F8B5C0" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><circle cx="402" cy="238" r="6" fill="#F80C1A"/>
              <path d="M110 379H510L478 414Q470 423 451 423H169Q150 423 140 411L110 379Z" fill="#342855"/>
              <path d="M245 389H375L363 402H257L245 389Z" fill="#A37FC2"/>
              <g transform="translate(255 42)"><path d="M48 0 59 31 91 39 61 53 53 86 39 56 7 47 37 34 48 0Z" fill="#F80C1A"/><circle cx="48" cy="43" r="9" fill="#FDFBFC"/></g>
              <g transform="translate(55 155)"><rect width="104" height="86" rx="22" fill="#FDFBFC" stroke="#E8E1EF" strokeWidth="2"/><path d="M25 55 42 37 55 48 78 24" stroke="#1B50B2" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><circle cx="78" cy="24" r="6" fill="#F80C1A"/></g>
              <g transform="translate(458 315)"><rect width="112" height="90" rx="23" fill="#FDFBFC" stroke="#E8E1EF" strokeWidth="2"/><circle cx="56" cy="45" r="24" stroke="#A37FC2" strokeWidth="8"/><path d="M56 21A24 24 0 0 1 79 38" stroke="#F80C1A" strokeWidth="8" strokeLinecap="round"/><circle cx="56" cy="45" r="7" fill="#1B50B2"/></g>
              <path d="M110 265 143 265M448 135 482 135M486 250 525 250" stroke="#A37FC2" strokeWidth="2" strokeDasharray="4 7" strokeLinecap="round"/>
              <circle cx="110" cy="265" r="5" fill="#F80C1A"/><circle cx="482" cy="135" r="5" fill="#1B50B2"/><circle cx="525" cy="250" r="5" fill="#A37FC2"/>
            </svg>
            <HomeHeroCards variant="callouts" />
          </div>
        </div>
      </section>
<Suspense fallback={<section id="services" className="business-domains bd-section relative border-y border-white/[.06] bg-[#091321]"><div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32"><div className="mb-14 h-20 max-w-2xl animate-pulse rounded-2xl bg-white/[.04]" /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 7 }, (_, index) => <div key={index} className="min-h-64 animate-pulse rounded-3xl border border-white/[.06] bg-white/[.025]" />)}</div></div></section>}><BusinessDomains /></Suspense>
      <HomeEnterpriseSolutions />
      <AcademySection />
      <section className="radman-blog-section">
        <div className="radman-blog-shell mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="radman-blog-panel">
            <span aria-hidden="true" className="radman-blog-orbit radman-blog-orbit-large" />
            <span aria-hidden="true" className="radman-blog-orbit radman-blog-orbit-small" />
            <div className="radman-blog-intro">
              <div>
                <h2>از گوشه و اطراف دنیای برنامه‌نویسی</h2>
                <p>ایده‌ها، تجربه‌ها و تازه‌ترین مطالب دنیای فناوری و برنامه‌نویسی را دنبال کنید؛ مجموعه‌ای از نوشته‌های منتخب برای الهام گرفتن و به‌روز ماندن.</p>
                <Link href="/academy/blog" className="radman-blog-all">مشاهده همه مطالب <span>←</span></Link>
              </div>
            </div>
          <div className="radman-blog-grid">
            <article className="radman-blog-card">
              <Link className="radman-blog-cover" href="https://roocket.ir/articles/vibe-coding-open-source/" aria-label="Vibe Coding در حال نابود کردن پروژه‌های متن‌باز است"><img src="https://mdb.ad-hoc-news.de/bild/bild-2530596_1200_675.webp" alt="Vibe Coding و پروژه‌های متن‌باز" loading="lazy"/></Link>
              <div className="radman-blog-card-body">
                <div className="radman-blog-title-wrap"><h3><Link href="https://roocket.ir/articles/vibe-coding-open-source/">Vibe Coding در حال نابود کردن پروژه‌های متن‌باز است</Link></h3></div>
                <div className="radman-blog-author-row"><div className="radman-blog-author"><img src="https://static.roocket.ir/images/avatar/2024/6/3/qNljtY1edz70ebJRCsvRisMfMHmib1PXtmRQJ7.png" alt="ارسطو عباسی"/><Link href="https://roocket.ir/@arastoo/" target="_blank" rel="noopener noreferrer" aria-label="مشاهده پروفایل ارسطو عباسی">ارسطو عباسی</Link></div><Link className="radman-blog-category" href="/academy/blog?category=artificial-intelligence"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1"/><circle cx="12" cy="12" r="4"/></svg><span>هوش مصنوعی</span></Link></div>
                <AcademyBlogActions articleUrl="https://roocket.ir/articles/vibe-coding-open-source/" initialComments={0} initialLikes={8} readingTime="10 دقیقه"/>
              </div>
            </article>
            <article className="radman-blog-card">
              <Link className="radman-blog-cover" href="https://roocket.ir/articles/slint-and-the-nodejs-event-loop/" aria-label="چرا ادغام Event Loopها کار ساده‌ای نیست؟"><img src="https://admin.wac.co/uploads/Node_js_Architecture_7486a783aa.jpg" alt="کدنویسی و Event Loop در Node.js" loading="lazy"/></Link>
              <div className="radman-blog-card-body">
                <div className="radman-blog-title-wrap"><h3><Link href="https://roocket.ir/articles/slint-and-the-nodejs-event-loop/">چرا ادغام Event Loopها کار ساده‌ای نیست؟</Link></h3></div>
                <div className="radman-blog-author-row"><div className="radman-blog-author"><img src="https://static.roocket.ir/images/avatar/2024/6/3/qNljtY1edz70ebJRCsvRisMfMHmib1PXtmRQJ7.png" alt="ارسطو عباسی"/><Link href="https://roocket.ir/@arastoo/" target="_blank" rel="noopener noreferrer" aria-label="مشاهده پروفایل ارسطو عباسی">ارسطو عباسی</Link></div><Link className="radman-blog-category" href="/academy/blog?category=nodejs"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 14"/></svg><span>نودجی‌اس</span></Link></div>
                <AcademyBlogActions articleUrl="https://roocket.ir/articles/slint-and-the-nodejs-event-loop/" initialComments={0} initialLikes={4} readingTime="14 دقیقه"/>
              </div>
            </article>
            <article className="radman-blog-card">
              <Link className="radman-blog-cover" href="https://roocket.ir/articles/one-year-of-gomobile/" aria-label="تجربه یک سال توسعه اپلیکیشن موبایل با GoMobile"><img src="https://www.mytectra.com/hubfs/mytectra%20blog/Go-Language-Building-Scalable-and-High-Performance-Applications.jpg" alt="توسعه اپلیکیشن موبایل با GoMobile" loading="lazy"/></Link>
              <div className="radman-blog-card-body">
                <div className="radman-blog-title-wrap"><h3><Link href="https://roocket.ir/articles/one-year-of-gomobile/">تجربه یک سال توسعه اپلیکیشن موبایل با GoMobile</Link></h3></div>
                <div className="radman-blog-author-row"><div className="radman-blog-author"><img src="https://static.roocket.ir/images/avatar/2024/6/3/qNljtY1edz70ebJRCsvRisMfMHmib1PXtmRQJ7.png" alt="ارسطو عباسی"/><Link href="https://roocket.ir/@arastoo/" target="_blank" rel="noopener noreferrer" aria-label="مشاهده پروفایل ارسطو عباسی">ارسطو عباسی</Link></div><Link className="radman-blog-category" href="/academy/blog?category=mobile-development"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10 5h4m-3 13h2"/></svg><span>برنامه‌نویسی موبایل</span></Link></div>
                <AcademyBlogActions articleUrl="https://roocket.ir/articles/one-year-of-gomobile/" initialComments={0} initialLikes={6} readingTime="17 دقیقه"/>
              </div>
            </article>
            <article className="radman-blog-card">
              <Link className="radman-blog-cover" href="https://roocket.ir/articles/how-openai-scaled-to-800-million/" aria-label="چگونه OpenAI با PostgreSQL به ۸۰۰ میلیون کاربر رسید؟"><img src="https://miro.medium.com/1%2AnWRMecCtdOLeLGQTGgkakw.png" alt="پایگاه داده PostgreSQL" loading="lazy"/></Link>
              <div className="radman-blog-card-body">
                <div className="radman-blog-title-wrap"><h3><Link href="https://roocket.ir/articles/how-openai-scaled-to-800-million/">چگونه OpenAI با PostgreSQL به ۸۰۰ میلیون کاربر رسید؟</Link></h3></div>
                <div className="radman-blog-author-row"><div className="radman-blog-author"><img src="https://static.roocket.ir/images/avatar/2024/6/3/qNljtY1edz70ebJRCsvRisMfMHmib1PXtmRQJ7.png" alt="ارسطو عباسی"/><Link href="https://roocket.ir/@arastoo/" target="_blank" rel="noopener noreferrer" aria-label="مشاهده پروفایل ارسطو عباسی">ارسطو عباسی</Link></div><Link className="radman-blog-category" href="/academy/blog?category=database"><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg><span>دیتابیس</span></Link></div>
                <AcademyBlogActions articleUrl="https://roocket.ir/articles/how-openai-scaled-to-800-million/" initialComments={0} initialLikes={5} readingTime="20 دقیقه"/>
              </div>
            </article>
          </div>
          </div>
        </div>
      </section>


      <section id="about" className="relative border-y border-white/[.07] bg-[#0d1b2a] py-24 lg:py-28"><div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-10"><div><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-[#D4AF37]" dir="ltr">ABOUT RADMAN</p><h2 className="text-3xl font-bold leading-[1.7] sm:text-4xl">نگاه مهندسی،<br /><span className="text-[#D4AF37]">راهکار ماندگار.</span></h2><p className="mt-6 max-w-xl text-sm leading-9 text-white/50">در رادمان، فناوری فقط مجموعه‌ای از ابزارها نیست؛ بستری برای تصمیم‌گیری بهتر، عملکرد پایدارتر و خلق ارزش واقعی است. ما با ترکیب دانش فنی، شناخت نیاز سازمان و اجرای منظم، راهکارهایی متناسب با امروز و آماده برای فردا ارائه می‌کنیم.</p><a href="#contact" className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-[#D4AF37]">همکاری با رادمان <span>←</span></a></div><div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{["تحلیل و طراحی زیرساخت","پیاده‌سازی شبکه‌های امن","توسعه سامانه‌های اختصاصی","پشتیبانی و نگهداری مستمر"].map((item,i)=><div key={item} className="flex min-h-32 flex-col justify-between rounded-xl border border-white/[.08] bg-white/[.025] p-6"><span className="text-xs text-[#D4AF37]/70">0{i+1}</span><span className="text-sm font-semibold text-white/80">{item}</span></div>)}</div></div></section>

      <section id="process" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28"><div className="mb-12"><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-[#D4AF37]" dir="ltr">HOW WE WORK</p><h2 className="text-3xl font-bold sm:text-4xl">از ایده تا <span className="text-white/35">نتیجه</span></h2></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([n,t,d])=><div key={n} className="border-t border-[#D4AF37]/30 py-6"><span className="text-xs text-[#D4AF37]" dir="ltr">{n}</span><h3 className="mt-7 text-lg font-bold">{t}</h3><p className="mt-3 text-sm leading-7 text-white/40">{d}</p></div>)}</div></section>

      <section id="contact" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10"><div className="rounded-[2rem] border border-[#D4AF37]/15 bg-gradient-to-br from-[#172018] to-[#0b1220] p-8 sm:p-14"><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-[#D4AF37]" dir="ltr">LET&apos;S BUILD WHAT&apos;S NEXT</p><div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><div><h2 className="max-w-2xl text-3xl font-bold leading-[1.6] sm:text-4xl">برای قدم بعدی کسب‌وکارتان آماده‌اید؟</h2><p className="mt-4 text-sm leading-8 text-white/50">درباره نیاز سازمانتان با ما گفتگو کنید.</p></div><a href="mailto:info@radmanict.ir" className="inline-flex w-fit items-center gap-4 rounded-full bg-[#D4AF37] px-7 py-4 text-sm font-bold text-[#10140e] transition hover:bg-[#E5C76B]">ارتباط با رادمان <span>↖</span></a></div></div></section>

      <footer className="border-t border-white/10 bg-[#080e18]"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-10"><div><a href="#" className="text-xl font-black tracking-[.2em]" dir="ltr">RADMAN<span className="text-[#00d4ff]"> ICT.</span></a><p className="mt-4 text-sm leading-8 text-white/40">شرکت توسعه فناوری رادمان ایرانیان<br />راهکارهای هوشمند فناوری اطلاعات</p></div><div className="text-sm text-white/50"><p className="mb-3 text-[10px] tracking-[.2em] text-[#D4AF37]" dir="ltr">CONTACT</p><a href="mailto:info@radmanict.ir" className="text-lg text-white transition hover:text-[#D4AF37]" dir="ltr">info@radmanict.ir</a><p className="mt-5 text-xs text-white/30" dir="ltr">© <CurrentYear /> Radman ICT. All rights reserved.</p></div></div></footer>
    </main>
  );
}
