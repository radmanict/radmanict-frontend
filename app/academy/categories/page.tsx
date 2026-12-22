import Link from "next/link";
import { getPublicLocale } from "@/lib/server-locale";

export const instant = false;
const API = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
const fa = (value: unknown, fallback: string) =>
  typeof value === "string" && /[\u0600-\u06FF]/.test(value) ? value : fallback;

async function getCategories(locale: string) {
  try {
    const response = await fetch(API + "/api/v1/academy/categories?locale=" + locale, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return [];
    const payload = await response.json();
    return Array.isArray(payload.data) ? payload.data : [];
  } catch {
    return [];
  }
}

export default async function AcademyCategoriesPage() {
  const locale = await getPublicLocale();
  const en = locale === "en";
  const categories = await getCategories(locale);
  const totalCourses = categories.reduce((sum: number, item: any) => sum + Number(item.courses_count || 0), 0);
  const number = (value: number) => value.toLocaleString(en ? "en-US" : "fa-IR");

  return (
    <main className="radman-taxonomy-page" lang={locale} dir={en ? "ltr" : "rtl"}>
      <section className="radman-taxonomy-hero">
        <div className="radman-taxonomy-hero-grid" aria-hidden="true" />
        <div className="radman-taxonomy-hero-inner">
          <div className="radman-taxonomy-copy">
            <nav className="radman-taxonomy-breadcrumb"><Link href="/academy">{en ? "Academy" : "آکادمی رادمان"}</Link><span>/</span><b>{en ? "Learning paths" : "مسیرهای یادگیری"}</b></nav>
            <div className="radman-taxonomy-eyebrow"><i /> RADMAN ACADEMY <span>—</span> LEARNING ARCHITECTURE</div>
            <h1>{en ? <>Build expertise.<br /><em>One field at a time.</em></> : <>مسیر یادگیری‌ات را<br /><em>هوشمندانه انتخاب کن.</em></>}</h1>
            <p>{en ? "Explore focused learning domains, find the skills that move your work forward, and turn knowledge into practical expertise." : "در آکادمی رادمان، یادگیری از یک انتخاب آگاهانه آغاز می‌شود. حوزه موردعلاقه‌ات را پیدا کن، دوره‌های مرتبط را ببین و قدم‌به‌قدم تخصصی کاربردی بساز."}</p>
            <div className="radman-taxonomy-actions">
              <a href="#radman-learning-domains">{en ? "Explore learning paths" : "مشاهده مسیرهای یادگیری"} <span>↙</span></a>
              <Link href="/academy/courses">{en ? "All courses" : "همه دوره‌ها"} <span>↗</span></Link>
            </div>
            <div className="radman-taxonomy-stats">
              <div><b>{number(categories.length)}</b><span>{en ? "LEARNING DOMAINS" : "حوزه آموزشی"}</span></div>
              <i />
              <div><b>{number(totalCourses)}</b><span>{en ? "AVAILABLE COURSES" : "دوره آموزشی"}</span></div>
              <i />
              <div className="radman-taxonomy-stat-brand"><b>R.</b><span>RADMAN ACADEMY</span></div>
            </div>
          </div>
          <div className="radman-taxonomy-art" aria-hidden="true">
            <div className="radman-taxonomy-art-glow" /><div className="radman-taxonomy-art-orbit-caption"><span>R / 26</span><i>KNOWLEDGE SYSTEM</i></div><div className="radman-taxonomy-art-node node-a">01</div><div className="radman-taxonomy-art-node node-b">02</div><div className="radman-taxonomy-art-node node-c">03</div>
            <div className="radman-taxonomy-ring ring-one" /><div className="radman-taxonomy-ring ring-two" /><div className="radman-taxonomy-ring ring-three" />
            <div className="radman-taxonomy-art-center"><small>RADMAN</small><b>R<span>.</span></b><i>KNOWLEDGE IN MOTION</i></div>
            <span className="radman-taxonomy-art-label label-top">01 / DISCOVER</span>
            <span className="radman-taxonomy-art-label label-bottom">LEARN · BUILD · GROW</span>
            <span className="radman-taxonomy-art-cross cross-one">+</span><span className="radman-taxonomy-art-cross cross-two">+</span>
          </div>
        </div>
        <div className="radman-taxonomy-scroll"><span /> SCROLL TO EXPLORE</div>
      </section>

      <section id="radman-learning-domains" className="radman-taxonomy-content">
        <div className="radman-taxonomy-section-head">
          <div><span className="radman-taxonomy-overline">THE KNOWLEDGE MAP / 2026</span><h2>{en ? "Choose your direction." : "از کجا شروع می‌کنی؟"}</h2><p>{en ? "A clear map of the subjects and skills explored at Radman Academy." : "حوزه‌های تخصصی را مرور کن و مسیر متناسب با هدف حرفه‌ای خودت را انتخاب کن."}</p></div>
          <div className="radman-taxonomy-count"><b>{String(categories.length).padStart(2, "0")}</b><span>DOMAINS<br />INDEXED</span></div>
        </div>
        {categories.length ? (
          <div className="radman-taxonomy-grid">
            {categories.map((item: any, index: number) => {
              const name = en ? (item.name_en || "Learning domain") : fa(item.name, "حوزه آموزشی");
              const description = en ? (item.description_en || "Build practical knowledge and professional capabilities in this field.") : fa(item.description, "دانش و مهارت‌های کاربردی این حوزه را با دوره‌های تخصصی توسعه دهید.");
              return (
                <Link key={item.slug || item.id} href={"/academy/categories/" + encodeURIComponent(item.slug)} className={"radman-taxonomy-card card-tone-" + (index % 6)}>
                  <div className="radman-taxonomy-card-head"><span className="radman-taxonomy-card-icon">{item.icon || "◈"}</span><span className="radman-taxonomy-card-index">FIELD / {String(index + 1).padStart(2, "0")}</span></div>
                  <div className="radman-taxonomy-card-copy"><h3>{name}</h3><p>{description}</p></div>
                  <div className="radman-taxonomy-card-foot"><span><b>{number(Number(item.courses_count || 0))}</b> {en ? "courses" : "دوره آموزشی"}</span><i>↗</i></div>
                  <span className="radman-taxonomy-card-watermark" aria-hidden="true">{item.icon || "◈"}</span>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="radman-taxonomy-empty"><span>◈</span><h3>{en ? "Learning paths are coming soon" : "مسیرهای آموزشی در حال آماده‌سازی‌اند"}</h3><p>{en ? "Published learning domains will appear here." : "به‌زودی با انتشار حوزه‌های آموزشی، مسیرهای یادگیری در این بخش نمایش داده می‌شوند."}</p><Link href="/academy/courses">{en ? "Explore all courses" : "مشاهده دوره‌ها"} ↗</Link></div>
        )}
      </section>

      <section className="radman-taxonomy-cta">
        <div className="radman-taxonomy-cta-mark">R.</div>
        <div><span>RADMAN ACADEMY / YOUR NEXT MOVE</span><h2>{en ? "Make your next skill count." : "قدم بعدیِ حرفه‌ای‌ات را همین‌جا بردار."}</h2><p>{en ? "Explore courses designed to turn learning into measurable progress." : "یادگیری را به تجربه، مهارت و پیشرفت واقعی تبدیل کن."}</p></div>
        <Link href="/academy/courses">{en ? "Discover courses" : "کشف دوره‌ها"} <b>↗</b></Link>
      </section>
    </main>
  );
}
