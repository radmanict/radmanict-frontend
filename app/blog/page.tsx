import Link from "next/link";
import ParticleNetwork from "@/components/particle-network";
import BlogSearch from "@/components/blog-search";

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

const articles: Article[] = [
  {
    slug: "vibe-coding-open-source",
    title: "Vibe Coding در حال نابود کردن پروژه‌های متن‌باز است",
    category: "artificial-intelligence",
    categoryLabel: "هوش مصنوعی",
    excerpt: "وقتی تولید کد سریع‌تر از درک مسئله اتفاق می‌افتد، کیفیت، نگهداشت‌پذیری و آینده پروژه‌های متن‌باز با پرسش‌های تازه‌ای روبه‌رو می‌شود.",
    image: "https://mdb.ad-hoc-news.de/bild/bild-2530596_1200_675.webp",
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
    image: "https://admin.wac.co/uploads/Node_js_Architecture_7486a783aa.jpg",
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
    image: "https://www.mytectra.com/hubfs/mytectra%20blog/Go-Language-Building-Scalable-and-High-Performance-Applications.jpg",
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
    image: "https://miro.medium.com/1%2AnWRMecCtdOLeLGQTGgkakw.png",
    imageAlt: "پایگاه داده PostgreSQL",
    author: "ارسطو عباسی",
    date: "۲۶ آبان ۱۴۰۵",
    reading: "۲۰ دقیقه مطالعه",
    likes: 5,
  },
];

const categories = [
  { slug: "all", label: "همه مطالب", description: "تمام نوشته‌ها و روایت‌ها" },
  { slug: "artificial-intelligence", label: "هوش مصنوعی", description: "یادگیری ماشین، ابزارها و آینده AI" },
  { slug: "nodejs", label: "برنامه‌نویسی و توسعه", description: "زبان‌ها، فریم‌ورک‌ها و معماری نرم‌افزار" },
  { slug: "mobile-development", label: "توسعه موبایل", description: "اپلیکیشن، تجربه کاربری و محصول" },
  { slug: "database", label: "داده و پایگاه داده", description: "مهندسی داده، عملکرد و مقیاس‌پذیری" },
];

function Arrow() { return <span aria-hidden="true">↗</span>; }


