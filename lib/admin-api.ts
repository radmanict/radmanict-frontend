import type { EnterpriseSolutionContent } from "@/lib/enterprise-solution-content";

export type AdminUser = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "editor" | string;
  last_login_at: string | null;
};

const API_URL = (() => {
  const configured = new URL(process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000");
  if (typeof window !== "undefined") {
    const loopbackHosts = new Set(["localhost", "127.0.0.1"]);
    const browserHost = window.location.hostname;
    // Cookies used by Sanctum are host-scoped. Keep the frontend and local API
    // on the same loopback hostname even when one side uses localhost and the
    // other uses 127.0.0.1.
    if (loopbackHosts.has(browserHost) && loopbackHosts.has(configured.hostname)) {
      configured.hostname = browserHost;
    }
  }
  return configured.origin.replace(/\/$/, "");
})();

function readCookie(name: string) {
  if (typeof document === "undefined") return "";
  const value = document.cookie.split(/;\s*/).find((cookie) => cookie.startsWith(name + "="));
  return value ? decodeURIComponent(value.slice(name.length + 1)) : "";
}

async function fetchWithTimeout(input: RequestInfo | URL, init: RequestInit = {}) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12000);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error("مهلت پاسخ‌گویی سرور تمام شد. اتصال بک‌اند و مقدار NEXT_PUBLIC_API_URL را بررسی کنید.");
    }
    const detail = error instanceof Error ? error.message : "خطای ناشناخته شبکه";
    throw new Error(`ارتباط با API برقرار نشد (${API_URL}). ${detail}`);
  } finally {
    window.clearTimeout(timeout);
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetchWithTimeout(API_URL + path, {
    ...init,
    credentials: "include",
    headers: {
      Accept: "application/json",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...(init.headers as Record<string, string> || {}),
    },
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const validationMessage = payload?.errors
      ? Object.values(payload.errors as Record<string, string[]>).flat()[0]
      : null;
    const detail = validationMessage || payload?.message || response.statusText || "پاسخ نامعتبر از سرور";
    throw new Error(`ذخیره‌سازی ناموفق بود (HTTP ${response.status}): ${detail}`);
  }
  return payload as T;
}

async function csrfCookie() {
  const response = await fetchWithTimeout(API_URL + "/sanctum/csrf-cookie", {
    method: "GET",
    credentials: "include",
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`دریافت توکن امنیتی از سرور انجام نشد (HTTP ${response.status}).`);
}

async function getCsrfToken() {
  await csrfCookie();
  const token = readCookie("XSRF-TOKEN");
  if (!token) {
    throw new Error("توکن امنیتی مرورگر دریافت نشد. آدرس سایت و NEXT_PUBLIC_API_URL باید از یک میزبان یکسان استفاده کنند (هر دو localhost یا هر دو 127.0.0.1) و تنظیمات کوکی Sanctum/CORS بک‌اند بررسی شود.");
  }
  return token;
}

export async function adminLogin(email: string, password: string) {
  await csrfCookie();
  const token = readCookie("XSRF-TOKEN");
  return request<{ message: string; data: { user: AdminUser } }>("/api/v1/auth/login", {
    method: "POST",
    headers: token ? { "X-XSRF-TOKEN": token } : {},
    body: JSON.stringify({ email, password }),
  });
}

export async function getAdminUser() {
  return request<{ data: { user: AdminUser } }>("/api/v1/auth/user");
}

export async function adminLogout() {
  const token = readCookie("XSRF-TOKEN");
  return request<{ message: string }>("/api/v1/auth/logout", {
    method: "POST",
    headers: token ? { "X-XSRF-TOKEN": token } : {},
  });
}

export type MenuLink = { type: "link"; label: string; href: string };
export type MenuCategory = { type: "category"; label: string; href: string; children: MenuLink[] };
export type MenuItem = MenuLink | MenuCategory;
export type MenuTrashItem = {
  id: string;
  deleted_at: string;
  parent_href: string | null;
  type: "link" | "category";
  label: string;
  href: string;
  children?: MenuLink[];
};

export type HomepageSectionCard = { id:string; icon:string; title_fa:string; description_fa:string; title_en:string; description_en:string; tag_fa?:string; tag_en?:string; enabled:boolean; sort_order:number };

export type FooterLink = { label: string; href: string };
export type FooterSocial = FooterLink & { icon?: string };
export type FooterColumn = { title: string; links: FooterLink[] };
export type FooterSiteContent = {
  enabled: boolean;
  brand_title: string;
  description: string;
  columns: FooterColumn[];
  contact: { email: string; phone: string; address: string };
  socials: FooterSocial[];
  legal_links: FooterLink[];
  copyright: string;
};
export type FooterSettings = { main: FooterSiteContent; blog: FooterSiteContent; academy: FooterSiteContent };

export type SiteContent = {
  header: {
    brand_name: string;
    brand_subtitle: string;
    logo: string;
    menu: MenuItem[];
  };
  menu_trash: MenuTrashItem[];
  footer?: FooterSettings;
  homepage_sections?: {
    about: { title_fa:string; highlight_fa:string; description_fa:string; title_en:string; highlight_en:string; description_en:string; items: HomepageSectionCard[] };
    process: { title_fa:string; highlight_fa:string; description_fa:string; title_en:string; highlight_en:string; description_en:string; items: HomepageSectionCard[] };
    contact: { title_fa:string; highlight_fa:string; description_fa:string; title_en:string; highlight_en:string; description_en:string; button_fa:string; button_en:string; email:string };
  };
  hero: {
    eyebrow: string;
    title_line1: string;
    title_highlight: string;
    description: string;
    primary_label: string;
    primary_href: string;
    secondary_label: string;
    secondary_href: string;
    feature_cards: HeroCard[];
    callout_cards: HeroCard[];
  };
};

export type HeroCard = {
  icon: string;
  title: string;
  description: string;
  href: string;
  enabled: boolean;
  font_family?: "IRANSans" | "IRANYekan" | "Tahoma" | "Arial";
};

export async function uploadBrandLogo(file: File) {
  const token = await getCsrfToken();
  const form = new FormData();
  form.append("logo", file);
  const response = await fetch(API_URL + "/api/v1/admin/brand-logo", {
    method: "POST",
    credentials: "include",
    headers: { Accept: "application/json", ...(token ? { "X-XSRF-TOKEN": token } : {}) },
    body: form,
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload?.message || "بارگذاری لوگو انجام نشد.");
  return payload as { data: { logo: string } };
}

export async function getSiteContent() {
  return request<{ data: SiteContent }>("/api/v1/site-content");
}

export async function updateSiteContent(content: SiteContent) {
  await csrfCookie();
  const token = readCookie("XSRF-TOKEN");
  return request<{ message: string; data: SiteContent }>("/api/v1/admin/site-content", {
    method: "PUT",
    headers: token ? { "X-XSRF-TOKEN": token } : {},
    body: JSON.stringify(content),
  });
}


export type PageSection = { id:string; type:"text"|"list"|"features"|"process"|"faq"|"stats"|"image"|"gallery"|"quote"|"cta"; eyebrow?:string; title:string; body?:string; items?:string[]; faq_items?:{question:string;answer:string}[]; image?:string; value?:string; label?:string; button_label?:string; button_href?:string; };

export type AdminService = {
  id: string;
  slug: string;
  title: string;
  english_title: string;
  description: string;
  lead: string; content: string; features: string[]; outcomes: string[]; seo_title: string; seo_description: string;
  page_sections?: PageSection[];
  detail_content?: Record<string, unknown>;
  icon: string;
  enabled: boolean;
  sort_order: number;
};

export async function getAdminServices() {
  return request<{ data: AdminService[] }>("/api/v1/admin/services");
}

export async function saveAdminService(service: Partial<AdminService> & Pick<AdminService, "slug" | "title" | "description">, id?: string) {
  await csrfCookie();
  const token = readCookie("XSRF-TOKEN");
  return request<{ message: string; data: AdminService }>(id ? "/api/v1/admin/services/" + encodeURIComponent(id) : "/api/v1/admin/services", {
    method: id ? "PUT" : "POST",
    headers: token ? { "X-XSRF-TOKEN": token } : {},
    body: JSON.stringify(service),
  });
}

export async function deleteAdminService(id: string) {
  await csrfCookie();
  const token = readCookie("XSRF-TOKEN");
  return request<{ message: string }>("/api/v1/admin/services/" + encodeURIComponent(id), {
    method: "DELETE",
    headers: token ? { "X-XSRF-TOKEN": token } : {},
  });
}

export type AdminSolution = {
  id: string; slug: string; title: string; title_en?: string; english_title: string;
  lead: string; lead_en?: string; description: string; description_en?: string;
  services: string[]; services_en?: string[]; outcomes: string[]; outcomes_en?: string[];
  seo_title?: string; seo_description?: string; page_sections?: PageSection[]; page_sections_en?: PageSection[];
  detail_content?: { fa?: Partial<EnterpriseSolutionContent>; en?: Partial<EnterpriseSolutionContent> };
  icon: string; enabled: boolean; sort_order: number;
};
export async function getAdminSolutions() {
  return request<{data:AdminSolution[]}>("/api/v1/admin/solutions");
}
export async function saveAdminSolution(solution: Partial<AdminSolution> & Pick<AdminSolution,"slug"|"title"|"lead"|"description"|"services"|"outcomes">, id?:string) {
  await csrfCookie(); const token=readCookie("XSRF-TOKEN");
  return request<{message:string;data:AdminSolution}>(id?"/api/v1/admin/solutions/"+encodeURIComponent(id):"/api/v1/admin/solutions",{
    method:id?"PUT":"POST",headers:token?{"X-XSRF-TOKEN":token}:{},body:JSON.stringify(solution)
  });
}
export async function deleteAdminSolution(id:string) {
  await csrfCookie(); const token=readCookie("XSRF-TOKEN");
  return request<{message:string}>("/api/v1/admin/solutions/"+encodeURIComponent(id),{method:"DELETE",headers:token?{"X-XSRF-TOKEN":token}:{}});
}

export type BlogCategory = { id:number; name:string; slug:string; description:string|null; is_active:boolean; sort_order:number; posts_count?:number };
export type BlogTag = { id:number; name:string; slug:string; posts_count?:number };
export type BlogPost = {
  id:number; author_id:number|null; title:string; slug:string; excerpt:string|null; content:string|null;
  title_en:string|null; slug_en:string|null; excerpt_en:string|null; content_en:string|null; cover_alt_en:string|null; seo_title_en:string|null; seo_description_en:string|null;
  cover_image:string|null; cover_alt:string|null; status:"draft"|"published"|"scheduled";
  is_featured:boolean; show_on_home:boolean; seo_title:string|null; seo_description:string|null;
  canonical_url:string|null; focus_keyword:string|null; reading_minutes:number; views_count:number;
  published_at:string|null; created_at:string; updated_at:string;
  author?:{id:number;name:string}|null; categories:BlogCategory[]; tags:BlogTag[];
  category_ids:number[]; tag_ids:number[];
};
export type BlogDraft = Pick<BlogPost,"title"|"slug"|"excerpt"|"content"|"cover_image"|"cover_alt"|"title_en"|"slug_en"|"excerpt_en"|"content_en"|"cover_alt_en"|"seo_title_en"|"seo_description_en"|"status"|"is_featured"|"show_on_home"|"seo_title"|"seo_description"|"canonical_url"|"focus_keyword"|"published_at"> & {category_ids:number[];tag_ids:number[]};
export async function getBlogPosts(params:Record<string,string>={}) {
  const query=new URLSearchParams(params).toString();
  return request<{data:BlogPost[];meta:{current_page:number;last_page:number;total:number}}>(`/api/v1/admin/blog${query?`?${query}`:""}`);
}
export async function getBlogPost(id:string) { return request<{data:BlogPost}>(`/api/v1/admin/blog/${encodeURIComponent(id)}`); }
export async function saveBlogPost(data:BlogDraft,id?:string) {
  await csrfCookie(); const token=readCookie("XSRF-TOKEN");
  return request<{message:string;data:BlogPost}>(id?`/api/v1/admin/blog/${encodeURIComponent(id)}`:"/api/v1/admin/blog",{
    method:id?"PUT":"POST",headers:token?{"X-XSRF-TOKEN":token}:{},body:JSON.stringify(data)
  });
}
export async function deleteBlogPost(id:string) {
  await csrfCookie(); const token=readCookie("XSRF-TOKEN");
  return request<{message:string}>(`/api/v1/admin/blog/${encodeURIComponent(id)}`,{method:"DELETE",headers:token?{"X-XSRF-TOKEN":token}:{}});
}
export async function getBlogCategories() { return request<{data:BlogCategory[]}>("/api/v1/admin/blog-categories"); }
export async function saveBlogCategory(data:Pick<BlogCategory,"name"|"slug"|"description"|"is_active"|"sort_order">,id?:number) {
  await csrfCookie(); const token=readCookie("XSRF-TOKEN");
  return request<{message:string;data:BlogCategory}>(id?`/api/v1/admin/blog-categories/${id}`:"/api/v1/admin/blog-categories",{method:id?"PUT":"POST",headers:token?{"X-XSRF-TOKEN":token}:{},body:JSON.stringify(data)});
}
export async function deleteBlogCategory(id:number) {
  await csrfCookie(); const token=readCookie("XSRF-TOKEN");
  return request<{message:string}>(`/api/v1/admin/blog-categories/${id}`,{method:"DELETE",headers:token?{"X-XSRF-TOKEN":token}:{}});
}
export async function getBlogTags() { return request<{data:BlogTag[]}>("/api/v1/admin/blog-tags"); }
export async function saveBlogTag(data:Pick<BlogTag,"name"|"slug">,id?:number) {
  await csrfCookie(); const token=readCookie("XSRF-TOKEN");
  return request<{message:string;data:BlogTag}>(id?`/api/v1/admin/blog-tags/${id}`:"/api/v1/admin/blog-tags",{method:id?"PUT":"POST",headers:token?{"X-XSRF-TOKEN":token}:{},body:JSON.stringify(data)});
}
export async function deleteBlogTag(id:number) {
  await csrfCookie(); const token=readCookie("XSRF-TOKEN");
  return request<{message:string}>(`/api/v1/admin/blog-tags/${id}`,{method:"DELETE",headers:token?{"X-XSRF-TOKEN":token}:{}});
}
export async function uploadBlogImage(file:File, signal?:AbortSignal) {
  await csrfCookie(); const token=readCookie("XSRF-TOKEN"); const form=new FormData(); form.append("image",file);
  const response=await fetch(API_URL+"/api/v1/admin/blog-upload",{method:"POST",credentials:"include",headers:{Accept:"application/json",...(token?{"X-XSRF-TOKEN":token}:{})},body:form,signal});
  const payload=await response.json().catch(()=>({}));
  if(!response.ok) {
    const validationMessage = payload?.errors ? Object.values(payload.errors as Record<string,string[]>).flat()[0] : null;
    throw new Error(validationMessage || payload?.message || "بارگذاری تصویر انجام نشد.");
  }
  const result = payload as {data:{url:string;path:string}};
  const uploadedUrl = result.data?.url;
  if (uploadedUrl) {
    // Laravel may return an absolute localhost URL based on APP_URL (often missing :8000).
    // Rebuild local storage URLs against the configured API origin so previews and CKEditor use the real backend port.
    if (uploadedUrl.startsWith("/")) {
      result.data.url = API_URL + uploadedUrl;
    } else {
      try {
        const parsed = new URL(uploadedUrl);
        if (parsed.pathname.startsWith("/storage/") && ["localhost", "127.0.0.1"].includes(parsed.hostname)) {
          result.data.url = API_URL + parsed.pathname + parsed.search + parsed.hash;
        }
      } catch {
        throw new Error("آدرس تصویر برگشتی از سرور معتبر نیست.");
      }
    }
  }
  if (!result.data?.url) throw new Error("سرور تصویر را ذخیره کرد اما آدرس آن را برنگرداند.");
  return result;
}

export async function getBlogTrash() { return request<{data:BlogPost[];meta:{total:number}}>("/api/v1/admin/blog/trash"); }
export async function restoreBlogPost(id:string) {
  await csrfCookie(); const token=readCookie("XSRF-TOKEN");
  return request<{message:string}>(`/api/v1/admin/blog/${encodeURIComponent(id)}/restore`,{method:"POST",headers:token?{"X-XSRF-TOKEN":token}:{}});
}


export type AcademyCategory = {id:number;parent_id:number|null;name:string;slug:string;icon:string|null;description:string|null;is_active:boolean;sort_order:number;courses_count?:number;children?:AcademyCategory[]};
export type AcademyInstructor = {id:number;name:string;slug:string;title:string|null;avatar:string|null;bio:string|null;expertise:string[]|null;website:string|null;linkedin:string|null;is_active:boolean;sort_order:number;approval_status:"pending"|"approved"|"rejected";application_notes:string|null;courses_count?:number};
export type AcademyLesson = {id?:number;title:string;description?:string;video_url?:string;duration_seconds?:number;is_preview?:boolean;is_published?:boolean;sort_order?:number};
export type AcademyChapter = {id?:number;title:string;description?:string;sort_order?:number;is_preview?:boolean;lessons:AcademyLesson[]};
export type AcademyCourse = {
 id:number;category_id:number|null;instructor_id:number|null;type:"online"|"video";schedule_details:string|null;starts_at:string|null;ends_at:string|null;capacity:number|null;meeting_url:string|null;title:string;slug:string;subtitle:string|null;excerpt:string|null;description:string|null;
 cover_image:string|null;cover_alt:string|null;level:string|null;duration_minutes:number;lesson_count:number;
 production_status:"recording"|"preregistration"|"completed";access_type:"free"|"premium"|"purchase"|"premium_or_purchase";price:string|number;old_price:string|number|null;currency:string;
 course_status:"draft"|"published"|"scheduled";is_featured:boolean;show_on_academy_home:boolean;show_in_blog:boolean;is_active:boolean;sort_order:number;
 learning_outcomes:string[]|null;requirements:string[]|null;seo:Record<string,string>|null;published_at:string|null;
 category?:AcademyCategory|null;instructor?:AcademyInstructor|null;chapters:AcademyChapter[];
};
export type AcademyCourseDraft = Omit<AcademyCourse,"id"|"lesson_count"|"category"|"instructor"|"created_at"|"updated_at"> & {chapters:AcademyChapter[]};
export type AcademyPageContent = {
 hero:{eyebrow:string;title:string;description:string;image:string;image_alt:string;primary_label:string;primary_href:string;secondary_label:string;secondary_href:string};
 why_academy:{eyebrow:string;title:string;description:string;items:{title:string;description:string}[]};
 learning_formats:{key:string;title:string;description:string;href:string;enabled:boolean}[];
 sections:{categories:boolean;courses:boolean;instructors:boolean;why_academy:boolean;learning_formats:boolean};
 blog:{enabled:boolean;title:string;description:string};
 seo:{title:string;description:string};
};
export async function getAcademyPage(){return request<{data:AcademyPageContent}>("/api/v1/admin/academy/page");}
export async function saveAcademyPage(data:AcademyPageContent){
 await csrfCookie();const token=readCookie("XSRF-TOKEN");
 return request<{message:string;data:AcademyPageContent}>("/api/v1/admin/academy/page",{method:"PUT",headers:token?{"X-XSRF-TOKEN":token}:{},body:JSON.stringify(data)});
}
export async function getAcademyCourses(params:Record<string,string>={}){const query=new URLSearchParams(params).toString();return request<{data:AcademyCourse[];meta:{total:number;current_page:number;last_page:number}}>(`/api/v1/admin/academy/courses${query?`?${query}`:""}`);}
export async function getAcademyCourse(id:string){return request<{data:AcademyCourse}>(`/api/v1/admin/academy/courses/${encodeURIComponent(id)}`);}
export async function saveAcademyCourse(data:Partial<AcademyCourseDraft>,id?:string){
 await csrfCookie();const token=readCookie("XSRF-TOKEN");
 return request<{message:string;data:AcademyCourse}>(id?`/api/v1/admin/academy/courses/${encodeURIComponent(id)}`:"/api/v1/admin/academy/courses",{method:id?"PUT":"POST",headers:token?{"X-XSRF-TOKEN":token}:{},body:JSON.stringify(data)});
}
export async function deleteAcademyCourse(id:string){await csrfCookie();const token=readCookie("XSRF-TOKEN");return request<{message:string}>(`/api/v1/admin/academy/courses/${encodeURIComponent(id)}`,{method:"DELETE",headers:token?{"X-XSRF-TOKEN":token}:{}});}
export async function getAcademyCategories(){return request<{data:AcademyCategory[]}>("/api/v1/admin/academy/categories");}
export async function saveAcademyCategory(data:Partial<AcademyCategory>,id?:number){await csrfCookie();const token=readCookie("XSRF-TOKEN");return request<{message:string;data:AcademyCategory}>(id?`/api/v1/admin/academy/categories/${id}`:"/api/v1/admin/academy/categories",{method:id?"PUT":"POST",headers:token?{"X-XSRF-TOKEN":token}:{},body:JSON.stringify(data)});}
export async function deleteAcademyCategory(id:number){await csrfCookie();const token=readCookie("XSRF-TOKEN");return request<{message:string}>(`/api/v1/admin/academy/categories/${id}`,{method:"DELETE",headers:token?{"X-XSRF-TOKEN":token}:{}});}
export async function getAcademyInstructors(){return request<{data:AcademyInstructor[]}>("/api/v1/admin/academy/instructors");}
export async function saveAcademyInstructor(data:Partial<AcademyInstructor>,id?:number){await csrfCookie();const token=readCookie("XSRF-TOKEN");return request<{message:string;data:AcademyInstructor}>(id?`/api/v1/admin/academy/instructors/${id}`:"/api/v1/admin/academy/instructors",{method:id?"PUT":"POST",headers:token?{"X-XSRF-TOKEN":token}:{},body:JSON.stringify(data)});}
export async function deleteAcademyInstructor(id:number){await csrfCookie();const token=readCookie("XSRF-TOKEN");return request<{message:string}>(`/api/v1/admin/academy/instructors/${id}`,{method:"DELETE",headers:token?{"X-XSRF-TOKEN":token}:{}});}
import { resolveAcademyMediaUrl } from "./academy-media.ts";

export async function uploadAcademyImage(file:File){
 await csrfCookie();const token=readCookie("XSRF-TOKEN");const form=new FormData();form.append("image",file);
 const response=await fetch(API_URL+"/api/v1/admin/academy-upload",{method:"POST",credentials:"include",headers:{Accept:"application/json",...(token?{"X-XSRF-TOKEN":token}:{})},body:form});
 const payload=await response.json().catch(()=>({}));if(!response.ok)throw new Error(payload?.message||"بارگذاری تصویر انجام نشد.");
 if(!payload?.data?.url)throw new Error("سرور نشانی تصویر بارگذاری‌شده را برنگرداند.");
 payload.data.url=resolveAcademyMediaUrl(payload.data.url,API_URL);
 return payload as {data:{url:string;path:string}};
}


export type AcademyMembershipPlan = {id:number;name:string;slug:string;description:string|null;duration_months:1|3|6|12;price:number;benefits:string[]|null;is_active:boolean;is_featured:boolean;sort_order:number};
export async function getAcademyMembershipPlans(){return request<{data:AcademyMembershipPlan[]}>("/api/v1/admin/academy/membership-plans");}
export async function saveAcademyMembershipPlan(data:Partial<AcademyMembershipPlan> & Pick<AcademyMembershipPlan,"name"|"slug"|"duration_months"|"price">,id?:number){
 await csrfCookie();const token=readCookie("XSRF-TOKEN");
 return request<{message:string;data:AcademyMembershipPlan}>(id?"/api/v1/admin/academy/membership-plans/"+id:"/api/v1/admin/academy/membership-plans",{method:id?"PUT":"POST",headers:token?{"X-XSRF-TOKEN":token}:{},body:JSON.stringify(data)});
}
export async function deleteAcademyMembershipPlan(id:number){await csrfCookie();const token=readCookie("XSRF-TOKEN");return request<{message:string}>("/api/v1/admin/academy/membership-plans/"+id,{method:"DELETE",headers:token?{"X-XSRF-TOKEN":token}:{}});}


export type CmsPageBlockType = "hero" | "rich_text" | "text_image" | "image" | "gallery" | "slider" | "feature_grid" | "stats" | "testimonials" | "faq" | "quote" | "cta" | "video" | "audio" | "spacer" | "logo_cloud" | "process" | "team" | "pricing" | "comparison" | "downloads" | "contact";
export type CmsPageItem = { title?: string; body?: string; image?: string; href?: string; label?: string; value?: string; name?: string; role?: string; question?: string; answer?: string; quote?: string };
export type CmsPageBlock = { id: string; type: CmsPageBlockType; enabled: boolean; data: { background_color?: string; text_color?: string; accent_color?: string; padding_top?: string; padding_bottom?: string; border_radius?: string; text_align?: "right"|"center"|"left"; content_width?: "narrow"|"normal"|"wide"|"full"; eyebrow?: string; eyebrow_en?: string; title?: string; title_en?: string; body?: string; body_en?: string; button_label_en?: string; image?: string; image_alt?: string; caption?: string; button_label?: string; button_href?: string; layout?: string; height?: string; video_url?: string; audio_url?: string; media_type?: string; items?: CmsPageItem[] } };
export type CmsPage = { id: number; slug: string; site: "main" | "blog" | "academy"; title: string; title_en?: string | null; excerpt?: string | null; excerpt_en?: string | null; status: "draft" | "published"; blocks: CmsPageBlock[]; seo_title?: string | null; seo_description?: string | null; published_at?: string | null; updated_at?: string };

export async function getAdminPages() {
  return request<{ data: CmsPage[] }>("/api/v1/admin/pages");
}
export async function getAdminPage(slug: string) {
  return request<{ data: CmsPage }>("/api/v1/admin/pages/" + encodeURIComponent(slug));
}
export async function createAdminPage(page: Partial<CmsPage> & Pick<CmsPage, "slug" | "title">) {
  const token = await getCsrfToken();
  return request<{ message: string; data: CmsPage }>("/api/v1/admin/pages", { method: "POST", headers: token ? { "X-XSRF-TOKEN": token } : {}, body: JSON.stringify(page) });
}
export async function updateAdminPage(slug: string, page: Partial<CmsPage>) {
  await csrfCookie(); const token = readCookie("XSRF-TOKEN");
  return request<{ message: string; data: CmsPage }>("/api/v1/admin/pages/" + encodeURIComponent(slug), { method: "PUT", headers: token ? { "X-XSRF-TOKEN": token } : {}, body: JSON.stringify(page) });
}
export async function deleteAdminPage(slug: string) {
  await csrfCookie(); const token = readCookie("XSRF-TOKEN");
  return request<{ message: string }>("/api/v1/admin/pages/" + encodeURIComponent(slug), { method: "DELETE", headers: token ? { "X-XSRF-TOKEN": token } : {} });
}


export async function uploadCmsMedia(
  file: File,
  kind: "image" | "video" | "audio",
  onProgress?: (percent: number) => void,
) {
  const limits = { image: 10 * 1024 * 1024, video: 200 * 1024 * 1024, audio: 50 * 1024 * 1024 };
  if (file.size > limits[kind]) {
    const max = kind === "image" ? "۱۰ مگابایت" : kind === "video" ? "۲۰۰ مگابایت" : "۵۰ مگابایت";
    throw new Error(`حجم فایل بیشتر از حد مجاز است؛ حداکثر حجم ${max} است.`);
  }
  if (!file.size) throw new Error("فایل انتخاب‌شده خالی است.");
  await csrfCookie();
  const token = readCookie("XSRF-TOKEN");
  const form = new FormData();
  form.append("kind", kind);
  form.append("file", file, file.name);

  type UploadResponse = { message?: string; errors?: Record<string, string[]>; data?: { url?: string; path?: string; mime?: string; size?: number; name?: string } };
  const payload = await new Promise<UploadResponse>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", API_URL + "/api/v1/admin/pages/upload-media");
    xhr.withCredentials = true;
    xhr.timeout = 5 * 60 * 1000;
    xhr.setRequestHeader("Accept", "application/json");
    if (token) xhr.setRequestHeader("X-XSRF-TOKEN", token);
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(Math.round((event.loaded / event.total) * 100));
    };
    xhr.onload = () => {
      let body: UploadResponse = {};
      try { body = JSON.parse(xhr.responseText || "{}"); } catch { /* The server may return an HTML/PHP error page. */ }
      if (xhr.status >= 200 && xhr.status < 300) return resolve(body);
      const validationMessage = body?.errors ? Object.values(body.errors as Record<string, string[]>).flat()[0] : null;
      if (xhr.status === 401 || xhr.status === 403) return reject(new Error("نشست مدیریت معتبر نیست یا اجازه بارگذاری فایل را ندارید. یک‌بار خارج و دوباره وارد پنل شوید."));
      if (xhr.status === 419) return reject(new Error("نشست امنیتی منقضی شده است. صفحه را تازه‌سازی و دوباره تلاش کنید."));
      if (xhr.status === 413) return reject(new Error("حجم فایل از محدودیت سرور بیشتر است؛ تنظیمات upload_max_filesize و post_max_size در PHP را بررسی کنید."));
      if (xhr.status === 422) return reject(new Error(validationMessage || body?.message || "نوع یا مشخصات فایل پذیرفته نشد."));
      if (xhr.status >= 500) return reject(new Error(body?.message || "سرور هنگام ذخیره فایل با خطا روبه‌رو شد. گزارش Laravel را بررسی کنید."));
      reject(new Error(body?.message || `بارگذاری فایل ناموفق بود (HTTP ${xhr.status}).`));
    };
    xhr.onerror = () => reject(new Error("ارتباط با سرور برقرار نشد؛ تنظیمات CORS و آدرس NEXT_PUBLIC_API_URL را بررسی کنید."));
    xhr.ontimeout = () => reject(new Error("زمان بارگذاری به پایان رسید. فایل کوچک‌تری انتخاب کنید یا اتصال سرور را بررسی کنید."));
    xhr.onabort = () => reject(new Error("بارگذاری فایل لغو شد."));
    xhr.send(form);
  });

  const result = payload;
  const uploadedUrl = result.data?.url;
  if (!uploadedUrl) throw new Error("سرور پاسخ موفق داد اما آدرس فایل را برنگرداند.");
  if (uploadedUrl.startsWith("/")) result.data!.url = API_URL + uploadedUrl;
  else {
    try {
      const parsed = new URL(uploadedUrl);
      if (parsed.pathname.startsWith("/storage/") && ["localhost", "127.0.0.1"].includes(parsed.hostname)) {
        result.data!.url = API_URL + parsed.pathname + parsed.search + parsed.hash;
      }
    } catch { throw new Error("آدرس فایل برگشتی از سرور معتبر نیست."); }
  }
  return result.data as { url: string; path: string; mime: string; size: number; name: string };
}

