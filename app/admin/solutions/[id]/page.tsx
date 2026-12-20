"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { getAdminSolutions, saveAdminSolution } from "@/lib/admin-api";
import type { AdminSolution, PageSection } from "@/lib/admin-api";
import { getEnterpriseSolutionContent, type EnterpriseSolutionContent } from "@/lib/enterprise-solution-content";
import { AdminIcon, EditorField } from "@/components/admin/editor-ui";
import PageBuilder from "@/components/admin/page-builder";
import ItemChipEditor from "@/components/admin/item-chip-editor";
import SolutionDetailContentEditor from "@/components/admin/solution-detail-content-editor";

type BilingualContent = { fa: EnterpriseSolutionContent; en: EnterpriseSolutionContent };
const blank: Omit<AdminSolution, "id" | "sort_order"> = {
  slug: "", title: "", title_en: "", english_title: "", lead: "", lead_en: "",
  description: "", description_en: "", services: [], services_en: [], outcomes: [],
  outcomes_en: [], seo_title: "", seo_description: "", icon: "◈", enabled: true,
  page_sections: [], detail_content: undefined,
};
const field = "w-full rounded-xl border border-white/10 bg-[#091625] px-4 py-3.5 text-sm leading-7 text-slate-100 outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-[#55cfc9]/60 focus:ring-4 focus:ring-[#00a99d]/[.08]";
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <EditorField label={label}>{children}</EditorField>;
}
function makeBase(slug: string, draft?: Partial<AdminSolution>): BilingualContent {
  const fa = getEnterpriseSolutionContent(slug, "fa") || getEnterpriseSolutionContent("public-sector", "fa")!;
  const en = getEnterpriseSolutionContent(slug, "en") || getEnterpriseSolutionContent("public-sector", "en")!;
  return {
    fa: { ...fa, ...(draft?.detail_content?.fa || {}), title: draft?.title || fa.title, lead: draft?.lead || fa.lead, intro: draft?.description || fa.intro },
    en: { ...en, ...(draft?.detail_content?.en || {}), title: draft?.title_en || en.title, lead: draft?.lead_en || en.lead, intro: draft?.description_en || en.intro },
  };
}

