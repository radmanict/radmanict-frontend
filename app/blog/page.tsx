import Link from "next/link";
import ParticleNetwork from "@/components/particle-network";
import BlogSearch from "@/components/blog-search";
import BlogFeaturedSwiper from "@/components/blog-featured-swiper";
import BlogLearningNews from "@/components/blog-learning-news";
import AcademyPreferences from "@/components/academy-preferences";
import { getPublicLocale } from "@/lib/server-locale";

// The journal reads URL search parameters to filter content; render this route on request.
export const instant = false;

type Article = {
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  excerpt: string;
  content?: string;
  image: string;
  imageAlt: string;
  author: string;
  date: string;
  reading: string;
  likes: number;
  featured?: boolean;
};

type CmsBlogPost = {
  slug: string;
  title?: string;
  excerpt?: string | null;
  content?: string | null;
  cover_image?: string | null;
  cover_alt?: string | null;
  published_at?: string | null;
  created_at?: string;
  reading_minutes?: number;
  likes_count?: number;
  is_featured?: boolean;
  author?: { name?: string } | null;
  categories?: { name?: string; slug?: string }[];
};
type CmsBlogCategory = { slug: string; name: string; description?: string | null };
type CmsAcademyBlogCourse = {
  slug: string;
  title: string;
  title_en?: string | null;
  cover_image?: string | null;
  production_status?: string;
  category?: { name?: string; name_en?: string | null } | null;
};
type CmsAcademyPage = { blog?: { enabled?: boolean; title?: string; description?: string } };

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
  {
    slug: "laravel-api-versioning-strategy",
    title: "نسخه‌بندی API در لاراول؛ راهنمای طراحی سرویس‌های پایدار",
    category: "nodejs",
    categoryLabel: "برنامه‌نویسی و توسعه",
    excerpt: "با رشد یک محصول، تغییر API اجتناب‌ناپذیر است. در این مطلب روش‌های نسخه‌بندی، مدیریت سازگاری و طراحی مسیر مهاجرت کلاینت‌ها را مرور می‌کنیم.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=85",
    imageAlt: "کدنویسی و توسعه نرم‌افزار",
    author: "ارسطو عباسی",
    date: "۱۴ آذر ۱۴۰۵",
    reading: "۹ دقیقه مطالعه",
    likes: 12,
  },
  {
    slug: "enterprise-network-monitoring",
    title: "مانیتورینگ شبکه سازمانی؛ از پایش تجهیزات تا تحلیل رخداد",
    category: "network-security",
    categoryLabel: "امنیت شبکه",
    excerpt: "پایش مستمر زیرساخت، دید دقیقی از سلامت سرویس‌ها می‌دهد. با شاخص‌های کلیدی، هشداردهی مؤثر و طراحی داشبورد مانیتورینگ آشنا شوید.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=85",
    imageAlt: "زیرساخت دیتاسنتر و تجهیزات شبکه",
    author: "ارسطو عباسی",
    date: "۱۳ آذر ۱۴۰۵",
    reading: "۱۱ دقیقه مطالعه",
    likes: 10,
  },
  {
    slug: "rag-enterprise-knowledge",
    title: "RAG چیست و چگونه دانش سازمانی را در دسترس هوش مصنوعی قرار می‌دهد؟",
    category: "artificial-intelligence",
    categoryLabel: "هوش مصنوعی",
    excerpt: "ترکیب بازیابی اطلاعات و مدل‌های زبانی راهی عملی برای پاسخ‌گویی مبتنی بر اسناد سازمانی است؛ از آماده‌سازی داده تا ارزیابی کیفیت پاسخ.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=85",
    imageAlt: "هوش مصنوعی و شبکه عصبی",
    author: "ارسطو عباسی",
    date: "۱۲ آذر ۱۴۰۵",
    reading: "۱۳ دقیقه مطالعه",
    likes: 15,
  },
  {
    slug: "postgresql-index-performance",
    title: "ایندکس‌گذاری در PostgreSQL؛ چگونه کوئری‌های کند را سریع کنیم؟",
    category: "database",
    categoryLabel: "پایگاه داده",
    excerpt: "انتخاب نوع ایندکس و بررسی برنامه اجرای کوئری می‌تواند زمان پاسخ را به شکل محسوسی کاهش دهد. نکات عملی برای بهینه‌سازی پایگاه داده.",
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=1200&q=85",
    imageAlt: "نمای مفهومی داده و پایگاه داده",
    author: "ارسطو عباسی",
    date: "۱۱ آذر ۱۴۰۵",
    reading: "۱۲ دقیقه مطالعه",
    likes: 11,
  },
  {
    slug: "data-quality-governance",
    title: "حاکمیت داده در سازمان؛ از کیفیت داده تا تصمیم‌گیری قابل اعتماد",
    category: "data-engineering",
    categoryLabel: "مهندسی داده",
    excerpt: "بدون مالکیت روشن، استاندارد و کنترل کیفیت، داده به دارایی قابل اتکای سازمان تبدیل نمی‌شود. چارچوبی برای شروع حاکمیت داده.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=85",
    imageAlt: "داشبورد تحلیل داده و نمودارها",
    author: "ارسطو عباسی",
    date: "۱۰ آذر ۱۴۰۵",
    reading: "۱۰ دقیقه مطالعه",
    likes: 8,
  },
  {
    slug: "zero-downtime-deployment",
    title: "استقرار بدون قطعی؛ الگوهای Blue-Green و Canary در عمل",
    category: "nodejs",
    categoryLabel: "برنامه‌نویسی و توسعه",
    excerpt: "انتشار نسخه جدید نباید به معنی توقف سرویس باشد. تفاوت دو الگوی استقرار تدریجی و معیارهای انتخاب هرکدام را بررسی می‌کنیم.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=85",
    imageAlt: "برد الکترونیکی و زیرساخت فناوری",
    author: "ارسطو عباسی",
    date: "۹ آذر ۱۴۰۵",
    reading: "۸ دقیقه مطالعه",
    likes: 7,
  },
  {
    slug: "municipal-smart-city-data",
    title: "داده‌محوری در مدیریت شهری؛ از داشبورد مدیریتی تا شهر هوشمند",
    category: "data-engineering",
    categoryLabel: "مهندسی داده",
    excerpt: "یکپارچه‌سازی داده‌های خدمات شهری می‌تواند کیفیت تصمیم‌گیری را بالا ببرد. نگاهی به معماری داده، شاخص‌های عملکرد و کاربردهای مدیریتی.",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&q=85",
    imageAlt: "نمای هوایی شهر و زیرساخت شهری",
    author: "ارسطو عباسی",
    date: "۸ آذر ۱۴۰۵",
    reading: "۱۲ دقیقه مطالعه",
    likes: 14,
  },
  {
    slug: "cybersecurity-incident-response",
    title: "پاسخ به رخداد امنیتی؛ از کشف حمله تا بازیابی سرویس",
    category: "network-security",
    categoryLabel: "امنیت شبکه",
    excerpt: "برنامه پاسخ به رخداد کمک می‌کند تیم‌ها در زمان بحران هماهنگ عمل کنند؛ مراحل آماده‌سازی، مهار، ریشه‌یابی و بازیابی را مرور می‌کنیم.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&q=85",
    imageAlt: "امنیت سایبری و حفاظت اطلاعات",
    author: "ارسطو عباسی",
    date: "۷ آذر ۱۴۰۵",
    reading: "۱۱ دقیقه مطالعه",
    likes: 9,
  },
  {
    slug: "machine-learning-model-monitoring",
    title: "پایش مدل‌های یادگیری ماشین؛ تشخیص Data Drift در محیط واقعی",
    category: "artificial-intelligence",
    categoryLabel: "هوش مصنوعی",
    excerpt: "عملکرد مدل پس از استقرار ثابت نمی‌ماند. با مفهوم تغییر توزیع داده، شاخص‌های پایش و چرخه بازآموزی مدل آشنا شوید.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=85",
    imageAlt: "تحلیل و پردازش داده با یادگیری ماشین",
    author: "ارسطو عباسی",
    date: "۶ آذر ۱۴۰۵",
    reading: "۱۴ دقیقه مطالعه",
    likes: 13,
  },
  {
    slug: "data-warehouse-modern-architecture",
    title: "معماری انبار داده مدرن؛ طراحی مسیر داده برای تحلیل سازمانی",
    category: "data-engineering",
    categoryLabel: "مهندسی داده",
    excerpt: "از ورود داده و لایه خام تا مدل‌سازی تحلیلی؛ اجزای یک معماری مقیاس‌پذیر و قابل نگهداری برای گزارش‌گیری سازمانی را مرور می‌کنیم.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=85",
    imageAlt: "گزارش‌گیری و تحلیل داده",
    author: "ارسطو عباسی",
    date: "۵ آذر ۱۴۰۵",
    reading: "۱۳ دقیقه مطالعه",
    likes: 6,
  }
];

