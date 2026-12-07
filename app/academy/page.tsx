import Link from "next/link";
import AcademyCourseActions from "@/components/academy-course-actions";

const categories = [
  { icon: "⌘", name: "برنامه‌نویسی", detail: "توسعه وب، بک‌اند و نرم‌افزار", count: "۱۲ دوره" },
  { icon: "⌁", name: "شبکه و زیرساخت", detail: "شبکه، سرور و رایانش ابری", count: "۸ دوره" },
  { icon: "✳", name: "هوش مصنوعی و داده", detail: "AI، تحلیل داده و یادگیری ماشین", count: "۶ دوره" },
  { icon: "◈", name: "امنیت اطلاعات", detail: "امنیت شبکه و زیرساخت", count: "۵ دوره" },
  { icon: "▤", name: "مدیریت و کسب‌وکار", detail: "مدیریت پروژه و تحول دیجیتال", count: "۷ دوره" },
  { icon: "◫", name: "مهارت‌های حرفه‌ای", detail: "ابزارها و مهارت‌های کاربردی", count: "۹ دوره" },
];

const courses = [
  { slug: "laravel-from-zero-to-product", title: "آموزش جامع Laravel؛ از پایه تا ساخت محصول واقعی", category: "برنامه‌نویسی وب", teacher: "تیم آموزشی رادمان", level: "متوسط", lessons: "۴۸ جلسه", duration: "۱۸ ساعت", price: "۱٬۴۹۰٬۰۰۰", oldPrice: "۱٬۹۹۰٬۰۰۰", rating: "۴.۹", students: "۲۴۸", badge: "پرفروش", production: "در حال ضبط", productionKey: "recording", access: "ویژه", accessKey: "premium", image: "laravel", initials: "LARAVEL", avatar: "ر" },
  { slug: "enterprise-network-engineering", title: "مهندسی شبکه و پیاده‌سازی زیرساخت سازمانی", category: "شبکه و زیرساخت", teacher: "دپارتمان شبکه رادمان", level: "پیشرفته", lessons: "۳۲ جلسه", duration: "۱۲ ساعت", price: "۱٬۸۹۰٬۰۰۰", oldPrice: "", rating: "۴.۸", students: "۱۶۲", badge: "پروژه‌محور", production: "پیش‌ثبت‌نام", productionKey: "preregistration", access: "ویژه", accessKey: "premium", image: "network", initials: "NETWORK", avatar: "م" },
  { slug: "ai-data-for-managers", title: "هوش مصنوعی و تحلیل داده برای مدیران", category: "هوش مصنوعی", teacher: "آکادمی رادمان", level: "مقدماتی", lessons: "۲۴ جلسه", duration: "۹ ساعت", price: "رایگان", oldPrice: "", rating: "۴.۹", students: "۳۱۹", badge: "جدید", production: "تکمیل ضبط", productionKey: "completed", access: "رایگان", accessKey: "free", image: "ai", initials: "AI / DATA", avatar: "آ" },
];