export default function SolutionEditorPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const isNew = id === "new";
  const [draft, setDraft] = useState(blank);
  const [detailContent, setDetailContent] = useState<BilingualContent>(() => makeBase("public-sector"));
  const [sections, setSections] = useState<PageSection[]>([]);
  const [sectionsEn, setSectionsEn] = useState<PageSection[]>([]);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("basic");

  useEffect(() => {
    if (isNew) return;
    getAdminSolutions().then(response => {
      const item = response.data.find(value => value.id === id || value.slug === id);
      if (!item) throw new Error("راهکار موردنظر پیدا نشد.");
      setDraft({
        ...blank, ...item,
        title_en: item.title_en || "",
        lead_en: item.lead_en || "",
        description_en: item.description_en || "",
        services_en: item.services_en || [],
        outcomes_en: item.outcomes_en || [],
      });
      setDetailContent(makeBase(item.slug, item));
      setSections(item.page_sections || []);
      setSectionsEn(item.page_sections_en || []);
    }).catch(reason => setError(reason instanceof Error ? reason.message : "خطا در دریافت صفحه"))
      .finally(() => setLoading(false));
  }, [id, isNew]);

  const patch = (key: keyof typeof blank, value: unknown) => {
    setDraft(current => ({ ...current, [key]: value }));
    if (typeof value === "string") {
      if (key === "title") setDetailContent(current => ({ ...current, fa: { ...current.fa, title: value } }));
      if (key === "lead") setDetailContent(current => ({ ...current, fa: { ...current.fa, lead: value } }));
      if (key === "description") setDetailContent(current => ({ ...current, fa: { ...current.fa, intro: value } }));
      if (key === "title_en") setDetailContent(current => ({ ...current, en: { ...current.en, title: value } }));
      if (key === "lead_en") setDetailContent(current => ({ ...current, en: { ...current.en, lead: value } }));
      if (key === "description_en") setDetailContent(current => ({ ...current, en: { ...current.en, intro: value } }));
    }
  };

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = {
        ...draft,
        services: draft.services || [],
        services_en: draft.services_en || [],
        outcomes: draft.outcomes || [],
        outcomes_en: draft.outcomes_en || [],
        detail_content: detailContent,
        page_sections: sections,
        page_sections_en: sectionsEn,
      };
      await saveAdminSolution(payload, isNew ? undefined : id);
      router.push("/admin/solutions");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "ذخیره انجام نشد.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="p-16 text-center text-sm text-slate-400">در حال بارگذاری محتوای صفحه…</div>;

  return <div dir="rtl" className="mx-auto max-w-7xl space-y-6">
    <header className="rounded-2xl border border-white/[.08] bg-gradient-to-br from-[#142438] to-[#0E1A29] p-6 shadow-[0_18px_55px_rgba(0,0,0,.18)]">
      <Link href="/admin/solutions" className="inline-flex items-center gap-2 text-xs font-semibold text-[#8ce8df] transition hover:text-white"><AdminIcon name="arrow-right" /> بازگشت به فهرست راهکارها</Link>
      <h1 className="mt-3 text-2xl font-black tracking-tight text-white">{isNew ? "ایجاد راهکار جدید" : "ویرایش راهکار سازمانی"}</h1>
      <p className="mt-1 text-xs leading-6 text-slate-400">اطلاعات پایه، محتوای کامل فارسی و انگلیسی، بخش‌های سفارشی و تنظیمات انتشار را مدیریت کنید.</p>
    </header>

    {error && <p role="alert" className="rounded-xl border border-rose-400/20 bg-rose-400/[.08] p-4 text-sm text-rose-200">{error}</p>}

    <nav className="sticky top-2 z-30 grid grid-cols-1 gap-2 rounded-2xl border border-white/[.10] bg-[#101D2D]/95 p-2 shadow-xl shadow-black/20 backdrop-blur-xl sm:grid-cols-3">
      {[{ id: "basic", title: "۱. اطلاعات اصلی" }, { id: "content", title: "۲. محتوای کامل صفحه" }, { id: "seo", title: "۳. SEO و انتشار" }].map(item =>
        <button type="button" key={item.id} onClick={() => setTab(item.id)} className={tab === item.id
          ? "inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-[#70ddd5] to-[#00a99d] px-4 py-3 text-xs font-extrabold text-[#071b25] shadow-lg shadow-[#00a99d]/10"
          : "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-slate-400 transition hover:bg-white/[.05] hover:text-white"}>
          <AdminIcon name={item.id === "basic" ? "file" : item.id === "content" ? "layers" : "settings"} className="h-4 w-4" /><span>{item.title}</span>
        </button>
      )}
    </nav>

    <form onSubmit={submit} className="space-y-6">
      {tab === "basic" && <section className="grid gap-5 rounded-2xl border border-white/[.08] bg-[#101D2D] p-6 shadow-xl shadow-black/10 sm:grid-cols-2">
        <div className="sm:col-span-2"><h2 className="font-bold text-white">شناسه و مشخصات اصلی</h2><p className="mt-1 text-xs text-slate-500">این اطلاعات هویت صفحه و مسیر دسترسی آن را تعیین می‌کند.</p></div>
        <Field label="شناسه صفحه (Slug)"><input required pattern="[A-Za-z0-9-]+" dir="ltr" className={field} value={draft.slug} onChange={event => patch("slug", event.target.value.toLowerCase())} /></Field>
        <Field label="عنوان کد انگلیسی در سربرگ"><input dir="ltr" className={field} value={draft.english_title || ""} onChange={event => patch("english_title", event.target.value)} placeholder="PUBLIC SECTOR" /></Field>
        <Field label="آیکون"><input className={field} value={draft.icon || ""} onChange={event => patch("icon", event.target.value)} /></Field>
        <Field label="عنوان فارسی"><input required className={field} value={draft.title} onChange={event => patch("title", event.target.value)} /></Field>
        <Field label="عنوان انگلیسی"><input dir="ltr" className={field} value={draft.title_en || ""} onChange={event => patch("title_en", event.target.value)} /></Field>
        <Field label="تیتر اصلی فارسی"><textarea required rows={3} className={field} value={draft.lead} onChange={event => patch("lead", event.target.value)} /></Field>
        <Field label="تیتر اصلی انگلیسی"><textarea dir="ltr" rows={3} className={field} value={draft.lead_en || ""} onChange={event => patch("lead_en", event.target.value)} /></Field>
        <Field label="معرفی فارسی"><textarea required rows={4} className={field} value={draft.description} onChange={event => patch("description", event.target.value)} /></Field>
        <Field label="معرفی انگلیسی"><textarea dir="ltr" rows={4} className={field} value={draft.description_en || ""} onChange={event => patch("description_en", event.target.value)} /></Field>
      </section>}

      {tab === "content" && <section className="space-y-6 rounded-2xl border border-white/[.08] bg-[#101D2D] p-5 shadow-xl shadow-black/10 sm:p-6">
        <div><h2 className="font-bold text-white">محتوای کامل صفحه راهکار</h2><p className="mt-1 text-xs leading-6 text-slate-400">تمام اجزای صفحه اصلی در دو زبان قابل ویرایش‌اند؛ ترتیب و تعداد کارت‌ها و موارد هر بخش نیز قابل تغییر است.</p></div>
        <SolutionDetailContentEditor value={detailContent} onChange={next => {
          setDetailContent(next);
          setDraft(current => ({
            ...current,
            title: next.fa.title, lead: next.fa.lead, description: next.fa.intro,
            title_en: next.en.title, lead_en: next.en.lead, description_en: next.en.intro,
          }));
        }} />
        <details className="group border-t border-white/[.08] pt-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl border border-white/[.07] bg-[#0b1827] px-4 py-4 [&::-webkit-details-marker]:hidden"><span className="text-sm font-bold text-white">خدمات و دستاوردهای خلاصه</span><span className="text-base text-slate-500 transition group-open:rotate-180">⌄</span></summary>
          <div className="mt-4 grid gap-4 rounded-xl border border-white/[.07] bg-[#0b1827] p-4 sm:grid-cols-2">
            <ItemChipEditor label="خدمات فارسی" value={draft.services || []} onChange={value => patch("services", value)} />
            <ItemChipEditor label="Services (English)" value={draft.services_en || []} onChange={value => patch("services_en", value)} />
            <ItemChipEditor label="دستاوردهای فارسی" value={draft.outcomes || []} onChange={value => patch("outcomes", value)} />
            <ItemChipEditor label="Outcomes (English)" value={draft.outcomes_en || []} onChange={value => patch("outcomes_en", value)} />
          </div>
        </details>
        <div className="space-y-3 border-t border-white/[.08] pt-5">
          <details className="group rounded-xl border border-white/[.07] bg-[#0b1827]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 [&::-webkit-details-marker]:hidden"><span className="text-sm font-bold text-white">بخش‌های سفارشی فارسی</span><span className="text-base text-slate-500 transition group-open:rotate-180">⌄</span></summary>
            <div className="border-t border-white/[.07] p-4"><PageBuilder value={sections} onChange={setSections} /></div>
          </details>
          <details className="group rounded-xl border border-white/[.07] bg-[#0b1827]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 [&::-webkit-details-marker]:hidden"><span className="text-sm font-bold text-white">Custom sections (English)</span><span className="text-base text-slate-500 transition group-open:rotate-180">⌄</span></summary>
            <div className="border-t border-white/[.07] p-4"><PageBuilder value={sectionsEn} onChange={setSectionsEn} /></div>
          </details>
        </div>
      </section>}

      {tab === "seo" && <section className="space-y-6 rounded-2xl border border-white/[.08] bg-[#101D2D] p-6 shadow-xl shadow-black/10">
        <div><h2 className="font-bold text-white">بهینه‌سازی موتور جست‌وجو و انتشار</h2><p className="mt-1 text-xs leading-6 text-slate-400">عنوان و توضیحات اختصاصی نتایج جست‌وجو را تعریف کنید.</p></div>
        <Field label="عنوان SEO (حداکثر ۱۶۰ نویسه)"><input maxLength={160} className={field} value={draft.seo_title || ""} onChange={event => patch("seo_title", event.target.value)} /></Field>
        <Field label="توضیحات SEO (حداکثر ۳۲۰ نویسه)"><textarea maxLength={320} rows={3} className={field} value={draft.seo_description || ""} onChange={event => patch("seo_description", event.target.value)} /></Field>
        <label className="flex items-center gap-3 text-sm text-slate-200"><input type="checkbox" checked={Boolean(draft.enabled)} onChange={event => patch("enabled", event.target.checked)} className="h-4 w-4 accent-cyan-500" /> انتشار و نمایش در وب‌سایت</label>
      </section>}

      <footer className="sticky bottom-3 z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#55cfc9]/20 bg-[#101D2D]/95 p-4 shadow-[0_-12px_40px_rgba(0,0,0,.24)] backdrop-blur-xl">
        <button type="button" onClick={() => router.push("/admin/solutions")} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[.03] px-5 py-3 text-xs font-semibold text-slate-300 transition hover:bg-white/[.07]"><AdminIcon name="x" /><span>انصراف</span></button>
        <div className="flex gap-2">
          {tab !== "basic" && <button type="button" onClick={() => setTab(tab === "seo" ? "content" : "basic")} className="rounded-lg border border-white/10 px-5 py-3 text-xs text-slate-300"><AdminIcon name="arrow-right" /><span>مرحله قبل</span></button>}
          {tab !== "seo"
            ? <button type="button" onClick={() => setTab(tab === "basic" ? "content" : "seo")} className="rounded-xl bg-gradient-to-l from-[#70ddd5] to-[#00a99d] px-5 py-3 text-xs font-extrabold text-[#071b25] shadow-lg shadow-[#00a99d]/10 transition hover:-translate-y-0.5"><span>مرحله بعد</span><AdminIcon name="arrow-left" /></button>
            : <button disabled={saving} className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-emerald-400 to-emerald-600 px-6 py-3 text-xs font-extrabold text-[#04130D] shadow-lg shadow-emerald-900/20 transition hover:-translate-y-0.5 disabled:opacity-50"><AdminIcon name="save" />{saving ? "در حال ذخیره…" : "ذخیره و ثبت صفحه"}</button>}
        </div>
      </footer>
    </form>
  </div>;
}
