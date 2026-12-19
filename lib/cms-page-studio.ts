import type { CmsPage, CmsPageBlock, CmsPageBlockType } from "./admin-api";

export function normalizeCmsSlug(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}

export function createCmsBlock(type: CmsPageBlockType, title: string, id = `block-${Math.random().toString(36).slice(2, 10)}`): CmsPageBlock {
  const data: CmsPageBlock["data"] = { title, body: "", items: [] };
  if (type === "spacer") data.height = "64";
  return { id, type, enabled: true, data };
}

export function moveCmsBlock<T>(blocks: T[], from: number, to: number): T[] {
  if (from < 0 || from >= blocks.length || to < 0 || to >= blocks.length || from === to) return blocks;
  const next = [...blocks];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function validateCmsPageForPreview(page: Partial<CmsPage>): string | null {
  if (!page.title?.trim()) return "عنوان فارسی صفحه را وارد کنید.";
  if (!page.slug?.trim()) return "شناسه URL صفحه را وارد کنید.";
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(page.slug)) return "شناسه URL فقط باید شامل حروف انگلیسی کوچک، عدد و خط تیره باشد.";
  return null;
}

export function cmsPreviewPath(site: CmsPage["site"] | undefined, slug: string, locale?: string): string {
  const prefix = locale && /^[a-z]{2}(?:-[A-Z]{2})?$/.test(locale) ? `/${locale}` : "";
  const base = site === "blog" ? "/blog/preview/" : site === "academy" ? "/academy/preview/" : "/preview/";
  return prefix + base + encodeURIComponent(slug);
}