export const categories = [
  { slug: "artificial-intelligence", label: "هوش مصنوعی", description: "یادگیری ماشین، ابزارها و آینده AI", icon: "✧" },
  { slug: "nodejs", label: "برنامه‌نویسی و توسعه", description: "زبان‌ها، فریم‌ورک‌ها و معماری نرم‌افزار", icon: "</>" },
  { slug: "mobile-development", label: "توسعه موبایل", description: "اپلیکیشن، تجربه کاربری و محصول", icon: "▣" },
  { slug: "database", label: "داده و پایگاه داده", description: "مهندسی داده، عملکرد و مقیاس‌پذیری", icon: "◈" },
  { slug: "network-security", label: "امنیت شبکه", description: "امنیت زیرساخت، شبکه و کنترل دسترسی", icon: "⌁" },
  { slug: "data-engineering", label: "مهندسی داده", description: "خطوط لوله داده و زیرساخت تحلیل", icon: "⌘" },
];

export async function getPublicArticles(): Promise<Article[]> {
  const locale = await getPublicLocale();
  const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  try {
    const response = await fetch(apiUrl + "/api/v1/blog?per_page=24&locale=" + locale, { cache: "no-store" });
    if (!response.ok) return [];
    const payload = await response.json() as { data?: CmsBlogPost[] };
    if (!Array.isArray(payload.data)) return [];
    return payload.data.map((post): Article => {
      const category = post.categories?.[0];
      const publishedAt = post.published_at || post.created_at;
      const parsedDate = publishedAt ? new Date(publishedAt) : null;
      const date = parsedDate && !Number.isNaN(parsedDate.getTime())
        ? new Intl.DateTimeFormat(locale === "en" ? "en-US" : "fa-IR", { year: "numeric", month: "long", day: "numeric" }).format(parsedDate)
        : "";
      return {
        slug: post.slug,
        title: post.title || "",
        category: category?.slug || "",
        categoryLabel: category?.name || (locale === "en" ? "Technology" : "مطالب فناوری"),
        excerpt: post.excerpt || "",
        content: post.content || "",
        image: post.cover_image ? (post.cover_image.startsWith("/") ? apiUrl + post.cover_image : post.cover_image) : "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
        imageAlt: post.cover_alt || post.title || "مقاله وبلاگ رادمان",
        author: post.author?.name || (locale === "en" ? "Radman Editorial Team" : "تیم تحریریه رادمان"),
        date,
        reading: locale === "en" ? Math.max(1, Number(post.reading_minutes) || 1) + " min read" : Math.max(1, Number(post.reading_minutes) || 1) + " دقیقه مطالعه",
        likes: Number(post.likes_count) || 0,
        featured: Boolean(post.is_featured),
      };
    });
  } catch {
    return [];
  }
}

