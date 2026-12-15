import { Suspense } from "react";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import ParticleNetwork from "@/components/particle-network";
import CurrentYear from "@/components/current-year";
import HomeHeroText from "@/components/home-hero-text";
import HomeHeroCards from "@/components/home-hero-cards";
import BusinessDomains from "@/components/business-domains";
import HomeEnterpriseSolutions from "@/components/home-enterprise-solutions";
import AcademySection from "@/components/academy-section";
import AcademyBlogActions from "@/components/academy-blog-actions";
import { getPublicLocale } from "@/lib/server-locale";

export const instant = false;
type HomepageCardItem = { id:string; icon:string; title_fa:string; description_fa:string; title_en:string; description_en:string; tag_fa?:string; tag_en?:string; enabled:boolean; sort_order:number };
type HomepageSectionContent = {
  about: { title_fa:string; highlight_fa:string; description_fa:string; title_en:string; highlight_en:string; description_en:string; items:HomepageCardItem[] , items:[{"id":"understand","icon":"⌕","title_fa":"شناخت دقیق","description_fa":"با اهداف، محدودیت‌ها و واقعیت‌های عملیاتی سازمان آغاز می‌کنیم.","title_en":"Understand","description_en":"We begin with your goals, constraints and real operating context.","enabled":true,"sort_order":1},{"id":"architect","icon":"⌘","title_fa":"طراحی هوشمندانه","description_fa":"راهکاری امن و توسعه‌پذیر متناسب با مسئله طراحی می‌کنیم.","title_en":"Architect","description_en":"We shape a secure, scalable solution around the actual problem.","enabled":true,"sort_order":2},{"id":"deliver","icon":"↗","title_fa":"اجرای مهندسی","description_fa":"طرح را به نتیجه‌ای مستند، پایدار و قابل اتکا تبدیل می‌کنیم.","title_en":"Deliver","description_en":"We turn the design into a documented, dependable outcome.","enabled":true,"sort_order":3},{"id":"evolve","icon":"∞","title_fa":"همراهی مستمر","description_fa":"هم‌زمان با رشد نیازها و تغییر فناوری، کنار شما می‌مانیم.","title_en":"Evolve","description_en":"We stay alongside you as needs grow and technology changes.","enabled":true,"sort_order":4}] },
  process: { title_fa:string; highlight_fa:string; description_fa:string; title_en:string; highlight_en:string; description_en:string; items:HomepageCardItem[] };
  contact: { title_fa:string; highlight_fa:string; description_fa:string; title_en:string; highlight_en:string; description_en:string; button_fa:string; button_en:string; email:string };
};
const defaultHomepageSections: HomepageSectionContent = {
  about: { title_fa:"فناوری با هدف،", highlight_fa:"اثری ماندگار.", description_fa:"شرکت توسعه فناوری رادمان ایرانیان، نگاه راهبردی را با مهندسی دقیق و اجرای مسئولانه پیوند می‌دهد. ما به سازمان‌ها کمک می‌کنیم نیازهای پیچیده فناوری را به توانمندی‌های دیجیتال قابل اتکا تبدیل کنند؛ از زیرساخت و شبکه‌های امن تا سامانه‌های هوشمند و نرم‌افزارهای اختصاصی.", title_en:"Technology with", highlight_en:"purpose. Impact that lasts.", description_en:"Radman Iranian Technology Development brings strategy, engineering and execution together. We help organizations turn complex technology needs into dependable digital capabilities — from infrastructure and secure networks to intelligent systems and custom software." },
  process: { title_fa:"از ایده تا نتیجه؛", highlight_fa:"با مسیری روشن و مهندسی‌شده.", description_fa:"فرآیندی مشارکتی که نیازهای پیچیده را به پیشرفتی قابل اتکا و قابل سنجش تبدیل می‌کند؛ با شفافیت در تمام مراحل.", title_en:"A clear path.", highlight_en:"A meaningful outcome.", description_en:"A collaborative process that turns complex needs into reliable, measurable progress — with clarity at every step.", items:[{"id":"discover","icon":"⌕","tag_fa":"شناخت","tag_en":"DISCOVERY","title_fa":"شناخت و تحلیل","description_fa":"شنیدن، بررسی و تعریف دقیق مسئله پیش از انتخاب مسیر و راهکار.","title_en":"Discover","description_en":"Listen, investigate and define the real challenge before choosing a direction.","enabled":true,"sort_order":1},{"id":"design","icon":"⌘","tag_fa":"راهبرد","tag_en":"STRATEGY","title_fa":"طراحی راهکار","description_fa":"معماری راهکاری متناسب با اهداف، شرایط و نیازهای آینده سازمان.","title_en":"Design","description_en":"Shape the right architecture around your goals, context and future needs.","enabled":true,"sort_order":2},{"id":"deliver","icon":"↗","tag_fa":"اجرا","tag_en":"EXECUTION","title_fa":"اجرا و استقرار","description_fa":"پیاده‌سازی، یکپارچه‌سازی و تحویل با انضباط مهندسی و مستندات روشن.","title_en":"Deliver","description_en":"Build, integrate and deploy with engineering discipline and clear documentation.","enabled":true,"sort_order":3},{"id":"evolve","icon":"∞","tag_fa":"تداوم","tag_en":"CONTINUITY","title_fa":"پشتیبانی و توسعه","description_fa":"ارزیابی، پشتیبانی و بهبود مستمر هم‌زمان با رشد سازمان شما.","title_en":"Evolve","description_en":"Measure, support and continuously improve as your organization moves forward.","enabled":true,"sort_order":4}] },
  contact: { title_fa:"برای ساختن گام بعدی", highlight_fa:"آماده‌اید؟", description_fa:"از هدف‌ها و چالش‌های سازمانتان برای ما بگویید؛ با هم مسیری روشن و عملی برای تبدیل نیازهای امروز به توانمندی‌های فردا طراحی می‌کنیم.", title_en:"Ready to turn your next", highlight_en:"big idea into real impact?", description_en:"Tell us what you are aiming to achieve. We will help you find a clear, practical path from today's challenge to tomorrow's capability.", button_fa:"ارتباط با رادمان", button_en:"Start a conversation", email:"info@radmanict.ir" }
};
async function getHomepageSections(): Promise<HomepageSectionContent> {
  const apiRoot = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
  try {
    const response = await fetch(apiRoot.replace(/\/$/, "") + "/api/v1/site-content", { cache: "no-store" });
    if (!response.ok) return defaultHomepageSections;
    const payload = await response.json();
    const stored = payload?.data?.homepage_sections || {};
    return {
      about: { ...defaultHomepageSections.about, ...(stored.about || {}), items: Array.isArray(stored.about?.items) ? stored.about.items : defaultHomepageSections.about.items },
      process: { ...defaultHomepageSections.process, ...(stored.process || {}), items: Array.isArray(stored.process?.items) ? stored.process.items : defaultHomepageSections.process.items },
      contact: { ...defaultHomepageSections.contact, ...(stored.contact || {}) },
    };
  } catch { return defaultHomepageSections; }
}

