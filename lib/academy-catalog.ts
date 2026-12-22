export type AcademyCatalogCourse = {
  id?: number | string;
  slug?: string;
  cover_image?: string | null;
  cover_alt?: string | null;
  title?: string;
  title_en?: string | null;
  excerpt?: string | null;
  excerpt_en?: string | null;
  price?: number | string | null;
  access_type?: string;
  type?: string;
  level?: string | null;
  production_status?: string;
  published_at?: string | null;
  created_at?: string | null;
  category?: { slug?: string; name?: string; name_en?: string | null; icon?: string | null } | null;
  instructor?: { slug?: string; name?: string; name_en?: string | null; avatar?: string | null } | null;
};

export type AcademyCatalogFilters = {
  query: string; category: string; price: string; level: string; format: string; status: string; sort: string;
};

const value = (input: unknown): string => typeof input === "string" ? input : "";
const amount = (input: unknown): number => {
  if (typeof input === "number") return Number.isFinite(input) ? input : 0;
  const parsed = Number(String(input ?? "0").replace(/[^0-9.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
};

export function filterAcademyCourses(courses: AcademyCatalogCourse[], filters: AcademyCatalogFilters, locale: "fa" | "en"): AcademyCatalogCourse[] {
  const query = filters.query.trim().toLocaleLowerCase(locale === "en" ? "en-US" : "fa-IR");
  const result = courses.filter((course) => {
    const title = value(locale === "en" ? course.title_en || course.title : course.title).toLocaleLowerCase();
    const excerpt = value(locale === "en" ? course.excerpt_en || course.excerpt : course.excerpt).toLocaleLowerCase();
    const instructor = value(locale === "en" ? course.instructor?.name_en || course.instructor?.name : course.instructor?.name).toLocaleLowerCase();
    const categoryName = value(locale === "en" ? course.category?.name_en || course.category?.name : course.category?.name).toLocaleLowerCase();
    const searchable = [title, excerpt, instructor, categoryName].join(" ");
    const priceMatch = filters.price === "all" ||
      (filters.price === "free" && course.access_type === "free") ||
      (filters.price === "paid" && course.access_type !== "free" && course.access_type !== "premium" && amount(course.price) > 0) ||
      (filters.price === "premium" && course.access_type === "premium");
    return (!query || searchable.includes(query)) &&
      (filters.category === "all" || course.category?.slug === filters.category) && priceMatch &&
      (filters.level === "all" || course.level === filters.level) &&
      (filters.format === "all" || (filters.format === "online" ? course.type === "online" : course.type === "video")) &&
      (filters.status === "all" || course.production_status === filters.status);
  });
  return result.sort((a, b) => {
    if (filters.sort === "price-low") return amount(a.price) - amount(b.price);
    if (filters.sort === "price-high") return amount(b.price) - amount(a.price);
    if (filters.sort === "title") return value(a.title).localeCompare(value(b.title), locale);
    if (filters.sort === "newest") {
      const aDate = Date.parse(a.published_at || a.created_at || "") || 0;
      const bDate = Date.parse(b.published_at || b.created_at || "") || 0;
      return bDate - aDate || amount(b.id) - amount(a.id);
    }
    return 0;
  });
}
