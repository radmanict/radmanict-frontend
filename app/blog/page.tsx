import Link from "next/link";
import ParticleNetwork from "@/components/particle-network";
import BlogSearch from "@/components/blog-search";
import BlogFeaturedSwiper from "@/components/blog-featured-swiper";
import BlogLearningNews from "@/components/blog-learning-news";

// The journal reads URL search parameters to filter content; render this route on request.
export const instant = false;

type Article = {
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  author: string;
  date: string;
  reading: string;
  likes: number;
  featured?: boolean;
};

export const articles: Article[] = [
  {
    slug: "vibe-coding-open-source",
    title: "Vibe Coding در حال نابود کردن پروژه‌های متن‌باز است",
    category: "artificial-intelligence",
    categoryLabel: "هوش مصنوعی",
    excerpt: "وقتی تولید کد سریع‌تر از درک مسئله اتفاق می‌افتد، کیفیت، نگهداشت‌پذیری و آینده پروژه‌های متن‌باز با پرسش‌های تازه‌ای روبه‌رو می‌شود.",
    image: "https://www.automation.com/documents/d/acom/ai-code-news-july-14-2026-web.png",
    imageAlt: "هوش مصنوعی و آینده توسعه نرم‌افزار",
    author: "ارسطو عباسی",
    date: "۱۲ آذر ۱۴۰۵",
    reading: "۱۰ دقیقه مطالعه",
    likes: 8,
    featured: true,
  },
  {
    slug: "nodejs-event-loop-integration",
    title: "چرا ادغام Event Loopها کار ساده‌ای نیست؟",
    category: "nodejs",
    categoryLabel: "نودجی‌اس",
    excerpt: "نگاهی فنی به معماری رویدادمحور، حلقه رویداد و چالش‌هایی که هنگام ترکیب محیط‌های اجرایی متفاوت به وجود می‌آیند.",
    image: "https://media2.dev.to/dynamic/image/width%3D800%2Cheight%3D%2Cfit%3Dscale-down%2Cgravity%3Dauto%2Cformat%3Dauto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fjeebsi4svvvqrn2kba5c.png",
    imageAlt: "معماری Node.js و Event Loop",
    author: "ارسطو عباسی",
    date: "۸ آذر ۱۴۰۵",
    reading: "۱۴ دقیقه مطالعه",
    likes: 4,
  },
  {
    slug: "gomobile-one-year",
    title: "تجربه یک سال توسعه اپلیکیشن موبایل با GoMobile",
    category: "mobile-development",
    categoryLabel: "برنامه‌نویسی موبایل",
    excerpt: "از انتخاب ابزار و معماری تا تجربه توسعه و نگهداری؛ مرور نکته‌هایی که در یک سال کار واقعی با GoMobile آموختیم.",
    image: "https://www.pattemdigital.com/_next/image?q=75&url=https%3A%2F%2Fwww.pattemdigital.com%2Fapi%2Fmedia%2Ffile%2FFluttering-Across-Platforms-in-a-Go-powered-Approach-to-Mobile-App-Unification.webp%3F2026-02-04T10%3A18%3A52.519Z&w=3840",
    imageAlt: "زبان Go و توسعه اپلیکیشن",
    author: "ارسطو عباسی",
    date: "۲ آذر ۱۴۰۵",
    reading: "۱۷ دقیقه مطالعه",
    likes: 6,
  },
  {
    slug: "openai-postgresql-scale",
    title: "چگونه OpenAI با PostgreSQL به ۸۰۰ میلیون کاربر رسید؟",
    category: "database",
    categoryLabel: "پایگاه داده",
    excerpt: "مقیاس‌پذیری پایگاه داده فقط با انتخاب یک فناوری اتفاق نمی‌افتد؛ معماری، بهینه‌سازی و تصمیم‌های زیرساختی در کنار هم معنا پیدا می‌کنند.",
    image: "https://miro.medium.com/v2/resize%3Afit%3A1358/1%2AM_c1gRtgkEDHt79KhVySyw.png",
    imageAlt: "پایگاه داده PostgreSQL",
    author: "ارسطو عباسی",
    date: "۲۶ آبان ۱۴۰۵",
    reading: "۲۰ دقیقه مطالعه",
    likes: 5,
  },
  {
    slug: "zero-trust-network-security",
    title: "معماری Zero Trust؛ امنیت شبکه بدون اعتماد پیش‌فرض",
    category: "network-security",
    categoryLabel: "امنیت شبکه",
    excerpt: "در معماری Zero Trust هر درخواست باید مستقل از موقعیت کاربر و دستگاه ارزیابی شود؛ رویکردی برای کاهش سطح حمله و کنترل دقیق دسترسی‌ها.",
    image: "https://www.spie.ch/media/general/Blog/_AUTOxAUTO_crop_center-center_80_none/Everything-is-Evil-What-Is-the-Zero-Trust-Approach.webp",
    imageAlt: "نمایی مفهومی از امنیت سایبری و شبکه",
    author: "ارسطو عباسی",
    date: "۲۰ آبان ۱۴۰۵",
    reading: "۱۲ دقیقه مطالعه",
    likes: 7,
  },
  {
    slug: "data-engineering-pipelines",
    title: "طراحی Pipeline داده؛ از جمع‌آوری تا تحلیل قابل اعتماد",
    category: "data-engineering",
    categoryLabel: "مهندسی داده",
    excerpt: "یک خط لوله داده استاندارد چگونه داده خام را به اطلاعات آماده تحلیل تبدیل می‌کند؟ مروری بر کیفیت، پایش و مقیاس‌پذیری جریان داده.",
    image: "https://assets.zorinto.com/business_intelligence_hero.png",
    imageAlt: "داشبورد تحلیل داده و نمودارهای آماری",
    author: "ارسطو عباسی",
    date: "۱۶ آبان ۱۴۰۵",
    reading: "۱۵ دقیقه مطالعه",
    likes: 9,
  },
];

