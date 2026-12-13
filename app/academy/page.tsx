import Link from "next/link";
import AcademyCourseActions from "@/components/academy-course-actions";
import AcademySearch from "@/components/academy-search";
import ParticleNetwork from "@/components/particle-network";

const categories = [
  { icon: "⌘", name: "برنامه‌نویسی", detail: "توسعه وب، بک‌اند و نرم‌افزار", count: "۱۲ دوره", slug: "programming" },
  { icon: "⌁", name: "شبکه و زیرساخت", detail: "شبکه، سرور و رایانش ابری", count: "۸ دوره", slug: "network-infrastructure" },
  { icon: "✳", name: "هوش مصنوعی و داده", detail: "AI، تحلیل داده و یادگیری ماشین", count: "۶ دوره", slug: "ai-data" },
  { icon: "◈", name: "امنیت اطلاعات", detail: "امنیت شبکه و زیرساخت", count: "۵ دوره", slug: "information-security" },
  { icon: "▤", name: "مدیریت و کسب‌وکار", detail: "مدیریت پروژه و تحول دیجیتال", count: "۷ دوره", slug: "management-business" },
  { icon: "◫", name: "مهارت‌های حرفه‌ای", detail: "ابزارها و مهارت‌های کاربردی", count: "۹ دوره", slug: "professional-skills" },
];

const courses = [
  { slug: "laravel-from-zero-to-product", title: "آموزش جامع Laravel؛ از پایه تا ساخت محصول واقعی", category: "برنامه‌نویسی وب", teacher: "تیم آموزشی رادمان", level: "متوسط", lessons: "۴۸ جلسه", duration: "۱۸ ساعت", price: "۱٬۴۹۰٬۰۰۰", oldPrice: "۱٬۹۹۰٬۰۰۰", rating: "۴.۹", students: "۲۴۸", badge: "پرفروش", production: "در حال ضبط", productionKey: "recording", access: "ویژه", accessKey: "premium", image: "laravel", initials: "LARAVEL", avatar: "ر" },
  { slug: "enterprise-network-engineering", title: "مهندسی شبکه و پیاده‌سازی زیرساخت سازمانی", category: "شبکه و زیرساخت", teacher: "دپارتمان شبکه رادمان", level: "پیشرفته", lessons: "۳۲ جلسه", duration: "۱۲ ساعت", price: "۱٬۸۹۰٬۰۰۰", oldPrice: "", rating: "۴.۸", students: "۱۶۲", badge: "پروژه‌محور", production: "پیش‌ثبت‌نام", productionKey: "preregistration", access: "ویژه", accessKey: "premium", image: "network", initials: "NETWORK", avatar: "م" },
  { slug: "ai-data-for-managers", title: "هوش مصنوعی و تحلیل داده برای مدیران", category: "هوش مصنوعی", teacher: "آکادمی رادمان", level: "مقدماتی", lessons: "۲۴ جلسه", duration: "۹ ساعت", price: "رایگان", oldPrice: "", rating: "۴.۹", students: "۳۱۹", badge: "جدید", production: "تکمیل ضبط", productionKey: "completed", access: "رایگان", accessKey: "free", image: "ai", initials: "AI / DATA", avatar: "آ" },
  { slug: "cybersecurity-foundations", title: "مبانی امنیت سایبری و حفاظت از اطلاعات", category: "امنیت اطلاعات", teacher: "دپارتمان امنیت رادمان", level: "متوسط", lessons: "۲۸ جلسه", duration: "۱۱ ساعت", price: "۱٬۲۹۰٬۰۰۰", oldPrice: "۱٬۶۵۰٬۰۰۰", rating: "۴.۸", students: "۱۸۶", badge: "پیشنهاد ویژه", production: "تکمیل ضبط", productionKey: "completed", access: "ویژه", accessKey: "premium", image: "security", initials: "CYBER", avatar: "س" },
];

