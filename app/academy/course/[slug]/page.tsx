import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicLocale } from "@/lib/server-locale";

export const instant = false;
import AcademyCourseActions from "@/components/academy-course-actions";
import AcademyProtectedCurriculum from "@/components/academy-protected-curriculum";
import AcademyCourseEnrollment from "@/components/academy-course-enrollment";
import { resolveAcademyMediaUrl } from "@/lib/academy-media";

const courses = {
  "laravel-from-zero-to-product": {
    title: "آموزش جامع Laravel؛ از پایه تا ساخت محصول واقعی",
    category: "برنامه‌نویسی وب", teacher: "تیم آموزشی رادمان", level: "متوسط", lessons: "۴۸ جلسه", duration: "۱۸ ساعت", price: "۱٬۴۹۰٬۰۰۰", oldPrice: "۱٬۹۹۰٬۰۰۰", rating: "۴.۹", students: "۲۴۸", badge: "پرفروش", production: "در حال ضبط", productionKey: "recording", access: "ویژه", accessKey: "premium", cover: "cover-laravel", intro: "از مفاهیم پایه تا طراحی و پیاده‌سازی یک محصول واقعی با Laravel؛ همراه با تمرین‌های مرحله‌ای، معماری تمیز و تجربه نزدیک به پروژه‌های سازمانی.", outcomes: ["ساخت API امن و استاندارد", "طراحی ساختار حرفه‌ای پروژه", "کار با احراز هویت، دیتابیس و صف‌ها", "استقرار و آماده‌سازی محصول"], chapters: ["شروع مسیر و آماده‌سازی محیط", "مبانی Laravel و معماری پروژه", "پایگاه داده، مدل‌ها و روابط", "احراز هویت و طراحی API", "ساخت یک محصول واقعی", "تست، امنیت و استقرار"]
  },
  "enterprise-network-engineering": {
    title: "مهندسی شبکه و پیاده‌سازی زیرساخت سازمانی",
    category: "شبکه و زیرساخت", teacher: "دپارتمان شبکه رادمان", level: "پیشرفته", lessons: "۳۲ جلسه", duration: "۱۲ ساعت", price: "۱٬۸۹۰٬۰۰۰", oldPrice: "", rating: "۴.۸", students: "۱۶۲", badge: "پروژه‌محور", production: "پیش‌ثبت‌نام", productionKey: "preregistration", access: "ویژه", accessKey: "premium", cover: "cover-network", intro: "طراحی و پیاده‌سازی زیرساخت شبکه سازمانی را با نگاه عملیاتی، مستندسازی و سناریوهای واقعی یاد بگیرید.", outcomes: ["طراحی توپولوژی شبکه سازمانی", "تقسیم‌بندی و مدیریت VLAN", "پایش، عیب‌یابی و مستندسازی", "اصول امنیت و پایداری زیرساخت"], chapters: ["مبانی طراحی شبکه سازمانی", "سوئیچینگ و مسیریابی", "VLAN و سرویس‌های شبکه", "امنیت و کنترل دسترسی", "مانیتورینگ و عیب‌یابی"]
  },
  "ai-data-for-managers": {
    title: "هوش مصنوعی و تحلیل داده برای مدیران",
    category: "هوش مصنوعی", teacher: "آکادمی رادمان", level: "مقدماتی", lessons: "۲۴ جلسه", duration: "۹ ساعت", price: "۹۹۰٬۰۰۰", oldPrice: "", rating: "۴.۹", students: "۳۱۹", badge: "جدید", production: "تکمیل ضبط", productionKey: "completed", access: "رایگان", accessKey: "free", cover: "cover-ai", intro: "با مفاهیم هوش مصنوعی، تحلیل داده و کاربردهای مدیریتی آن آشنا شوید و تصمیم‌گیری داده‌محور را وارد کسب‌وکار کنید.", outcomes: ["شناخت کاربردهای AI در سازمان", "تحلیل داده برای تصمیم‌گیری", "طراحی شاخص‌ها و داشبورد مدیریتی", "ارزیابی فرصت‌های تحول دیجیتال"], chapters: ["نگاه مدیریتی به هوش مصنوعی", "مبانی داده و تحلیل", "کاربردهای هوش مصنوعی", "داشبورد و تصمیم‌گیری داده‌محور"]
  }
} as const;

