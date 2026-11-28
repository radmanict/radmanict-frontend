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
    <main dir="rtl" className="min-h-screen overflow-hidden bg-[#090c0a] text-[#f4f5ef]">
      <div className="site-grid pointer-events-none fixed inset-0 opacity-30" />
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <a href="#" className="flex items-center gap-3" aria-label="رادمان، صفحه اصلی">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-lime-300/30 bg-lime-300/[.08] text-2xl font-black text-lime-300">R</span>
          <span className="leading-tight" dir="ltr"><b className="block text-lg tracking-[.2em]">RADMAN</b><small className="text-[9px] tracking-[.35em] text-white/40">ICT SOLUTIONS</small></span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-white/60 md:flex">
          <a className="transition hover:text-lime-300" href="#services">خدمات</a>
          <a className="transition hover:text-lime-300" href="#about">درباره ما</a>
          <a className="transition hover:text-lime-300" href="#process">رویکرد ما</a>
          <a className="transition hover:text-lime-300" href="#contact">ارتباط با ما</a>
        </nav>
        <a href="#contact" className="rounded-full border border-lime-300/40 px-4 py-2.5 text-xs font-semibold text-lime-200 transition hover:bg-lime-300 hover:text-[#090c0a]">درخواست مشاوره <span className="mr-2">↖</span></a>
      </header>

      <section className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-10 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:pt-20">
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-lime-300/20 bg-lime-300/[.06] px-4 py-2 text-xs text-lime-200"><span className="h-1.5 w-1.5 rounded-full bg-lime-300 shadow-[0_0_12px_#bef264]" /> فناوری، با نگاه راهبردی</div>
          <h1 className="max-w-3xl text-4xl font-black leading-[1.5] tracking-tight sm:text-6xl lg:text-[4.25rem]">فناوری را به<br /><span className="text-lime-300">مزیت رقابتی</span> تبدیل کنید.</h1>
          <p className="mt-7 max-w-xl text-base leading-9 text-white/55 sm:text-lg">رادمان، همراه سازمان‌ها در طراحی زیرساخت‌های هوشمند، توسعه راهکارهای دیجیتال و پایداری فناوری اطلاعات.</p>
          <div className="mt-9 flex flex-wrap items-center gap-3"><a href="#services" className="rounded-full bg-lime-300 px-7 py-4 text-sm font-bold text-[#10140e] transition hover:bg-lime-200">مشاهده خدمات <span className="mr-3">←</span></a><a href="#about" className="rounded-full border border-white/15 px-7 py-4 text-sm text-white/75 transition hover:border-white/40">آشنایی با رادمان</a></div>
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs text-white/40"><span>01 / طراحی دقیق</span><span>02 / اجرای حرفه‌ای</span><span>03 / پشتیبانی پایدار</span></div>
        </div>
        <div className="relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center">
          <div className="absolute inset-[5%] rounded-full border border-lime-300/10" />
          <div className="absolute inset-[17%] rounded-full border border-dashed border-lime-300/20 orbit" />
          <div className="absolute inset-[29%] rounded-full border border-white/10" />
          <div className="absolute h-2/3 w-2/3 rounded-full bg-lime-300/10 blur-[80px]" />
          <div className="relative flex h-[52%] w-[52%] items-center justify-center rounded-[2.4rem] border border-lime-200/25 bg-gradient-to-br from-[#1c2a1d] via-[#111a13] to-[#0b0e0b] shadow-[0_30px_100px_rgba(0,0,0,.55)]"><span className="text-[clamp(7rem,18vw,12rem)] font-black leading-none text-lime-300 drop-shadow-[0_0_35px_rgba(190,242,100,.2)]">R</span><span className="absolute bottom-6 text-[9px] tracking-[.45em] text-white/40" dir="ltr">RADMAN ICT</span></div>
          <span className="absolute right-0 top-[22%] rounded-xl border border-white/10 bg-[#121713]/90 px-4 py-3 text-[9px] tracking-wider text-lime-200" dir="ltr">SMART INFRASTRUCTURE</span>
          <span className="absolute bottom-[17%] left-0 rounded-xl border border-white/10 bg-[#121713]/90 px-4 py-3 text-[9px] tracking-wider text-white/65" dir="ltr">DIGITAL SOLUTIONS</span>
          <span className="absolute left-[17%] top-[12%] h-2 w-2 rounded-full bg-lime-300 shadow-[0_0_18px_#bef264]" />
        </div>
        <div className="absolute bottom-0 left-5 right-5 h-px bg-gradient-to-l from-transparent via-white/15 to-transparent sm:left-8 sm:right-8 lg:left-10 lg:right-10" />
      </section>

      <section id="services" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-lime-300" dir="ltr">WHAT WE DO</p><h2 className="text-3xl font-bold sm:text-4xl">راهکارهایی برای <span className="text-white/35">دنیای متصل</span></h2></div><p className="max-w-md text-sm leading-8 text-white/45">از زیرساخت تا تجربه دیجیتال؛ خدمات تخصصی فناوری اطلاعات برای رشد مطمئن کسب‌وکار شما.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{services.map((s) => <article key={s.n} className="group rounded-2xl border border-white/[.08] bg-white/[.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-lime-300/30 hover:bg-lime-300/[.04]"><div className="mb-10 flex items-center justify-between"><span className="text-3xl text-lime-300">{s.icon}</span><span className="text-xs tracking-widest text-white/25" dir="ltr">{s.n}</span></div><h3 className="mb-3 text-lg font-bold">{s.title}</h3><p className="text-sm leading-8 text-white/45">{s.body}</p><div className="mt-7 h-px w-8 bg-lime-300/60 transition-all group-hover:w-16" /></article>)}</div>
      </section>

      <section id="about" className="relative border-y border-white/[.07] bg-[#0e120f] py-24 lg:py-28"><div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-10"><div><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-lime-300" dir="ltr">ABOUT RADMAN</p><h2 className="text-3xl font-bold leading-[1.7] sm:text-4xl">نگاه مهندسی،<br /><span className="text-lime-300">راهکار ماندگار.</span></h2><p className="mt-6 max-w-xl text-sm leading-9 text-white/50">در رادمان، فناوری فقط مجموعه‌ای از ابزارها نیست؛ بستری برای تصمیم‌گیری بهتر، عملکرد پایدارتر و خلق ارزش واقعی است. ما با ترکیب دانش فنی، شناخت نیاز سازمان و اجرای منظم، راهکارهایی متناسب با امروز و آماده برای فردا ارائه می‌کنیم.</p><a href="#contact" className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-lime-300">همکاری با رادمان <span>←</span></a></div><div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{["تحلیل و طراحی زیرساخت","پیاده‌سازی شبکه‌های امن","توسعه سامانه‌های اختصاصی","پشتیبانی و نگهداری مستمر"].map((item,i)=><div key={item} className="flex min-h-32 flex-col justify-between rounded-xl border border-white/[.08] bg-white/[.025] p-6"><span className="text-xs text-lime-300/70">0{i+1}</span><span className="text-sm font-semibold text-white/80">{item}</span></div>)}</div></div></section>

      <section id="process" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28"><div className="mb-12"><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-lime-300" dir="ltr">HOW WE WORK</p><h2 className="text-3xl font-bold sm:text-4xl">از ایده تا <span className="text-white/35">نتیجه</span></h2></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([n,t,d])=><div key={n} className="border-t border-lime-300/30 py-6"><span className="text-xs text-lime-300" dir="ltr">{n}</span><h3 className="mt-7 text-lg font-bold">{t}</h3><p className="mt-3 text-sm leading-7 text-white/40">{d}</p></div>)}</div></section>

      <section id="contact" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10"><div className="rounded-[2rem] border border-lime-300/15 bg-gradient-to-br from-[#172018] to-[#0d110e] p-8 sm:p-14"><p className="mb-4 text-[11px] font-semibold tracking-[.3em] text-lime-300" dir="ltr">LET&apos;S BUILD WHAT&apos;S NEXT</p><div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><div><h2 className="max-w-2xl text-3xl font-bold leading-[1.6] sm:text-4xl">برای قدم بعدی کسب‌وکارتان آماده‌اید؟</h2><p className="mt-4 text-sm leading-8 text-white/50">درباره نیاز سازمانتان با ما گفتگو کنید.</p></div><a href="mailto:info@radmanict.ir" className="inline-flex w-fit items-center gap-4 rounded-full bg-lime-300 px-7 py-4 text-sm font-bold text-[#10140e] transition hover:bg-lime-200">ارتباط با رادمان <span>↖</span></a></div></div></section>

      <footer className="border-t border-white/10 bg-[#070907]"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-10"><div><a href="#" className="text-xl font-black tracking-[.2em]" dir="ltr">RADMAN<span className="text-lime-300">.</span></a><p className="mt-4 text-sm leading-8 text-white/40">شرکت توسعه فناوری رادمان ایرانیان<br />راهکارهای هوشمند فناوری اطلاعات</p></div><div className="text-sm text-white/50"><p className="mb-3 text-[10px] tracking-[.2em] text-lime-300" dir="ltr">CONTACT</p><a href="mailto:info@radmanict.ir" className="text-lg text-white transition hover:text-lime-300" dir="ltr">info@radmanict.ir</a><p className="mt-5 text-xs text-white/30" dir="ltr">© {new Date().getFullYear()} Radman ICT. All rights reserved.</p></div></div></footer>
    </main>
  );
}
