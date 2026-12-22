import Link from "next/link";
import { getPublicLocale } from "@/lib/server-locale";
import { AcademyHomeCourseCard, type AcademyHomeCourse } from "@/components/academy-latest-courses-carousel";
import { resolveAcademyMediaUrl } from "@/lib/academy-media";

type Props = { type?: "online" | "video"; category?: string; title?: string; description?: string };
const API = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");

function faText(value: unknown, fallback: string) { return typeof value === "string" && [...value].some((char) => { const code = char.charCodeAt(0); return code >= 0x0600 && code <= 0x06ff; }) ? value : fallback; }

async function getCourses(locale: "fa" | "en") {
  try {
    const response = await fetch(`${API}/api/v1/academy?locale=${locale}`, { cache: "no-store" });
    if (!response.ok) return [];
    const payload = await response.json();
    return payload.data || [];
  } catch {
    return [];
  }
}

function getLevelLabel(level: unknown, en: boolean) {
  const value = String(level ?? "").trim().toLowerCase();
  if (en) {
    if (["مبتدی", "beginner", "basic", "ابتدایی"].includes(value)) return "Beginner";
    if (["متوسط", "intermediate", "mid"].includes(value)) return "Intermediate";
    if (["پیشرفته", "advanced", "professional", "تخصصی"].includes(value)) return "Advanced";
    return value && [...value].every((char) => char.charCodeAt(0) <= 0x7f) ? value : "All levels";
  }
  if (["beginner", "basic"].includes(value)) return "مبتدی";
  if (["intermediate", "mid"].includes(value)) return "متوسط";
  if (["advanced", "professional"].includes(value)) return "پیشرفته";
  return /[\u0600-\u06FF]/.test(value) ? value : "تخصصی";
}

export default async function AcademyPublicCourseList({ type, category, title, description }: Props) {
  const locale = await getPublicLocale();
  const en = locale === "en";
  const all = await getCourses(locale);
  const heading = title || (en ? "Radman Academy courses" : "دوره‌های آموزشی آکادمی رادمان");
  const intro = description || (en ? "Choose a learning path that supports your professional goals." : "مسیر یادگیری متناسب با هدف حرفه‌ای خود را انتخاب کنید.");
  const courses = all.filter((course: any) => (!type || course.type === type) && (!category || course.category?.slug === category));

  return (
    <main lang={locale} dir={en ? "ltr" : "rtl"} className="min-h-[65vh] bg-[#F7F7F4]">
      <div className="mx-auto max-w-[1320px] px-5 py-12 sm:px-8 lg:py-16">
        <div className="mb-9 rounded-[26px] bg-gradient-to-r from-[#0d263b] to-[#17334b] p-7 text-white sm:p-10">
          <p dir="ltr" className="text-[10px] font-bold tracking-[.22em] text-[#dfc47b]">{en ? "RADMAN ACADEMY / LEARNING PATHS" : "آکادمی رادمان / مسیرهای یادگیری"}</p>
          <h1 className="mt-4 text-2xl font-black sm:text-3xl">{heading}</h1>
          <p className="mt-3 max-w-2xl text-xs leading-8 text-slate-200/75">{intro}</p>
          <Link href="/academy" className="mt-5 inline-flex text-xs font-bold text-[#e8d18c]">{en ? "Back to Academy →" : "بازگشت به آکادمی ←"}</Link>
        </div>

        {courses.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <p className="text-sm font-bold text-[#1c2d40]">{en ? "Learning paths are being prepared" : "در حال آماده‌سازی مسیرهای آموزشی"}</p>
            <p className="mt-2 text-xs text-slate-500">{en ? "There are no published courses in this section yet." : "هنوز دوره منتشرشده‌ای در این بخش قرار نگرفته است."}</p>
          </div>
        ) : (
          <div className="academy-course-section academy-directory-course-shelf">
            <div className="academy-latest-grid">
              {courses.map((course: any, index: number) => {
                const courseTitle = en ? (course.title_en || "Course title coming soon") : faText(course.title, "عنوان دوره");
                const categoryName = en ? (course.category?.name_en || "Radman Academy") : faText(course.category?.name, "آکادمی رادمان");
                const instructor = en ? (course.instructor?.name_en || "Radman Academy Team") : faText(course.instructor?.name, "تیم آموزشی رادمان");
                const productionKey = course.production_status || "completed";
                const production = productionKey === "recording" ? (en ? "In production" : "در حال ضبط") : productionKey === "preregistration" ? (en ? "Pre-registration" : "پیش‌ثبت‌نام") : (en ? "Production completed" : "تکمیل ضبط");
                const accessKey = course.access_type === "free" ? "free" : course.access_type === "premium" ? "premium" : "purchase";
                const access = accessKey === "free" ? (en ? "FREE" : "رایگان") : accessKey === "premium" ? (en ? "PREMIUM" : "ویژه") : (en ? "PURCHASE" : "خرید مستقیم");
                const price = accessKey === "free" ? (en ? "Free" : "رایگان") : Number(course.price || 0).toLocaleString(en ? "en-US" : "fa-IR");
                const level = getLevelLabel(course.level, en);
                const card: AcademyHomeCourse = {
                  locale, slug: course.slug, title: courseTitle, category: categoryName, teacher: instructor, level,
                  lessons: `${Number(course.lesson_count || 0).toLocaleString(en ? "en-US" : "fa-IR")} ${en ? "lessons" : "جلسه"}`,
                  duration: `${Math.floor(Number(course.duration_minutes || 0) / 60).toLocaleString(en ? "en-US" : "fa-IR")} ${en ? "hours" : "ساعت"}`,
                  price, oldPrice: "", rating: "—", students: "0",
                  badge: type === "online" ? (en ? "LIVE CLASS" : "کلاس آنلاین") : (en ? "VIDEO COURSE" : "دوره ویدیویی"),
                  production, productionKey, access, accessKey, image: "custom",
                  imageUrl: course.cover_image ? resolveAcademyMediaUrl(course.cover_image, API) : undefined,
                  initials: "RADMAN", avatar: instructor.slice(0, 1)
                };
                return <AcademyHomeCourseCard key={course.id || course.slug} course={card} index={index}/>;
              })}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
