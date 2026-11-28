import SiteHeader from "@/components/site-header";
import ParticleNetwork from "@/components/particle-network";
import CurrentYear from "@/components/current-year";
const services = [
  { n: "01", icon: "⌘", title: "زیرساخت و شبکه", body: "طراحی، پیاده‌سازی و پشتیبانی شبکه‌های سازمانی، سرورها و زیرساخت ارتباطی." },
  { n: "02", icon: "◉", title: "امنیت و نظارت تصویری", body: "راهکارهای دوربین مداربسته، کنترل تردد و حفاظت هوشمند برای سازمان‌ها." },
  { n: "03", icon: "⌁", title: "طراحی وب و نرم‌افزار", body: "وب‌سایت‌های اختصاصی و سامانه‌های تحت وب متناسب با فرایندهای کسب‌وکار." },
  { n: "04", icon: "↗", title: "مشاوره و پشتیبانی IT", body: "ارزیابی، نگهداری و بهینه‌سازی فناوری اطلاعات با رویکردی قابل اتکا." },
];

const steps = [
  ["01", "شناخت نیاز", "شنیدن، تحلیل و تعریف دقیق مسئله"],
  ["02", "طراحی راهکار", "انتخاب معماری متناسب و آینده‌نگر"],
  ["03", "اجرا و استقرار", "پیاده‌سازی دقیق همراه با مستندسازی"],
  ["04", "پشتیبانی", "همراهی برای پایداری و توسعه مستمر"],
];