export const categories = [
  { slug: "artificial-intelligence", label: "هوش مصنوعی", description: "یادگیری ماشین، ابزارها و آینده AI", icon: "✧" },
  { slug: "nodejs", label: "برنامه‌نویسی و توسعه", description: "زبان‌ها، فریم‌ورک‌ها و معماری نرم‌افزار", icon: "</>" },
  { slug: "mobile-development", label: "توسعه موبایل", description: "اپلیکیشن، تجربه کاربری و محصول", icon: "▣" },
  { slug: "database", label: "داده و پایگاه داده", description: "مهندسی داده، عملکرد و مقیاس‌پذیری", icon: "◈" },
  { slug: "network-security", label: "امنیت شبکه", description: "امنیت زیرساخت، شبکه و کنترل دسترسی", icon: "⌁" },
  { slug: "data-engineering", label: "مهندسی داده", description: "خطوط لوله داده و زیرساخت تحلیل", icon: "⌘" },
];

function Arrow() { return <span aria-hidden="true">↗</span>; }


export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="journal-card radman-blog-card">
      <Link href={`/blog?article=${article.slug}`} className="journal-card-image radman-blog-cover" aria-label={article.title}>
        <img src={article.image} alt={article.imageAlt} loading="lazy"/>
      </Link>
      <div className="journal-card-content radman-blog-card-body">
        <div className="radman-blog-title-wrap">
          <h3><Link href={`/blog?article=${article.slug}`}>{article.title}</Link></h3>
        </div>
        <div className="journal-card-meta radman-blog-author-row">
          <Link className="radman-blog-category" href={`/blog/category/${article.category}`}>{article.categoryLabel}</Link>
          <span className="academy-blog-reading">{article.reading}</span>
        </div>
        <div className="journal-card-footer radman-blog-author">
          <Link href="/blog/authors/arastoo-abbasi" className="journal-author"><img src="/images/ali-author.jpg?v=5da4f10" alt="ارسطو عباسی"/><span>{article.author}</span></Link>
          <span className="journal-card-date">{article.date}</span>
        </div>
      </div>
    </article>
  );
}