export type AcademyLearningPath = {id:number;title:string;slug:string;subtitle:string|null;description:string|null;cover_image:string|null;icon:string|null;course_ids:number[]|string;outcomes:string[]|string;is_active:boolean;sort_order:number;seo_title:string|null;seo_description:string|null};
export type AcademyInstructorApplication = {id:number;first_name:string;last_name:string;email:string;phone:string;city:string|null;linkedin:string|null;expertise:string;teaching_experience:string|null;website:string|null;course_title:string|null;bio:string;additional_notes:string|null;resume_original_name:string;teaching_sample_original_name:string|null;status:"pending"|"reviewing"|"approved"|"rejected";admin_notes:string|null;created_at:string;updated_at:string};
export async function getAcademyLearningPaths(){return request<{data:AcademyLearningPath[]}>("/api/v1/admin/academy/learning-paths");}
export async function saveAcademyLearningPath(data:Partial<AcademyLearningPath>,id?:number){await csrfCookie();const token=readCookie("XSRF-TOKEN");return request<{message:string;data:AcademyLearningPath}>(id? `/api/v1/admin/academy/learning-paths/${id}`:"/api/v1/admin/academy/learning-paths",{method:id?"PUT":"POST",headers:token?{"X-XSRF-TOKEN":token}:{},body:JSON.stringify(data)});}
export async function deleteAcademyLearningPath(id:number){await csrfCookie();const token=readCookie("XSRF-TOKEN");return request<{message:string}>(`/api/v1/admin/academy/learning-paths/${id}`,{method:"DELETE",headers:token?{"X-XSRF-TOKEN":token}:{}});}
export async function getAcademyInstructorApplications(status="all"){const params=new URLSearchParams({per_page:"100"});if(status!=="all")params.set("status",status);return request<{data:AcademyInstructorApplication[];meta:{current_page:number;last_page:number;total:number}}>("/api/v1/admin/academy/instructor-applications?"+params.toString());}
export async function updateAcademyInstructorApplication(id:number,data:{status:AcademyInstructorApplication["status"];admin_notes?:string}){await csrfCookie();const token=readCookie("XSRF-TOKEN");return request<{message:string}>(`/api/v1/admin/academy/instructor-applications/${id}`,{method:"PUT",headers:token?{"X-XSRF-TOKEN":token}:{},body:JSON.stringify(data)});}
export function academyApplicationFileUrl(id:number,kind:"resume"|"sample"){return API_URL+`/api/v1/admin/academy/instructor-applications/${id}/${kind}`;}
