import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicLocale } from "@/lib/server-locale";
import { resolveAcademyMediaUrl } from "@/lib/academy-media";

export const instant = false;

const fallbackInstructors = {
  "sara-ahmadi": { name: "سارا احمدی", field: "هوش مصنوعی و علم داده", bio: "مدرس حوزه هوش مصنوعی و تحلیل داده با تمرکز بر تبدیل مفاهیم تخصصی به مهارت‌های قابل استفاده در پروژه‌های واقعی.", tags: ["یادگیری ماشین", "تحلیل داده", "Python", "هوش مصنوعی"] },
  "mehrdad-karimi": { name: "مهرداد کریمی", field: "برنامه‌نویسی و توسعه نرم‌افزار", bio: "مدرس توسعه نرم‌افزار و طراحی سامانه‌های تحت وب با رویکرد پروژه‌محور و مهارت‌محور.", tags: ["Laravel", "PHP", "طراحی API", "توسعه وب"] },
  "ali-khakpour": { name: "علی خاکپور", field: "یادگیری ماشین و توسعه نرم‌افزار", bio: "مدرس و مشاور حوزه یادگیری ماشین، علم داده و توسعه نرم‌افزار؛ با تمرکز بر پیوند دانش فنی با حل مسئله و پروژه‌های کاربردی.", tags: ["یادگیری ماشین", "علم داده", "توسعه وب", "برنامه‌نویسی"] },
  "nima-rahimi": { name: "نیما رحیمی", field: "شبکه و زیرساخت سازمانی", bio: "مدرس حوزه شبکه و زیرساخت با تمرکز بر طراحی، پیاده‌سازی و نگهداری راهکارهای سازمانی.", tags: ["مهندسی شبکه", "امنیت", "زیرساخت", "سرور"] },
};

function faText(value: unknown, fallback: string) {
  return typeof value === "string" && /[\u0600-\u06FF]/.test(value) ? value : fallback;
}

export function generateStaticParams() {
  return Object.keys(fallbackInstructors).map((slug) => ({ slug }));
}