export default async function BlogHomePage({ searchParams }: { searchParams: Promise<{ category?: string; q?: string; article?: string }> }) {
  const params = await searchParams;
  const query = (params.q || "").trim();
  const selectedArticle = articles.find(article => article.slug === params.article);
  const filtered = articles.filter(article => !query || `${article.title} ${article.excerpt} ${article.categoryLabel}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <main className="journal-main">
      <section className="academy-hero journal-academy-hero">
        <ParticleNetwork />
        <header className="academy-header journal-floating-header">
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-[#00D4FF]/70 to-transparent" />
          <div className="pointer-events-none absolute -left-16 -top-20 h-44 w-44 rounded-full bg-[#00D4FF]/[.07] blur-3xl" />
          <div className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-[#D4AF37]/[.08] blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-7 lg:px-9">
            <div className="flex min-h-[68px] flex-wrap items-center justify-between gap-3 py-2">
              <Link href="/blog" className="flex shrink-0 items-center gap-3" aria-label="مجله رادمان">
                <span className="academy-brand-mark grid h-11 w-11 place-items-center rounded-2xl bg-[#171918] text-xl font-black text-[#E8D9C6]">R</span>
                <span className="flex flex-col leading-none"><span className="text-[17px] font-black tracking-[.12em] text-[#171918]" dir="ltr">RADMAN<span className="text-[#9B6A2D]">.</span></span><span className="mt-1.5 text-[9px] font-bold tracking-[.22em] text-[#738996]" dir="ltr">JOURNAL</span></span>
              </Link>
              <div className="journal-popular-tags" aria-label="تگ‌های محبوب"><strong><span aria-hidden="true">#</span> تگ‌های محبوب</strong><div className="journal-popular-tags-list">{["لاراول","شبکه","دیتاماینینگ","هوش مصنوعی","امنیت","برنامه‌نویسی"].map(tag => <Link key={tag} href={`/blog?q=${encodeURIComponent(tag)}`} aria-label={`جست‌وجوی ${tag}`}>#{tag}</Link>)}</div></div>
              <div className="flex shrink-0 items-center gap-2"><Link href="/blog/authors/arastoo-abbasi" className="journal-header-cta">نویسندگان <span>↗</span></Link><Link href="/" className="journal-home-link">وب‌سایت رادمان <span>↗</span></Link></div>
            </div>
            <div className="journal-popular-tags-mobile" aria-label="تگ‌های محبوب"><strong># تگ‌های محبوب</strong><div>{["لاراول","شبکه","دیتاماینینگ","هوش مصنوعی","امنیت","برنامه‌نویسی"].map(tag => <Link key={tag} href={`/blog?q=${encodeURIComponent(tag)}`} aria-label={`جست‌وجوی ${tag}`}>#{tag}</Link>)}</div></div>
          </div>
        </header>
        <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-14 sm:px-8 lg:min-h-[590px] lg:grid-cols-[1.02fr_.98fr] lg:py-16">
          <div className="relative z-10">
            <div className="academy-kicker"><span className="h-2 w-2 rounded-full bg-[#9B6A2D]" /> مجله تخصصی رادمان <span className="text-[#A7AEAA]">/</span> بینش، فناوری و تجربه</div>
            <h1 className="academy-hero-title mt-7 max-w-[650px] font-black text-[#171918]">نگاهی تازه،<br/><span>به دنیای فناوری.</span></h1>
            <p className="mt-5 max-w-xl text-sm leading-9 text-[#68716F] sm:text-base">تحلیل‌ها، تجربه‌ها و ایده‌های تخصصی درباره فناوری، برنامه‌نویسی، شبکه و داده؛ برای درک عمیق‌تر دنیای دیجیتال.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#journal-latest" className="academy-button-primary inline-flex items-center gap-3 rounded-xl px-6 py-4 text-sm font-extrabold">مطالعه تازه‌ترین مطالب <span>↗</span></a><a href="#journal-latest" className="inline-flex items-center gap-2 rounded-xl border border-[#171918]/15 bg-white/70 px-6 py-4 text-sm font-bold text-[#333A38] transition hover:border-[#9B6A2D]/50">مرور مقاله‌ها <span>←</span></a></div>
            <div className="academy-hero-search"><BlogSearch/></div>
          </div>
          <div className="academy-hero-visual">
            <div className="academy-hero-photo"><img className="academy-hero-image" src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=88" alt="فضای کاری برنامه‌نویسی با نمایشگر کدنویسی" loading="lazy" decoding="async" fetchPriority="low" /><div className="academy-photo-shade"/></div>
            <div className="academy-floating-note"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#E9E0D3] text-lg text-[#9B6A2D]">✳</span><div><p className="text-[10px] text-[#858D89]">دانش، تحلیل و نگاه تازه</p><p className="mt-1 text-xs font-extrabold text-[#252B29]">هر مقاله، دریچه‌ای به یک ایده تازه</p></div></div>
            <div className="academy-stamp"><span>RADMAN</span><strong>JOURNAL</strong><small>EST. 2026</small></div>
          </div>
        </div>
      </section>

      <section className="journal-content-section journal-discovery-section" id="journal-latest">
        <div className="journal-container">
          <div className="journal-discovery-layout">
            <aside className="journal-category-sidebar">
              <div className="journal-sidebar-heading">
                <span>EXPLORE TOPICS</span>
                <h2>دسته‌بندی مطالب</h2>
                <p>موضوع مورد علاقه‌ات را انتخاب کن و عمیق‌تر بخوان.</p>
              </div>
              <nav className="journal-category-vertical" aria-label="دسته‌بندی مقالات">
                {categories.map((category,index) => (
                  <Link key={category.slug} href={`/blog/category/${category.slug}`} className="journal-category-row">
                    <span className="journal-category-icon" aria-hidden="true">{category.icon}</span>
                    <span className="journal-category-text"><b>{category.label}</b><small>{category.description}</small></span>
                    <span className="journal-category-arrow">↗</span>
                  </Link>
                ))}
              </nav>
              <div className="journal-sidebar-note"><span>RADMAN JOURNAL</span><b>دانش، فراتر از خبر</b><p>روایت‌هایی برای یادگیری، تحلیل و نگاه دقیق‌تر به فناوری.</p></div>
            </aside>

            <div className="journal-latest-content">
              {selectedArticle ? (
                <div className="journal-selected-article"><Link href="/blog" className="journal-back-link">← بازگشت به همه مطالب</Link><div className="journal-selected-grid"><img src={selectedArticle.image} alt={selectedArticle.imageAlt}/><div><span className="journal-feature-label">{selectedArticle.categoryLabel}</span><h2>{selectedArticle.title}</h2><p>{selectedArticle.excerpt}</p><div className="journal-card-footer"><Link href="/blog/authors/arastoo-abbasi" className="journal-author"><img src="/images/ali-author.jpg?v=5da4f10" alt="ارسطو عباسی"/><span>{selectedArticle.author}</span></Link><span className="journal-card-date">{selectedArticle.date} · {selectedArticle.reading}</span></div><p className="journal-preview-note">پیش‌نمایش مطلب — متن کامل مقاله پس از اتصال محتوای تحریریه نمایش داده خواهد شد.</p></div></div></div>
              ) : filtered.length ? (
                <div className="journal-latest-grid">
                  {filtered.map((article, index) => (
                    <Link key={article.slug} href={`/blog?article=${article.slug}`} className={`journal-latest-card journal-latest-card-${index + 1}`} aria-label={article.title}>
                      <img className="journal-latest-card-image" src={article.image} alt={article.imageAlt} loading="lazy"/>
                      <span className="journal-latest-card-shade" aria-hidden="true"/>
                      <span className="journal-latest-card-content">
                        <span className="journal-latest-card-topline"><span className="journal-latest-card-category">{article.categoryLabel}</span><span className="journal-latest-card-date">{article.date}</span></span>
                        <span className="journal-latest-card-bottom">
                          <span className="journal-latest-card-title">{article.title}</span>
                          <span className="journal-latest-card-details"><span className="journal-latest-card-author"><img src="/images/ali-author.jpg?v=5da4f10" alt="" loading="lazy"/>{article.author}</span><span>{article.reading}</span><span className="journal-latest-card-arrow">↗</span></span>
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              ) : <p className="journal-empty">مطلبی با این عبارت یا دسته‌بندی پیدا نشد. عبارت دیگری جست‌وجو کنید.</p>}
            </div>
          </div>
        </div>
      </section>

      <BlogFeaturedSwiper articles={[articles[0], articles[4], articles[3], articles[1], articles[5]]} />

      <BlogLearningNews courses={[
        {slug:"laravel-from-zero-to-product",title:"آموزش جامع Laravel؛ از پایه تا ساخت محصول واقعی",category:"برنامه‌نویسی وب",image:"https://www.raspibtech.com/services/Web%20Development.jpeg",production:"در حال ضبط"},
        {slug:"enterprise-network-engineering",title:"مهندسی شبکه و پیاده‌سازی زیرساخت سازمانی",category:"شبکه و زیرساخت",image:"https://www.vsolpro.com/Stock%20Photos/Data%20Center.jpeg",production:"پیش‌ثبت‌نام"},
        {slug:"ai-data-for-managers",title:"هوش مصنوعی و تحلیل داده برای مدیران",category:"هوش مصنوعی",image:"https://static.wixstatic.com/media/e54946_e5c6a673ba694dc1bc8e7d3fb79b9abf~mv2.png/v1/fill/w_704%2Ch_706%2Cal_c%2Cq_90/e54946_e5c6a673ba694dc1bc8e7d3fb79b9abf~mv2.png",production:"تکمیل ضبط"},
        {slug:"cybersecurity-foundations",title:"مبانی امنیت سایبری و حفاظت از اطلاعات",category:"امنیت اطلاعات",image:"https://nasledie.digital/wp-content/uploads/2025/10/Frame-3-2-23-1024x574.png",production:"تکمیل ضبط"}
      ]} articles={articles.slice(0,3)} />
\n      <section className="journal-newsletter"><div className="journal-container journal-newsletter-inner"><div><span>THE RADMAN LETTER</span><h2>یک نگاه تازه، هر بار که می‌خوانید.</h2><p>مجله رادمان را دنبال کنید و از روایت‌های تازه دنیای فناوری جا نمانید.</p></div><Link href="/blog" className="journal-newsletter-link">کاوش در مجله <span>↗</span></Link><div className="journal-newsletter-orbit"/></div></section>
    </main>
  );
}