function toNumber(value: string) {
  const normalized = value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
  const parsed = Number(normalized.replace(/[^0-9.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

function faText(value: unknown, fallback: string) { return typeof value === "string" && /[\u0600-\u06FF]/.test(value) ? value : fallback; }

type CourseSlug = keyof typeof courses;

export default async function AcademyCoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await getPublicLocale();
  const en = locale === "en";
  const fallbackCourse = slug in courses ? courses[slug as CourseSlug] : null;
  const academyApi = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  let apiCourse: any = null;
  try {
    const response = await fetch(`${academyApi}/api/v1/academy/${encodeURIComponent(slug)}?locale=${locale}`, { cache: "no-store", headers: { Accept: "application/json" } });
    if (response.ok) { const payload = await response.json(); apiCourse = payload.data; }
  } catch { /* Keep the local demo course as a safe fallback. */ }
  if (!apiCourse && !fallbackCourse) notFound();
  const course: any = apiCourse ? {
    title: en ? (apiCourse.title_en || "Professional learning course") : faText(apiCourse.title, fallbackCourse?.title || "دوره تخصصی آکادمی رادمان"),
    category: en ? (apiCourse.category?.name_en || "Radman Academy") : faText(apiCourse.category?.name, "آکادمی رادمان"),
    teacher: en ? (apiCourse.instructor?.name_en || "Radman Academy Team") : faText(apiCourse.instructor?.name, "تیم آموزشی رادمان"),
    teacherAvatar: apiCourse.instructor?.avatar ? resolveAcademyMediaUrl(apiCourse.instructor.avatar, academyApi) : null,
    teacherSlug: apiCourse.instructor?.slug || "", categorySlug: apiCourse.category?.slug || "",
    teacherTitle: en ? (apiCourse.instructor?.title_en || "Instructor / Education team") : faText(apiCourse.instructor?.title, "مدرس / تیم آموزشی"),
    level: en ? (apiCourse.level_en || "Professional") : faText(apiCourse.level, "تخصصی"),
    lessons: `${Number(apiCourse.lesson_count || 0).toLocaleString(en ? "en-US" : "fa-IR")} ${en ? "lessons" : "جلسه"}`,
    duration: `${Math.floor((apiCourse.duration_minutes || 0) / 60).toLocaleString(en ? "en-US" : "fa-IR")} ${en ? "hours" : "ساعت"}`,
    price: apiCourse.access_type === "free" ? (en ? "Free" : "رایگان") : Number(apiCourse.price || 0).toLocaleString(en ? "en-US" : "fa-IR"),
    oldPrice: apiCourse.old_price ? Number(apiCourse.old_price).toLocaleString(en ? "en-US" : "fa-IR") : "",
    rating: "—", students: Number(apiCourse.students_count || 0).toLocaleString(en ? "en-US" : "fa-IR"), badge: apiCourse.is_featured ? (en ? "Featured" : "منتخب") : (en ? "Course" : "آموزشی"),
    production: apiCourse.production_status === "recording" ? (en ? "Recording" : "در حال ضبط") : apiCourse.production_status === "preregistration" ? (en ? "Pre-registration" : "پیش‌ثبت‌نام") : (en ? "Completed" : "تکمیل ضبط"),
    productionKey: apiCourse.production_status,
    access: apiCourse.access_type === "free" ? (en ? "Free" : "رایگان") : apiCourse.access_type === "premium" ? (en ? "Premium" : "ویژه") : apiCourse.access_type === "purchase" ? (en ? "Purchase" : "خرید مستقیم") : (en ? "Premium or purchase" : "ویژه یا خرید مستقیم"),
    accessKey: apiCourse.access_type,
    cover: "cover-custom",
    coverImage: apiCourse.cover_image ? resolveAcademyMediaUrl(apiCourse.cover_image, academyApi) : "",
    intro: en ? ((apiCourse.excerpt_en || apiCourse.description_en || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() || "A structured, practice-oriented learning path designed to build applicable skills and connect core concepts with real project work.") : faText(apiCourse.excerpt, faText((apiCourse.description || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(), "این دوره با رویکردی مرحله‌به‌مرحله، مفاهیم اصلی را به تمرین‌های کاربردی و نمونه‌های نزدیک به محیط واقعی کار پیوند می‌دهد.")),
    outcomes: (en ? (apiCourse.learning_outcomes_en || []) : (apiCourse.learning_outcomes || []).filter((item: any) => typeof item === "string" && /[\u0600-\u06FF]/.test(item))).filter((item: any) => typeof item === "string" && item.trim()).length ? (en ? (apiCourse.learning_outcomes_en || []).filter((item: any) => typeof item === "string" && item.trim()) : (apiCourse.learning_outcomes || []).filter((item: any) => typeof item === "string" && /[\u0600-\u06FF]/.test(item) && item.trim())) : (en ? ["Understand the core concepts and terminology", "Apply the learning through guided practical exercises", "Recognize common implementation challenges", "Build a foundation for a practical project"] : ["شناخت مفاهیم و اصطلاحات اصلی موضوع دوره", "به‌کارگیری آموخته‌ها در تمرین‌های مرحله‌ای", "آشنایی با چالش‌های رایج و روش حل آن‌ها", "ایجاد آمادگی برای اجرای یک پروژه کاربردی"]),
    chapters: (apiCourse.chapters?.length ? apiCourse.chapters : (en ? ["Foundations and key concepts", "Tools, workflow and practical methods", "Guided exercises and applied scenarios", "Practical project and review"] : ["مبانی و مفاهیم کلیدی", "ابزارها، گردش کار و روش‌های عملی", "تمرین‌های هدایت‌شده و سناریوهای کاربردی", "پروژه عملی و جمع‌بندی"])).map((chapter: any) => typeof chapter === "string" ? chapter : ({...chapter, lessons: chapter.lessons || []})),
    type: apiCourse.type,
    scheduleDetails: en ? (apiCourse.schedule_details_en || "The delivery schedule and session details are confirmed for each course format and shared with learners before the course begins.") : (apiCourse.schedule_details || "زمان‌بندی و جزئیات برگزاری، متناسب با شیوه ارائه هر دوره نهایی و پیش از شروع در اختیار فراگیران قرار می‌گیرد."),
    startsAt: apiCourse.starts_at,
    endsAt: apiCourse.ends_at,
    capacity: apiCourse.capacity,
    meetingUrl: apiCourse.meeting_url
  } : (en && fallbackCourse ? ({...fallbackCourse, ...({
    "laravel-from-zero-to-product": {title:"Laravel: From Fundamentals to a Real-World Product",category:"Web Development",teacher:"Radman Education Team",level:"Intermediate",lessons:"48 lessons",duration:"18 hours",price:"1,490,000",oldPrice:"1,990,000",rating:"4.9",students:"248",badge:"Bestseller",production:"In production",access:"Premium",intro:"Go from Laravel fundamentals to building a production-ready product with hands-on exercises, clean architecture and workflows inspired by real enterprise projects.",outcomes:["Build secure, standards-based APIs","Design a professional project structure","Work with authentication, databases and queues","Deploy and prepare a production application"],chapters:["Getting started and environment setup","Laravel fundamentals and project architecture","Databases, models and relationships","Authentication and API design","Building a real-world product","Testing, security and deployment"]},
    "enterprise-network-engineering": {title:"Enterprise Network Engineering and Infrastructure",category:"Networking & Infrastructure",teacher:"Radman Network Department",level:"Advanced",lessons:"32 lessons",duration:"12 hours",price:"1,890,000",rating:"4.8",students:"162",badge:"Project-based",production:"Pre-registration",access:"Premium",intro:"Learn to design and implement enterprise network infrastructure through practical operations, documentation and real-world scenarios.",outcomes:["Design enterprise network topologies","Configure and manage VLANs","Monitor, troubleshoot and document networks","Apply infrastructure security and resilience principles"],chapters:["Enterprise network design fundamentals","Switching and routing","VLANs and network services","Security and access control","Monitoring and troubleshooting"]},
    "ai-data-for-managers": {title:"Artificial Intelligence and Data Analytics for Managers",category:"Artificial Intelligence",teacher:"Radman Academy",level:"Beginner",lessons:"24 lessons",duration:"9 hours",price:"990,000",rating:"4.9",students:"319",badge:"New",production:"Recording completed",access:"Free",intro:"Understand artificial intelligence, data analytics and their management applications, and bring data-driven decision-making into your organization.",outcomes:["Identify AI use cases in organizations","Analyze data to support decisions","Design management metrics and dashboards","Evaluate digital transformation opportunities"],chapters:["A management perspective on AI","Data and analytics fundamentals","Practical AI applications","Dashboards and data-driven decisions"]}
  } as Record<string, any>)[slug] || fallbackCourse}) : fallbackCourse);

  return (
    <div lang={locale} dir={en ? "ltr" : "rtl"} className="academy-course-detail-page bg-[#F7F7F4]">
      <div className="mx-auto max-w-[1320px] px-5 pb-16 pt-8 sm:px-8 lg:pb-24">
        <nav aria-label={en ? "Breadcrumb" : "مسیر صفحه"} className="mb-8 flex flex-wrap items-center gap-2 text-[10px] font-semibold text-[#8A928E]">
          <Link href="/academy" className="hover:text-[#9B6A2D]">{en ? "Academy" : "آکادمی"}</Link><span>/</span><Link href="/academy/courses" className="hover:text-[#9B6A2D]">{en ? "Courses" : "دوره‌ها"}</Link><span>/</span><span className="text-[#9B6A2D]">{course.category}</span>
        </nav>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div className="min-w-0">
            <div className={`course-hero relative flex min-h-[340px] items-end overflow-hidden rounded-[26px] p-7 sm:min-h-[430px] sm:p-10 ${course.cover}`}>
              {course.coverImage && <img src={course.coverImage} alt={course.title} className="absolute inset-0 h-full w-full object-cover"/>}
              <div className="course-hero-shade absolute inset-0"/>
              <div className="course-hero-art" aria-hidden="true">
                <div className="course-hero-orbit course-hero-orbit-one"/>
                <div className="course-hero-orbit course-hero-orbit-two"/>
                <div className="course-hero-emblem"><span>L</span><i/><b/></div>
                <div className="course-hero-art-label" dir="ltr"><span>RADMAN</span><strong>01</strong><small>{en ? "BACKEND / ENGINEERING" : "مهندسی زیرساخت و شبکه"}</small></div>
              </div>
              <div className="course-hero-copy relative z-10 max-w-3xl text-white">
                <div className="course-hero-kicker"><span className="course-hero-kicker-dot"/><span>RADMAN ACADEMY</span><i/> {en ? "PROFESSIONAL LEARNING PATH" : "مسیر یادگیری تخصصی"}</div>
                <div className="mt-5 flex flex-wrap gap-2"><span className="academy-detail-pill">{course.production}</span><span className="academy-detail-pill">{course.access}</span><span className="academy-detail-pill">{course.category}</span></div>
                <h1 className="mt-5 text-2xl font-black leading-[1.8] sm:text-4xl">{course.title}</h1>
                <p className="mt-3 max-w-2xl text-xs leading-8 text-white/75 sm:text-sm">{course.intro}</p>
                <div className="course-hero-facts mt-6 flex flex-wrap items-center gap-x-6 gap-y-2"><span><b>{course.lessons}</b> <i>{en ? "lessons" : "جلسه آموزشی"}</i></span><span><b>{course.duration}</b> <i>{en ? "of content" : "محتوای تخصصی"}</i></span><span><b>★ {course.rating}</b> <i>{en ? "learner rating" : "امتیاز فراگیران"}</i></span></div>
              </div>
              <span className="course-hero-brand absolute left-6 top-6" dir="ltr">RADMAN <b>ACADEMY</b></span>
            </div>

            <div className="course-meta-strip mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#171918]/[.07] bg-white p-4 sm:px-6">
              <div className="course-instructor flex items-center gap-3">{course.teacherAvatar?<img src={course.teacherAvatar} alt={course.teacher} className="h-11 w-11 rounded-full object-cover"/>:<span className="grid h-11 w-11 place-items-center rounded-full bg-[#EAE5DC] font-black text-[#9B6A2D]">{course.teacher.slice(0,1)}</span>}<div><p className="text-[9px] text-[#929A95]">{en ? "Course instructor" : "مدرس دوره"}</p><Link href={course.teacherSlug ? `/academy/instructors/${course.teacherSlug}` : "/academy/instructors"} className="mt-1 inline-flex text-xs font-extrabold text-[#303835] transition-colors hover:text-[#087f7b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00a99d]">{course.teacher}<span className="ms-1 text-[#00a99d]" aria-hidden="true">↗</span></Link></div></div>
              <div className="course-meta-stats flex items-center gap-4 text-[10px] text-[#737D78]">
                <span className="course-meta-stat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/></svg><b className="text-[#9B6A2D]">{course.rating}</b></span>
                <span className="course-meta-stat"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3.5 20c.4-3.2 2.2-5 5.5-5s5.1 1.8 5.5 5M16 5.5a3 3 0 0 1 0 5.8M17 15c2.2.5 3.4 2.1 3.6 4.5"/></svg>{course.students} {en ? "students" : "دانشجو"}</span>
                <span className="course-meta-stat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5m0 14h16M8 15l3-4 3 2 5-7"/></svg>{course.level}</span><span className="course-meta-stat">{course.type==="online"?(en?"Live class":"کلاس آنلاین"):course.type==="video"?(en?"Video course":"دوره ویدیویی"):""}</span>
              </div>
            </div>

            <nav className="academy-detail-tabs mt-7" aria-label={en ? "Course sections" : "بخش‌های دوره"}><a href="#course-description">{en ? "Overview" : "توضیحات دوره"}</a><a href="#course-guarantee">{en ? "Support" : "ضمانت و پشتیبانی"}</a><a href="#course-curriculum">{en ? "Curriculum" : "جلسات دوره"}</a><a href="#course-reviews">{en ? "Reviews & Q&A" : "دیدگاه و پرسش"}</a></nav>
            {course.type==="online"&&<section className="academy-detail-panel mt-5"><p className="academy-overline">{en ? "LIVE CLASS DETAILS" : "جزئیات کلاس آنلاین"}</p><h2 className="mt-3 text-xl font-black text-[#202624]">{en ? "Live class schedule" : "برنامه برگزاری کلاس آنلاین"}</h2><p className="mt-3 text-sm leading-8 text-[#68716F]">{course.scheduleDetails || (en ? "Class schedule details will be announced soon." : "جزئیات زمان‌بندی کلاس به‌زودی اعلام می‌شود.")}</p><div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs text-[#68716F]">{course.startsAt&&<p>{en?"Starts: ":"شروع: "}{new Date(course.startsAt).toLocaleString(en?"en-US":"fa-IR")}</p>}{course.endsAt&&<p>{en?"Ends: ":"پایان: "}{new Date(course.endsAt).toLocaleString(en?"en-US":"fa-IR")}</p>}{course.capacity&&<p>{en?"Capacity: ":"ظرفیت: "}{course.capacity} {en?"seats":"نفر"}</p>}</div></section>}
            <section id="course-description" className="academy-detail-panel mt-6">
              <p className="academy-overline">{en ? "ABOUT THIS COURSE" : "درباره این دوره"}</p><h2 className="mt-3 text-xl font-black text-[#202624]">{en ? "What you will learn" : "در این دوره چه چیزی یاد می‌گیرید؟"}</h2>
              <p className="mt-4 text-sm leading-9 text-[#68716F]">{course.intro}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">{course.outcomes.map((item: string) => <div key={item} className="course-outcome flex items-center gap-3 rounded-xl bg-[#F7F7F4] p-3 text-xs font-semibold text-[#414A46]"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#E9E0D3] text-[10px] font-black text-[#9B6A2D]">✓</span>{item}</div>)}</div>
            </section>

            <section id="course-curriculum" className="academy-detail-panel mt-6">
              <p className="academy-overline">{en ? "COURSE CURRICULUM" : "سرفصل‌های دوره"}</p><h2 className="mt-3 text-xl font-black text-[#202624]">{en ? "Course curriculum" : "سرفصل‌ها و محتوای دوره"}</h2>
              <p className="mt-2 text-xs leading-7 text-[#8A928E]">{en ? "The course is organized into clear chapters so you can follow your learning progress." : "ساختار دوره به‌صورت فصل‌بندی‌شده طراحی شده تا مسیر یادگیری روشن و قابل پیگیری باشد."}</p>
              <div className="mt-6"><AcademyProtectedCurriculum courseSlug={slug} accessType={course.accessKey} initialChapters={course.chapters} locale={locale} /></div>
            </section>

            <section id="course-guarantee" className="academy-detail-panel mt-5"><p className="academy-overline">{en ? "LEARNING SUPPORT" : "پشتیبانی آموزشی"}</p><h2 className="mt-3 text-xl font-black text-[#202624]">{en ? "Learning support" : "پشتیبانی و ضمانت یادگیری"}</h2><p className="mt-4 text-sm leading-8 text-[#68716F]">{en?"A clear learning path, structured chapters and educational support are designed to guide you throughout the course. Course-specific guarantees will be published here once Radman finalizes its learning policies.":"مسیر یادگیری شفاف، فصل‌بندی منظم و پشتیبانی آموزشی برای همراهی شما در طول دوره پیش‌بینی شده است. شرایط دقیق ضمانت هر دوره پس از تعیین سیاست‌های آموزشی رادمان در همین بخش درج می‌شود."}</p></section>
            <section id="course-reviews" className="academy-detail-panel mt-5"><p className="academy-overline">{en ? "STUDENT FEEDBACK" : "دیدگاه فراگیران"}</p><h2 className="mt-3 text-xl font-black text-[#202624]">{en ? "Learner reviews and questions" : "دیدگاه و پرسش فراگیران"}</h2><p className="course-review-note mt-4 rounded-xl bg-[#F7F7F4] p-5 text-xs leading-8 text-[#77817B]">{en ? "Reviews and ratings will be enabled when Academy accounts are available." : "ثبت دیدگاه و امتیازدهی پس از راه‌اندازی حساب کاربری آکادمی فعال می‌شود."}</p></section>
            <section className="course-action-panel mt-6 rounded-2xl border border-[#171918]/[.07] bg-white p-6 sm:p-8">
              <p className="academy-overline">{en ? "YOUR LEARNING LIST" : "فهرست یادگیری شما"}</p><h2 className="mt-3 text-xl font-black text-[#202624]">{en ? "Save this course to your learning list" : "این دوره را به علاقه‌مندی‌هایت اضافه کن"}</h2><p className="mt-2 text-xs leading-7 text-[#818B85]">{en ? "Bookmark this course for quick access or like it if you find it useful." : "برای دسترسی سریع‌تر، دوره را نشان‌گذاری کن یا اگر برایت مفید است آن را لایک کن."}</p>
              <div className="mt-5"><AcademyCourseActions courseId={slug} initialLikes={toNumber(course.students) + 38} locale={locale}/></div>
            </section>
          </div>

          <aside className="course-sidebar lg:sticky lg:top-28" aria-label={en ? "Course information and enrollment" : "اطلاعات و ثبت‌نام دوره"}>
            <div className="course-sidebar-stack">
              <section className="academy-enroll-card course-enroll-card course-sidebar-card rounded-[22px] border border-[#171918]/[.07] bg-white p-6 shadow-[0_18px_55px_rgba(23,25,24,.06)]">
                <div className="flex items-center justify-between gap-3">
                  <span className={`academy-aside-state ${course.productionKey}`}>{course.production}</span>
                  <span className="course-sidebar-rating"><b>★ {course.rating}</b><small>{en ? "out of 5 · learner rating" : "از ۵ · امتیاز فراگیران"}</small></span>
                </div>
                <div className="course-sidebar-price mt-6">
                  <span className="course-sidebar-eyebrow">{en ? "Course access fee" : "هزینه دسترسی به دوره"}</span>
                  <div className="course-sidebar-price-values">
                    {course.oldPrice && <del><span className="course-sidebar-price-old-label">{en?"List price":"قیمت اصلی"}</span>{course.oldPrice}<span>{en?"Toman":"تومان"}</span></del>}
                    <p>{course.accessKey === "free" ? (en?"Free":"رایگان") : <>{course.price}<span>{en?"Toman":"تومان"}</span></>}</p>
                  </div>
                </div>
                <div className="mt-5"><AcademyCourseEnrollment slug={slug} accessType={course.accessKey} price={apiCourse?.price ?? toNumber(course.price)} locale={locale}/></div>
                <div className="course-sidebar-divider"/>
                <h2 className="course-sidebar-heading">{en ? "Course information" : "اطلاعات دوره"}</h2>
                <dl className="course-sidebar-facts mt-4">
                  <div><dt><span>▤</span> {en ? "Lessons" : "جلسات"}</dt><dd>{course.lessons}</dd></div>
                  <div><dt><span>◷</span> {en ? "Duration" : "مدت زمان"}</dt><dd>{course.duration}</dd></div>
                  <div><dt><span>⌁</span> {en ? "Level" : "سطح دوره"}</dt><dd>{course.level}</dd></div>
                  <div><dt><span>♙</span> {en ? "Learners" : "فراگیران"}</dt><dd>{course.students} {en?"learners":"نفر"}</dd></div>
                  <div><dt><span>◈</span> {en ? "Access type" : "نوع دسترسی"}</dt><dd>{course.accessKey === "free" ? (en ? "Free" : "رایگان") : course.accessKey === "premium" ? (en ? "Premium" : "اشتراک ویژه") : course.accessKey === "purchase" ? (en ? "One-time purchase" : "خرید مستقیم") : (en ? "Premium or purchase" : "ویژه یا خرید مستقیم")}</dd></div>
                </dl>
                <div className="course-sidebar-access-note">{en ? "Once enrollment is enabled, your chapters and videos will be available from your account dashboard." : "پس از فعال‌سازی ثبت‌نام، فصل‌ها و ویدئوهای دوره از طریق پنل کاربری در دسترس خواهند بود."}</div>
              </section>

              <section className="course-sidebar-card course-sidebar-mentoring">
                <span className="course-sidebar-card-kicker">{en ? "RADMAN · PRIVATE LEARNING" : "رادمان · یادگیری اختصاصی"}</span>
                <div className="course-sidebar-icon" aria-hidden="true">✳</div>
                <h3>{en ? "A dedicated learning path with Radman" : "مسیر یادگیری اختصاصی با رادمان"}</h3>
                <p>{en ? "Follow a tailored learning path and project-based exercises designed around your professional goals." : "مسیر یادگیری و تمرین‌های پروژه‌محور متناسب با اهداف حرفه‌ای خود را دنبال کنید."}</p>
                <ul>{(en ? ["A focused learning path","Practical exercises and projects","Expert guidance for your needs"] : ["مسیر یادگیری هدفمند","تمرین‌ها و پروژه‌های کاربردی","راهنمایی تخصصی متناسب با نیاز شما"]).map(item=><li key={item}>{item}</li>)}</ul>
                <Link href="/academy" className="course-sidebar-text-link">{en ? "Explore learning paths" : "مشاهده مسیرهای یادگیری"} <span>←</span></Link>
              </section>

              <section className="course-sidebar-card course-sidebar-certificate">
                <div className="course-sidebar-minihead"><span>✧</span><span>{en ? "Course completion certificate" : "گواهی پایان دوره"}</span></div>
                <h3>{en ? "Turn your learning into a demonstrable achievement" : "یادگیری خود را به یک دستاورد قابل ارائه تبدیل کنید"}</h3>
                <p>{en ? "Certificate requirements and validity will be announced once the Academy assessment process and policies are finalized." : "شرایط دریافت و اعتبار گواهی پس از نهایی‌شدن فرایند ارزیابی و سیاست‌های آکادمی اعلام می‌شود."}</p>
                <span className="course-sidebar-status">{en ? "Certificate infrastructure in progress" : "زیرساخت صدور گواهی در دست تکمیل است"}</span>
              </section>

              <section className="course-sidebar-card course-sidebar-teacher">
                <span className="course-sidebar-card-kicker">{en ? "YOUR COURSE INSTRUCTOR" : "مدرس دوره شما"}</span>
                <div className="course-sidebar-teacher-row">
                  {course.teacherAvatar?<img src={course.teacherAvatar} alt={course.teacher} className="course-sidebar-teacher-avatar rounded-full object-cover"/>:<span className="course-sidebar-teacher-avatar" aria-hidden="true">{course.teacher.slice(0,1)}</span>}
                  <div className="course-teacher-details">
                    <span className="course-teacher-meta"><small>{course.teacherTitle||(en?"Instructor / Education team":"مدرس / تیم آموزشی")}</small></span>
                    <h3><Link href={course.teacherSlug ? `/academy/instructors/${course.teacherSlug}` : "/academy/instructors"} className="course-teacher-profile-link">{course.teacher}</Link></h3>
                    <span className="course-teacher-academy"><Link href={course.categorySlug ? `/academy/categories/${course.categorySlug}` : "/academy/categories"}>{course.category || (en?"Radman Academy":"آکادمی رادمان")}</Link></span>
                  </div>
                </div>
                <p>{en?"This course is designed around practical skills and real workplace and project requirements.":"محتوای این دوره با رویکرد کاربردی و متناسب با نیازهای واقعی محیط کار و پروژه‌های اجرایی ارائه می‌شود."}</p>
              </section>

              <section className="course-sidebar-card course-sidebar-community">
                <span className="course-sidebar-card-kicker">{en ? "RADMAN LEARNING COMMUNITY" : "جامعه یادگیری رادمان"}</span>
                <h3>{en ? "Learn with a professional community" : "در کنار یک جامعه حرفه‌ای یاد بگیرید"}</h3>
                <p>{en ? "The Academy is designed to support learner discussions, questions and instructor interaction as part of the learning experience." : "فضای تعامل آموزشی برای طرح پرسش، تبادل تجربه و پیگیری مسیر یادگیری در چارچوب توسعه خدمات آکادمی پیش‌بینی شده است."}</p>
                <span className="course-sidebar-status">{en ? "Radman Academy learning community" : "جامعه یادگیری آکادمی رادمان"}</span>
              </section>

              <section className="course-sidebar-card course-sidebar-related">
                <div className="course-related-heading"><span>{en ? "CONTINUE YOUR PATH" : "ادامه مسیر یادگیری"}</span><h3>{en ? "More courses at the Academy" : "دوره‌های بیشتر آکادمی"}</h3><p>{en ? "Choose the next step in your professional journey" : "گام بعدی مسیر حرفه‌ای خود را انتخاب کنید"}</p></div>
                <div className="course-related-list">
                  <Link href="/academy/course/enterprise-network-engineering" className="course-related-item"><span className="course-related-index">01</span><span className="course-related-copy"><small>{en ? "NETWORK & INFRASTRUCTURE" : "شبکه و زیرساخت"}</small><b>{en?"Enterprise Network Engineering":"مهندسی شبکه و زیرساخت سازمانی"}</b><em>{en?"32 lessons · Advanced":"۳۲ جلسه · پیشرفته"}</em></span><i aria-hidden="true">↗</i></Link>
                  <Link href="/academy/course/ai-data-for-managers" className="course-related-item"><span className="course-related-index">02</span><span className="course-related-copy"><small>{en ? "ARTIFICIAL INTELLIGENCE" : "هوش مصنوعی"}</small><b>{en?"AI and Data Analytics for Managers":"هوش مصنوعی و تحلیل داده برای مدیران"}</b><em>{en?"24 lessons · Beginner":"۲۴ جلسه · مقدماتی"}</em></span><i aria-hidden="true">↗</i></Link>
                  <Link href="/academy/course/laravel-from-zero-to-product" className="course-related-item"><span className="course-related-index">03</span><span className="course-related-copy"><small>{en ? "SOFTWARE ENGINEERING" : "مهندسی نرم‌افزار"}</small><b>{en?"Laravel: From Fundamentals to Product":"آموزش جامع Laravel"}</b><em>{en?"48 lessons · Intermediate":"۴۸ جلسه · متوسط"}</em></span><i aria-hidden="true">↗</i></Link>
                </div>
                <Link href="/academy/courses" className="course-related-all">{en ? "View all courses" : "مشاهده همه دوره‌ها"} <span aria-hidden="true">←</span></Link>
              </section>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
