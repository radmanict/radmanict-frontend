"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { filterAcademyCourses } from "@/lib/academy-catalog";
import { resolveAcademyMediaUrl } from "@/lib/academy-media";
import { AcademyHomeCourseCard, type AcademyHomeCourse } from "@/components/academy-latest-courses-carousel";

import type { AcademyCatalogCourse } from "@/lib/academy-catalog";

type Props = { courses: AcademyCatalogCourse[]; locale: "fa" | "en" };
const text = (value: unknown, fallback: string) => typeof value === "string" && value ? value : fallback;

export default function AcademyCourseCatalog({ courses, locale }: Props) {
  const en = locale === "en";
  const [query, setQuery] = useState("");
  useEffect(() => { const params = new URLSearchParams(window.location.search); const search = params.get("search"); if (search) setQuery(search); }, []);
  const [category, setCategory] = useState("all");
  const [price, setPrice] = useState("all");
  const [level, setLevel] = useState("all");
  const [format, setFormat] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    courses.forEach((course) => {
      const slug = course.category?.slug;
      if (slug) map.set(slug, text(en ? course.category?.name_en : course.category?.name, slug));
    });
    return Array.from(map, ([slug, name]) => ({ slug, name }));
  }, [courses, en]);

  const levels = useMemo(() => Array.from(new Set(courses.map((course) => course.level).filter(Boolean))) as string[], [courses]);
  const filtered = useMemo(() => filterAcademyCourses(courses, { query, category, price, level, format, status, sort }, locale), [courses, query, category, price, level, format, status, sort, locale]);

  const activeCount = [query !== "", category !== "all", price !== "all", level !== "all", format !== "all", status !== "all"].filter(Boolean).length;
  const clear = () => { setQuery(""); setCategory("all"); setPrice("all"); setLevel("all"); setFormat("all"); setStatus("all"); setSort("newest"); };

  return <div className="academy-catalog-layout" dir={en ? "ltr" : "rtl"}>
    <aside className={"academy-filter-sidebar " + (filtersOpen ? "is-open" : "")}>
      <div className="academy-filter-head"><div><span>{en ? "REFINE YOUR SEARCH" : "جست‌وجوی هدفمند"}</span><h3>{en ? "Course filters" : "فیلترهای تخصصی"}</h3></div><b>{activeCount.toLocaleString(en ? "en-US" : "fa-IR")}</b></div>
      <label className="academy-filter-search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={en ? "Search courses, skills..." : "جست‌وجوی دوره، مهارت یا مدرس..."} /></label>
      <div className="academy-filter-group"><div className="academy-filter-label"><b>{en ? "CATEGORY" : "دسته‌بندی آموزشی"}</b><small>{categories.length.toLocaleString(en ? "en-US" : "fa-IR")}</small></div>
        <label className="academy-filter-option"><input type="radio" name="academy-category" checked={category === "all"} onChange={() => setCategory("all")} /><span>{en ? "All categories" : "همه دسته‌بندی‌ها"}</span><i>{courses.length}</i></label>
        {categories.map((item) => <label className="academy-filter-option" key={item.slug}><input type="radio" name="academy-category" checked={category === item.slug} onChange={() => setCategory(item.slug)} /><span>{item.name}</span><i>{courses.filter((course) => course.category?.slug === item.slug).length.toLocaleString(en ? "en-US" : "fa-IR")}</i></label>)}
      </div>
      <div className="academy-filter-group"><div className="academy-filter-label"><b>{en ? "PRICE & ACCESS" : "هزینه و نوع دسترسی"}</b></div>
        {[["all", en ? "All prices" : "همه دوره‌ها"], ["free", en ? "Free" : "رایگان"], ["paid", en ? "Paid courses" : "دوره‌های نقدی"], ["premium", en ? "Premium access" : "دسترسی ویژه"]].map(([value, label]) => <label className="academy-filter-option" key={value}><input type="radio" name="academy-price" checked={price === value} onChange={() => setPrice(value)} /><span>{label}</span></label>)}
      </div>
      <div className="academy-filter-group"><div className="academy-filter-label"><b>{en ? "SKILL LEVEL" : "سطح مهارت"}</b></div>
        <select value={level} onChange={(e) => setLevel(e.target.value)}><option value="all">{en ? "All levels" : "تمام سطوح"}</option>{levels.map((item) => <option key={item} value={item}>{item}</option>)}</select>
      </div>
      <div className="academy-filter-group"><div className="academy-filter-label"><b>{en ? "LEARNING FORMAT" : "شیوه یادگیری"}</b></div>
        {[["all", en ? "All formats" : "همه شیوه‌ها"], ["video", en ? "Video courses" : "دوره ویدیویی"], ["online", en ? "Live online classes" : "کلاس آنلاین"]].map(([value, label]) => <label className="academy-filter-option" key={value}><input type="radio" name="academy-format" checked={format === value} onChange={() => setFormat(value)} /><span>{label}</span></label>)}
      </div>
      <div className="academy-filter-group"><div className="academy-filter-label"><b>{en ? "COURSE STATUS" : "وضعیت انتشار"}</b></div>
        {[["all", en ? "All statuses" : "همه وضعیت‌ها"], ["recording", en ? "In production" : "در حال ضبط"], ["preregistration", en ? "Pre-registration" : "پیش‌ثبت‌نام"], ["completed", en ? "Production completed" : "تکمیل ضبط"]].map(([value, label]) => <label className="academy-filter-option" key={value}><input type="radio" name="academy-status" checked={status === value} onChange={() => setStatus(value)} /><span>{label}</span></label>)}
      </div>
      <button type="button" className="academy-filter-reset" onClick={clear}>{en ? "↺  Clear all filters" : "↺  پاک‌کردن همه فیلترها"}</button>
    </aside>
    <div className="academy-catalog-results">
      <div className="academy-catalog-toolbar"><button type="button" className="academy-mobile-filter-toggle" onClick={() => setFiltersOpen(!filtersOpen)}>☷ {en ? "Filters" : "فیلترها"} {activeCount > 0 && <b>{activeCount}</b>}</button><div><span>{en ? "SHOWING" : "نمایش"}</span><strong>{filtered.length.toLocaleString(en ? "en-US" : "fa-IR")}</strong><span>{en ? "COURSES" : "دوره آموزشی"}</span></div><label>{en ? "SORT BY" : "مرتب‌سازی"}<select value={sort} onChange={(e) => setSort(e.target.value)}><option value="newest">{en ? "Newest" : "جدیدترین"}</option><option value="price-low">{en ? "Price: low to high" : "قیمت: کم به زیاد"}</option><option value="price-high">{en ? "Price: high to low" : "قیمت: زیاد به کم"}</option><option value="title">{en ? "Course title" : "عنوان دوره"}</option></select></label></div>
      {activeCount > 0 && <div className="academy-active-filters"><span>{en ? "ACTIVE FILTERS" : "فیلترهای فعال"}</span>{category !== "all" && <button onClick={() => setCategory("all")}>{categories.find((x) => x.slug === category)?.name} ×</button>}{price !== "all" && <button onClick={() => setPrice("all")}>{price === "free" ? (en ? "Free" : "رایگان") : price === "paid" ? (en ? "Paid" : "پرداختی") : (en ? "Premium" : "ویژه")} ×</button>}{level !== "all" && <button onClick={() => setLevel("all")}>{level} ×</button>}{format !== "all" && <button onClick={() => setFormat("all")}>{format === "online" ? (en ? "Online" : "آنلاین") : (en ? "Video" : "ویدیویی")} ×</button>}{status !== "all" && <button onClick={() => setStatus("all")}>{status} ×</button>}{query && <button onClick={() => setQuery("")}>{query} ×</button>}</div>}
      {filtered.length ? <div className="academy-course-section academy-directory-course-shelf"><div className="academy-latest-grid">{filtered.map((course, index) => {
        const name = text(en ? course.title_en : course.title, en ? "Radman Academy course" : "دوره آموزشی آکادمی رادمان");
        const cat = text(en ? course.category?.name_en : course.category?.name, en ? "Radman Academy" : "آکادمی رادمان");
        const teacher = text(en ? course.instructor?.name_en : course.instructor?.name, en ? "Radman Academy" : "تیم آموزشی رادمان");
        const status = course.production_status === "recording" ? (en ? "In production" : "در حال ضبط") : course.production_status === "preregistration" ? (en ? "Pre-registration" : "پیش‌ثبت‌نام") : (en ? "Production completed" : "تکمیل ضبط");
        const accessKey = course.access_type === "free" ? "free" : course.access_type === "premium" ? "premium" : "purchase";
        const access = accessKey === "free" ? (en ? "FREE" : "رایگان") : accessKey === "premium" ? (en ? "PREMIUM" : "ویژه") : (en ? "PURCHASE" : "خرید مستقیم");
        const price = course.access_type === "free" ? (en ? "Free" : "رایگان") : Number(course.price || 0).toLocaleString(en ? "en-US" : "fa-IR");
        const record = course as AcademyCatalogCourse & { lesson_count?: number; duration_minutes?: number };
        const lessons = Number(record.lesson_count || 0).toLocaleString(en ? "en-US" : "fa-IR") + (en ? " lessons" : " جلسه");
        const duration = Math.floor(Number(record.duration_minutes || 0) / 60).toLocaleString(en ? "en-US" : "fa-IR") + (en ? " hours" : " ساعت");
        const card: AcademyHomeCourse = {
          locale, slug: course.slug || String(course.id || index), title: name, category: cat, categorySlug: course.category?.slug || undefined, categoryIcon: course.category?.icon || undefined, teacher, instructorSlug: course.instructor?.slug || undefined, instructorAvatar: course.instructor?.avatar ? resolveAcademyMediaUrl(course.instructor.avatar) : undefined,
          level: text(course.level, en ? "All levels" : "همه سطوح"), lessons, duration, price, oldPrice: "",
          rating: "—", students: "0", badge: course.type === "online" ? (en ? "LIVE CLASS" : "کلاس آنلاین") : (en ? "COURSE" : "دوره آموزشی"),
          production: status, productionKey: course.production_status || "completed", access, accessKey,
          image: "custom", imageUrl: course.cover_image ? resolveAcademyMediaUrl(course.cover_image) : undefined,
          initials: "RADMAN", avatar: teacher.slice(0, 1)
        };
        return <AcademyHomeCourseCard key={course.id || course.slug} course={card} index={index}/>;
      })}</div></div> : <div className="academy-directory-empty"><span>⌕</span><h3>{en ? "No courses match these filters" : "دوره‌ای با این فیلترها پیدا نشد"}</h3><p>{en ? "Try adjusting your search or clearing one or more filters." : "فیلترها را تغییر بده یا بخشی از آن‌ها را پاک کن تا دوره‌های بیشتری نمایش داده شوند."}</p><button type="button" onClick={clear}>{en ? "Reset filters" : "حذف فیلترها"}</button></div>}
    </div>
  </div>;
}
