import Link from "next/link";

const categories = [
  { icon: "⌘", title: "برنامه‌نویسی و توسعه", count: "توسعه وب، بک‌اند و نرم‌افزار", code: "DEVELOPMENT", color: "violet" },
  { icon: "⌁", title: "شبکه و زیرساخت", count: "شبکه، سرور و رایانش ابری", code: "NETWORK & CLOUD", color: "cyan" },
  { icon: "◈", title: "هوش مصنوعی و داده", count: "AI، تحلیل داده و یادگیری ماشین", code: "AI & DATA", color: "gold" },
  { icon: "⬡", title: "امنیت و فناوری سازمانی", count: "امنیت اطلاعات و راهکارهای سازمانی", code: "CYBER SECURITY", color: "rose" },
  { icon: "▤", title: "مدیریت و کسب‌وکار", count: "مدیریت پروژه و تحول دیجیتال", code: "BUSINESS", color: "blue" },
  { icon: "◫", title: "مهارت‌های حرفه‌ای", count: "ابزارها و مهارت‌های کاربردی", code: "PRO SKILLS", color: "green" },
];

const courses = [
  { title: "مهندسی توسعه وب با Laravel", category: "توسعه وب", level: "متوسط تا پیشرفته", format: "ویدیویی", duration: "مسیر فصل‌بندی‌شده", mark: "LARAVEL", tone: "course-laravel", tag: "مسیر تخصصی" },
  { title: "طراحی و مدیریت زیرساخت شبکه", category: "شبکه و زیرساخت", level: "کاربردی", format: "ویدیویی", duration: "آموزش پروژه‌محور", mark: "NETWORK", tone: "course-network", tag: "مهارت سازمانی" },
  { title: "هوش مصنوعی در تصمیم‌سازی کسب‌وکار", category: "هوش مصنوعی", level: "مقدماتی تا کاربردی", format: "آنلاین", duration: "کلاس تعاملی", mark: "AI / DATA", tone: "course-ai", tag: "یادگیری زنده" },
];

