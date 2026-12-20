import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPublicLocale } from "@/lib/server-locale";
import { getEnterpriseSolutionContent, getEnterpriseSolutionMeta, type EnterpriseSolutionContent } from "@/lib/enterprise-solution-content";
import EnterpriseSolutionDetail from "@/components/enterprise-solution-detail";

export const instant = false;

export function generateStaticParams() {
  return ["public-sector", "enterprise", "education-health", "infrastructure-projects"].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await getPublicLocale();
  const fallback = getEnterpriseSolutionMeta(slug, locale);
  if (!fallback) return { title: "صفحه پیدا نشد | توسعه فناوری رادمان", robots: { index: false, follow: false } };

  const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  const payload = await fetch(apiUrl + "/api/v1/solutions?locale=" + locale, { cache: "no-store" })
    .then((response) => response.ok ? response.json() : null)
    .catch(() => null);
  const live = Array.isArray(payload?.data) ? payload.data.find((entry: { slug: string }) => entry.slug === slug) : null;

  if (Array.isArray(payload?.data) && !live) return { title: "صفحه پیدا نشد | توسعه فناوری رادمان", robots: { index: false, follow: false } };

  return {
    title: live?.seo_title || fallback.title + " | Radman Technology Development",
    description: live?.seo_description || (locale === "en" ? live?.description_en : live?.description) || fallback.intro,
    alternates: { canonical: (locale === "en" ? "/en" : "/fa") + "/solutions/" + slug },
    openGraph: { title: live?.seo_title || fallback.title, description: live?.seo_description || (locale === "en" ? live?.description_en : live?.description) || fallback.intro, type: "website" }
  };
}

async function SolutionDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await getPublicLocale();
  const base = getEnterpriseSolutionContent(slug, locale);
  if (!base) notFound();

  const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  const payload = await fetch(apiUrl + "/api/v1/solutions?locale=" + locale, { cache: "no-store" })
    .then((response) => response.ok ? response.json() : null)
    .catch(() => null);
  const live = Array.isArray(payload?.data) ? payload.data.find((entry: { slug: string }) => entry.slug === slug) : null;

  if (Array.isArray(payload?.data) && !live) notFound();

  const localizedDetail = live?.detail_content?.[locale] as Partial<EnterpriseSolutionContent> | undefined;
  const content: EnterpriseSolutionContent = live ? {
    ...base,
    ...localizedDetail,
    number: String(live.sort_order || base.number).padStart(2, "0"),
    code: live.english_title || localizedDetail?.code || base.code,
    title: localizedDetail?.title || (locale === "en" ? live.title_en : live.title) || base.title,
    lead: localizedDetail?.lead || (locale === "en" ? live.lead_en : live.lead) || base.lead,
    intro: localizedDetail?.intro || (locale === "en" ? live.description_en : live.description) || base.intro,
  } : base;

  return <EnterpriseSolutionDetail content={content} locale={locale} customSections={locale === "en" ? (live?.page_sections_en || []) : (live?.page_sections || [])} />;
}

export default function SolutionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={
      <main dir="rtl" className="min-h-screen bg-[#071321] text-slate-100">
        <div className="mx-auto max-w-[1380px] animate-pulse px-5 py-28 sm:px-8">
          <div className="h-3 w-48 rounded bg-white/10" />
          <div className="mt-8 h-14 max-w-3xl rounded-xl bg-white/[.06]" />
          <div className="mt-6 h-5 max-w-2xl rounded bg-white/[.05]" />
          <div className="mt-16 grid gap-5 lg:grid-cols-2"><div className="h-72 rounded-3xl bg-white/[.04]" /><div className="h-72 rounded-3xl bg-white/[.04]" /></div>
        </div>
      </main>
    }>
      <SolutionDetailContent params={params} />
    </Suspense>
  );
}
