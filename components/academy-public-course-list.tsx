import Link from "next/link";
import { getPublicLocale } from "@/lib/server-locale";

type Props = { type?: "online" | "video"; category?: string; title?: string; description?: string };
const API = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\\/$/, "");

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
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {courses.map((course: any) => {
              const courseTitle = en
                ? (course.title_en || "Course title coming soon")
                : faText(course.title, "عنوان دوره");
              const courseExcerpt = en
                ? (course.excerpt_en || "A practical, career-focused course from Radman Academy.")
                : faText(course.excerpt, "دوره‌ای تخصصی با رویکرد کاربردی از آکادمی رادمان.");
              const categoryName = en
                ? (course.category?.name_en || "Radman Academy")
                : faText(course.category?.name, "آکادمی رادمان");
              const instructor = en
                ? (course.instructor?.name_en || "Radman Academy Team")
                : faText(course.instructor?.name, "تیم آموزشی رادمان");
              const status = course.production_status === "recording"
                ? (en ? "Recording" : "در حال ضبط")
                : course.production_status === "preregistration"
                  ? (en ? "Pre-registration" : "پیش‌ثبت‌نام")
                  : (en ? "Production completed" : "تکمیل ضبط");
              const price = course.access_type === "free"
                ? (en ? "Free" : "رایگان")
                : course.access_type === "premium"
                  ? (en ? "Premium access" : "با اشتراک ویژه")
                  : `${Number(course.price || 0).toLocaleString(en ? "en-US" : "fa-IR")} ${en ? "Toman" : "تومان"}`;
              const level = getLevelLabel(course.level, en);
              return (
                <article key={course.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_28px_rgba(20,40,61,.05)] transition hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(20,40,61,.10)]">
                  <Link href={`/academy/course/${course.slug}`} className="relative block h-52 overflow-hidden bg-[#172d43]">
                    {course.cover_image ? <img src={course.cover_image} alt={course.cover_alt || courseTitle} className="h-full w-full object-cover transition duration-500 hover:scale-105" /> : <div className="grid h-full place-items-center text-3xl font-black tracking-widest text-[#d9c17b]">RADMAN</div>}
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-[#1c2d40]">{status}</span>
                    <span className="absolute bottom-4 right-4 rounded-full bg-[#0c263b]/90 px-3 py-1.5 text-[10px] font-bold text-white">{course.type === "online" ? (en ? "Live class" : "کلاس آنلاین") : (en ? "Video course" : "دوره ویدیویی")}</span>
                  </Link>
                  <div className="p-5">
                    <p className="text-[10px] font-bold text-[#087f91]">{categoryName} · {level}</p>
                    <Link href={`/academy/course/${course.slug}`}><h2 className="mt-3 min-h-[56px] text-sm font-extrabold leading-7 text-[#1c2d40]">{courseTitle}</h2></Link>
                    <p className="mt-2 line-clamp-2 min-h-[42px] text-[11px] leading-6 text-slate-500">{courseExcerpt}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4"><span className="text-[10px] text-slate-500">{instructor}</span><strong className="text-xs text-[#087f91]">{price}</strong></div>
                    <Link href={`/academy/course/${course.slug}`} className="mt-4 block rounded-xl bg-[#087f91] py-3 text-center text-xs font-bold text-white transition hover:bg-[#066879]">{en ? "View course details →" : "مشاهده جزئیات دوره ←"}</Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
