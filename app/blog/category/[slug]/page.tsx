import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicArticles, getPublicCategories, ArticleCard } from "../../page";\nimport { getPublicLocale } from "@/lib/server-locale";

export const instant = false;

export default async function BlogCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;\n  const english = (await getPublicLocale()) === "en";
  const [articles, categories] = await Promise.all([getPublicArticles(), getPublicCategories()]);
  const category = categories.find(item => item.slug === slug);
  if (!category) notFound();

  const categoryArticles = articles.filter(article => article.category === slug);
  return (
    <main lang={english?"en":"fa"} dir={english?"ltr":"rtl"} className="journal-main">
      <section className="journal-content-section journal-discovery-section min-h-screen">
        <div className="journal-container">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <Link href="/blog" className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-[#286b9f] transition hover:text-[#17466f]">{english?"← Back to journal":"← بازگشت به مجله"}</Link>
              <span className="mb-2 block text-[10px] font-bold tracking-[.2em] text-[#278e9b]" dir="ltr">RADMAN JOURNAL / TOPICS</span>
              <h1 className="text-3xl font-black leading-relaxed text-[#142f41] md:text-4xl">{category.label}</h1>
              <p className="mt-2 text-sm leading-8 text-[#71818a]">{category.description}</p>
            </div>
            <span className="rounded-full border border-[#286b9f]/15 bg-white/70 px-4 py-2 text-xs font-bold text-[#315f91]">{categoryArticles.length} {english?"articles":"مقاله"}</span>
          </div>
          {categoryArticles.length ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {categoryArticles.map(article => <ArticleCard key={article.slug} article={article} />)}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#286b9f]/10 bg-white/70 px-6 py-16 text-center">
              <p className="text-base font-bold text-[#142f41]">{english?"No articles have been published in this topic yet.":"هنوز مقاله‌ای در این دسته منتشر نشده است."}</p>
              <Link href="/blog" className="mt-5 inline-flex text-sm font-bold text-[#286b9f]">{english?"View the latest journal articles →":"مشاهده جدیدترین مقالات مجله ←"}</Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
