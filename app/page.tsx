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
        <div className="hero-visual relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center" aria-label="تصویر کارتونی متحرک فناوری و هوش مصنوعی">
          <div className="hero-art-frame absolute inset-[4%] rounded-[2.25rem] border border-[#00D4FF]/25 bg-gradient-to-br from-[#16334a]/65 via-[#102237]/35 to-[#D4AF37]/[.07] shadow-[0_25px_90px_rgba(0,0,0,.24)] backdrop-blur-sm" />
          <span className="hero-frame-corner hero-frame-tl" /><span className="hero-frame-corner hero-frame-tr" />
          <span className="hero-frame-corner hero-frame-bl" /><span className="hero-frame-corner hero-frame-br" />
          <div className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(0,212,255,.19),rgba(212,175,55,.08)_48%,transparent_72%)] blur-2xl" />
          <div className="hero-art-float relative z-10 w-[94%]">
            <img src="https://images.ctfassets.net/jdtwqhzvc2n1/1KWjELa07BsukwsxXhwlza/d3a8d8b00e06c05acdc3f4e77766700f/nuneybits_Vector_art_of_a_cute_robot_coding_on_a_computer_the_s_19fc3865-26b4-44b4-a547-71d72317afb7.webp" alt="ربات کارتونی در حال برنامه‌نویسی" className="h-auto w-full drop-shadow-[0_25px_35px_rgba(0,0,0,.35)]" />
          </div>
          <div className="hero-float-card absolute bottom-[9%] left-[1%] z-20 rounded-2xl border border-[#00D4FF]/25 bg-[#102237]/95 px-4 py-3 shadow-2xl backdrop-blur-xl"><span className="block text-[9px] tracking-[.18em] text-[#00D4FF]" dir="ltr">SMART TECHNOLOGY</span><span className="mt-1 block text-[11px] text-white/85">ایده تا اجرا</span></div>
          <div className="hero-float-card hero-float-card-delay absolute right-[1%] top-[12%] z-20 rounded-2xl border border-[#D4AF37]/30 bg-[#102237]/95 px-4 py-3 shadow-2xl backdrop-blur-xl"><span className="block text-[9px] tracking-[.18em] text-[#D4AF37]" dir="ltr">DATA · WEB · LEARN</span><span className="mt-1 block text-[11px] text-white/85">فناوری با نگاه انسانی</span></div>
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