type PublicBlogPost = {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image: string | null;
  cover_alt: string | null;
  reading_minutes: number;
  published_at: string | null;
  created_at: string;
  author?: { id: number; name: string } | null;
  categories?: { id: number; name: string; slug: string }[];
};

async function getLatestBlogPosts(): Promise<PublicBlogPost[]> {
  const locale = await getPublicLocale();
  const apiRoot = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
  const apiUrl = apiRoot.endsWith("/") ? apiRoot.slice(0, -1) : apiRoot;
  try {
    const response = await fetch(apiUrl + "/api/v1/blog?per_page=4&locale=" + locale, { cache: "no-store" });
    if (!response.ok) return [];
    const payload = await response.json();
    return Array.isArray(payload?.data) ? payload.data.slice(0, 4) : [];
  } catch {
    return [];
  }
}

function formatBlogDate(value: string | null | undefined, locale: "fa" | "en" = "fa") {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "fa-IR", { year: "numeric", month: "short", day: "numeric" }).format(date);
}

export default async function Home() {
  const locale = await getPublicLocale();
  const english = locale === "en";
  const latestBlogPosts = await getLatestBlogPosts();
  const homepageSections = await getHomepageSections();
  const blogApiRoot = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
  const blogApiUrl = blogApiRoot.endsWith("/") ? blogApiRoot.slice(0, -1) : blogApiRoot;
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b1220] text-[#f4f5ef]">
      <ParticleNetwork />
      <div className="site-grid pointer-events-none fixed inset-0 opacity-30" />
      <SiteHeader />

      <section className="radman-hero relative mx-auto w-full max-w-7xl px-4 pb-8 pt-5 sm:px-6 lg:px-10 lg:pt-7">
        <div className="radman-hero-shell relative grid items-center gap-8 overflow-visible py-5 lg:grid-cols-[1.08fr_.92fr] lg:gap-10 lg:py-8">
          <div className="radman-hero-copy relative z-20 text-right">
            <HomeHeroText />
            <HomeHeroCards variant="features" />
          </div>
          <div className="radman-hero-art relative mx-auto flex aspect-[1.02/1] w-full max-w-[650px] items-center justify-center">
            <svg viewBox="0 0 620 560" className="relative z-10 h-full w-full overflow-visible" role="img" aria-label="تصویرسازی اختصاصی رادمان از دنیای طراحی وب، علم داده و آموزش">
              <defs>
                <linearGradient id="foxBody" x1="120" y1="70" x2="490" y2="500" gradientUnits="userSpaceOnUse"><stop stopColor="#CAAFDC"/><stop offset=".52" stopColor="#A37FC2"/><stop offset="1" stopColor="#342855"/></linearGradient>
                <linearGradient id="foxScreen" x1="180" y1="150" x2="430" y2="390" gradientUnits="userSpaceOnUse"><stop stopColor="#1B50B2"/><stop offset="1" stopColor="#342855"/></linearGradient>
                <linearGradient id="foxAccent" x1="100" y1="100" x2="300" y2="450" gradientUnits="userSpaceOnUse"><stop stopColor="#F80C1A"/><stop offset="1" stopColor="#B9293A"/></linearGradient>
                <filter id="softShadow" x="30" y="30" width="560" height="500" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="17"/></filter>
              </defs>
              <ellipse cx="315" cy="462" rx="190" ry="36" fill="#342855" opacity=".13" filter="url(#softShadow)"/>
              <path d="M92 310C80 198 174 82 302 74c129-8 235 87 240 213 5 124-85 219-219 225C187 518 100 429 92 310Z" fill="#CAAFDC" opacity=".22"/>
              <circle cx="450" cy="118" r="44" fill="#F80C1A" opacity=".10"/><circle cx="132" cy="390" r="26" fill="#1B50B2" opacity=".12"/>
              <path d="M135 375 170 176Q176 145 210 145H421Q453 145 457 178L488 375Q493 405 461 410H166Q128 408 135 375Z" fill="url(#foxBody)" opacity=".98"/>
              <path d="M167 181Q170 164 194 164H429Q450 164 454 186L478 354H144L167 181Z" fill="#FDFBFC"/>
              <rect x="177" y="190" width="270" height="148" rx="20" fill="url(#foxScreen)"/>
              <rect x="196" y="208" width="232" height="112" rx="12" fill="#FDFBFC" opacity=".08"/>
              <circle cx="211" cy="224" r="4" fill="#F80C1A"/><circle cx="225" cy="224" r="4" fill="#CAAFDC"/><circle cx="239" cy="224" r="4" fill="#A37FC2"/>
              <path d="M207 255H277M207 273H248M207 291H292" stroke="#CAAFDC" strokeWidth="7" strokeLinecap="round" opacity=".9"/>
              <path d="m325 283 24-23 22 15 31-37" stroke="#F8B5C0" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><circle cx="402" cy="238" r="6" fill="#F80C1A"/>
              <path d="M110 379H510L478 414Q470 423 451 423H169Q150 423 140 411L110 379Z" fill="#342855"/>
              <path d="M245 389H375L363 402H257L245 389Z" fill="#A37FC2"/>
              <g transform="translate(255 42)"><path d="M48 0 59 31 91 39 61 53 53 86 39 56 7 47 37 34 48 0Z" fill="#F80C1A"/><circle cx="48" cy="43" r="9" fill="#FDFBFC"/></g>
              <g transform="translate(55 155)"><rect width="104" height="86" rx="22" fill="#FDFBFC" stroke="#E8E1EF" strokeWidth="2"/><path d="M25 55 42 37 55 48 78 24" stroke="#1B50B2" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><circle cx="78" cy="24" r="6" fill="#F80C1A"/></g>
              <g transform="translate(458 315)"><rect width="112" height="90" rx="23" fill="#FDFBFC" stroke="#E8E1EF" strokeWidth="2"/><circle cx="56" cy="45" r="24" stroke="#A37FC2" strokeWidth="8"/><path d="M56 21A24 24 0 0 1 79 38" stroke="#F80C1A" strokeWidth="8" strokeLinecap="round"/><circle cx="56" cy="45" r="7" fill="#1B50B2"/></g>
              <path d="M110 265 143 265M448 135 482 135M486 250 525 250" stroke="#A37FC2" strokeWidth="2" strokeDasharray="4 7" strokeLinecap="round"/>
              <circle cx="110" cy="265" r="5" fill="#F80C1A"/><circle cx="482" cy="135" r="5" fill="#1B50B2"/><circle cx="525" cy="250" r="5" fill="#A37FC2"/>
            </svg>
            <HomeHeroCards variant="callouts" />
          </div>
        </div>
      </section>
<Suspense fallback={<section id="services" className="business-domains bd-section relative border-y border-white/[.06] bg-[#091321]"><div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32"><div className="mb-14 h-20 max-w-2xl animate-pulse rounded-2xl bg-white/[.04]" /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 7 }, (_, index) => <div key={index} className="min-h-64 animate-pulse rounded-3xl border border-white/[.06] bg-white/[.025]" />)}</div></div></section>}><BusinessDomains /></Suspense>
      <HomeEnterpriseSolutions />
      <AcademySection />
      <section className="radman-blog-section">
        <div className="radman-blog-shell mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="radman-blog-panel">
            <span aria-hidden="true" className="radman-blog-orbit radman-blog-orbit-large" />
            <span aria-hidden="true" className="radman-blog-orbit radman-blog-orbit-small" />
            <div className="radman-blog-intro">
              <div>
                <h2 className="keep-heading-layout">{english ? "From the World of Programming" : "از گوشه و اطراف دنیای برنامه‌نویسی"}</h2>
                <p>{english ? "Explore ideas, practical experience and the latest perspectives from technology and software development." : "ایده‌ها، تجربه‌ها و تازه‌ترین مطالب دنیای فناوری و برنامه‌نویسی را دنبال کنید؛ مجموعه‌ای از نوشته‌های منتخب برای الهام گرفتن و به‌روز ماندن."}</p>
                <Link href="/blog" className="radman-blog-all">{english ? "Explore all articles" : "مشاهده همه مطالب"} <span>←</span></Link>
              </div>
            </div>
            <div className="radman-blog-grid">
              {latestBlogPosts.length ? latestBlogPosts.map((post) => {
                const category = post.categories?.[0];
                const authorName = post.author?.name || (english ? "Radman Editorial Team" : "تیم تحریریه رادمان");
                const readingTime = english ? `${Math.max(1, post.reading_minutes || 1)} min read` : `${Math.max(1, post.reading_minutes || 1)} دقیقه`;
                const coverImage = post.cover_image ? (post.cover_image.startsWith("/") ? blogApiUrl + post.cover_image : post.cover_image) : null;
                return (
                  <article className="radman-blog-card" key={post.id}>
                    <Link className="radman-blog-cover" href={`/blog?article=${encodeURIComponent(post.slug)}`} aria-label={post.title}>
                      {coverImage ? <img src={coverImage} alt={post.cover_alt || post.title} loading="lazy" /> : <span className="radman-blog-cover-placeholder" aria-hidden="true" /> }
                    </Link>
                    <div className="radman-blog-card-body">
                      <div className="radman-blog-title-wrap"><h3><Link href={`/blog?article=${encodeURIComponent(post.slug)}`}>{post.title}</Link></h3></div>
                      <div className="radman-blog-author-row">
                        <div className="radman-blog-author"><span className="radman-blog-author-initial" aria-hidden="true">{authorName.trim().charAt(0)}</span><span>{authorName}</span></div>
                        {category ? <Link className="radman-blog-category" href={`/blog?category=${encodeURIComponent(category.slug)}`}><span>{category.name}</span></Link> : null}
                        <span className="radman-blog-date">{formatBlogDate(post.published_at || post.created_at, locale)}</span>
                      </div>
                      <AcademyBlogActions articleUrl={`/blog?article=${encodeURIComponent(post.slug)}`} initialComments={0} initialLikes={0} readingTime={readingTime} />
                    </div>
                  </article>
                );
              }) : <p className="radman-blog-empty">{english ? "No articles have been published yet." : "هنوز مقاله‌ای برای نمایش منتشر نشده است."}</p>}
            </div>
          </div>
        </div>
      </section>

      <section id="about" dir={english ? "ltr" : "rtl"} className="radman-signature-section radman-about-section relative isolate overflow-hidden border-y border-white/[.055] bg-[#0b1220]/30 py-24 backdrop-blur-[1px] sm:py-28 lg:py-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.075]" style={{backgroundImage:"linear-gradient(rgba(148,163,184,.16) 1px, transparent 1px),linear-gradient(90deg, rgba(148,163,184,.16) 1px, transparent 1px)",backgroundSize:"56px 56px"}} />
        <div aria-hidden="true" className="pointer-events-none absolute -left-48 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-[#1B50B2]/15 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[28rem] w-[28rem] rounded-full bg-[#F80C1A]/[.07] blur-[100px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[.95fr_1.05fr] lg:gap-20 lg:px-10">
          <div className="relative mx-auto w-full max-w-[540px] lg:order-1">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/10 bg-[#0e1d30]/80 shadow-[0_35px_100px_rgba(0,0,0,.32)]">
              <div aria-hidden="true" className="absolute inset-0" style={{background:"radial-gradient(circle at 50% 48%, rgba(27,80,178,.22), transparent 48%),linear-gradient(145deg,rgba(255,255,255,.035),transparent 55%)"}} />
              <svg viewBox="0 0 520 520" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
                <defs><linearGradient id="aboutOrbit" x1="70" y1="70" x2="450" y2="450"><stop stopColor="#00D4FF" stopOpacity=".75"/><stop offset="1" stopColor="#D4AF37" stopOpacity=".2"/></linearGradient><linearGradient id="aboutCore" x1="190" y1="170" x2="330" y2="350"><stop stopColor="#1B50B2"/><stop offset="1" stopColor="#342855"/></linearGradient><filter id="aboutGlow"><feGaussianBlur stdDeviation="12"/></filter></defs>
                <circle cx="260" cy="260" r="190" stroke="url(#aboutOrbit)" strokeOpacity=".3" strokeDasharray="2 9"/>
                <circle cx="260" cy="260" r="150" stroke="#9CA3AF" strokeOpacity=".18"/>
                <circle cx="260" cy="260" r="112" stroke="#00D4FF" strokeOpacity=".28" strokeDasharray="5 8"/>
                <path d="M260 70V450M70 260H450M126 126L394 394M394 126L126 394" stroke="#94A3B8" strokeOpacity=".12"/>
                <path d="M260 110C343 110 410 177 410 260C410 343 343 410 260 410C177 410 110 343 110 260" stroke="#D4AF37" strokeOpacity=".55" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 8"/>
                <path d="M260 110C343 110 410 177 410 260" stroke="#00D4FF" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="260" cy="110" r="5" fill="#00D4FF"/><circle cx="410" cy="260" r="5" fill="#D4AF37"/><circle cx="110" cy="260" r="5" fill="#F80C1A"/>
                <circle cx="260" cy="260" r="83" fill="#00D4FF" fillOpacity=".12" filter="url(#aboutGlow)"/>
                <circle cx="260" cy="260" r="72" fill="url(#aboutCore)" stroke="#00D4FF" strokeOpacity=".45"/>
                <circle cx="260" cy="260" r="59" stroke="white" strokeOpacity=".13"/>
                <text x="260" y="294" fill="#F8FAFC" fontFamily="Arial, sans-serif" fontSize="96" fontWeight="800" textAnchor="middle" letterSpacing="-5">R</text>
                <path d="M215 320H305" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round"/>
                <g fill="#E2E8F0" fillOpacity=".65"><circle cx="160" cy="160" r="2"/><circle cx="360" cy="160" r="2"/><circle cx="160" cy="360" r="2"/><circle cx="360" cy="360" r="2"/></g>
                <path d="M92 174L142 174L158 158M362 362L378 346L428 346" stroke="#00D4FF" strokeOpacity=".6" strokeWidth="1.5"/>
                <circle cx="92" cy="174" r="3" fill="#00D4FF"/><circle cx="428" cy="346" r="3" fill="#00D4FF"/>
              </svg>
              <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-[#081321]/80 px-3 py-2 text-[9px] font-semibold tracking-[.25em] text-cyan-100/70" dir="ltr">RADMAN / EST. 2020</div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div><p className="text-[9px] tracking-[.25em] text-[#D4AF37]" dir="ltr">{english ? "ENGINEERED FOR WHAT'S NEXT" : "ENGINEERED FOR WHAT'S NEXT"}</p><p className="mt-2 text-sm font-semibold text-white/80">{english ? "Clarity. Reliability. Progress." : "شفافیت؛ اتکا؛ پیشرفت."}</p></div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cyan-300/25 text-lg text-cyan-200">↗</span>
              </div>
            </div>
            <div className="radman-mindset-badge absolute -bottom-7 right-0 z-20 hidden w-[min(260px,calc(100%-1rem))] rounded-2xl border border-[#D4AF37]/35 bg-[#111f30] px-5 py-4 text-left shadow-[0_16px_45px_rgba(0,0,0,.38)] sm:block">
              <span className="block text-[9px] leading-4 tracking-[.2em] text-[#D4AF37]" dir="ltr">OUR MINDSET</span><span className="mt-1 block break-words text-xs font-semibold leading-6 text-white/85">{english ? "Built around your mission" : "طراحی‌شده پیرامون مأموریت شما"}</span>
            </div>
          </div>
          <div className="relative lg:order-2">
            <div className="mb-7 flex items-center gap-4"><span className="h-px w-10 bg-[#D4AF37]"/><p className="text-[10px] font-bold tracking-[.32em] text-[#D4AF37]" dir="ltr">ABOUT RADMAN</p><span className="text-[10px] tracking-[.18em] text-white/25" dir="ltr">01 — WHO WE ARE</span></div>
            <h2 className="max-w-2xl text-4xl font-black leading-[1.45] tracking-tight text-white sm:text-5xl lg:text-[3.55rem]">
              {english ? <>{homepageSections.about.title_en}<br/><span className="bg-gradient-to-r from-[#00D4FF] via-[#D4AF37] to-[#F8B5C0] bg-clip-text text-transparent">{homepageSections.about.highlight_en}</span></> : <>{homepageSections.about.title_fa}<br/><span className="bg-gradient-to-l from-[#00D4FF] via-[#D4AF37] to-[#F8B5C0] bg-clip-text text-transparent">{homepageSections.about.highlight_fa}</span></>}
            </h2>
            <p className="mt-7 max-w-2xl text-sm leading-[2.35] text-slate-300/75 sm:text-base">
              {english ? homepageSections.about.description_en : homepageSections.about.description_fa}
            </p>
            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {homepageSections.about.items.filter(item=>item.enabled).sort((a,b)=>a.sort_order-b.sort_order).map((item,index) => <article key={item.id} className="radman-about-step group relative overflow-hidden rounded-2xl border border-white/[.09] bg-gradient-to-br from-[#14263a]/65 via-white/[.025] to-[#0b1220]/35 p-5 transition duration-700 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-2 hover:border-cyan-200/35 hover:bg-[#14263a]/65">
                <span aria-hidden="true" className="radman-card-orbits"><i/><i/></span>
                <div className="mb-5 flex items-center justify-between"><span className="text-[10px] font-bold tracking-[.2em] text-[#D4AF37]" dir="ltr">{String(index+1).padStart(2,"0")} / {String(homepageSections.about.items.filter(item=>item.enabled).length).padStart(2,"0")}</span><span className="text-lg text-cyan-700/70">{item.icon}</span></div>
                <h3 className="text-sm font-bold text-white">{english?item.title_en:item.title_fa}</h3><p className="mt-2 text-xs leading-7 text-slate-400">{english?item.description_en:item.description_fa}</p>
              </article>)}
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a href="#contact" className="group inline-flex items-center gap-4 rounded-full bg-[#D4AF37] px-6 py-3.5 text-xs font-extrabold text-[#101820] shadow-[0_12px_35px_rgba(212,175,55,.16)] transition duration-500 hover:-translate-y-1 hover:bg-[#efd477]">{english ? "Start a conversation" : "شروع یک گفت‌وگوی تخصصی"}<span className="text-base transition-transform duration-300 group-hover:-translate-x-1">↖</span></a>
              <span className="text-[10px] tracking-[.16em] text-white/35" dir="ltr">{english ? "STRATEGY  /  ENGINEERING  /  PARTNERSHIP" : "STRATEGY  /  ENGINEERING  /  PARTNERSHIP"}</span>
            </div>
          </div>
        </div>
      </section>

      <section id="process" dir={english ? "ltr" : "rtl"} className="radman-signature-section radman-process-section relative isolate overflow-hidden border-y border-white/[.055] bg-[#0b1220]/28 py-24 backdrop-blur-[1px] sm:py-28 lg:py-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.065]" style={{backgroundImage:"linear-gradient(rgba(148,163,184,.15) 1px, transparent 1px),linear-gradient(90deg, rgba(148,163,184,.15) 1px, transparent 1px)",backgroundSize:"52px 52px"}} />
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-[#1B50B2]/15 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[#F80C1A]/[.07] blur-[100px]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-14 grid items-end gap-8 lg:mb-20 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-6 flex items-center gap-4"><span className="h-px w-10 bg-[#D4AF37]"/><p className="text-[10px] font-bold tracking-[.34em] text-[#D4AF37]" dir="ltr">HOW WE WORK</p><span className="text-[10px] tracking-[.2em] text-white/25" dir="ltr">02 — OUR PROCESS</span></div>
              <h2 className="max-w-3xl text-4xl font-black leading-[1.4] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">{english ? <>{homepageSections.process.title_en}<br/><span className="bg-gradient-to-r from-[#00D4FF] via-[#D4AF37] to-[#F8B5C0] bg-clip-text text-transparent">{homepageSections.process.highlight_en}</span></> : <>{homepageSections.process.title_fa}<br/><span className="bg-gradient-to-l from-[#00D4FF] via-[#D4AF37] to-[#F8B5C0] bg-clip-text text-transparent">{homepageSections.process.highlight_fa}</span></>}</h2>
            </div>
            <p className="max-w-sm text-sm leading-8 text-slate-300/60 lg:pb-2">{english ? homepageSections.process.description_en : homepageSections.process.description_fa}</p>
          </div>
          <div className="relative grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div aria-hidden="true" className="pointer-events-none absolute left-[8%] right-[8%] top-[2.15rem] hidden h-px bg-gradient-to-r from-[#00D4FF]/0 via-[#00D4FF]/35 to-[#D4AF37]/0 xl:block"/>
            {homepageSections.process.items.filter(item=>item.enabled).sort((a,b)=>a.sort_order-b.sort_order).map((item,index) => <article key={item.id} className="radman-process-card group relative min-h-[285px] overflow-hidden rounded-[1.6rem] border border-white/[.09] bg-gradient-to-br from-[#14263a]/70 via-white/[.025] to-[#0b1220]/35 p-6 shadow-[0_20px_65px_rgba(0,0,0,.14)] transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-3 hover:border-cyan-200/40 hover:shadow-[0_30px_85px_rgba(0,0,0,.4)] sm:p-7">
              <span aria-hidden="true" className="radman-card-orbits"><i/><i/></span>
              
              <div className="radman-process-card-top relative z-40 flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-[.24em] text-[#D4AF37]" dir="ltr">STEP / {String(index+1).padStart(2,"0")}</span>
                <span className="radman-process-icon relative z-50 isolate grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cyan-300/35 bg-[#102338] text-cyan-100 shadow-[0_0_0_5px_#102338,0_8px_24px_rgba(0,0,0,.28)] transition duration-700 group-hover:rotate-[135deg] group-hover:scale-110 group-hover:border-cyan-200/60 group-hover:bg-[#16334b]">{item.icon}</span>
              </div>
              <div className="relative z-10 mt-10 flex items-center gap-3"><span className="h-px w-8 bg-gradient-to-r from-[#00D4FF] to-[#D4AF37] transition-all duration-500 group-hover:w-14"/><span className="text-[9px] font-semibold tracking-[.22em] text-white/30" dir="ltr">{english?item.tag_en:item.tag_fa}</span></div>
              <h3 className="relative z-10 mt-5 text-xl font-extrabold text-white transition-colors duration-300 group-hover:text-cyan-100">{english?item.title_en:item.title_fa}</h3>
              <p className="relative z-10 mt-3 max-w-[19rem] text-xs leading-[2.2] text-slate-300/55 transition-colors duration-300 group-hover:text-slate-200/75 sm:text-sm">{english?item.description_en:item.description_fa}</p>
              <div className="absolute bottom-0 left-0 right-0 h-[2px] origin-right scale-x-0 bg-gradient-to-r from-[#00D4FF] via-[#D4AF37] to-[#F80C1A] transition-transform duration-700 group-hover:scale-x-100"/>
            </article>)}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[.08] pt-6">
            <span className="text-[9px] font-semibold tracking-[.24em] text-white/25" dir="ltr">CLARITY  /  CRAFT  /  CONTINUITY</span>
            <span className="flex items-center gap-3 text-[10px] text-white/35"><span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF] shadow-[0_0_12px_rgba(0,212,255,.8)]"/>{english ? "One connected process, from first conversation to what comes next." : "یک مسیر پیوسته؛ از نخستین گفتگو تا گام‌های بعدی."}</span>
          </div>
        </div>
      </section>

      <section id="contact" dir={english ? "ltr" : "rtl"} className="radman-contact-section relative isolate overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.07]" style={{backgroundImage:"linear-gradient(rgba(148,163,184,.18) 1px, transparent 1px),linear-gradient(90deg, rgba(148,163,184,.18) 1px, transparent 1px)",backgroundSize:"48px 48px"}} />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[64rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1B50B2]/15 blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-[#F80C1A]/[.07] blur-[100px]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/[.11] bg-gradient-to-br from-[#14243a]/95 via-[#101d30]/95 to-[#111827]/95 p-7 shadow-[0_35px_110px_rgba(0,0,0,.32)] sm:rounded-[2.5rem] sm:p-10 lg:p-14">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60" style={{background:"radial-gradient(ellipse at 12% 10%, rgba(0,212,255,.12), transparent 36%),radial-gradient(ellipse at 88% 90%, rgba(212,175,55,.12), transparent 34%)"}} />
            <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-cyan-200/[.09] sm:-right-5 sm:-top-32 sm:h-[26rem] sm:w-[26rem]" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-1 -top-12 h-56 w-56 rounded-full border border-white/[.055] sm:right-7 sm:-top-20 sm:h-[21rem] sm:w-[21rem]" />
            <div className="relative grid items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
              <div className="max-w-3xl">
                <div className="mb-7 flex items-center gap-4">
                  <span className="h-px w-10 bg-[#D4AF37]" />
                  <p className="text-[10px] font-bold tracking-[.34em] text-[#D4AF37]" dir="ltr">LET&apos;S BUILD WHAT&apos;S NEXT</p>
                  <span className="text-[10px] tracking-[.2em] text-white/25" dir="ltr">03 — YOUR NEXT MOVE</span>
                </div>
                <h2 className="text-3xl font-black leading-[1.55] tracking-tight text-white sm:text-4xl lg:text-[3.25rem]">
                  {english ? <>{homepageSections.contact.title_en}<br/><span className="bg-gradient-to-r from-[#00D4FF] via-[#D4AF37] to-[#F8B5C0] bg-clip-text text-transparent">{homepageSections.contact.highlight_en}</span></> : <>{homepageSections.contact.title_fa}<br/><span className="bg-gradient-to-l from-[#00D4FF] via-[#D4AF37] to-[#F8B5C0] bg-clip-text text-transparent">{homepageSections.contact.highlight_fa}</span></>}
                </h2>
                <p className="mt-6 max-w-2xl text-sm leading-[2.25] text-slate-300/65 sm:text-base">
                  {english ? homepageSections.contact.description_en : homepageSections.contact.description_fa}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[9px] font-semibold tracking-[.2em] text-white/35" dir="ltr">
                  <span>STRATEGY</span><span className="h-1 w-1 rounded-full bg-[#00D4FF]" /><span>ENGINEERING</span><span className="h-1 w-1 rounded-full bg-[#D4AF37]" /><span>PARTNERSHIP</span>
                </div>
              </div>
              <div className="relative flex flex-col items-start gap-5 lg:items-end">
                <a href={`mailto:${homepageSections.contact.email}`} className="group inline-flex min-w-[210px] items-center justify-between gap-8 rounded-full bg-[#D4AF37] px-7 py-4 text-sm font-extrabold text-[#101820] shadow-[0_14px_45px_rgba(212,175,55,.18)] transition duration-500 hover:-translate-y-1 hover:bg-[#f0d477] hover:shadow-[0_18px_55px_rgba(212,175,55,.25)]">
                  {english ? homepageSections.contact.button_en : homepageSections.contact.button_fa}
                  <span className="text-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                </a>
                <a href="mailto:info@radmanict.ir" className="text-xs tracking-[.08em] text-white/45 transition hover:text-cyan-200" dir="ltr">{homepageSections.contact.email}</a>
                <span className="text-[9px] tracking-[.25em] text-white/20" dir="ltr">RADMAN ICT  /  LET&apos;S MOVE FORWARD</span>
              </div>
            </div>
            <div className="relative mt-10 flex items-center justify-between border-t border-white/[.09] pt-5">
              <span className="text-[9px] tracking-[.24em] text-white/25" dir="ltr">GOOD IDEAS DESERVE GREAT EXECUTION.</span>
              <span className="flex items-center gap-2 text-[9px] tracking-[.16em] text-cyan-100/45" dir="ltr"><span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF] shadow-[0_0_12px_rgba(0,212,255,.8)]" /> OPEN TO NEW CHALLENGES</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="radman-footer relative isolate overflow-hidden border-t">
        <div aria-hidden="true" className="radman-footer-glow radman-footer-glow-one" />
        <div aria-hidden="true" className="radman-footer-glow radman-footer-glow-two" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="radman-footer-valuebar grid grid-cols-2 gap-4 border-b py-7 sm:grid-cols-4 sm:gap-6 sm:py-8">
            {(english ? [
              ["01","Organization-first","Solutions shaped around real operational needs."],
              ["02","Purposeful design","Clear architecture, built for your goals."],
              ["03","Engineering-led","Thoughtful implementation and integration."],
              ["04","Long-term partnership","Support and evolution beyond delivery."]
            ] : [
              ["۰۱","نگاه سازمان‌محور","راهکار بر پایه نیاز واقعی و شرایط عملیاتی."],
              ["۰۲","طراحی هدفمند","معماری روشن و متناسب با اهداف شما."],
              ["۰۳","اجرای مهندسی","پیاده‌سازی دقیق، یکپارچه و مستند."],
              ["۰۴","همراهی بلندمدت","پشتیبانی و توسعه فراتر از زمان تحویل."]
            ]).map(([number,title,description]) => (
              <div key={number} className="radman-footer-value">
                <span className="radman-footer-value-number" dir="ltr">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-12 py-12 sm:py-14 lg:grid-cols-[1.35fr_.8fr_.8fr_.95fr] lg:gap-10 lg:py-16">
            <div className="radman-footer-brand">
              <a href="#" aria-label={english ? "Radman ICT home" : "صفحه اصلی رادمان"} className="radman-footer-wordmark" dir="ltr">
                <span className="radman-footer-monogram">R</span>
                <span>RADMAN<span className="radman-footer-wordmark-accent"> ICT.</span></span>
              </a>
              <p className="radman-footer-company">{english ? "Radman Iranian Technology Development Company" : "شرکت توسعه فناوری رادمان ایرانیان"}</p>
              <p className="radman-footer-description">{english ? "We connect strategy, engineering and technology to build dependable digital capabilities for organizations." : "پیوند راهبرد، مهندسی و فناوری برای ساخت توانمندی‌های دیجیتال قابل اتکا؛ همراه سازمان‌ها از شناخت مسئله تا اجرا و توسعه."}</p>
              <a className="radman-footer-email" href="mailto:info@radmanict.ir" dir="ltr"><span aria-hidden="true">✉</span> info@radmanict.ir</a>
              <div className="radman-footer-social-block">
                <span className="radman-footer-social-heading">{english ? "FOLLOW RADMAN" : "رادمان را دنبال کنید"}</span>
                <div className="radman-footer-socials">
                  <a href="https://instagram.com/radmanict.ir" target="_blank" rel="noreferrer" aria-label="Instagram" dir="ltr"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.7" cy="6.6" r="1" className="social-icon-fill"/></svg></a>
                  {process.env.NEXT_PUBLIC_SOCIAL_TELEGRAM_URL ? <a href={process.env.NEXT_PUBLIC_SOCIAL_TELEGRAM_URL} target="_blank" rel="noreferrer" aria-label="Telegram" dir="ltr"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11.4 17.1-7-3.1 16.2-5.2-4.1-2.8 2.7.4-5.2 8.2-7.3-10.1 6.2L3 11.4Z"/></svg></a> : <span className="social-link-unconfigured" role="img" aria-label="Telegram (link not configured)" title="Telegram">{<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11.4 17.1-7-3.1 16.2-5.2-4.1-2.8 2.7.4-5.2 8.2-7.3-10.1 6.2L3 11.4Z"/></svg>}</span>}
                  {process.env.NEXT_PUBLIC_SOCIAL_WHATSAPP_URL ? <a href={process.env.NEXT_PUBLIC_SOCIAL_WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp" dir="ltr"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.1 11.7a8.1 8.1 0 0 1-12 7.1L3 20l1.3-4.8a8.1 8.1 0 1 1 15.8-3.5Z"/><path d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 2 .3.2.5.2.7 0l.8-.9c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.7-2 .5-1-.2-2.3-.8-3.7-2-1.2-1-2.1-2.3-2.4-3.3-.3-.9 0-1.7.6-2.4Z"/></svg></a> : <span className="social-link-unconfigured" role="img" aria-label="WhatsApp (link not configured)" title="WhatsApp">{<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.1 11.7a8.1 8.1 0 0 1-12 7.1L3 20l1.3-4.8a8.1 8.1 0 1 1 15.8-3.5Z"/><path d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 2 .3.2.5.2.7 0l.8-.9c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.7-2 .5-1-.2-2.3-.8-3.7-2-1.2-1-2.1-2.3-2.4-3.3-.3-.9 0-1.7.6-2.4Z"/></svg>}</span>}
                  {process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL ? <a href={process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" dir="ltr"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.5 10h3v10h-3zM10 10h2.9v1.4h.1c.4-.8 1.4-1.7 3-1.7 3.2 0 3.8 2.1 3.8 4.8V20h-3v-4.9c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V20h-3z"/></svg></a> : <span className="social-link-unconfigured" role="img" aria-label="LinkedIn (link not configured)" title="LinkedIn">{<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.5 10h3v10h-3zM10 10h2.9v1.4h.1c.4-.8 1.4-1.7 3-1.7 3.2 0 3.8 2.1 3.8 4.8V20h-3v-4.9c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V20h-3z"/></svg>}</span>}
                  {process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE_URL ? <a href={process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE_URL} target="_blank" rel="noreferrer" aria-label="YouTube" dir="ltr"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 7.2a2.5 2.5 0 0 0-1.8-1.8C17.6 5 12 5 12 5s-5.6 0-7.2.4A2.5 2.5 0 0 0 3 7.2 26 26 0 0 0 2.6 12 26 26 0 0 0 3 16.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.2.4 7.2.4s5.6 0 7.2-.4a2.5 2.5 0 0 0 1.8-1.8 26 26 0 0 0 .4-4.8 26 26 0 0 0-.4-4.8Z"/><path className="social-icon-cutout" d="m10 15.5 5-3.5-5-3.5z"/></svg></a> : <span className="social-link-unconfigured" role="img" aria-label="YouTube (link not configured)" title="YouTube">{<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 7.2a2.5 2.5 0 0 0-1.8-1.8C17.6 5 12 5 12 5s-5.6 0-7.2.4A2.5 2.5 0 0 0 3 7.2 26 26 0 0 0 2.6 12 26 26 0 0 0 3 16.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.2.4 7.2.4s5.6 0 7.2-.4a2.5 2.5 0 0 0 1.8-1.8 26 26 0 0 0 .4-4.8 26 26 0 0 0-.4-4.8Z"/><path className="social-icon-cutout" d="m10 15.5 5-3.5-5-3.5z"/></svg>}</span>}
                  {process.env.NEXT_PUBLIC_SOCIAL_APARAT_URL ? <a href={process.env.NEXT_PUBLIC_SOCIAL_APARAT_URL} target="_blank" rel="noreferrer" aria-label="Aparat" dir="ltr"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17.5 8.3 6h2.1l4.3 11.5h-2.5l-.9-2.6H7.4l-.9 2.6H4Zm4.1-4.6h2.5L9.4 9.3l-1.3 3.6ZM15.5 17.5V6h2.2v4.3c.6-.8 1.4-1.2 2.4-1.2 2 0 3.4 1.7 3.4 4.3s-1.4 4.3-3.5 4.3c-1 0-1.8-.4-2.4-1.2v1h-2.1Zm4-1.8c1.1 0 1.8-.9 1.8-2.4s-.7-2.4-1.8-2.4-1.9.9-1.9 2.4.7 2.4 1.9 2.4Z"/></svg></a> : <span className="social-link-unconfigured" role="img" aria-label="Aparat (link not configured)" title="Aparat">{<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17.5 8.3 6h2.1l4.3 11.5h-2.5l-.9-2.6H7.4l-.9 2.6H4Zm4.1-4.6h2.5L9.4 9.3l-1.3 3.6ZM15.5 17.5V6h2.2v4.3c.6-.8 1.4-1.2 2.4-1.2 2 0 3.4 1.7 3.4 4.3s-1.4 4.3-3.5 4.3c-1 0-1.8-.4-2.4-1.2v1h-2.1Zm4-1.8c1.1 0 1.8-.9 1.8-2.4s-.7-2.4-1.8-2.4-1.9.9-1.9 2.4.7 2.4 1.9 2.4Z"/></svg>}</span>}
                </div>
              </div>
            </div>

            <nav className="radman-footer-nav" aria-label={english ? "Company links" : "پیوندهای شرکت"}>
              <h3>{english ? "Company" : "رادمان"}</h3>
              <a href="/about">{english ? "About us" : "درباره رادمان"}</a>
              <Link href="/services">{english ? "Our services" : "خدمات ما"}</Link>
              <Link href="/solutions">{english ? "Solutions" : "راهکارهای سازمانی"}</Link>
              <a href="#contact">{english ? "Contact us" : "ارتباط با ما"}</a>
            </nav>

            <nav className="radman-footer-nav" aria-label={english ? "Learning and resources" : "آموزش و منابع"}>
              <h3>{english ? "Explore" : "یادگیری و محتوا"}</h3>
              <Link href="/academy">{english ? "Radman Academy" : "آکادمی رادمان"}</Link>
              <a href="/blog">{english ? "Technology journal" : "مجله فناوری"}</a>
              <Link href="/academy/courses">{english ? "Training courses" : "دوره‌های آموزشی"}</Link>
              <Link href="/academy/instructors">{english ? "Join as an instructor" : "همکاری با ما به‌عنوان مدرس"}</Link>
            </nav>

            <div className="radman-footer-contact">
              <h3>{english ? "Let’s talk" : "با ما در ارتباط باشید"}</h3>
              <p>{english ? "Have a project or a technology challenge? Tell us what you are building." : "برای بررسی یک پروژه، دریافت مشاوره یا تعریف یک همکاری، با ما گفت‌وگو کنید."}</p>
              <a className="radman-footer-contact-link" href="mailto:info@radmanict.ir"><span>{english ? "Start a conversation" : "شروع گفت‌وگو با رادمان"}</span><span aria-hidden="true">↗</span></a>
              <a className="radman-footer-backtop" href="#">
                {english ? "Back to top" : "بازگشت به بالای صفحه"} <span aria-hidden="true">↑</span>
              </a>
            </div>
          </div>

          <div className="radman-footer-bottom flex flex-col gap-4 border-t py-5 sm:flex-row sm:items-center sm:justify-between">
            <p dir={english ? "ltr" : "rtl"}>{english ? <>© <CurrentYear /> Radman ICT. All rights reserved.</> : <>© <CurrentYear /> تمامی حقوق این وب‌سایت برای شرکت توسعه فناوری رادمان ایرانیان محفوظ است.</>}</p>
            <div className="flex items-center gap-3" dir="ltr"><span className="radman-footer-status-dot" /><span>{english ? "Technology with purpose." : "فناوری، با هدفی روشن."}</span><span className="radman-footer-bottom-mark">RADMAN / ICT</span></div>
          </div>
        </div>
      </footer>
    </main>
  );
}