export async function getPublicCategories() {
  const apiRoot = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
  const apiUrl = apiRoot.endsWith("/") ? apiRoot.slice(0, -1) : apiRoot;
  try {
    const response = await fetch(apiUrl + "/api/v1/blog-categories?locale=" + await getPublicLocale(), { cache: "no-store" });
    if (!response.ok) return [];
    const payload = await response.json() as { data?: CmsBlogCategory[] };
    if (!Array.isArray(payload.data)) return [];
    return payload.data.map((item) => ({
      slug: item.slug,
      label: item.name,
      description: item.description || "مطالب و نوشته‌های تخصصی رادمان",
      icon: "◈",
    }));
  } catch {
    return [];
  }
}

async function getPublicArticle(slug: string): Promise<Article | undefined> {
  const locale = await getPublicLocale();
  const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  try {
    const response = await fetch(apiUrl + "/api/v1/blog/" + encodeURIComponent(slug) + "?locale=" + locale, { cache: "no-store" });
    if (!response.ok) return undefined;
    const payload = await response.json() as { data?: CmsBlogPost };
    const post = payload.data;
    if (!post?.slug) return undefined;
    const category = post.categories?.[0];
    const publishedAt = post.published_at || post.created_at;
    const parsedDate = publishedAt ? new Date(publishedAt) : null;
    const date = parsedDate && !Number.isNaN(parsedDate.getTime())
      ? new Intl.DateTimeFormat(locale === "en" ? "en-US" : "fa-IR", { year: "numeric", month: "long", day: "numeric" }).format(parsedDate)
      : "";
    return {
      slug: post.slug,
      title: post.title || "",
      category: category?.slug || "",
      categoryLabel: category?.name || (locale === "en" ? "Technology" : "مطالب فناوری"),
      excerpt: post.excerpt || "",
      content: post.content || "",
      image: post.cover_image ? (post.cover_image.startsWith("/") ? apiUrl + post.cover_image : post.cover_image) : "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
      imageAlt: post.cover_alt || post.title || "مقاله وبلاگ رادمان",
      author: post.author?.name || (locale === "en" ? "Radman Editorial Team" : "تیم تحریریه رادمان"),
      date,
      reading: locale === "en" ? Math.max(1, Number(post.reading_minutes) || 1) + " min read" : Math.max(1, Number(post.reading_minutes) || 1) + " دقیقه مطالعه",
      likes: 0,
    };
  } catch {
    return undefined;
  }
}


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
  const locale = await getPublicLocale();
  const english = locale === "en";
  const params = await searchParams;
  const query = (params.q || "").trim();
  const [cmsArticles, cmsCategories] = await Promise.all([getPublicArticles(), getPublicCategories()]);
  const fallbackCategoryTranslations: Record<string,{label:string;description:string}> = {
    "artificial-intelligence":{label:"Artificial intelligence",description:"Machine learning, AI tools and what comes next"},nodejs:{label:"Software development",description:"Languages, frameworks and software architecture"},"mobile-development":{label:"Mobile development",description:"Apps, user experience and digital products"},database:{label:"Data & databases",description:"Data engineering, performance and scalability"},"network-security":{label:"Network security",description:"Infrastructure security and access control"},"data-engineering":{label:"Data engineering",description:"Data pipelines and analytics infrastructure"}
  };
  const categorySource = cmsCategories.length ? cmsCategories : (english ? categories.map((item)=>({...item,...fallbackCategoryTranslations[item.slug]})) : categories);
  const articleSource = cmsArticles;
  const selectedArticle = params.article ? (await getPublicArticle(params.article) || articleSource.find(article => article.slug === params.article)) : undefined;
  const filtered = articleSource.filter(article => (!params.category || article.category === params.category) && (!query || `${article.title} ${article.excerpt} ${article.categoryLabel}`.toLowerCase().includes(query.toLowerCase())));
  const visibleArticles = filtered.slice(0, 6);
  const academyApi = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  let blogAcademyCourses: CmsAcademyBlogCourse[] = [];
  let academyBlogEnabled = true;
  let academyBlogTitle = "دوره‌های منتخب آکادمی";
  let academyBlogDescription = "دوره‌هایی که آکادمی رادمان برای معرفی در مجله انتخاب کرده است.";
  try {
    const [coursesResponse,pageResponse] = await Promise.all([
      fetch(academyApi + "/api/v1/academy/blog-courses?locale=" + (english ? "en" : "fa"), { cache: "no-store" }),
      fetch(academyApi + "/api/v1/academy/page", { cache: "no-store" })
    ]);
    if (coursesResponse.ok) { const payload = await coursesResponse.json() as { data?: CmsAcademyBlogCourse[] }; blogAcademyCourses = Array.isArray(payload.data) ? payload.data : []; }
    if (pageResponse.ok) { const payload = await pageResponse.json() as { data?: CmsAcademyPage }; academyBlogEnabled = payload.data?.blog?.enabled !== false; academyBlogTitle = payload.data?.blog?.title || academyBlogTitle; academyBlogDescription = payload.data?.blog?.description || academyBlogDescription; }
  } catch { /* The journal remains available if academy API is offline. */ }
  const learningCourses = blogAcademyCourses.map((course)=>({
    slug:course.slug,title:(english&&course.title_en)||course.title,category:(english&&course.category?.name_en)||course.category?.name||(english?"Radman Academy":"آکادمی رادمان"),
    image:course.cover_image||"https://www.raspibtech.com/services/Web%20Development.jpeg",
    production:course.production_status==="recording"?(english?"Recording":"در حال ضبط"):course.production_status==="preregistration"?(english?"Pre-registration":"پیش‌ثبت‌نام"):(english?"Completed":"تکمیل ضبط")
  }));

  return (
    <main lang={english ? "en" : "fa"} dir={english ? "ltr" : "rtl"} className="journal-main">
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
              <div className="journal-popular-tags" aria-label={english ? "Popular tags" : "تگ‌های محبوب"}><strong><span aria-hidden="true">#</span> {english ? "Popular tags" : "تگ‌های محبوب"}</strong><div className="journal-popular-tags-list">{(english ? ["Laravel","Networking","Data mining","Artificial intelligence","Security","Software development"] : ["لاراول","شبکه","دیتاماینینگ","هوش مصنوعی","امنیت","برنامه‌نویسی"]).map(tag => <Link key={tag} href={`/blog?q=${encodeURIComponent(tag)}`} aria-label={`جست‌وجوی ${tag}`}>#{tag}</Link>)}</div></div>
              <div className="flex shrink-0 items-center gap-2"><AcademyPreferences /><Link href="/blog/authors/arastoo-abbasi" className="journal-header-cta">{english ? "Authors" : "نویسندگان"} <span>↗</span></Link><Link href="/" className="journal-home-link">{english ? "Radman website" : "وب‌سایت رادمان"} <span>↗</span></Link></div>
            </div>
            <div className="journal-popular-tags-mobile" aria-label={english ? "Popular tags" : "تگ‌های محبوب"}><strong># {english ? "Popular tags" : "تگ‌های محبوب"}</strong><div>{(english ? ["Laravel","Networking","Data mining","Artificial intelligence","Security","Software development"] : ["لاراول","شبکه","دیتاماینینگ","هوش مصنوعی","امنیت","برنامه‌نویسی"]).map(tag => <Link key={tag} href={`/blog?q=${encodeURIComponent(tag)}`} aria-label={`جست‌وجوی ${tag}`}>#{tag}</Link>)}</div></div>
          </div>
        </header>
        <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-14 sm:px-8 lg:min-h-[590px] lg:grid-cols-[1.02fr_.98fr] lg:py-16">
          <div className="relative z-10">
            <div className="academy-kicker"><span className="h-2 w-2 rounded-full bg-[#9B6A2D]" /> {english ? "RADMAN JOURNAL" : "مجله تخصصی رادمان"} <span className="text-[#A7AEAA]">/</span> {english ? "Insights, technology & experience" : "بینش، فناوری و تجربه"}</div>
            <h1 className="academy-hero-title mt-7 max-w-[650px] font-black text-[#171918]">{english ? "A fresh perspective," : "نگاهی تازه،"}<br/><span>{english ? "on the world of technology." : "به دنیای فناوری."}</span></h1>
            <p className="mt-5 max-w-xl text-sm leading-9 text-[#68716F] sm:text-base">{english ? "Insights, experience and ideas on technology, software, networking and data — for a deeper understanding of the digital world." : "تحلیل‌ها، تجربه‌ها و ایده‌های تخصصی درباره فناوری، برنامه‌نویسی، شبکه و داده؛ برای درک عمیق‌تر دنیای دیجیتال."}</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#journal-latest" className="academy-button-primary inline-flex items-center gap-3 rounded-xl px-6 py-4 text-sm font-extrabold">{english ? "Explore the latest articles" : "مطالعه تازه‌ترین مطالب"} <span>↗</span></a><a href="#journal-latest" className="inline-flex items-center gap-2 rounded-xl border border-[#171918]/15 bg-white/70 px-6 py-4 text-sm font-bold text-[#333A38] transition hover:border-[#9B6A2D]/50">{english ? "Browse articles" : "مرور مقاله‌ها"} <span>←</span></a></div>
            <div className="academy-hero-search"><BlogSearch/></div>
          </div>
          <div className="academy-hero-visual">
            <div className="academy-hero-photo"><img className="academy-hero-image" src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=88" alt="فضای کاری برنامه‌نویسی با نمایشگر کدنویسی" loading="lazy" decoding="async" fetchPriority="low" /><div className="academy-photo-shade"/></div>
            <div className="academy-floating-note"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#E9E0D3] text-lg text-[#9B6A2D]">✳</span><div><p className="text-[10px] text-[#858D89]">{english ? "Knowledge, analysis and fresh perspectives" : "دانش، تحلیل و نگاه تازه"}</p><p className="mt-1 text-xs font-extrabold text-[#252B29]">{english ? "Every article opens a new perspective" : "هر مقاله، دریچه‌ای به یک ایده تازه"}</p></div></div>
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
                <h2>{english ? "Explore topics" : "دسته‌بندی مطالب"}</h2>
                <p>{english ? "Choose a topic and explore it in depth." : "موضوع مورد علاقه‌ات را انتخاب کن و عمیق‌تر بخوان."}</p>
              </div>
              <nav className="journal-category-vertical" aria-label="دسته‌بندی مقالات">
                {categorySource.map((category,index) => (
                  <Link key={category.slug} href={`/blog/category/${category.slug}`} className="journal-category-row">
                    <span className="journal-category-icon" aria-hidden="true">{category.icon}</span>
                    <span className="journal-category-text"><b>{category.label}</b><small>{category.description}</small></span>
                    <span className="journal-category-arrow">↗</span>
                  </Link>
                ))}
              </nav>
              <div className="journal-sidebar-note"><span>RADMAN JOURNAL</span><b>{english ? "Knowledge beyond the headlines" : "دانش، فراتر از خبر"}</b><p>{english ? "Stories that help you learn, analyze and understand technology." : "روایت‌هایی برای یادگیری، تحلیل و نگاه دقیق‌تر به فناوری."}</p></div>
            </aside>

            <div className="journal-latest-content">
              {selectedArticle ? (
                <div className="journal-selected-article"><Link href="/blog" className="journal-back-link">{english ? "← Back to all articles" : "← بازگشت به همه مطالب"}</Link><div className="journal-selected-grid"><img src={selectedArticle.image} alt={selectedArticle.imageAlt}/><div><span className="journal-feature-label">{selectedArticle.categoryLabel}</span><h2>{selectedArticle.title}</h2><p>{selectedArticle.excerpt}</p><div className="journal-card-footer"><Link href="/blog/authors/arastoo-abbasi" className="journal-author"><img src="/images/ali-author.jpg?v=5da4f10" alt="ارسطو عباسی"/><span>{selectedArticle.author}</span></Link><span className="journal-card-date">{selectedArticle.date} · {selectedArticle.reading}</span></div>{selectedArticle.content ? <div className="journal-selected-content" dangerouslySetInnerHTML={{__html:selectedArticle.content}} /> : <p className="journal-preview-note">{english ? "The full text of this article has not been added yet." : "متن کامل این مقاله هنوز در سامانه ثبت نشده است."}</p>}</div></div></div>
              ) : filtered.length ? (
                <div className="journal-latest-grid">
                  {visibleArticles.map((article, index) => (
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
              ) : <p className="journal-empty">{cmsArticles.length === 0 ? (english ? "No articles have been published yet." : "هنوز مقاله‌ای منتشر نشده است.") : (english ? "No articles match this search or category. Try another query." : "مطلبی با این عبارت یا دسته‌بندی پیدا نشد. عبارت دیگری جست‌وجو کنید.")}</p>}

            </div>
          </div>
        </div>
      </section>

      {cmsArticles.length > 0 && <BlogFeaturedSwiper articles={(cmsArticles.filter(article => article.featured).length ? cmsArticles.filter(article => article.featured) : cmsArticles).slice(0, 5)} />}

      {academyBlogEnabled && <BlogLearningNews courses={learningCourses} articles={cmsArticles} academyTitle={academyBlogTitle} academyDescription={academyBlogDescription} />}

      <section className="journal-consultation" aria-labelledby="journal-consultation-title">
        <div className="journal-container journal-consultation-shell">
          <div className="journal-consultation-visual" aria-hidden="true">
            <div className="journal-consultation-orbit journal-consultation-orbit-one"/>
            <div className="journal-consultation-orbit journal-consultation-orbit-two"/>
            <div className="journal-consultation-core"><span>R</span><small>RADMAN<br/>ADVISORY</small></div>
            <i className="journal-consultation-node journal-consultation-node-one"/>
            <i className="journal-consultation-node journal-consultation-node-two"/>
            <i className="journal-consultation-node journal-consultation-node-three"/>
            <span className="journal-consultation-coordinate">35°41&apos; N&nbsp; / &nbsp;51°25&apos; E</span>
          </div>
          <div className="journal-consultation-copy">
            <div className="journal-consultation-eyebrow"><span/> RADMAN TECHNOLOGY ADVISORY <b>01 / 01</b></div>
            <h2 id="journal-consultation-title">{english ? "For important technology decisions," : "برای تصمیم‌های مهم فناوری،"}<br/><em>{english ? "start with an expert conversation." : "با یک گفت‌وگوی تخصصی شروع کنید."}</em></h2>
            <p>{english ? "From infrastructure and network security to software, AI and digital transformation, share your challenge with us and we will help define an engineering-led path for your organization." : "از طراحی زیرساخت و امنیت شبکه تا توسعه نرم‌افزار، هوش مصنوعی و تحول دیجیتال؛ مسئله‌تان را با ما مطرح کنید تا مسیر درست را با نگاه مهندسی و متناسب با نیاز سازمانتان پیدا کنیم."}</p>
            <div className="journal-consultation-services"><span>{english ? "IT strategy & infrastructure" : "استراتژی و زیرساخت IT"}</span><span>{english ? "Networking & security" : "شبکه و امنیت"}</span><span>{english ? "Software development" : "توسعه نرم‌افزار"}</span><span>{english ? "Data & AI" : "داده و هوش مصنوعی"}</span></div>
            <div className="journal-consultation-actions">
              <a href="mailto:info@radmanict.ir?subject=%D8%AF%D8%B1%D8%AE%D9%88%D8%A7%D8%B3%D8%AA%20%D9%85%D8%B4%D8%A7%D9%88%D8%B1%D9%87%20%D9%81%D9%86%D8%A7%D9%88%D8%B1%DB%8C" className="journal-consultation-primary">{english ? "Request an expert consultation" : "درخواست مشاوره تخصصی"} <span>↗</span></a>
              <Link href="/#about" className="journal-consultation-secondary">{english ? "Explore Radman solutions" : "آشنایی با راهکارهای رادمان"} <span>←</span></Link>
            </div>
            <div className="journal-consultation-footnote"><span/> {english ? "Technology solutions for businesses and organizations" : "پاسخ‌گویی به نیازهای فناوری کسب‌وکارها و سازمان‌ها"}</div>
          </div>
        </div>
      </section>
    </main>
  );
}