function Arrow() { return <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1">←</span>; }

export default function AcademyHomePage() {
  return (
    <>
      <section className="academy-hero relative overflow-hidden">
        <div className="academy-hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="academy-hero-orb academy-orb-one" aria-hidden="true" />
        <div className="academy-hero-orb academy-orb-two" aria-hidden="true" />
        <div className="relative mx-auto grid min-h-[650px] max-w-[1440px] items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:px-12 lg:py-24">
          <div className="relative z-10 max-w-2xl">
            <div className="academy-eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-[#D7BD78]" /> RADMAN ACADEMY <span className="text-white/25">/</span> LEARN BEYOND</div>
            <h1 className="mt-8 text-[clamp(2.6rem,5.8vw,5.6rem)] font-black leading-[1.35] tracking-[-.055em] text-white">دانش را به <span className="academy-title-gradient">توانایی</span><br />و توانایی را به <span className="text-[#D7BD78]">آینده</span><br />تبدیل کنید.</h1>
            <p className="mt-7 max-w-xl text-sm leading-9 text-[#A7B6C6] sm:text-base">در آکادمی رادمان، فناوری را عمیق یاد می‌گیرید، مهارت را در عمل می‌سازید و برای فرصت‌های حرفه‌ای آینده آماده می‌شوید.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/academy/courses" className="academy-button-primary inline-flex items-center gap-3 rounded-xl px-6 py-4 text-sm font-extrabold">کاوش دوره‌ها <span>↗</span></Link>
              <Link href="/academy/teach" className="inline-flex items-center gap-3 rounded-xl border border-white/[.14] bg-white/[.025] px-6 py-4 text-sm font-bold text-[#DCE5ED] transition hover:border-[#D7BD78]/40 hover:bg-white/[.06]">تدریس در آکادمی <span className="text-[#D7BD78]">←</span></Link>
            </div>
            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/[.10] pt-7">
              {[["01","یادگیری هدفمند"],["02","محتوای ساختاریافته"],["03","مهارت‌های قابل اجرا"]].map(([n,t]) => <div key={n} className="flex items-center gap-3"><span className="font-mono text-[10px] text-[#D7BD78]">{n}</span><span className="text-xs font-semibold text-[#9AABBD]">{t}</span></div>)}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[590px]">
            <div className="academy-visual-frame relative aspect-[1/1.03] overflow-hidden rounded-[2rem] border border-white/[.12] p-5 sm:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(215,189,120,.16),transparent_48%),linear-gradient(145deg,rgba(35,62,82,.6),rgba(8,19,33,.2))]" />
              <div className="academy-visual-ring ring-a" /><div className="academy-visual-ring ring-b" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center justify-between"><span className="text-[9px] font-bold tracking-[.25em] text-[#D7BD78]" dir="ltr">THE KNOWLEDGE SYSTEM</span><span className="h-2 w-2 rounded-full bg-[#D7BD78] shadow-[0_0_18px_#D7BD78]" /></div>
                <div className="relative mx-auto grid h-52 w-52 place-items-center sm:h-64 sm:w-64">
                  <div className="absolute inset-0 rounded-full border border-[#D7BD78]/25" /><div className="absolute inset-5 rounded-full border border-dashed border-[#8ECAD4]/30" /><div className="absolute inset-10 rounded-full border border-[#D7BD78]/20" />
                  <div className="academy-core-mark grid h-28 w-28 place-items-center rounded-[2rem] text-5xl font-black text-[#091321] sm:h-36 sm:w-36 sm:text-6xl">R</div>
                  <span className="absolute -right-3 top-10 rounded-xl border border-[#8ECAD4]/25 bg-[#102638]/90 px-3 py-2 text-[9px] font-bold tracking-widest text-[#9CE3EA]" dir="ltr">CREATE</span>
                  <span className="absolute -left-7 bottom-10 rounded-xl border border-[#D7BD78]/25 bg-[#29291F]/90 px-3 py-2 text-[9px] font-bold tracking-widest text-[#E8D59E]" dir="ltr">LEARN</span>
                </div>
                <div className="flex items-end justify-between border-t border-white/[.10] pt-5"><div><p className="text-[9px] tracking-[.2em] text-[#8396AA]" dir="ltr">YOUR NEXT CHAPTER</p><p className="mt-2 text-lg font-extrabold text-white">مسیر رشد از اینجا آغاز می‌شود.</p></div><span className="text-3xl text-[#D7BD78]">↗</span></div>
              </div>
            </div>
            <div className="academy-float-card absolute -bottom-5 -right-3 rounded-2xl border border-white/[.12] bg-[#122438]/95 p-4 shadow-2xl backdrop-blur-xl sm:-right-8"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#D7BD78]/10 text-xl text-[#D7BD78]">✳</span><div><p className="text-[10px] text-[#8FA2B5]">یادگیری با مسیر مشخص</p><p className="mt-1 text-xs font-bold text-white">از دانش تا اجرا</p></div></div></div>
          </div>
        </div>
        <div className="academy-hero-bottom" />
      </section>

      <section className="relative z-10 mx-auto -mt-1 max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid overflow-hidden rounded-2xl border border-white/[.09] bg-[#102034] sm:grid-cols-3">
          {[["01","مسیرهای آموزشی","از پایه تا تخصص"],["02","یادگیری منعطف","آنلاین و ویدیویی"],["03","تمرکز بر کاربرد","تمرین و پروژه واقعی"]].map(([n,t,d],i)=><div key={n} className={`flex items-center gap-4 p-5 sm:p-7 ${i ? "border-t border-white/[.08] sm:border-r sm:border-t-0" : ""}`}><span className="font-mono text-xs text-[#D7BD78]">{n}</span><div><p className="text-sm font-extrabold text-white">{t}</p><p className="mt-1 text-[10px] text-[#8FA2B5]">{d}</p></div></div>)}
        </div>
      </section>

      <section className="academy-section-wrap mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="academy-section-heading"><div><p className="academy-section-kicker">CHOOSE YOUR LEARNING EXPERIENCE</p><h2>یادگیری، با <span>روش شما</span></h2><p className="academy-section-description">دو مسیر متفاوت، یک هدف مشترک: ساختن مهارت‌هایی که در دنیای واقعی ارزش دارند.</p></div><span className="hidden text-[10px] tracking-[.25em] text-[#6F8399] md:block" dir="ltr">01 / LEARNING FORMATS</span></div>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Link href="/academy/online" className="academy-format-card academy-format-live group"><div className="academy-format-top"><span className="academy-format-icon">◉</span><span className="academy-format-pill">LIVE LEARNING</span></div><div><h3>کلاس‌های آنلاین و تعاملی</h3><p>در کلاس زنده شرکت کنید، سؤال بپرسید، با مدرس و دیگر فراگیران تعامل داشته باشید و در یک مسیر زمان‌بندی‌شده پیش بروید.</p><span className="academy-card-link">مشاهده کلاس‌های آنلاین <Arrow /></span></div><span className="academy-format-watermark">LIVE</span></Link>
          <Link href="/academy/video" className="academy-format-card academy-format-video group"><div className="academy-format-top"><span className="academy-format-icon">▷</span><span className="academy-format-pill">ON-DEMAND</span></div><div><h3>دوره‌های ویدیویی و پروژه‌محور</h3><p>فصل‌ها و جلسات را با برنامه خودتان پیش ببرید؛ هر زمان خواستید بازگردید و یادگیری را از آخرین نقطه ادامه دهید.</p><span className="academy-card-link">کاوش آموزش‌های ویدیویی <Arrow /></span></div><span className="academy-format-watermark">PLAY</span></Link>
        </div>
      </section>

      <section className="academy-category-section border-y border-white/[.07]">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
          <div className="academy-section-heading"><div><p className="academy-section-kicker">EXPLORE BY DISCIPLINE</p><h2>از کجا شروع <span>می‌کنید؟</span></h2><p className="academy-section-description">موضوع مورد علاقه‌تان را انتخاب کنید و مسیر یادگیری متناسب با هدف خود را پیدا کنید.</p></div><Link href="/academy/categories" className="academy-text-link">همه دسته‌بندی‌ها <Arrow /></Link></div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{categories.map((item,index)=><Link href="/academy/categories" key={item.code} className="academy-category-card group"><span className={`academy-category-icon category-${item.color}`}>{item.icon}</span><div className="min-w-0 flex-1"><span className="text-[8px] font-bold tracking-[.2em] text-[#6F8499]" dir="ltr">{item.code}</span><h3 className="mt-2 text-sm font-extrabold text-[#E8EEF4]">{item.title}</h3><p className="mt-2 text-[10px] leading-6 text-[#8294A8]">{item.count}</p></div><span className="text-lg text-[#6F8499] transition group-hover:-translate-x-1 group-hover:text-[#D7BD78]">←</span></Link>)}</div>
        </div>
      </section>

      <section className="academy-section-wrap mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="academy-section-heading"><div><p className="academy-section-kicker">CURATED FOR YOUR NEXT STEP</p><h2>دوره‌های <span>منتخب</span></h2><p className="academy-section-description">برای شروع، نگاهی به مسیرهای آموزشی پیشنهادی آکادمی بیندازید.</p></div><Link href="/academy/courses" className="academy-text-link">مشاهده همه دوره‌ها <Arrow /></Link></div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{courses.map((course,index)=><article key={course.mark} className="academy-course-card group"><div className={`academy-course-art ${course.tone}`}><span className="academy-course-tag">{course.tag}</span><span className="academy-course-mark">{course.mark}</span><span className="academy-course-index">RADMAN ACADEMY / 0{index+1}</span></div><div className="p-6"><div className="flex items-center justify-between gap-3 text-[10px] text-[#8294A8]"><span>{course.category}</span><span>{course.format}</span></div><h3 className="mt-4 min-h-[3.5rem] text-base font-extrabold leading-7 text-white transition group-hover:text-[#E7D29A]">{course.title}</h3><div className="mt-5 flex items-center justify-between border-t border-white/[.08] pt-4 text-[10px] text-[#8294A8]"><span>{course.level}</span><span>{course.duration}</span></div><Link href="/academy/courses" className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-[#D7BD78]">جزئیات دوره <Arrow /></Link></div></article>)}</div>
        <p className="mt-5 text-[10px] text-[#61758A]">کارت‌های این بخش نمونه طراحی هستند؛ دوره‌های واقعی پس از اتصال API و انتشار از پنل مدیریت نمایش داده خواهند شد.</p>
      </section>

      <section className="academy-instructor-band relative overflow-hidden border-y border-white/[.08]">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_auto] lg:px-12 lg:py-24">
          <div><p className="academy-section-kicker">TEACH WITH RADMAN</p><h2 className="mt-5 text-3xl font-black leading-[1.6] text-white sm:text-4xl">دانش و تجربه‌تان را<br /><span className="text-[#D7BD78]">به یک مسیر یادگیری تبدیل کنید.</span></h2><p className="mt-5 max-w-2xl text-sm leading-8 text-[#9AABBD]">اگر در حوزه تخصصی خود تجربه و حرفی برای گفتن دارید، برای همکاری آموزشی به آکادمی رادمان بپیوندید. درخواست شما بررسی می‌شود و پس از تأیید، امکان طراحی و ارائه دوره در اختیارتان قرار می‌گیرد.</p></div>
          <Link href="/academy/teach" className="academy-button-outline inline-flex w-fit items-center gap-3 rounded-xl px-6 py-4 text-sm font-extrabold">درخواست همکاری به‌عنوان مدرس <span>↗</span></Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12"><div className="academy-bottom-cta flex flex-col justify-between gap-7 rounded-[2rem] p-8 sm:p-12 lg:flex-row lg:items-center"><div><p className="academy-section-kicker">YOUR JOURNEY STARTS HERE</p><h2 className="mt-4 text-2xl font-black text-white sm:text-3xl">برای یادگیری قدم بعدی آماده‌اید؟</h2><p className="mt-3 text-xs leading-7 text-[#9AABBD]">مسیر مناسب خودتان را پیدا کنید و با آکادمی رادمان شروع کنید.</p></div><Link href="/academy/courses" className="academy-button-primary inline-flex w-fit items-center gap-3 rounded-xl px-6 py-4 text-sm font-extrabold">انتخاب دوره <span>↗</span></Link></div></section>
    </>
  );
}
