import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicLocale } from "@/lib/server-locale";
import { resolveAcademyMediaUrl } from "@/lib/academy-media";

export const instant = false;

const instructors = {
  "sara-ahmadi": { name: "سارا احمدی", field: "هوش مصنوعی و علم داده", image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=90", bio: "مدرس حوزه هوش مصنوعی و تحلیل داده با تمرکز بر تبدیل مفاهیم تخصصی به مهارت‌های قابل استفاده در پروژه‌های واقعی.", tags: ["یادگیری ماشین", "تحلیل داده", "Python", "هوش مصنوعی"] },
  "mehrdad-karimi": { name: "مهرداد کریمی", field: "برنامه‌نویسی و توسعه نرم‌افزار", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=90", bio: "مدرس توسعه نرم‌افزار و طراحی سامانه‌های تحت وب با رویکرد پروژه‌محور و مهارت‌محور.", tags: ["Laravel", "PHP", "طراحی API", "توسعه وب"] },
  "ali-khakpour": { name: "علی خاکپور", field: "یادگیری ماشین و توسعه نرم‌افزار", image: "/images/ali-author.jpg?v=5da4f10", bio: "مدرس و مشاور حوزه یادگیری ماشین، علم داده و توسعه نرم‌افزار؛ با تمرکز بر پیوند دانش فنی با حل مسئله و پروژه‌های کاربردی.", tags: ["یادگیری ماشین", "علم داده", "توسعه وب", "برنامه‌نویسی"] },
  "nima-rahimi": { name: "نیما رحیمی", field: "شبکه و زیرساخت سازمانی", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=90", bio: "مدرس حوزه شبکه و زیرساخت با تمرکز بر طراحی، پیاده‌سازی و نگهداری راهکارهای سازمانی.", tags: ["مهندسی شبکه", "امنیت", "زیرساخت", "سرور"] },
};

function faText(value: unknown, fallback: string) {
  return typeof value === "string" && /[\u0600-\u06FF]/.test(value) ? value : fallback;
}

export function generateStaticParams() {
  return Object.keys(instructors).map((slug) => ({ slug }));
}

export default async function InstructorProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await getPublicLocale();
  const en = locale === "en";
  const fallbackTeacher = instructors[slug as keyof typeof instructors];
  const api = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  let remote: any = null;

  try {
    const response = await fetch(api + "/api/v1/academy/instructors?locale=" + locale, { cache: "no-store" });
    if (response.ok) {
      const payload = await response.json();
      remote = (payload.data || []).find((item: any) => item.slug === slug) || null;
    }
  } catch {}

  const englishFallback: Record<string, any> = {
    "sara-ahmadi": { name: "Sara Ahmadi", field: "Artificial Intelligence & Data Science", bio: "Instructor focused on turning specialist concepts into practical skills for real-world projects.", tags: ["Machine Learning", "Data Analytics", "Python", "Artificial Intelligence"] },
    "mehrdad-karimi": { name: "Mehrdad Karimi", field: "Software Development", bio: "Software development and web application instructor with a project-based, skills-focused approach.", tags: ["Laravel", "PHP", "API Design", "Web Development"] },
    "ali-khakpour": { name: "Ali Khakpour", field: "Machine Learning & Software Development", bio: "Instructor and consultant in machine learning, data science and software development, focused on applying technical knowledge to practical problems.", tags: ["Machine Learning", "Data Science", "Web Development", "Programming"] },
    "nima-rahimi": { name: "Nima Rahimi", field: "Enterprise Networking & Infrastructure", bio: "Networking and infrastructure instructor focused on designing, implementing and maintaining enterprise solutions.", tags: ["Network Engineering", "Security", "Infrastructure", "Servers"] },
  };

  const teacher = remote
    ? {
        name: en ? (remote.name_en || englishFallback[slug]?.name || "Radman Instructor") : faText(remote.name, "مدرس رادمان"),
        field: en ? (remote.title_en || englishFallback[slug]?.field || "Professional Instructor") : faText(remote.title, "مدرس آکادمی رادمان"),
        image: remote.avatar ? resolveAcademyMediaUrl(remote.avatar, api) : "/images/ali-author.jpg",
        bio: en ? (remote.bio_en || englishFallback[slug]?.bio || "Professional instructor at Radman Academy.") : faText(remote.bio, "مدرس آکادمی رادمان با تمرکز بر آموزش تخصصی و کاربردی."),
        tags: (en ? (remote.expertise_en || englishFallback[slug]?.tags || []) : (remote.expertise || []).filter((tag: string) => faText(tag, "") !== "" || ["Laravel", "PHP", "Python", "VLAN", "Cisco"].includes(tag))).slice(0, 12),
        website: remote.website,
        linkedin: remote.linkedin,
      }
    : en
      ? { ...(englishFallback[slug] || { name: "Radman Instructor", field: "Professional Learning", bio: "Instructor at Radman Academy.", tags: [] }), image: fallbackTeacher?.image || "/images/ali-author.jpg" }
      : fallbackTeacher;

  if (!teacher) notFound();

  return (
    <main lang={locale} dir={en ? "ltr" : "rtl"} className="academy-instructor-profile">
      <div className="academy-profile-shell">
        <nav className="academy-profile-breadcrumb" aria-label={en ? "Breadcrumb" : "مسیر صفحه"}>
          <Link href="/academy">{en ? "Academy" : "آکادمی رادمان"}</Link><span>/</span>
          <Link href="/academy/instructors">{en ? "Faculty" : "مدرس‌ها"}</Link><span>/</span>
          <span>{teacher.name}</span>
        </nav>

        <section className="academy-profile-hero">
          <div className="academy-profile-portrait">
            <img src={teacher.image} alt={en ? `Portrait of ${teacher.name}` : `تصویر ${teacher.name}`} />
            <span className="academy-profile-photo-index">RADMAN / FACULTY</span>
          </div>
          <div className="academy-profile-intro">
            <p className="academy-profile-eyebrow"><i /> {en ? "MEET THE EXPERT" : "شناخت مدرس"} <span>—</span> RADMAN ACADEMY</p>
            <h1>{teacher.name}</h1>
            <p className="academy-profile-role">{teacher.field}</p>
            <p className="academy-profile-bio">{teacher.bio}</p>
            <div className="academy-profile-actions">
              <Link href="/academy/courses" className="academy-profile-primary">{en ? "Explore courses" : "مشاهده دوره‌های آکادمی"} <span>↗</span></Link>
              <Link href="/academy/instructors" className="academy-profile-back">{en ? "All instructors" : "همه مدرس‌ها"}</Link>
            </div>
            {(teacher.website || teacher.linkedin) && <div className="academy-profile-socials">
              {teacher.website && <a href={teacher.website} target="_blank" rel="noreferrer">Website ↗</a>}
              {teacher.linkedin && <a href={teacher.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
            </div>}
          </div>
          <div className="academy-profile-index" aria-hidden="true"><b>R.</b><span>KNOWLEDGE<br/>IN MOTION</span></div>
        </section>

        <section className="academy-profile-content">
          <div className="academy-profile-section-heading">
            <div><p>{en ? "AREAS OF EXPERTISE" : "حوزه‌های تخصص"}</p><h2>{en ? "Knowledge, shaped into capability." : "دانش تخصصی، در مسیر توانمندسازی."}</h2></div>
            <span>{String(teacher.tags.length).padStart(2, "0")} / {en ? "FOCUS AREAS" : "حوزه"}</span>
          </div>
          <div className="academy-profile-expertise">
            {teacher.tags.length ? teacher.tags.map((tag: string, index: number) => (
              <div className="academy-profile-expertise-item" key={tag}><span>{String(index + 1).padStart(2, "0")}</span><b>{tag}</b><i>↗</i></div>
            )) : <p>{en ? "Expertise details will be updated soon." : "اطلاعات حوزه‌های تخصصی این مدرس به‌زودی تکمیل می‌شود."}</p>}
          </div>
        </section>

        <section className="academy-profile-note">
          <div><p>{en ? "RADMAN ACADEMY / TEACHING" : "آکادمی رادمان / آموزش"}</p><h2>{en ? "Learn with context. Build with confidence." : "یادگیری عمیق‌تر؛ با تکیه بر تجربه و تخصص."}</h2></div>
          <p>{en ? "Explore the Academy learning library and find a course aligned with your professional goals." : "در کتابخانه آموزشی آکادمی رادمان، مسیر یادگیری متناسب با هدف حرفه‌ای خود را دنبال کنید."}</p>
          <Link href="/academy/courses">{en ? "Discover learning paths ↗" : "کشف مسیرهای یادگیری ↗"}</Link>
        </section>
      </div>
    </main>
  );
}
