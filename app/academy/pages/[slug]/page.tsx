import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PublicCmsPageContent from "@/components/public-cms-page-content";
import { getPublicLocale } from "@/lib/server-locale";
import type { CmsPage } from "@/lib/admin-api";

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
const SITE = "academy" as const;

async function getPage(slug: string): Promise<CmsPage | null> {
  const locale = await getPublicLocale();
  const response = await fetch(API_URL + "/api/v1/pages/" + encodeURIComponent(slug) + "?site=" + SITE + "&locale=" + locale, { cache: "no-store" }).catch(() => null);
  if (!response?.ok) return null;
  const payload = await response.json().catch(() => null);
  return payload?.data || null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) return { title: "صفحه پیدا نشد", robots: { index: false, follow: false } };
  const english = (await getPublicLocale()) === "en";
  return {
    title: page.seo_title || ((english && page.title_en) || page.title) + (SITE === "blog" ? " | مجله رادمان" : " | آکادمی رادمان"),
    description: page.seo_description || (english ? page.excerpt_en || page.excerpt : page.excerpt) || undefined,
  };
}

export default async function SectionCmsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [page, locale] = await Promise.all([getPage(slug), getPublicLocale()]);
  if (!page) notFound();
  const english = locale === "en";
  return <PublicCmsPageContent title={(english && page.title_en) || page.title} excerpt={(english && page.excerpt_en) || page.excerpt} blocks={page.blocks || []} english={english} site="academy" />;
}