function Arrow() { return <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">←</span>; }

export default function AcademyHomePage() {
  return (
    <>
      <section className="academy-hero">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-14 sm:px-8 lg:min-h-[590px] lg:grid-cols-[1.02fr_.98fr] lg:py-16">
          <div className="relative z-10">
            <div className="academy-kicker"><span className="h-2 w-2 rounded-full bg-[#9B6A2D]" /> آکادمی تخصصی رادمان <span className="text-[#A7AEAA]">/</span> یادگیری برای آینده</div>
            <h1 className="mt-7 max-w-[650px] text-[clamp(2.5rem,5.1vw,4.7rem)] font-black leading-[1.48] tracking-[-.045em] text-[#171918]">مهارت‌های تازه،<br/><span className="text-[#9B6A2D]">فرصت‌های بزرگ‌تر.</span></h1>
            <p className="mt-5 max-w-xl text-sm leading-9 text-[#68716F] sm:text-base">با دوره‌های تخصصی، مدرس‌های باتجربه و مسیرهای یادگیری هدفمند، قدم بعدی مسیر حرفه‌ای خودتان را آگاهانه انتخاب کنید.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/academy/courses" className="academy-button-primary inline-flex items-center gap-3 rounded-xl px-6 py-4 text-sm font-extrabold">مشاهده دوره‌ها <span>↗</span></Link><Link href="/academy/categories" className="inline-flex items-center gap-2 rounded-xl border border-[#171918]/15 bg-white/70 px-6 py-4 text-sm font-bold text-[#333A38] transition hover:border-[#9B6A2D]/50">مسیرهای یادگیری <span>←</span></Link></div>
            <div className="mt-11 flex flex-wrap gap-x-8 gap-y-4 border-t border-[#171918]/10 pt-6">
              {[["آموزش کاربردی","با تمرکز بر اجرا"],["یادگیری منعطف","آنلاین و ویدیویی"],["مسیر شغلی","از پایه تا تخصص"]].map(([a,b])=><div key={a}><p className="text-xs font-extrabold text-[#252B29]">{a}</p><p className="mt-1 text-[10px] text-[#89918E]">{b}</p></div>)}
            </div>
          </div>
          <div className="academy-hero-visual">
            <div className="academy-hero-photo"><div className="academy-photo-shade"/><div className="academy-photo-label"><span className="text-[9px] font-bold tracking-[.2em] text-white/70" dir="ltr">LEARN. BUILD. GROW.</span><p className="mt-2 text-2xl font-black text-white">آینده را<br/>یاد بگیر.</p></div></div>
            <div className="academy-floating-note"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#E9E0D3] text-lg text-[#9B6A2D]">✳</span><div><p className="text-[10px] text-[#858D89]">هر روز یک قدم جلوتر</p><p className="mt-1 text-xs font-extrabold text-[#252B29]">مسیر رشد تو از اینجا شروع می‌شود</p></div></div>
            <div className="academy-stamp"><span>RADMAN</span><strong>ACADEMY</strong><small>EST. 2026</small></div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-1 max-w-[1320px] px-5 sm:px-8">
        <div className="academy-search-panel">
          <div className="min-w-0 flex-1"><label htmlFor="academy-search" className="mb-2 block text-[10px] font-bold text-[#747D79]">دنبال چه مهارتی هستید؟</label><div className="flex items-center gap-3"><span className="text-xl text-[#9B6A2D]">⌕</span><input id="academy-search" type="search" placeholder="مثلاً آموزش Laravel، شبکه، هوش مصنوعی..." className="w-full bg-transparent text-sm text-[#202624] outline-none placeholder:text-[#A0A7A3]"/></div></div>
          <div className="hidden h-10 w-px bg-[#171918]/10 md:block"/>
          <div className="hidden min-w-[170px] md:block"><p className="mb-2 text-[10px] font-bold text-[#747D79]">نوع آموزش</p><p className="text-xs font-bold text-[#343B38]">همه دوره‌ها <span className="mr-2 text-[#9B6A2D]">⌄</span></p></div>
          <Link href="/academy/courses" className="academy-search-submit rounded-xl px-6 py-4 text-xs font-extrabold">جستجوی دوره‌ها</Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-24">
        <div className="academy-section-heading"><div><p className="academy-overline">EXPLORE TOPICS</p><h2>از کجا شروع <span>می‌کنی؟</span></h2><p className="academy-section-subtitle">دسته مورد علاقه‌ات را انتخاب کن و مسیر یادگیری را بساز.</p></div><Link href="/academy/categories" className="academy-more-link">همه دسته‌بندی‌ها <Arrow/></Link></div>
        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{categories.map((c,i)=><Link href="/academy/categories" key={c.name} className="academy-category-card group"><span className={`academy-category-icon category-${i}`}>{c.icon}</span><div className="min-w-0 flex-1"><h3 className="text-sm font-extrabold text-[#252B29]">{c.name}</h3><p className="mt-1.5 text-[10px] text-[#858E89]">{c.detail}</p></div><div className="text-left"><span className="text-[9px] font-bold text-[#9B6A2D]">{c.count}</span><p className="mt-2 text-[#9BA29E] transition group-hover:-translate-x-1 group-hover:text-[#9B6A2D]">←</p></div></Link>)}</div>
      </section>

      <section className="academy-course-section">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="academy-section-heading"><div><p className="academy-overline">HANDPICKED FOR YOU</p><h2>آخرین <span>دوره‌های آموزشی</span></h2><p className="academy-section-subtitle">دوره‌هایی برای یادگیری عمیق، تمرین واقعی و پیشرفت حرفه‌ای.</p></div><Link href="/academy/courses" className="academy-more-link">مشاهده همه دوره‌ها <Arrow/></Link></div>
          <div className="mt-9 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{courses.map((c,i)=><article key={c.title} className="academy-course-card group"><Link href={`/academy/course/${c.slug}`} aria-label={`مشاهده دوره ${c.title}`} className={`academy-course-cover cover-${c.image}`}><span className="academy-course-badge">{c.badge}</span><span className="academy-cover-word">{c.initials}</span><span className={`academy-production-badge production-${c.productionKey}`}>{c.production}</span><span className={`academy-access-badge access-${c.accessKey}`}>{c.access}</span><span className="academy-cover-corner">RADMAN ACADEMY · 0{i+1}</span></Link><div className="p-5 sm:p-6"><div className="flex items-center justify-between gap-3 text-[10px] text-[#8A928E]"><span>{c.category}</span><span className="flex shrink-0 items-center gap-1 text-[#9B6A2D]">★ <b>{c.rating}</b> <span className="text-[#A0A6A2]">({c.students})</span></span></div><div className="academy-course-state-row mt-4 flex flex-wrap items-center justify-between gap-2"><span className={`academy-production-chip production-${c.productionKey}`}><i/> {c.production}</span><span className={`academy-access-chip access-${c.accessKey}`}>{c.access === "رایگان" ? "بدون هزینه" : "دسترسی ویژه"}</span></div><div className="mt-3 flex items-center justify-between"><span className="text-[9px] text-[#9AA19D]">برای بعداً نگه‌دار یا به دوره علاقه نشان بده</span><AcademyCourseActions courseId={c.slug} initialLikes={Number(c.students.replace(/\D/g, "")) % 100 + 38} compact /></div><Link href={`/academy/course/${c.slug}`}><h3 className="mt-3 min-h-[3.5rem] text-[15px] font-extrabold leading-7 text-[#202624] transition group-hover:text-[#9B6A2D]">{c.title}</h3></Link><div className="mt-4 flex items-center gap-2 border-b border-[#171918]/[.08] pb-4"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#EAE5DC] text-xs font-black text-[#9B6A2D]">{c.avatar}</span><span className="text-[10px] font-semibold text-[#707975]">{c.teacher}</span><span className="mr-auto rounded-full bg-[#F0F1EE] px-2.5 py-1 text-[9px] text-[#737D78]">{c.level}</span></div><div className="flex items-center justify-between gap-3 pt-4 text-[10px] text-[#858E89]"><span>▤ {c.lessons}</span><span>◷ {c.duration}</span></div><div className="mt-5 flex items-end justify-between"><div>{c.oldPrice && <del className="block text-[10px] text-[#A6ACA8]">{c.oldPrice} تومان</del>}<p className="mt-1 text-sm font-black text-[#252B29]">{c.accessKey === "free" ? "رایگان" : <>{c.price} <span className="text-[9px] font-medium text-[#89918D]">تومان</span></>}</p></div><Link href={`/academy/course/${c.slug}`} className="rounded-lg border border-[#9B6A2D]/25 px-3.5 py-2.5 text-[10px] font-extrabold text-[#8A5E29] transition hover:bg-[#9B6A2D] hover:text-white">مشاهده دوره <span>←</span></Link></div></div></article>)}</div>
          <p className="mt-5 text-[10px] text-[#9AA19D]">اطلاعات این کارت‌ها محتوای نمایشی طراحی هستند و پس از اتصال API از پنل مدیریت بارگذاری خواهند شد.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-24">
        <div className="academy-section-heading"><div><p className="academy-overline">LEARNING YOUR WAY</p><h2>با روش خودت <span>یاد بگیر</span></h2><p className="academy-section-subtitle">فرمت آموزشی متناسب با زمان، هدف و سبک یادگیری خودت را انتخاب کن.</p></div></div>
        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          <Link href="/academy/online" className="academy-format-card format-live group"><div className="flex items-center justify-between"><span className="academy-format-icon">◉</span><span className="academy-format-en">LIVE CLASSES</span></div><div><h3>کلاس‌های آنلاین و تعاملی</h3><p>در جلسات زنده شرکت کن، سؤال بپرس و با همراهی مدرس در یک مسیر منظم پیش برو.</p><span className="academy-format-link">مشاهده کلاس‌های آنلاین <Arrow/></span></div></Link>
          <Link href="/academy/video" className="academy-format-card format-video group"><div className="flex items-center justify-between"><span className="academy-format-icon">▷</span><span className="academy-format-en">VIDEO COURSES</span></div><div><h3>دوره‌های ویدیویی و آفلاین</h3><p>فصل‌ها و جلسه‌ها را هر زمان خواستی تماشا کن و یادگیری را با سرعت خودت ادامه بده.</p><span className="academy-format-link">مشاهده دوره‌های ویدیویی <Arrow/></span></div></Link>
        </div>
      </section>

      <section className="academy-instructor-section">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_auto] lg:py-20">
          <div><p className="academy-overline">BECOME AN INSTRUCTOR</p><h2 className="mt-4 text-3xl font-black leading-[1.6] text-[#F7F7F4] sm:text-4xl">تجربه‌ات را به <span className="text-[#D9B783]">دانش ماندگار</span> تبدیل کن.</h2><p className="mt-4 max-w-2xl text-sm leading-8 text-white/60">اگر در حوزه تخصصی خود تجربه و مهارت دارید، برای تدریس در آکادمی رادمان درخواست بدهید. پس از بررسی و تأیید، مسیر طراحی و انتشار دوره در اختیارتان قرار می‌گیرد.</p></div>
          <Link href="/academy/teach" className="inline-flex w-fit items-center gap-3 rounded-xl border border-[#D9B783]/50 px-6 py-4 text-xs font-extrabold text-[#E8D2B0] transition hover:bg-[#D9B783]/10">درخواست همکاری به‌عنوان مدرس <span>↗</span></Link>
        </div>
      </section>
      <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8"><div className="academy-final-cta flex flex-col justify-between gap-6 rounded-[24px] p-8 sm:p-11 lg:flex-row lg:items-center"><div><p className="academy-overline">YOUR NEXT STEP STARTS NOW</p><h2 className="mt-3 text-2xl font-black text-[#202624]">آماده‌ای مهارت بعدی‌ات را بسازی؟</h2><p className="mt-2 text-xs leading-7 text-[#707975]">دوره مناسب خودت را پیدا کن و همین امروز شروع کن.</p></div><Link href="/academy/courses" className="academy-button-primary inline-flex w-fit items-center gap-3 rounded-xl px-6 py-4 text-xs font-extrabold">شروع یادگیری <span>↗</span></Link></div></section>
    </>
  );
}