export default function Home() {
  return (
    <main dir="rtl" className="relative min-h-screen overflow-hidden bg-[#0b1220] text-[#f4f5ef]">
      <ParticleNetwork />
      <div className="site-grid pointer-events-none fixed inset-0 opacity-30" />
      <SiteHeader />

      <section className="radman-hero relative mx-auto w-full max-w-7xl px-4 pb-8 pt-5 sm:px-6 lg:px-10 lg:pt-7">
        <div className="radman-hero-shell relative grid items-center gap-8 overflow-visible py-5 lg:grid-cols-[1.08fr_.92fr] lg:gap-10 lg:py-8">
          <div className="radman-hero-copy relative z-20 text-right">
            <div className="mb-5 inline-flex items-center gap-2 text-[12px] font-bold text-[#1B50B2]"><span className="h-2 w-2 rounded-full bg-[#B9293A] shadow-[0_0_0_5px_rgba(185,41,58,.10)]"/> راهکارهای دیجیتال برای فردا</div>
            <h1 className="max-w-xl text-[2rem] font-black leading-[1.55] tracking-tight text-[#342855] sm:text-[2.5rem] lg:text-[3rem]">فناوری را<br/><span className="text-[#1B50B2]">متفاوت تجربه کنید.</span></h1>
            <p className="mt-4 max-w-lg text-sm leading-8 text-[#687287] sm:text-[15px]">از ایده تا اجرا؛ تجربه‌های دیجیتال می‌سازیم، داده‌ها را به بینش تبدیل می‌کنیم و مسیر یادگیری را هموار می‌کنیم.</p>
            <div className="radman-hero-actions mt-6 flex flex-wrap items-center justify-start gap-3"><a href="/services" className="radman-primary-action"><span>شروع همکاری</span><span className="radman-action-arrow">↗</span></a><a href="#about" className="radman-secondary-action"><span className="radman-secondary-mark">✳</span><span>درباره رادمان</span></a></div>
            <div className="radman-feature-grid mt-8 grid max-w-[540px] grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="radman-feature-card"><span className="radman-feature-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 9l2 2-2 2M12 13h5"/></svg></span><strong>طراحی وب</strong><small>تجربه دیجیتال</small></div>
              <div className="radman-feature-card"><span className="radman-feature-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 6-7"/></svg></span><strong>علم داده</strong><small>تحلیل هوشمند</small></div>
              <div className="radman-feature-card"><span className="radman-feature-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="M8 7h8M8 11h6"/></svg></span><strong>آموزش</strong><small>یادگیری کاربردی</small></div>
              <div className="radman-feature-card"><span className="radman-feature-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg></span><strong>زیرساخت IT</strong><small>شبکه و امنیت</small></div>
            </div>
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
            <div className="radman-callout-card radman-callout-one"><span className="radman-callout-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 9l2 2-2 2M12 13h5"/></svg></span><span className="radman-callout-copy"><b>WEB & SOFTWARE</b><small>طراحی وب و توسعه نرم‌افزار</small></span></div>
            <div className="radman-callout-card radman-callout-two"><span className="radman-callout-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg></span><span className="radman-callout-copy"><b>NETWORK & SECURITY</b><small>شبکه، زیرساخت و امنیت</small></span></div>
            <div className="radman-callout-card radman-callout-three"><span className="radman-callout-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 6-7"/></svg></span><span className="radman-callout-copy"><b>DATA SCIENCE</b><small>علم داده و هوشمندسازی</small></span></div>
            <div className="radman-callout-card radman-callout-four"><span className="radman-callout-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 10v6M2 10v6M6 12h12M12 3l3 4H9l3-4ZM5 21h14M7 16v5m10-5v5"/></svg></span><span className="radman-callout-copy"><b>ACADEMY</b><small>آموزش و توسعه مهارت</small></span></div>
          </div>
        </div>
      </section>
<section id="services" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-[#D4AF37]" dir="ltr">WHAT WE DO</p><h2 className="text-3xl font-bold sm:text-4xl">راهکارهایی برای <span className="text-white/35">دنیای متصل</span></h2></div><p className="max-w-md text-sm leading-8 text-white/45">از زیرساخت تا تجربه دیجیتال؛ خدمات تخصصی فناوری اطلاعات برای رشد مطمئن کسب‌وکار شما.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{services.map((s) => <article key={s.n} className="group rounded-2xl border border-white/[.08] bg-white/[.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/[.04]"><div className="mb-10 flex items-center justify-between"><span className="text-3xl text-[#D4AF37]">{s.icon}</span><span className="text-xs tracking-widest text-white/25" dir="ltr">{s.n}</span></div><h3 className="mb-3 text-lg font-bold">{s.title}</h3><p className="text-sm leading-8 text-white/45">{s.body}</p><div className="mt-7 h-px w-8 bg-[#D4AF37]/60 transition-all group-hover:w-16" /></article>)}</div>
      </section>

      <section id="about" className="relative border-y border-white/[.07] bg-[#0d1b2a] py-24 lg:py-28"><div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-10"><div><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-[#D4AF37]" dir="ltr">ABOUT RADMAN</p><h2 className="text-3xl font-bold leading-[1.7] sm:text-4xl">نگاه مهندسی،<br /><span className="text-[#D4AF37]">راهکار ماندگار.</span></h2><p className="mt-6 max-w-xl text-sm leading-9 text-white/50">در رادمان، فناوری فقط مجموعه‌ای از ابزارها نیست؛ بستری برای تصمیم‌گیری بهتر، عملکرد پایدارتر و خلق ارزش واقعی است. ما با ترکیب دانش فنی، شناخت نیاز سازمان و اجرای منظم، راهکارهایی متناسب با امروز و آماده برای فردا ارائه می‌کنیم.</p><a href="#contact" className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-[#D4AF37]">همکاری با رادمان <span>←</span></a></div><div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{["تحلیل و طراحی زیرساخت","پیاده‌سازی شبکه‌های امن","توسعه سامانه‌های اختصاصی","پشتیبانی و نگهداری مستمر"].map((item,i)=><div key={item} className="flex min-h-32 flex-col justify-between rounded-xl border border-white/[.08] bg-white/[.025] p-6"><span className="text-xs text-[#D4AF37]/70">0{i+1}</span><span className="text-sm font-semibold text-white/80">{item}</span></div>)}</div></div></section>

      <section id="process" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28"><div className="mb-12"><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-[#D4AF37]" dir="ltr">HOW WE WORK</p><h2 className="text-3xl font-bold sm:text-4xl">از ایده تا <span className="text-white/35">نتیجه</span></h2></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([n,t,d])=><div key={n} className="border-t border-[#D4AF37]/30 py-6"><span className="text-xs text-[#D4AF37]" dir="ltr">{n}</span><h3 className="mt-7 text-lg font-bold">{t}</h3><p className="mt-3 text-sm leading-7 text-white/40">{d}</p></div>)}</div></section>

      <section id="contact" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10"><div className="rounded-[2rem] border border-[#D4AF37]/15 bg-gradient-to-br from-[#172018] to-[#0b1220] p-8 sm:p-14"><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-[#D4AF37]" dir="ltr">LET&apos;S BUILD WHAT&apos;S NEXT</p><div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><div><h2 className="max-w-2xl text-3xl font-bold leading-[1.6] sm:text-4xl">برای قدم بعدی کسب‌وکارتان آماده‌اید؟</h2><p className="mt-4 text-sm leading-8 text-white/50">درباره نیاز سازمانتان با ما گفتگو کنید.</p></div><a href="mailto:info@radmanict.ir" className="inline-flex w-fit items-center gap-4 rounded-full bg-[#D4AF37] px-7 py-4 text-sm font-bold text-[#10140e] transition hover:bg-[#E5C76B]">ارتباط با رادمان <span>↖</span></a></div></div></section>

      <footer className="border-t border-white/10 bg-[#080e18]"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-10"><div><a href="#" className="text-xl font-black tracking-[.2em]" dir="ltr">RADMAN<span className="text-[#00d4ff]"> ICT.</span></a><p className="mt-4 text-sm leading-8 text-white/40">شرکت توسعه فناوری رادمان ایرانیان<br />راهکارهای هوشمند فناوری اطلاعات</p></div><div className="text-sm text-white/50"><p className="mb-3 text-[10px] tracking-[.2em] text-[#D4AF37]" dir="ltr">CONTACT</p><a href="mailto:info@radmanict.ir" className="text-lg text-white transition hover:text-[#D4AF37]" dir="ltr">info@radmanict.ir</a><p className="mt-5 text-xs text-white/30" dir="ltr">© <CurrentYear /> Radman ICT. All rights reserved.</p></div></div></footer>
    </main>
  );
}
