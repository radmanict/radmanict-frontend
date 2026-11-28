import SiteHeader from "@/components/site-header";
import ParticleNetwork from "@/components/particle-network";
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

      <section className="radman-hero relative isolate grid w-full min-h-0 max-w-7xl items-center gap-6 overflow-hidden px-5 py-6 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:px-10 lg:py-8">
        
        <div className="relative z-10">
          <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/25 bg-[#D4AF37]/[.07] px-4 py-2 text-xs text-[#E5C76B]"><span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF] shadow-[0_0_12px_#00d4ff]" /> شریک فناوری و تحول دیجیتال سازمان‌ها</div>
          <h1 className="max-w-2xl text-3xl font-black leading-[1.55] tracking-tight sm:text-[2.35rem] lg:text-[2.85rem]">طراحی تجربه‌های دیجیتال،<br /><span className="bg-gradient-to-l from-[#F0D47A] via-[#D4AF37] to-[#00D4FF] bg-clip-text text-transparent">تصمیم‌سازی هوشمند با داده.</span></h1>
          <p className="mt-4 max-w-xl text-sm leading-8 text-white/60 sm:text-base">از ایده تا اجرا؛ وب‌سایت‌های متمایز می‌سازیم، از داده بینش استخراج می‌کنیم و دانش را به مهارت تبدیل می‌کنیم.</p>
          <div className="mt-5 flex flex-wrap items-center gap-3"><a href="/services" className="rounded-full bg-gradient-to-l from-[#D4AF37] to-[#F0D47A] px-6 py-3.5 text-[13px] font-bold text-[#10140e] shadow-[0_12px_35px_rgba(212,175,55,.16)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(212,175,55,.25)]">کشف راهکارهای رادمان <span className="mr-3">←</span></a><a href="#about" className="rounded-full border border-white/15 bg-white/[.025] px-6 py-3.5 text-[13px] text-white/75 transition hover:border-[#00D4FF]/40 hover:text-[#00D4FF]">چرا رادمان؟</a></div>
          <div className="mt-6 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-5">
            <div><p className="text-[13px] font-bold text-[#E5C76B]">طراحی وب</p><p className="mt-1 text-[10px] text-white/45">وب‌سایت و سامانه</p></div>
            <div><p className="text-[13px] font-bold text-[#E5C76B]">علم داده</p><p className="mt-1 text-[10px] text-white/45">تحلیل و هوشمندسازی</p></div>
            <div><p className="text-[13px] font-bold text-[#E5C76B]">آموزش</p><p className="mt-1 text-[10px] text-white/45">یادگیری مهارت‌محور</p></div>
          </div>
        </div>
        <div className="hero-visual relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center" aria-label="تصویر سه‌بعدی مفهومی از طراحی وب، علم داده و آموزش">
          <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(0,212,255,.16),rgba(212,175,55,.07)_45%,transparent_72%)] blur-xl" />
          <div className="absolute inset-[12%] rounded-full border border-white/10" />
          <div className="absolute inset-[22%] rounded-full border border-dashed border-[#00D4FF]/25" />
          <svg viewBox="0 0 560 560" className="relative z-10 h-full w-full overflow-visible" fill="none" role="img" aria-label="ساختار سه‌بعدی شیشه‌ای متشکل از لایه‌های دیجیتال">
            <defs>
              <linearGradient id="glassMain" x1="120" y1="70" x2="430" y2="490" gradientUnits="userSpaceOnUse"><stop stopColor="#C9F7FF" stopOpacity=".88"/><stop offset=".35" stopColor="#2B9BB9" stopOpacity=".42"/><stop offset="1" stopColor="#10283D" stopOpacity=".92"/></linearGradient>
              <linearGradient id="glassGold" x1="180" y1="120" x2="400" y2="430" gradientUnits="userSpaceOnUse"><stop stopColor="#F4D987" stopOpacity=".9"/><stop offset="1" stopColor="#B78A2A" stopOpacity=".16"/></linearGradient>
              <linearGradient id="glassEdge" x1="90" y1="100" x2="470" y2="470" gradientUnits="userSpaceOnUse"><stop stopColor="#E4FCFF"/><stop offset=".5" stopColor="#00D4FF"/><stop offset="1" stopColor="#D4AF37"/></linearGradient>
              <filter id="glassShadow" x="30" y="30" width="500" height="500" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="18"/></filter>
              <filter id="glassGlow" x="60" y="60" width="440" height="440" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="5"/></filter>
            </defs>
            <ellipse cx="282" cy="454" rx="160" ry="34" fill="#00D4FF" fillOpacity=".12" filter="url(#glassShadow)"/>
            <path d="M280 75 440 166 440 350 280 443 120 350 120 166 280 75Z" stroke="url(#glassEdge)" strokeOpacity=".52" strokeWidth="1.2"/>
            <path d="M280 75V443M120 166 440 350M440 166 120 350" stroke="#9BEFFF" strokeOpacity=".22" strokeWidth="1"/>
            <g transform="translate(0 3)">
              <path d="M280 120 390 184 280 248 170 184 280 120Z" fill="url(#glassMain)" fillOpacity=".28" stroke="#B8F4FF" strokeOpacity=".72"/>
              <path d="M170 184 280 248V365L170 301V184Z" fill="#0F334A" fillOpacity=".72" stroke="#8DEAFF" strokeOpacity=".55"/>
              <path d="M390 184 280 248V365L390 301V184Z" fill="#173B4C" fillOpacity=".66" stroke="#D4AF37" strokeOpacity=".55"/>
              <path d="M170 301 280 365 390 301 280 237 170 301Z" fill="#10283D" fillOpacity=".8" stroke="#B6F4FF" strokeOpacity=".55"/>
              <path d="M280 120 390 184 280 248 170 184 280 120Z" stroke="url(#glassEdge)" strokeWidth="2"/>
              <path d="M193 185 280 135 366 185M193 300 280 350 366 300" stroke="white" strokeOpacity=".22"/>
              <path d="M215 184 280 146 345 184 280 222 215 184Z" fill="#D9F9FF" fillOpacity=".08" stroke="#D9F9FF" strokeOpacity=".52"/>
              <circle cx="280" cy="184" r="13" fill="#D4AF37" fillOpacity=".92"/>
              <circle cx="280" cy="184" r="24" stroke="#00D4FF" strokeOpacity=".7"/>
              <path d="M280 161V207M257 184H303" stroke="#F8E8B4" strokeOpacity=".8"/>
            </g>
            <g fill="#BDEFFF">
              <circle cx="120" cy="166" r="4"/><circle cx="440" cy="166" r="4"/><circle cx="440" cy="350" r="4"/><circle cx="120" cy="350" r="4"/><circle cx="280" cy="75" r="4"/><circle cx="280" cy="443" r="4"/>
            </g>
            <g transform="translate(38 210)">
              <rect width="126" height="82" rx="15" fill="#10253A" fillOpacity=".92" stroke="#00D4FF" strokeOpacity=".52"/>
              <rect x="14" y="14" width="98" height="7" rx="3.5" fill="#DDF9FF" fillOpacity=".55"/>
              <rect x="14" y="32" width="61" height="5" rx="2.5" fill="#00D4FF" fillOpacity=".75"/>
              <rect x="14" y="45" width="82" height="5" rx="2.5" fill="#DDF9FF" fillOpacity=".28"/>
              <rect x="14" y="58" width="46" height="5" rx="2.5" fill="#D4AF37" fillOpacity=".8"/>
            </g>
            <g transform="translate(397 250)">
              <rect width="125" height="91" rx="15" fill="#10253A" fillOpacity=".94" stroke="#D4AF37" strokeOpacity=".55"/>
              <path d="M15 70V50L34 38 51 48 69 22 88 34 108 12" stroke="#00D4FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M15 70H109" stroke="white" strokeOpacity=".2"/>
              <circle cx="69" cy="22" r="4" fill="#D4AF37"/>
            </g>
            <g transform="translate(216 32)">
              <rect width="128" height="48" rx="14" fill="#10253A" fillOpacity=".92" stroke="#BDEFFF" strokeOpacity=".42"/>
              <circle cx="23" cy="24" r="8" fill="#D4AF37"/>
              <path d="M43 18H109M43 29H91" stroke="#DDF9FF" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round"/>
            </g>
            <path d="M164 250 190 250M390 294 397 294M280 80V110" stroke="url(#glassEdge)" strokeWidth="1.3" strokeDasharray="3 5"/>
          </svg>
          <div className="hero-float-card absolute bottom-[8%] left-[5%] rounded-xl border border-white/10 bg-[#101D2D]/90 px-3 py-2 shadow-xl backdrop-blur-xl"><span className="block text-[8px] tracking-[.18em] text-[#D4AF37]" dir="ltr">DIGITAL CRAFT</span><span className="mt-1 block text-[10px] text-white/75">طراحی تا یادگیری</span></div>
        </div>
        <div className="absolute bottom-0 left-5 right-5 h-px bg-gradient-to-l from-transparent via-white/15 to-transparent sm:left-8 sm:right-8 lg:left-10 lg:right-10" />
      </section>

      <section id="services" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-[#D4AF37]" dir="ltr">WHAT WE DO</p><h2 className="text-3xl font-bold sm:text-4xl">راهکارهایی برای <span className="text-white/35">دنیای متصل</span></h2></div><p className="max-w-md text-sm leading-8 text-white/45">از زیرساخت تا تجربه دیجیتال؛ خدمات تخصصی فناوری اطلاعات برای رشد مطمئن کسب‌وکار شما.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{services.map((s) => <article key={s.n} className="group rounded-2xl border border-white/[.08] bg-white/[.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/[.04]"><div className="mb-10 flex items-center justify-between"><span className="text-3xl text-[#D4AF37]">{s.icon}</span><span className="text-xs tracking-widest text-white/25" dir="ltr">{s.n}</span></div><h3 className="mb-3 text-lg font-bold">{s.title}</h3><p className="text-sm leading-8 text-white/45">{s.body}</p><div className="mt-7 h-px w-8 bg-[#D4AF37]/60 transition-all group-hover:w-16" /></article>)}</div>
      </section>

      <section id="about" className="relative border-y border-white/[.07] bg-[#0d1b2a] py-24 lg:py-28"><div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-10"><div><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-[#D4AF37]" dir="ltr">ABOUT RADMAN</p><h2 className="text-3xl font-bold leading-[1.7] sm:text-4xl">نگاه مهندسی،<br /><span className="text-[#D4AF37]">راهکار ماندگار.</span></h2><p className="mt-6 max-w-xl text-sm leading-9 text-white/50">در رادمان، فناوری فقط مجموعه‌ای از ابزارها نیست؛ بستری برای تصمیم‌گیری بهتر، عملکرد پایدارتر و خلق ارزش واقعی است. ما با ترکیب دانش فنی، شناخت نیاز سازمان و اجرای منظم، راهکارهایی متناسب با امروز و آماده برای فردا ارائه می‌کنیم.</p><a href="#contact" className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-[#D4AF37]">همکاری با رادمان <span>←</span></a></div><div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{["تحلیل و طراحی زیرساخت","پیاده‌سازی شبکه‌های امن","توسعه سامانه‌های اختصاصی","پشتیبانی و نگهداری مستمر"].map((item,i)=><div key={item} className="flex min-h-32 flex-col justify-between rounded-xl border border-white/[.08] bg-white/[.025] p-6"><span className="text-xs text-[#D4AF37]/70">0{i+1}</span><span className="text-sm font-semibold text-white/80">{item}</span></div>)}</div></div></section>

      <section id="process" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28"><div className="mb-12"><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-[#D4AF37]" dir="ltr">HOW WE WORK</p><h2 className="text-3xl font-bold sm:text-4xl">از ایده تا <span className="text-white/35">نتیجه</span></h2></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([n,t,d])=><div key={n} className="border-t border-[#D4AF37]/30 py-6"><span className="text-xs text-[#D4AF37]" dir="ltr">{n}</span><h3 className="mt-7 text-lg font-bold">{t}</h3><p className="mt-3 text-sm leading-7 text-white/40">{d}</p></div>)}</div></section>

      <section id="contact" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10"><div className="rounded-[2rem] border border-[#D4AF37]/15 bg-gradient-to-br from-[#172018] to-[#0b1220] p-8 sm:p-14"><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-[#D4AF37]" dir="ltr">LET&apos;S BUILD WHAT&apos;S NEXT</p><div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><div><h2 className="max-w-2xl text-3xl font-bold leading-[1.6] sm:text-4xl">برای قدم بعدی کسب‌وکارتان آماده‌اید؟</h2><p className="mt-4 text-sm leading-8 text-white/50">درباره نیاز سازمانتان با ما گفتگو کنید.</p></div><a href="mailto:info@radmanict.ir" className="inline-flex w-fit items-center gap-4 rounded-full bg-[#D4AF37] px-7 py-4 text-sm font-bold text-[#10140e] transition hover:bg-[#E5C76B]">ارتباط با رادمان <span>↖</span></a></div></div></section>

      <footer className="border-t border-white/10 bg-[#080e18]"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-10"><div><a href="#" className="text-xl font-black tracking-[.2em]" dir="ltr">RADMAN<span className="text-[#00d4ff]"> ICT.</span></a><p className="mt-4 text-sm leading-8 text-white/40">شرکت توسعه فناوری رادمان ایرانیان<br />راهکارهای هوشمند فناوری اطلاعات</p></div><div className="text-sm text-white/50"><p className="mb-3 text-[10px] tracking-[.2em] text-[#D4AF37]" dir="ltr">CONTACT</p><a href="mailto:info@radmanict.ir" className="text-lg text-white transition hover:text-[#D4AF37]" dir="ltr">info@radmanict.ir</a><p className="mt-5 text-xs text-white/30" dir="ltr">© {new Date().getFullYear()} Radman ICT. All rights reserved.</p></div></div></footer>
    </main>
  );
}