export default async function InstructorProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await getPublicLocale();
  const en = locale === "en";
  const fallback = fallbackInstructors[slug as keyof typeof fallbackInstructors];
  const api = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  let remote: any = null;

  try {
    const response = await fetch(api + "/api/v1/academy/instructors?locale=" + locale, { cache: "no-store" });
    if (response.ok) {
      const payload = await response.json();
      remote = (payload.data || []).find((item: any) => item.slug === slug) || null;
    }
  } catch {}

  if (!remote && !fallback) notFound();

  const englishFallback: Record<string, any> = {
    "sara-ahmadi": { name: "Sara Ahmadi", field: "Artificial Intelligence & Data Science", bio: "Instructor focused on turning specialist concepts into practical skills for real-world projects.", tags: ["Machine Learning", "Data Analytics", "Python", "Artificial Intelligence"] },
    "mehrdad-karimi": { name: "Mehrdad Karimi", field: "Software Development", bio: "Software development and web application instructor with a project-based, skills-focused approach.", tags: ["Laravel", "PHP", "API Design", "Web Development"] },
    "ali-khakpour": { name: "Ali Khakpour", field: "Machine Learning & Software Development", bio: "Instructor and consultant in machine learning, data science and software development, focused on applying technical knowledge to practical problems.", tags: ["Machine Learning", "Data Science", "Web Development", "Programming"] },
    "nima-rahimi": { name: "Nima Rahimi", field: "Enterprise Networking & Infrastructure", bio: "Networking and infrastructure instructor focused on designing, implementing and maintaining enterprise solutions.", tags: ["Network Engineering", "Security", "Infrastructure", "Servers"] },
  };

  const teacher = remote ? {
    name: en ? (remote.name_en || englishFallback[slug]?.name || "Radman Instructor") : faText(remote.name, "مدرس رادمان"),
    field: en ? (remote.title_en || englishFallback[slug]?.field || "Professional Instructor") : faText(remote.title, "مدرس آکادمی رادمان"),
    image: remote.avatar ? resolveAcademyMediaUrl(remote.avatar, api) : "",
    bio: en ? (remote.bio_en || englishFallback[slug]?.bio || "Professional instructor at Radman Academy.") : faText(remote.bio, "مدرس آکادمی رادمان با تمرکز بر آموزش تخصصی و کاربردی."),
    tags: (en ? (remote.expertise_en || englishFallback[slug]?.tags || []) : (remote.expertise || []).filter((tag: string) => faText(tag, "") !== "" || ["Laravel", "PHP", "Python", "VLAN", "Cisco"].includes(tag))).slice(0, 20),
    courses: Array.isArray(remote.courses) ? remote.courses : [],
    coursesCount: Number(remote.courses_count || 0),
    website: remote.website,
    linkedin: remote.linkedin,
  } : {
    name: en ? (englishFallback[slug]?.name || "Radman Instructor") : fallback!.name,
    field: en ? (englishFallback[slug]?.field || "Professional Instructor") : fallback!.field,
    image: "",
    bio: en ? (englishFallback[slug]?.bio || "Instructor at Radman Academy.") : fallback!.bio,
    tags: en ? (englishFallback[slug]?.tags || []) : fallback!.tags,
    courses: [],
    coursesCount: 0,
    website: "",
    linkedin: "",
  };

  const courses = teacher.courses;
  const expertise = teacher.tags;
  const formatDuration = (minutes: number) => {
    if (!minutes) return "";
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return hours ? (en ? `${hours}h ${rest ? `${rest}m` : ""}` : `${hours} ساعت ${rest ? `و ${rest} دقیقه` : ""}`) : (en ? `${minutes}m` : `${minutes} دقیقه`);
  };

  return (
    <main lang={locale} dir={en ? "ltr" : "rtl"} className="academy-instructor-profile">
      <section className="academy-profile-hero">
        <div className="academy-profile-hero-pattern" aria-hidden="true" />
        <div className="academy-profile-shell academy-profile-hero-shell">
          <nav className="academy-profile-breadcrumb" aria-label={en ? "Breadcrumb" : "مسیر صفحه"}>
            <Link href="/academy">{en ? "Academy" : "آکادمی رادمان"}</Link><span>/</span>
            <Link href="/academy/instructors">{en ? "Faculty" : "مدرس‌ها"}</Link><span>/</span>
            <span>{teacher.name}</span>
          </nav>

          <div className="academy-profile-hero-layout">
            <div className="academy-profile-portrait">
              {teacher.image ? <img src={teacher.image} alt={en ? `Portrait of ${teacher.name}` : `تصویر ${teacher.name}`} /> : <span className="academy-profile-avatar-fallback">{teacher.name.slice(0, 1)}</span>}
              <span className="academy-profile-photo-index">RADMAN / FACULTY</span>
              <span className="academy-profile-photo-orbit" aria-hidden="true" />
            </div>

            <div className="academy-profile-intro">
              <p className="academy-profile-eyebrow"><i /> {en ? "INSTRUCTOR PROFILE" : "پرونده تخصصی مدرس"} <span>—</span> RADMAN ACADEMY</p>
              <h1>{teacher.name}</h1>
              <p className="academy-profile-role">{teacher.field}</p>
              <p className="academy-profile-bio">{teacher.bio}</p>
              <div className="academy-profile-actions">
                <a href="#instructor-courses" className="academy-profile-primary">{en ? "Explore instructor courses" : "مشاهده دوره‌های این مدرس"} <span>↗</span></a>
                <Link href="/academy/instructors" className="academy-profile-back">{en ? "All instructors" : "بازگشت به فهرست مدرس‌ها"}</Link>
              </div>
              {(teacher.website || teacher.linkedin) && <div className="academy-profile-socials">
                {teacher.website && <a href={teacher.website} target="_blank" rel="noreferrer">Website ↗</a>}
                {teacher.linkedin && <a href={teacher.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
              </div>}
            </div>

            <aside className="academy-profile-quick-facts">
              <div><b>{String(teacher.coursesCount).padStart(2, "0")}</b><span>{en ? "PUBLISHED COURSES" : "دوره منتشرشده"}</span></div>
              <div><b>{String(expertise.length).padStart(2, "0")}</b><span>{en ? "EXPERTISE AREAS" : "حوزه تخصصی"}</span></div>
              <div><b>R.</b><span>{en ? "RADMAN FACULTY" : "مدرس آکادمی"}</span></div>
            </aside>
          </div>
        </div>
      </section>

      <div className="academy-profile-shell academy-profile-main">
        <section className="academy-profile-bio-section" id="biography">
          <div className="academy-profile-section-heading">
            <div><p>{en ? "THE PERSON BEHIND THE KNOWLEDGE" : "فراتر از عنوان و تخصص"}</p><h2>{en ? "Biography & teaching perspective" : "بیوگرافی و رویکرد آموزشی"}</h2></div>
            <span>01 / PROFILE</span>
          </div>
          <div className="academy-profile-bio-panel">
            <span className="academy-profile-quote-mark" aria-hidden="true">“</span>
            <p>{teacher.bio}</p>
            <div className="academy-profile-bio-signature"><i /> RADMAN ACADEMY <span>·</span> {en ? "INSTRUCTOR PROFILE" : "معرفی مدرس"}</div>
          </div>
        </section>

        <section className="academy-profile-content" id="expertise">
          <div className="academy-profile-section-heading">
            <div><p>{en ? "AREAS OF EXPERTISE" : "دانش و مهارت‌های تخصصی"}</p><h2>{en ? "Fields this instructor teaches." : "حوزه‌هایی که این مدرس در آن‌ها آموزش می‌دهد."}</h2></div>
            <span>{String(expertise.length).padStart(2, "0")} / {en ? "FOCUS AREAS" : "حوزه تخصصی"}</span>
          </div>
          <div className="academy-profile-expertise">
            {expertise.length ? expertise.map((tag: string, index: number) => (
              <div className="academy-profile-expertise-item" key={tag}><span>{String(index + 1).padStart(2, "0")}</span><b>{tag}</b><i>↗</i></div>
            )) : <p className="academy-profile-empty">{en ? "Expertise details will be updated soon." : "اطلاعات حوزه‌های تخصصی این مدرس به‌زودی تکمیل می‌شود."}</p>}
          </div>
        </section>

        <section className="academy-profile-courses" id="instructor-courses">
          <div className="academy-profile-section-heading">
            <div><p>{en ? "LEARN DIRECTLY FROM THE INSTRUCTOR" : "آموزش با راهبری مستقیم مدرس"}</p><h2>{en ? "Courses by this instructor" : "دوره‌های آموزشی این مدرس"}</h2></div>
            <span>{String(courses.length).padStart(2, "0")} / {en ? "PUBLISHED" : "دوره"}</span>
          </div>
          {courses.length ? <div className="academy-profile-course-grid">
            {courses.map((course: any, index: number) => {
              const title = en ? (course.title_en || course.title || "Radman Academy course") : faText(course.title, "دوره آموزشی آکادمی رادمان");
              const excerpt = en ? (course.excerpt_en || course.excerpt || "") : faText(course.excerpt, "");
              const cover = course.cover_image ? resolveAcademyMediaUrl(course.cover_image, api) : "";
              const category = en ? (course.category?.name_en || course.category?.name || "") : faText(course.category?.name, "");
              return <Link className="academy-profile-course-card" href={"/academy/course/" + course.slug} key={course.id || course.slug}>
                <div className="academy-profile-course-cover">
                  {cover ? <img src={cover} alt={course.cover_alt || title} loading="lazy" /> : <span>RADMAN<span>.</span></span>}
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  <i>↗</i>
                </div>
                <div className="academy-profile-course-body">
                  <div className="academy-profile-course-meta"><span>{category || (course.type === "online" ? (en ? "LIVE CLASS" : "کلاس آنلاین") : (en ? "VIDEO COURSE" : "دوره ویدیویی"))}</span><span>{course.level || (en ? "All levels" : "همه سطوح")}</span></div>
                  <h3>{title}</h3>
                  {excerpt && <p>{excerpt}</p>}
                  <div className="academy-profile-course-foot"><span>{formatDuration(Number(course.duration_minutes || 0))}</span><strong>{en ? "View course" : "مشاهده دوره"} <b>↗</b></strong></div>
                </div>
              </Link>;
            })}
          </div> : <div className="academy-profile-courses-empty"><span>◎</span><div><h3>{en ? "No published courses yet" : "هنوز دوره‌ای برای نمایش منتشر نشده است"}</h3><p>{en ? "Published courses by this instructor will appear here." : "به‌محض انتشار دوره‌های این مدرس، فهرست آن‌ها در همین بخش نمایش داده می‌شود."}</p></div></div>}
        </section>

        <section className="academy-profile-note">
          <div><p>{en ? "RADMAN ACADEMY / KEEP LEARNING" : "آکادمی رادمان / مسیر یادگیری"}</p><h2>{en ? "Find the knowledge that moves you forward." : "دانشی را انتخاب کن که تو را یک قدم جلوتر می‌برد."}</h2></div>
          <p>{en ? "Explore the complete learning library and choose the experience that fits your goals." : "در کتابخانه آموزشی آکادمی رادمان، دوره‌ای متناسب با هدف و مسیر حرفه‌ای خود پیدا کنید."}</p>
          <Link href="/academy/courses">{en ? "Explore all courses ↗" : "مشاهده همه دوره‌ها ↗"}</Link>
        </section>
      </div>
    </main>
  );
}