function Arrow() { return <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">←</span>; }

export default function AcademyHomePage() {
  return (
    <>
      <section className="academy-hero">
        <ParticleNetwork />
        <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-14 sm:px-8 lg:min-h-[590px] lg:grid-cols-[1.02fr_.98fr] lg:py-16">
          <div className="relative z-10">
            <div className="academy-kicker"><span className="h-2 w-2 rounded-full bg-[#9B6A2D]" /> آکادمی تخصصی رادمان <span className="text-[#A7AEAA]">/</span> یادگیری برای آینده</div>
            <h1 className="academy-hero-title mt-7 max-w-[650px] font-black text-[#171918]">مهارت‌های تازه،<br/><span>فرصت‌های بزرگ‌تر.</span></h1>
            <p className="mt-5 max-w-xl text-sm leading-9 text-[#68716F] sm:text-base">با دوره‌های تخصصی، مدرس‌های باتجربه و مسیرهای یادگیری هدفمند، قدم بعدی مسیر حرفه‌ای خودتان را آگاهانه انتخاب کنید.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/academy/courses" className="academy-button-primary inline-flex items-center gap-3 rounded-xl px-6 py-4 text-sm font-extrabold">مشاهده دوره‌ها <span>↗</span></Link><Link href="/academy/categories" className="inline-flex items-center gap-2 rounded-xl border border-[#171918]/15 bg-white/70 px-6 py-4 text-sm font-bold text-[#333A38] transition hover:border-[#9B6A2D]/50">مسیرهای یادگیری <span>←</span></Link></div>
            <div className="academy-hero-search"><AcademySearch /></div>

          </div>
          <div className="academy-hero-visual">
            <div className="academy-hero-photo"><img className="academy-hero-image" src="https://img.cuppa.ai/content-gen/AlipfjcYc6xpE9EADCDx7YfAgBEuKcEO.webp" alt="فضای آموزشی مدرن و یادگیری گروهی با لپ‌تاپ" loading="lazy" decoding="async" fetchPriority="low" /><div className="academy-photo-shade"/></div>
            <div className="academy-floating-note"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#E9E0D3] text-lg text-[#9B6A2D]">✳</span><div><p className="text-[10px] text-[#858D89]">هر روز یک قدم جلوتر</p><p className="mt-1 text-xs font-extrabold text-[#252B29]">مسیر رشد تو از اینجا شروع می‌شود</p></div></div>
            <div className="academy-stamp"><span>RADMAN</span><strong>ACADEMY</strong><small>EST. 2026</small></div>
          </div>
        </div>
      </section>

      <section className="academy-course-section">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="academy-section-heading"><div><p className="academy-overline">HANDPICKED FOR YOU</p><h2>آخرین <span>دوره‌های آموزشی</span></h2><p className="academy-section-subtitle">دوره‌هایی برای یادگیری عمیق، تمرین واقعی و پیشرفت حرفه‌ای.</p></div><Link href="/academy/courses" className="academy-more-link">مشاهده همه دوره‌ها <Arrow/></Link></div>
          <div className="academy-latest-grid mt-10">{courses.map((c,i)=><article key={c.title} className="academy-latest-card group"><Link href={`/academy/course/${c.slug}`} aria-label={`مشاهده دوره ${c.title}`} className={`academy-latest-cover cover-${c.image}`}><span className="academy-latest-cover-shade"/><span className="academy-latest-index">0{i+1} <i/> RADMAN ACADEMY</span><span className="academy-latest-badge">{c.badge}</span><span className="academy-latest-word">{c.initials}</span><span className={`academy-latest-production production-${c.productionKey}`}><i/> {c.production}</span><span className={`academy-latest-access access-${c.accessKey}`}>{c.access}</span><span className="academy-latest-open">↗</span></Link><div className="academy-latest-body"><div className="academy-latest-meta"><span>{c.category}</span><span className="academy-latest-rating">★ <b>{c.rating}</b><small>({c.students})</small></span></div><Link href={`/academy/course/${c.slug}`} className="academy-latest-title-link"><h3>{c.title}</h3></Link><div className="academy-latest-teacher"><span className="academy-latest-avatar">{c.avatar}</span><span>{c.teacher}</span><span className="academy-latest-level">{c.level}</span></div><div className="academy-latest-facts"><span><i>▤</i>{c.lessons}</span><span><i>◷</i>{c.duration}</span><AcademyCourseActions courseId={c.slug} initialLikes={Number(c.students.replace(/\D/g, "")) % 100 + 38} compact /></div><div className="academy-latest-footer"><div className="academy-latest-price">{c.oldPrice && <del>{c.oldPrice} تومان</del>}<strong>{c.accessKey === "free" ? "رایگان" : <>{c.price}<small>تومان</small></>}</strong></div><Link href={`/academy/course/${c.slug}`} className="academy-latest-cta">مشاهده دوره <span>←</span></Link></div></div></article>)}</div>
          <p className="mt-5 text-[10px] text-[#9AA19D]">اطلاعات این کارت‌ها محتوای نمایشی طراحی هستند و پس از اتصال API از پنل مدیریت بارگذاری خواهند شد.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-24">
        <div className="academy-section-heading"><div><p className="academy-overline">EXPLORE TOPICS</p><h2>از کجا شروع <span>می‌کنی؟</span></h2><p className="academy-section-subtitle">دسته مورد علاقه‌ات را انتخاب کن و مسیر یادگیری را بساز.</p></div><Link href="/academy/categories" className="academy-more-link">همه دسته‌بندی‌ها <Arrow/></Link></div>
        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{categories.map((c,i)=><Link href={`/academy/courses?category=${c.slug}`} key={c.name} className="academy-category-card group"><span className={`academy-category-icon category-${i}`}>{c.icon}</span><div className="min-w-0 flex-1"><h3 className="text-sm font-extrabold text-[#252B29]">{c.name}</h3><p className="mt-1.5 text-[10px] text-[#858E89]">{c.detail}</p></div><div className="text-left"><span className="text-[9px] font-bold text-[#9B6A2D]">{c.count}</span><p className="mt-2 text-[#9BA29E] transition group-hover:-translate-x-1 group-hover:text-[#9B6A2D]">←</p></div></Link>)}</div>
      </section>

      <section className="academy-why-section" aria-labelledby="academy-why-title">
        <div className="academy-why-shell">
          <div className="academy-why-intro">
            <div className="academy-why-orbit academy-why-orbit-one"/><div className="academy-why-orbit academy-why-orbit-two"/>
            <p className="academy-why-eyebrow"><span/> THE RADMAN DIFFERENCE</p>
            <h2 id="academy-why-title">فقط یاد نگیر؛<br/><em>توانمند شو.</em></h2>
            <p className="academy-why-lead">در آکادمی رادمان، یادگیری قرار نیست در تماشای چند ویدئو خلاصه شود؛ قرار است نگاهت را عمیق‌تر و مهارتت را کاربردی‌تر کند.</p>
            <div className="academy-why-signature"><span className="academy-why-signature-mark">R</span><span><b>RADMAN ACADEMY</b><small>LEARN WITH PURPOSE. GROW WITH CONFIDENCE.</small></span></div>
            <span className="academy-why-vertical-note">BUILT FOR WHAT'S NEXT</span>
          </div>
          <div className="academy-why-content">
            <div className="academy-why-heading"><span>چرا آکادمی رادمان؟</span><p>شش دلیل برای اینکه مسیر رشدت را آگاهانه انتخاب کنی.</p></div>
            <div className="academy-why-grid">
              <article className="academy-why-card academy-why-card-featured"><span className="academy-why-number">01</span><span className="academy-why-icon">⌘</span><h3>یادگیری با نگاه واقعی</h3><p>مفاهیم را در بستر مسئله‌ها و نیازهای واقعی دنیای فناوری یاد بگیر؛ نه فقط در مثال‌های دور از عمل.</p><span className="academy-why-card-line"/></article>
              <article className="academy-why-card"><span className="academy-why-number">02</span><span className="academy-why-icon">◇</span><h3>مسیر روشن و هدفمند</h3><p>از نقطه شروع تا مهارت بعدی، قدم‌ها را منظم و متناسب با سطح خودت پیش ببر.</p><span className="academy-why-card-line"/></article>
              <article className="academy-why-card"><span className="academy-why-number">03</span><span className="academy-why-icon">◎</span><h3>مدرس‌های متخصص</h3><p>از تجربه مدرس‌هایی استفاده کن که دانش تخصصی را با تجربه حرفه‌ای پیوند می‌دهند.</p><span className="academy-why-card-line"/></article>
              <article className="academy-why-card"><span className="academy-why-number">04</span><span className="academy-why-icon">◷</span><h3>آزادی در شیوه یادگیری</h3><p>کلاس آنلاین یا آموزش ویدیویی؛ روشی را انتخاب کن که با برنامه و سبک زندگی‌ات سازگار است.</p><span className="academy-why-card-line"/></article>
              <article className="academy-why-card"><span className="academy-why-number">05</span><span className="academy-why-icon">↗</span><h3>تمرکز بر مهارت کاربردی</h3><p>دانسته‌ها را به توانایی حل مسئله تبدیل کن و برای قدم بعدی حرفه‌ای آماده‌تر شو.</p><span className="academy-why-card-line"/></article>
              <article className="academy-why-card"><span className="academy-why-number">06</span><span className="academy-why-icon">✳</span><h3>نگاه فراتر از آموزش</h3><p>فناوری را در پیوند با کسب‌وکار، زیرساخت و نیازهای واقعی سازمان‌ها بشناس.</p><span className="academy-why-card-line"/></article>
            </div>
            <div className="academy-why-foot"><span><i/> KNOWLEDGE THAT MOVES YOU FORWARD</span><Link href="/academy/courses">مسیر یادگیری‌ات را پیدا کن <Arrow/></Link></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-24">
        <div className="academy-section-heading"><div><p className="academy-overline">LEARNING YOUR WAY</p><h2>با روش خودت <span>یاد بگیر</span></h2><p className="academy-section-subtitle">فرمت آموزشی متناسب با زمان، هدف و سبک یادگیری خودت را انتخاب کن.</p></div></div>
        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          <Link href="/academy/online" className="academy-format-card format-live group"><div className="flex items-center justify-between"><span className="academy-format-icon">◉</span><span className="academy-format-en">LIVE CLASSES</span></div><div><h3>کلاس‌های آنلاین و تعاملی</h3><p>در جلسات زنده شرکت کن، سؤال بپرس و با همراهی مدرس در یک مسیر منظم پیش برو.</p><span className="academy-format-link">مشاهده کلاس‌های آنلاین <Arrow/></span></div></Link>
          <Link href="/academy/video" className="academy-format-card format-video group"><div className="flex items-center justify-between"><span className="academy-format-icon">▷</span><span className="academy-format-en">VIDEO COURSES</span></div><div><h3>دوره‌های ویدیویی و آفلاین</h3><p>فصل‌ها و جلسه‌ها را هر زمان خواستی تماشا کن و یادگیری را با سرعت خودت ادامه بده.</p><span className="academy-format-link">مشاهده دوره‌های ویدیویی <Arrow/></span></div></Link>
        </div>
      </section>


      {/* RADMAN ACADEMY — instructor directory inspired by 7Learn */}
      <section className="academy-instructors-section" aria-labelledby="academy-instructors-title">
        <div className="academy-instructors-shell">
          <div className="academy-instructors-heading">
            <div>
              <p className="academy-overline">MEET THE PEOPLE WHO BUILD KNOWLEDGE</p>
              <h2 id="academy-instructors-title">از کسانی یاد بگیر که <span>تجربه دارند.</span></h2>
              <p>مدرس‌هایی با دانش تخصصی و نگاه کاربردی به دنیای فناوری و کسب‌وکار.</p>
            </div>
            <Link href="/academy/instructors" className="academy-instructors-all">مشاهده همه اساتید <span>↗</span></Link>
          </div>
          <div className="academy-instructors-grid">
            <article className="academy-instructor-card">
              <Link href="/academy/instructors/sara-ahmadi" className="academy-instructor-photo" aria-label="رزومه سارا احمدی">
                <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=720&q=88" alt="تصویر نمونه مدرس سارا احمدی" loading="lazy"/>
              </Link>
              <div className="academy-instructor-info">
                <span className="academy-instructor-role">AI & DATA</span>
                <h3>سارا احمدی</h3>
                <p>مدرس هوش مصنوعی و علم داده</p>
                <div className="academy-instructor-tags"><span>یادگیری ماشین</span><span>تحلیل داده</span></div>
                <Link href="/academy/instructors/sara-ahmadi" className="academy-instructor-profile">مشاهده رزومه <span>←</span></Link>
              </div>
            </article>
            <article className="academy-instructor-card">
              <Link href="/academy/instructors/mehrdad-karimi" className="academy-instructor-photo" aria-label="رزومه مهرداد کریمی">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=720&q=88" alt="تصویر نمونه مدرس مهرداد کریمی" loading="lazy"/>
              </Link>
              <div className="academy-instructor-info">
                <span className="academy-instructor-role">SOFTWARE DEVELOPMENT</span>
                <h3>مهرداد کریمی</h3>
                <p>مدرس برنامه‌نویسی و توسعه نرم‌افزار</p>
                <div className="academy-instructor-tags"><span>Laravel</span><span>طراحی API</span></div>
                <Link href="/academy/instructors/mehrdad-karimi" className="academy-instructor-profile">مشاهده رزومه <span>←</span></Link>
              </div>
            </article>
            <article className="academy-instructor-card">
              <Link href="/academy/instructors/nima-rahimi" className="academy-instructor-photo" aria-label="رزومه نیما رحیمی">
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=720&q=88" alt="تصویر نمونه مدرس نیما رحیمی" loading="lazy"/>
              </Link>
              <div className="academy-instructor-info">
                <span className="academy-instructor-role">NETWORK & INFRASTRUCTURE</span>
                <h3>نیما رحیمی</h3>
                <p>مدرس شبکه و زیرساخت سازمانی</p>
                <div className="academy-instructor-tags"><span>مهندسی شبکه</span><span>امنیت</span></div>
                <Link href="/academy/instructors/nima-rahimi" className="academy-instructor-profile">مشاهده رزومه <span>←</span></Link>
              </div>
            </article>
          </div>
          <div className="academy-instructors-foot"><span><i/> RADMAN ACADEMY · INSTRUCTORS</span><span>اطلاعات و تصاویر فعلی نمونه و نمایشی هستند.</span></div>
        </div>
      </section>

      <section className="academy-instructors-section" aria-labelledby="academy-instructors-title">
        <div className="academy-instructors-shell">
          <div className="academy-instructors-heading">
            <div><p className="academy-overline">MEET THE MINDS BEHIND THE SKILLS</p><h2 id="academy-instructors-title">اساتید <span>رادمان</span></h2><p>یادگیری از تجربه کسانی که دانش را در پروژه‌های واقعی به مهارت تبدیل کرده‌اند.</p></div>
            <Link href="/academy/instructors" className="academy-instructors-all">آشنایی با همه مدرس‌ها <span>↗</span></Link>
          </div>
          <div className="academy-instructors-grid">
            <article className="academy-instructor-card instructor-card-lead">
              <Link href="/academy/instructors/sara-ahmadi" className="academy-instructor-photo" aria-label="صفحه شخصی سارا احمدی"><img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=88" alt="تصویر نمونه مدرس سارا احمدی" loading="lazy"/><span className="academy-instructor-photo-index">01 / INSTRUCTOR</span><span className="academy-instructor-photo-arrow">↗</span></Link>
              <div className="academy-instructor-info"><span className="academy-instructor-role">LEAD INSTRUCTOR</span><h3>سارا احمدی</h3><p>هوش مصنوعی و علم داده</p><div className="academy-instructor-tags"><span>یادگیری ماشین</span><span>تحلیل داده</span></div><Link href="/academy/instructors/sara-ahmadi" className="academy-instructor-profile">مشاهده صفحه شخصی مدرس <span>←</span></Link></div>
            </article>
            <article className="academy-instructor-card">
              <Link href="/academy/instructors/mehrdad-karimi" className="academy-instructor-photo" aria-label="صفحه شخصی مهرداد کریمی"><img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=88" alt="تصویر نمونه مدرس مهرداد کریمی" loading="lazy"/><span className="academy-instructor-photo-index">02 / INSTRUCTOR</span><span className="academy-instructor-photo-arrow">↗</span></Link>
              <div className="academy-instructor-info"><span className="academy-instructor-role">TECHNOLOGY & DEVELOPMENT</span><h3>مهرداد کریمی</h3><p>برنامه‌نویسی و توسعه نرم‌افزار</p><div className="academy-instructor-tags"><span>Laravel</span><span>طراحی API</span></div><Link href="/academy/instructors/mehrdad-karimi" className="academy-instructor-profile">مشاهده صفحه شخصی مدرس <span>←</span></Link></div>
            </article>
            <article className="academy-instructor-card">
              <Link href="/academy/instructors/nima-rahimi" className="academy-instructor-photo" aria-label="صفحه شخصی نیما رحیمی"><img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=88" alt="تصویر نمونه مدرس نیما رحیمی" loading="lazy"/><span className="academy-instructor-photo-index">03 / INSTRUCTOR</span><span className="academy-instructor-photo-arrow">↗</span></Link>
              <div className="academy-instructor-info"><span className="academy-instructor-role">INFRASTRUCTURE EXPERT</span><h3>نیما رحیمی</h3><p>شبکه و زیرساخت سازمانی</p><div className="academy-instructor-tags"><span>مهندسی شبکه</span><span>امنیت</span></div><Link href="/academy/instructors/nima-rahimi" className="academy-instructor-profile">مشاهده صفحه شخصی مدرس <span>←</span></Link></div>
            </article>
          </div>
          <div className="academy-instructors-foot"><span>RADMAN ACADEMY <i/> KNOWLEDGE. EXPERIENCE. IMPACT.</span><span>مدرس‌های نمونه · اطلاعات نمایشی</span></div>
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
