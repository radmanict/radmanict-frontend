"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Props = { courses: any[]; locale: "fa" | "en" };
const text = (value: unknown, fallback: string) => typeof value === "string" && value ? value : fallback;

export default function AcademyCourseCatalog({ courses, locale }: Props) {
  const en = locale === "en";
  const [query, setQuery] = useState("");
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
  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase(en ? "en-US" : "fa-IR");
    const list = courses.filter((course) => {
      const title = text(en ? course.title_en : course.title, course.title || "").toLocaleLowerCase();
      const excerpt = text(en ? course.excerpt_en : course.excerpt, course.excerpt || "").toLocaleLowerCase();
      const instructor = text(en ? course.instructor?.name_en : course.instructor?.name, "").toLocaleLowerCase();
      const categoryName = text(en ? course.category?.name_en : course.category?.name, "").toLocaleLowerCase();
      const searchable = [title, excerpt, instructor, categoryName].join(" ");
      const amount = Number(course.price || 0);
      const priceMatch = price === "all" || (price === "free" && course.access_type === "free") || (price === "paid" && course.access_type !== "free" && course.access_type !== "premium" && amount > 0) || (price === "premium" && course.access_type === "premium");
      return (!q || searchable.includes(q)) &&
        (category === "all" || course.category?.slug === category) &&
        priceMatch &&
        (level === "all" || course.level === level) &&
        (format === "all" || (format === "online" ? course.type === "online" : course.type !== "online")) &&
        (status === "all" || course.production_status === status);
    });
    return list.sort((a, b) => sort === "price-low" ? Number(a.price || 0) - Number(b.price || 0) : sort === "price-high" ? Number(b.price || 0) - Number(a.price || 0) : sort === "title" ? String(a.title || "").localeCompare(String(b.title || ""), en ? "en" : "fa") : 0);
  }, [courses, query, category, price, level, format, status, sort, en]);

  const activeCount = [query !== "", category !== "all", price !== "all", level !== "all", format !== "all", status !== "all"].filter(Boolean).length;
  const clear = () => { setQuery(""); setCategory("all"); setPrice("all"); setLevel("all"); setFormat("all"); setStatus("all"); setSort("newest"); };
  const money = (course: any) => course.access_type === "free" ? (en ? "FREE" : "رایگان") : course.access_type === "premium" ? (en ? "MEMBERSHIP" : "ویژه") : Number(course.price || 0).toLocaleString(en ? "en-US" : "fa-IR") + (en ? " Toman" : " تومان");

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
      {filtered.length ? <div className="academy-course-grid">{filtered.map((course, index) => {
        const name = text(en ? course.title_en : course.title, en ? "Radman Academy course" : "دوره آموزشی آکادمی رادمان");
        const excerpt = text(en ? course.excerpt_en : course.excerpt, en ? "A practical learning experience from Radman Academy." : "آموزشی تخصصی با رویکرد کاربردی و پروژه‌محور.");
        const cat = text(en ? course.category?.name_en : course.category?.name, en ? "Radman Academy" : "آکادمی رادمان");
        const teacher = text(en ? course.instructor?.name_en : course.instructor?.name, en ? "Radman Academy" : "تیم آموزشی رادمان");
        const state = course.production_status === "recording" ? (en ? "In production" : "در حال ضبط") : course.production_status === "preregistration" ? (en ? "Pre-registration" : "پیش‌ثبت‌نام") : (en ? "Production completed" : "تکمیل ضبط");
        return <article className="academy-course-card" key={course.id || course.slug}><Link href={"/academy/course/" + course.slug} className="academy-course-cover">{course.cover_image ? <img src={course.cover_image} alt={course.cover_alt || name} loading="lazy" /> : <span>R<small>RADMAN ACADEMY</small></span>}<b>{state}</b><i>{String(index + 1).padStart(2, "0")}</i><em>{course.type === "online" ? (en ? "LIVE CLASS" : "کلاس آنلاین") : (en ? "VIDEO COURSE" : "دوره ویدیویی")}</em></Link><div className="academy-course-card-body"><small>{cat} <i/> {course.level || (en ? "All levels" : "همه سطوح")}</small><Link href={"/academy/course/" + course.slug}><h3>{name}</h3></Link><p>{excerpt}</p><div className="academy-course-card-foot"><span>{teacher}</span><b>{money(course)}</b></div><Link className="academy-course-card-link" href={"/academy/course/" + course.slug}>{en ? "Explore course" : "مشاهده جزئیات دوره"} <b>↗</b></Link></div></article>;
      })}</div> : <div className="academy-directory-empty"><span>⌕</span><h3>{en ? "No courses match these filters" : "دوره‌ای با این فیلترها پیدا نشد"}</h3><p>{en ? "Try adjusting your search or clearing one or more filters." : "فیلترها را تغییر بده یا بخشی از آن‌ها را پاک کن تا دوره‌های بیشتری نمایش داده شوند."}</p><button type="button" onClick={clear}>{en ? "Reset filters" : "حذف فیلترها"}</button></div>}
    </div>
  </div>;
}