function ArticleCard({ article }: { article: Article }) {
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
          <Link className="radman-blog-category" href={`/blog?category=${article.category}`}>{article.categoryLabel}</Link>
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
  const activeCategory = params.category || "all";
  const query = (params.q || "").trim();
  const selectedArticle = articles.find(article => article.slug === params.article);
  const filtered = articles.filter(article => (activeCategory === "all" || article.category === activeCategory) && (!query || `${article.title} ${article.excerpt} ${article.categoryLabel}`.toLowerCase().includes(query.toLowerCase())));
  const featured = filtered.find(article => article.featured) || filtered[0];
  const rest = filtered.filter(article => article.slug !== featured?.slug);
  const activeLabel = categories.find(category => category.slug === activeCategory)?.label || "همه مطالب";

  return (
    <main className="journal-main">
      <section className="journal-hero">
        <ParticleNetwork />
        <div className="journal-container">
          <header className="academy-header journal-floating-header">
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-[#00D4FF]/70 to-transparent" />
            <div className="pointer-events-none absolute -left-16 -top-20 h-44 w-44 rounded-full bg-[#00D4FF]/[.07] blur-3xl" />
            <div className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-[#D4AF37]/[.08] blur-3xl" />
            <div className="relative mx-auto max-w-7xl px-4 sm:px-7 lg:px-9">
              <div className="flex min-h-[68px] flex-wrap items-center justify-between gap-3 py-2">
                <Link href="/blog" className="flex shrink-0 items-center gap-3" aria-label="مجله رادمان"><span className="academy-brand-mark grid h-11 w-11 place-items-center rounded-2xl bg-[#171918] text-xl font-black text-[#E8D9C6]">R</span><span className="flex flex-col leading-none"><span className="text-[17px] font-black tracking-[.12em] text-[#171918]" dir="ltr">RADMAN<span className="text-[#9B6A2D]">.</span></span><span className="mt-1.5 text-[9px] font-bold tracking-[.22em] text-[#738996]" dir="ltr">JOURNAL</span></span></Link>
                <nav aria-label="منوی مجله" className="hidden items-center gap-7 lg:flex">{categories.map((item, i) => <Link key={item.slug} href={item.slug === "all" ? "/blog" : "/blog?category=" + item.slug} className={"academy-nav-link " + (i === 0 && activeCategory === "all" ? "academy-nav-active" : "")}>{item.label}</Link>)}</nav>
                <div className="flex shrink-0 items-center gap-2"><Link href="/blog/authors/arastoo-abbasi" className="journal-header-cta">نویسندگان <span>↗</span></Link><Link href="/" className="journal-home-link">وب‌سایت رادمان <span>↗</span></Link></div>
              </div>
              <nav aria-label="دسته‌بندی‌های مجله" className="flex gap-2 overflow-x-auto border-t border-[#171918]/[.06] px-2 py-2.5 lg:hidden">{categories.map(item => <Link key={item.slug} href={item.slug === "all" ? "/blog" : "/blog?category=" + item.slug} className="shrink-0 rounded-full bg-white/70 px-4 py-1.5 text-[10px] font-bold text-[#58615F]">{item.label}</Link>)}</nav>
            </div>
          </header>
          <div className="journal-hero-grid">
            <div className="journal-hero-copy">
              <p className="journal-eyebrow">فراتر از خبر؛ عمیق‌تر از همیشه</p>
              <h1>فناوری را<br/><em>از زاویه‌ای تازه</em><br/>بخوانید.</h1>
              <p className="journal-hero-description">ایده‌ها، تجربه‌ها و تحلیل‌هایی درباره دنیای دیجیتال؛ جایی برای کشف ارتباط میان فناوری، انسان و آینده.</p>
              <div className="journal-hero-actions"><a href="#journal-latest" className="journal-primary-button">مطالعه تازه‌ترین مطالب <span>←</span></a><span className="journal-hero-index">VOL. 01 <b>—</b> 2026</span></div><div className="journal-hero-search"><BlogSearch/></div>
            </div>
            <div className="journal-hero-art">
              <div className="journal-hero-image-frame"><div className="journal-hero-image-wrap"><img src="https://mdb.ad-hoc-news.de/bild/bild-2530596_1200_675.webp" alt="روایت تازه‌ای از هوش مصنوعی و برنامه‌نویسی"/><div className="journal-hero-image-overlay"/><div className="journal-visual-label"><span>RADMAN / INSIGHT</span><strong>فناوری، فراتر از امروز</strong></div></div><div className="journal-visual-orbit" aria-hidden="true"><i/><i/><i/></div><div className="journal-visual-index" aria-hidden="true">01<span>—</span>04</div></div>
              <div className="journal-hero-caption"><span>EDITOR'S SELECTION</span><b>01 / 04</b></div>
              <div className="journal-hero-stamp"><span>R</span><small>IDEAS<br/>IN MOTION</small></div>
            </div>
          </div>
          <div className="journal-hero-bottom"><span>یک مجله برای ذهن‌های کنجکاو</span><span>SCROLL TO EXPLORE <b>↓</b></span></div>
        </div>
      </section>

      <section className="journal-category-band">
        <div className="journal-container journal-category-inner"><div className="journal-category-intro"><span>EXPLORE</span><strong>دسته‌بندی‌ها</strong></div><div className="journal-category-list">{categories.map(category => <Link key={category.slug} href={category.slug === "all" ? "/blog" : `/blog?category=${category.slug}`} className={activeCategory === category.slug ? "journal-category-chip is-active" : "journal-category-chip"}><span>{category.label}</span><small>{category.description}</small></Link>)}</div></div>
      </section>

      <section className="journal-content-section" id="journal-latest">
        <div className="journal-container">
          <div className="journal-section-heading"><div><p className="journal-overline">CURATED STORIES / 2026</p><h2>{selectedArticle ? "روایت منتخب" : query ? "نتایج جست‌وجو" : activeLabel}</h2><p>مطالبی برای خواندن دقیق‌تر، فکر کردن عمیق‌تر و دیدن افق‌های تازه.</p></div></div>

          {selectedArticle ? (
            <div className="journal-selected-article"><Link href="/blog" className="journal-back-link">← بازگشت به همه مطالب</Link><div className="journal-selected-grid"><img src={selectedArticle.image} alt={selectedArticle.imageAlt}/><div><span className="journal-feature-label">{selectedArticle.categoryLabel}</span><h2>{selectedArticle.title}</h2><p>{selectedArticle.excerpt}</p><div className="journal-card-footer"><Link href="/blog/authors/arastoo-abbasi" className="journal-author"><img src="/images/ali-author.jpg?v=5da4f10" alt="ارسطو عباسی"/><span>{selectedArticle.author}</span></Link><span className="journal-card-date">{selectedArticle.date} · {selectedArticle.reading}</span></div><p className="journal-preview-note">پیش‌نمایش مطلب — متن کامل مقاله پس از اتصال محتوای تحریریه نمایش داده خواهد شد.</p></div></div></div>
          ) : featured ? (
            <>
              <div className="journal-featured-layout">
                <article className="journal-featured-story">
                  <Link href={`/blog?article=${featured.slug}`} className="journal-featured-image"><img src={featured.image} alt={featured.imageAlt}/><span className="journal-featured-image-tag">FEATURED STORY</span><span className="journal-featured-open"><Arrow/></span></Link>
                  <div className="journal-featured-copy"><div className="journal-featured-meta"><span>{featured.categoryLabel}</span><span>{featured.date}</span><span>{featured.reading}</span></div><h3><Link href={`/blog?article=${featured.slug}`}>{featured.title}</Link></h3><p>{featured.excerpt}</p><div className="journal-featured-footer"><Link href="/blog/authors/arastoo-abbasi" className="journal-author"><img src="/images/ali-author.jpg?v=5da4f10" alt="ارسطو عباسی"/><span>نوشته {featured.author}</span></Link><Link href={`/blog?article=${featured.slug}`} className="journal-read-link">ادامه روایت <span>←</span></Link></div></div>
                </article>
                <aside className="journal-side-rail"><div className="journal-rail-heading"><span>THE EDITOR'S DESK</span><b>از تحریریه</b></div><p className="journal-rail-quote">«فناوری زمانی ارزشمند است که به درک بهتر جهان و ساختن آینده‌ای هوشمندتر کمک کند.»</p><div className="journal-rail-rule"/><div className="journal-rail-stat"><strong>{String(filtered.length).padStart(2,"0")}</strong><span>روایت در این مجموعه</span></div><div className="journal-rail-stat"><strong>RADMAN</strong><span>نگاهی مستقل به فناوری</span></div><Link href="/blog/authors/arastoo-abbasi" className="journal-rail-author"><img src="/images/ali-author.jpg?v=5da4f10" alt="ارسطو عباسی"/><span><b>ارسطو عباسی</b><small>نویسنده و همکار تحریریه</small></span><i>↗</i></Link></aside>
              </div>
              <div className="journal-latest-heading"><div><p className="journal-overline">MORE TO DISCOVER</p><h2>ادامه‌ی خواندنی‌ها</h2></div><span>{String(rest.length).padStart(2,"0")} ARTICLES</span></div>
              {rest.length ? <div className="journal-card-grid">{rest.map(article=><ArticleCard key={article.slug} article={article}/>)}</div> : <p className="journal-empty">در این دسته‌بندی مطلب دیگری ثبت نشده است.</p>}
            </>
          ) : <p className="journal-empty">مطلبی با این عبارت یا دسته‌بندی پیدا نشد. عبارت دیگری جست‌وجو کنید.</p>}
        </div>
      </section>

      <section className="journal-newsletter"><div className="journal-container journal-newsletter-inner"><div><span>THE RADMAN LETTER</span><h2>یک نگاه تازه، هر بار که می‌خوانید.</h2><p>مجله رادمان را دنبال کنید و از روایت‌های تازه دنیای فناوری جا نمانید.</p></div><Link href="/blog" className="journal-newsletter-link">کاوش در مجله <span>↗</span></Link><div className="journal-newsletter-orbit"/></div></section>
    </main>
  );
}
