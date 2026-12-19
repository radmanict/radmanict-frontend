import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/site-header";
import PublicFooter from "@/components/public-footer";
import PublicCmsPageContent from "@/components/public-cms-page-content";
import { getPublicLocale } from "@/lib/server-locale";
import type { CmsPage } from "@/lib/admin-api";

export const dynamic = "force-dynamic";
const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");

async function getPage(slug: string): Promise<CmsPage | null> {
  const locale = await getPublicLocale();
  const response = await fetch(API_URL + "/api/v1/pages/" + encodeURIComponent(slug) + "?site=main&locale=" + locale, { cache: "no-store" }).catch(() => null);
  if (!response?.ok) return null;
  const payload = await response.json().catch(() => null);
  return payload?.data || null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) return { title: "صفحه پیدا نشد | Radman ICT", robots: { index: false, follow: false } };
  const english = (await getPublicLocale()) === "en";
  return {
    title: page.seo_title || ((english && page.title_en) || page.title) + " | Radman ICT",
    description: page.seo_description || (english ? page.excerpt_en || page.excerpt : page.excerpt) || undefined,
  };
}

export default async function CmsPublicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [page, locale] = await Promise.all([getPage(slug), getPublicLocale()]);
  if (!page) notFound();
  const english = locale === "en";
  return <>
    <SiteHeader />
    <PublicCmsPageContent title={(english && page.title_en) || page.title} excerpt={(english && page.excerpt_en) || page.excerpt} blocks={page.blocks || []} english={english}/>
    <PublicFooter site="main"/>
  </>;
}
