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

      <section className="radman-hero relative isolate mx-auto w-full max-w-7xl px-4 pb-10 pt-5 sm:px-6 lg:px-10 lg:pt-7">
        <div className="radman-hero-shell relative grid min-h-[520px] items-center gap-8 overflow-hidden rounded-[2rem] border border-white/60 bg-white px-6 py-10 shadow-[0_30px_90px_rgba(20,35,60,.16)] sm:px-10 lg:grid-cols-[1fr_1.05fr] lg:px-14">
          <div className="radman-hero-copy relative z-20 text-right">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1C9DB5]/20 bg-[#E8F8FA] px-4 py-2 text-[11px] font-semibold text-[#167E95]"><span className="h-2 w-2 rounded-full bg-[#1C9DB5]" /> فناوری برای رشد هوشمند</div>
            <h1 className="max-w-xl text-[2rem] font-black leading-[1.55] tracking-tight text-[#172333] sm:text-[2.5rem] lg:text-[2.8rem]">آینده دیجیتال را<br /><span className="bg-gradient-to-l from-[#147FBA] via-[#3B69C8] to-[#8055B7] bg-clip-text text-transparent">هوشمندانه بسازید.</span></h1>
            <p className="mt-5 max-w-lg text-sm leading-8 text-[#647184] sm:text-[15px]">از طراحی وب تا علم داده و آموزش؛ ابزارهای فردا را از امروز در اختیار شما می‌گذاریم.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3"><a href="/services" className="rounded-full bg-[#1D5FC4] px-6 py-3.5 text-[13px] font-bold text-white shadow-[0_10px_25px_rgba(29,95,196,.24)] transition hover:-translate-y-0.5 hover:bg-[#174FA8]">شروع همکاری <span className="mr-2">←</span></a><a href="#about" className="rounded-full border border-[#D9E1EA] bg-white px-6 py-3.5 text-[13px] font-semibold text-[#34445A] transition hover:border-[#1D5FC4]/40 hover:text-[#1D5FC4]">درباره رادمان</a></div>
            <div className="mt-8 grid max-w-md grid-cols-3 gap-3 border-t border-[#E8EDF2] pt-5">
              <div><p className="text-[13px] font-extrabold text-[#1D5FC4]">طراحی وب</p><p className="mt-1 text-[10px] text-[#8995A5]">تجربه دیجیتال</p></div>
              <div><p className="text-[13px] font-extrabold text-[#1D5FC4]">علم داده</p><p className="mt-1 text-[10px] text-[#8995A5]">بینش هوشمند</p></div>
              <div><p className="text-[13px] font-extrabold text-[#1D5FC4]">آموزش</p><p className="mt-1 text-[10px] text-[#8995A5]">مهارت آینده</p></div>
            </div>
          </div>
          <div className="radman-hero-art relative mx-auto flex aspect-[1.08/1] w-full max-w-[530px] items-center justify-center">
            <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(49,117,220,.18),rgba(189,95,194,.13)_48%,transparent_72%)] blur-2xl"/>
            <div className="hero-art-orbit absolute left-[7%] top-[12%] h-24 w-24 rounded-[2rem] bg-gradient-to-br from-[#FFB35C] to-[#F07885] shadow-xl shadow-orange-200/60 rotate-[-13deg]"/>
            <div className="hero-art-orbit-delay absolute bottom-[12%] right-[8%] h-28 w-28 rounded-full bg-gradient-to-br from-[#5CD7D0] to-[#4A8CEB] shadow-xl shadow-cyan-200/60"/>
            <div className="relative z-10 w-[82%] rotate-[-5deg] rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#E8F5FF] via-white to-[#F6EDFF] p-4 shadow-[0_28px_65px_rgba(45,76,130,.22)] sm:p-5">
              <div className="flex items-center justify-between rounded-xl bg-white/90 px-4 py-3 shadow-sm"><div className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-[#F38C8C]"/><i className="h-2 w-2 rounded-full bg-[#F5C76A]"/><i className="h-2 w-2 rounded-full bg-[#63C9A6]"/></div><span className="text-[10px] font-bold tracking-widest text-[#53647A]" dir="ltr">RADMAN DIGITAL LAB</span></div>
              <div className="mt-4 grid grid-cols-[1.2fr_.8fr] gap-3">
                <div className="rounded-2xl bg-gradient-to-br from-[#2867C7] to-[#7754B8] p-4 text-white"><span className="text-[10px] text-white/70">DIGITAL EXPERIENCE</span><div className="mt-5 text-2xl font-black">01<span className="text-sm text-white/60"> / 03</span></div><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/20"><div className="h-full w-2/3 rounded-full bg-[#F8C96B]"/></div></div>
                <div className="flex flex-col justify-between rounded-2xl bg-white p-3 shadow-sm"><span className="text-[10px] text-[#8A96A6]">DATA INSIGHT</span><div className="flex h-16 items-end gap-1.5">{[35,58,43,78,62,95].map((h,i)=><i key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-[#3989D6] to-[#68D5CE]" style={{height:h+"%"}}/>)}</div><span className="text-[9px] font-bold text-[#3D6DA8]">ANALYTICS</span></div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm"><div><p className="text-[10px] text-[#8794A5]">LEARNING PATH</p><p className="mt-1 text-xs font-bold text-[#34445A]">Learn · Build · Grow</p></div><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF1D8] text-lg text-[#D58C32]">✦</div></div>
            </div>
            <div className="absolute right-[2%] top-[28%] z-20 rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-[0_12px_35px_rgba(40,70,120,.16)]"><span className="block text-[9px] font-bold tracking-wider text-[#7D8CA0]" dir="ltr">WEB DESIGN</span><span className="mt-1 block text-xs font-extrabold text-[#2B5FA8]">خلق تجربه‌های نو</span></div>
            <div className="absolute bottom-[13%] left-[0%] z-20 rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-[0_12px_35px_rgba(40,70,120,.16)]"><span className="block text-[9px] font-bold tracking-wider text-[#7D8CA0]" dir="ltr">DATA SCIENCE</span><span className="mt-1 block text-xs font-extrabold text-[#2B5FA8]">داده، بینش، تصمیم</span></div>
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

      <footer className="border-t border-white/10 bg-[#080e18]"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-10"><div><a href="#" className="text-xl font-black tracking-[.2em]" dir="ltr">RADMAN<span className="text-[#00d4ff]"> ICT.</span></a><p className="mt-4 text-sm leading-8 text-white/40">شرکت توسعه فناوری رادمان ایرانیان<br />راهکارهای هوشمند فناوری اطلاعات</p></div><div className="text-sm text-white/50"><p className="mb-3 text-[10px] tracking-[.2em] text-[#D4AF37]" dir="ltr">CONTACT</p><a href="mailto:info@radmanict.ir" className="text-lg text-white transition hover:text-[#D4AF37]" dir="ltr">info@radmanict.ir</a><p className="mt-5 text-xs text-white/30" dir="ltr">© {new Date().getFullYear()} Radman ICT. All rights reserved.</p></div></div></footer>
    </main>
  );
}
