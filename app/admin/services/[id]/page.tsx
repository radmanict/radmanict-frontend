"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { getAdminServices, saveAdminService } from "@/lib/admin-api";
import { AdminIcon, EditorField } from "@/components/admin/editor-ui";
import PageBuilder, { type PageSection } from "@/components/admin/page-builder";
import ItemChipEditor from "@/components/admin/item-chip-editor";
import RichTextEditor from "@/components/admin/rich-text-editor";
import ServiceDetailEditor from "@/components/admin/service-detail-editor";
import { servicePageDefaults, type ServiceDetail } from "@/lib/service-page-content";

const blank = { slug: "", title: "", english_title: "", description: "", lead: "", content: "", features: [] as string[], outcomes: [] as string[], seo_title: "", seo_description: "", icon: "✧", enabled: true };
const field = "w-full rounded-xl border border-white/10 bg-[#091625] px-3.5 py-3 text-sm leading-7 text-slate-100 outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-[#55cfc9]/60 focus:ring-4 focus:ring-[#00a99d]/[.08]";
type Tab = "basic" | "detail" | "content" | "seo";
function Field({ label, children }: { label: string; children: React.ReactNode }) { return <EditorField label={label}>{children}</EditorField>; }
function mergeEditorContent<T>(defaults: T, overrides: unknown): T {
  if (Array.isArray(defaults)) {
    if (!Array.isArray(overrides) || overrides.length === 0) return defaults;
    return overrides.map((item, index) => mergeEditorContent(defaults[index] ?? item, item)) as T;
  }
  const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
  if (isRecord(defaults) || isRecord(overrides)) {
    const base = isRecord(defaults) ? defaults : {};
    const incoming = isRecord(overrides) ? overrides : {};
    const merged: Record<string, unknown> = { ...base };
    for (const key of Object.keys(incoming)) merged[key] = key in base ? mergeEditorContent(base[key], incoming[key]) : incoming[key];
    return merged as T;
  }
  if (typeof defaults === "string") return (typeof overrides === "string" && overrides.trim() ? overrides : defaults) as T;
  return (overrides ?? defaults) as T;
}
function PreviewCard({ title, body }: { title: string; body: string }) {
  return <article className="rounded-2xl border border-white/10 bg-white/[.035] p-4"><span className="mb-3 block h-1 w-10 rounded-full bg-gradient-to-r from-[#00a99d] to-[#70ddd5]" /><h4 className="text-sm font-extrabold text-white">{title}</h4><p className="mt-2 text-xs leading-7 text-slate-400">{body}</p></article>;
}
function LiveCanvas({ draft, detail, onTitle, onLead, onEdit }: { draft: typeof blank; detail: Partial<ServiceDetail>; onTitle: (v: string) => void; onLead: (v: string) => void; onEdit: (tab: Tab) => void }) {
  const capabilities = Array.isArray(detail.capabilities) ? detail.capabilities : [];
  const process = Array.isArray(detail.process) ? detail.process : [];
  const deliverables = Array.isArray(detail.deliverables) ? detail.deliverables : [];
  const faqs = Array.isArray(detail.faqs) ? detail.faqs : [];
  const title = detail.heroTitle || draft.lead || draft.title || "عنوان صفحه خدمات";
  const lead = detail.heroLead || draft.description || "توضیح معرفی خدمت در این قسمت نمایش داده می‌شود.";
  return <div className="min-w-0 overflow-hidden rounded-[26px] border border-white/10 bg-[#081421] shadow-[0_24px_80px_rgba(0,0,0,.28)]">
    <div className="flex items-center justify-between border-b border-white/[.08] bg-[#0d1b2b] px-4 py-3"><div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-rose-400"/><span className="h-2 w-2 rounded-full bg-amber-300"/><span className="h-2 w-2 rounded-full bg-emerald-400"/></div><span className="text-[10px] font-semibold tracking-wide text-slate-500">LIVE PAGE PREVIEW · RADMAN</span><span className="rounded-lg border border-white/10 px-2 py-1 text-[9px] text-slate-400">DESKTOP</span></div>
    <div className="space-y-5 p-4 sm:p-6 lg:p-8">
      <section className="relative overflow-hidden rounded-[24px] border border-[#55cfc9]/15 bg-[radial-gradient(circle_at_85%_12%,rgba(0,169,157,.22),transparent_34%),linear-gradient(125deg,#142438,#0b1725_68%,#102a36)] p-6 sm:p-9">
        <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full border border-cyan-300/10"/><div className="pointer-events-none absolute -left-7 -top-10 h-40 w-40 rounded-full border border-cyan-300/10"/>
        <div className="relative max-w-3xl">
          <div className="mb-5 flex flex-wrap items-center gap-3"><span className="rounded-full border border-[#70ddd5]/25 bg-[#00a99d]/10 px-3 py-1.5 text-[9px] font-bold tracking-[.16em] text-[#8ce8df]">{detail.eyebrow || draft.english_title || "RADMAN SERVICES"}</span><button type="button" onClick={() => onEdit("detail")} className="text-[10px] text-cyan-200 hover:text-white">ویرایش معرفی و نشانگر ↗</button></div>
          <label className="block text-[10px] font-semibold text-slate-500">عنوان نمایشی صفحه · ویرایش مستقیم</label>
          <input value={String(detail.heroTitle || draft.lead || draft.title)} onChange={e => onTitle(e.target.value)} className="mt-2 w-full border-b border-dashed border-white/20 bg-transparent pb-3 text-right text-xl font-black leading-[1.8] text-white outline-none transition focus:border-[#70ddd5] sm:text-3xl" />
          <label className="mt-5 block text-[10px] font-semibold text-slate-500">متن معرفی · ویرایش مستقیم</label>
          <textarea rows={3} value={String(detail.heroLead || draft.description)} onChange={e => onLead(e.target.value)} className="mt-2 w-full resize-y rounded-xl border border-white/[.08] bg-black/10 p-3 text-right text-xs leading-8 text-slate-300 outline-none transition focus:border-[#70ddd5]/50"/>
          <div className="mt-5 flex flex-wrap gap-2">{(detail.proof || []).slice(0,3).map((x,i)=><span key={i} className="rounded-full border border-white/10 bg-white/[.04] px-3 py-2 text-[10px] text-slate-300">{x}</span>)}</div>
        </div>
      </section>
      <section className="rounded-2xl border border-white/[.08] bg-[#0d1b2a] p-5"><div className="mb-4 flex items-center justify-between gap-3"><div><p className="text-[9px] font-bold tracking-[.16em] text-[#70ddd5]">CHALLENGE & SOLUTION</p><h3 className="mt-1 text-base font-black text-white">{detail.challengeTitle || "چالش و راهکار"}</h3></div><button type="button" onClick={() => onEdit("detail")} className="text-[10px] text-cyan-200">ویرایش این بخش ↗</button></div><div className="grid gap-3 sm:grid-cols-2"><PreviewCard title={String(detail.challengeTitle || "چالش مخاطب")} body={String(detail.challenge || "شرح مسئله و نیاز مخاطب در این قسمت نمایش داده می‌شود.")}/><PreviewCard title={String(detail.solutionTitle || "راهکار رادمان")} body={String(detail.solution || "توضیح راهکار تخصصی در این قسمت نمایش داده می‌شود.")}/></div></section>
      <section className="rounded-2xl border border-white/[.08] bg-[#0d1b2a] p-5"><div className="mb-4 flex items-center justify-between"><div><p className="text-[9px] font-bold tracking-[.16em] text-[#70ddd5]">CAPABILITIES</p><h3 className="mt-1 text-base font-black text-white">توانمندی‌ها و خدمات تخصصی</h3></div><button type="button" onClick={() => onEdit("detail")} className="text-[10px] text-cyan-200">ویرایش کارت‌ها ↗</button></div><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{capabilities.slice(0,6).map((item,i)=><PreviewCard key={i} title={item.title || "عنوان قابلیت"} body={item.body || ""}/>)}</div></section>
      <section className="rounded-2xl border border-white/[.08] bg-[#0d1b2a] p-5"><div className="mb-4 flex items-center justify-between"><div><p className="text-[9px] font-bold tracking-[.16em] text-[#70ddd5]">DELIVERY PROCESS</p><h3 className="mt-1 text-base font-black text-white">مراحل اجرا و تحویل</h3></div><button type="button" onClick={() => onEdit("detail")} className="text-[10px] text-cyan-200">ویرایش مراحل ↗</button></div><div className="grid gap-3 sm:grid-cols-2">{process.slice(0,4).map((item,i)=><div key={i} className="flex gap-3 rounded-xl border border-white/[.08] p-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#00a99d]/15 text-xs font-black text-[#8ce8df]">{String(i+1).padStart(2,"0")}</span><div><h4 className="text-xs font-bold text-white">{item.title}</h4><p className="mt-1 text-[10px] leading-6 text-slate-400">{item.body}</p></div></div>)}</div></section>
      <section className="rounded-2xl border border-white/[.08] bg-[#0d1b2a] p-5"><div className="mb-4 flex items-center justify-between"><div><p className="text-[9px] font-bold tracking-[.16em] text-[#70ddd5]">PROJECT DELIVERABLES</p><h3 className="mt-1 text-base font-black text-white">خروجی‌های قابل تحویل</h3></div><button type="button" onClick={() => onEdit("detail")} className="text-[10px] text-cyan-200">ویرایش خروجی‌ها ↗</button></div><div className="grid gap-2 sm:grid-cols-2">{deliverables.slice(0,8).map((item,i)=><div key={i} className="flex items-center gap-2 rounded-xl border border-white/[.07] bg-white/[.025] p-3 text-xs text-slate-300"><span className="text-[#70ddd5]">✓</span>{item}</div>)}</div></section>
      {faqs.length>0&&<section className="rounded-2xl border border-white/[.08] bg-[#0d1b2a] p-5"><div className="mb-4 flex items-center justify-between"><h3 className="text-base font-black text-white">پرسش‌های متداول</h3><button type="button" onClick={() => onEdit("detail")} className="text-[10px] text-cyan-200">ویرایش ↗</button></div>{faqs.slice(0,3).map((item,i)=><div key={i} className="border-t border-white/[.08] py-3"><h4 className="text-xs font-bold text-white">{item.q}</h4><p className="mt-1 text-[10px] leading-6 text-slate-400">{item.a}</p></div>)}</section>}
      <div className="rounded-2xl border border-[#00a99d]/20 bg-gradient-to-l from-[#00a99d]/15 to-[#4055df]/10 p-5 text-center"><p className="text-sm font-black text-white">برای طراحی راهکار متناسب با نیاز سازمان آماده‌ایم</p><p className="mt-2 text-[10px] text-slate-400">پیش‌نمایش زنده بر اساس محتوای فعلی ویرایشگر</p></div>
    </div>
  </div>;
}
export default function ServiceEditorPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const isNew = id === "new";
  const [draft, setDraft] = useState(blank);
  const [sections, setSections] = useState<PageSection[]>([]);
  const [detailContent, setDetailContent] = useState<Partial<ServiceDetail>>({});
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("basic");
  useEffect(() => {
    if (isNew) { setLoading(false); return; }
    getAdminServices().then(response => {
      const item = response.data.find(value => value.id === id || value.slug === id);
      if (!item) throw new Error("حوزه تخصصی موردنظر پیدا نشد.");
      setDraft({ ...blank, ...item, features: item.features || [], outcomes: item.outcomes || [] });
      setSections(item.page_sections || []);
      setDetailContent(mergeEditorContent(servicePageDefaults[item.slug] || {}, item.detail_content || {}) as Partial<ServiceDetail>);
    }).catch(reason => setError(reason instanceof Error ? reason.message : "خطا در دریافت صفحه"))
      .finally(() => setLoading(false));
  }, [id, isNew]);
  const patch = (key: keyof typeof blank, value: unknown) => setDraft(current => ({ ...current, [key]: value }));
  const previewTitle = useMemo(() => String(detailContent.heroTitle || draft.lead || draft.title), [detailContent.heroTitle, draft.lead, draft.title]);
  function patchPreviewTitle(value: string) {
    setDetailContent(current => ({ ...current, heroTitle: value }));
    setDraft(current => ({ ...current, lead: value }));
  }
  function patchPreviewLead(value: string) {
    setDetailContent(current => ({ ...current, heroLead: value }));
    setDraft(current => ({ ...current, description: value }));
  }
  async function submit(event: React.FormEvent) {
    event.preventDefault(); setSaving(true); setError("");
    try {
      await saveAdminService({ ...draft, page_sections: sections, detail_content: detailContent as Record<string, unknown> }, isNew ? undefined : id);
      router.push("/admin/services");
    } catch (reason) { setError(reason instanceof Error ? reason.message : "ذخیره انجام نشد."); }
    finally { setSaving(false); }
  }
  if (loading) return <div className="p-16 text-center text-sm text-slate-400">در حال بارگذاری محتوای صفحه…</div>;
  const tabs: { id: Tab; title: string; hint: string; icon: string }[] = [
    { id: "basic", title: "اطلاعات پایه", hint: "شناسه و مشخصات صفحه", icon: "file" },
    { id: "detail", title: "محتوای تخصصی", hint: "تمام سکشن‌های اصلی", icon: "layers" },
    { id: "content", title: "بخش‌های تکمیلی", hint: "متن و بلوک‌های سفارشی", icon: "layout" },
    { id: "seo", title: "SEO و انتشار", hint: "تنظیمات جست‌وجو", icon: "settings" },
  ];
  return <div dir="rtl" className="mx-auto max-w-[1800px] space-y-4">
    <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[.08] bg-gradient-to-l from-[#142438] to-[#0E1A29] px-5 py-4 shadow-xl">
      <div><div className="flex flex-wrap items-center gap-3"><Link href="/admin/services" className="text-[11px] font-bold text-[#8ce8df] hover:text-white">← بازگشت به خدمات</Link><span className="text-slate-700">/</span><span className="text-[10px] text-slate-500">VISUAL SERVICE EDITOR</span></div><h1 className="mt-2 text-lg font-black text-white">{isNew ? "ایجاد حوزه تخصصی" : "ویرایش بصری صفحه خدمات"}</h1></div>
      <div className="flex items-center gap-2"><Link href={"/services/" + draft.slug} target="_blank" className="rounded-xl border border-white/10 px-3 py-2 text-[10px] font-bold text-slate-300 hover:bg-white/[.05]">مشاهده صفحه عمومی ↗</Link><span className="rounded-xl border border-[#55cfc9]/20 bg-[#00a99d]/10 px-3 py-2 text-[10px] font-bold text-[#8ce8df]">پیش‌نمایش زنده</span></div>
    </header>
    {error && <p role="alert" className="rounded-xl border border-rose-400/20 bg-rose-400/[.08] p-3 text-xs text-rose-200">{error}</p>}
    <form onSubmit={submit} className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
      <main className="min-w-0 xl:sticky xl:top-4 xl:max-h-[calc(100vh-7rem)] xl:overflow-y-auto xl:pr-1"><LiveCanvas draft={draft} detail={detailContent} onTitle={patchPreviewTitle} onLead={patchPreviewLead} onEdit={setTab}/></main>
      <aside className="min-w-0 space-y-3">
        <div className="sticky top-3 z-20 rounded-2xl border border-white/[.10] bg-[#101D2D]/95 p-2 shadow-xl backdrop-blur-xl"><div className="mb-2 flex items-center justify-between px-2 pt-1"><span className="text-xs font-extrabold text-white">تنظیمات صفحه</span><span className="text-[9px] text-slate-500">EDITOR PANEL</span></div>{tabs.map(item=><button type="button" key={item.id} onClick={() => setTab(item.id)} className={tab === item.id ? "mb-1 flex w-full items-center gap-3 rounded-xl bg-gradient-to-l from-[#70ddd5] to-[#00a99d] px-3 py-3 text-right text-[#071b25]" : "mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-right text-slate-400 transition hover:bg-white/[.05] hover:text-white"}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-black/10"><AdminIcon name={item.icon} className="h-4 w-4"/></span><span className="min-w-0 flex-1"><span className="block text-xs font-extrabold">{item.title}</span><span className="mt-0.5 block text-[9px] opacity-70">{item.hint}</span></span><AdminIcon name="chevron-left" className="h-3.5 w-3.5"/></button>)}</div>
        {tab === "basic" && <section className="space-y-4 rounded-2xl border border-white/[.08] bg-[#101D2D] p-4"><div><h2 className="text-sm font-black text-white">مشخصات و هویت صفحه</h2><p className="mt-1 text-[10px] leading-6 text-slate-500">اطلاعات اصلی را از همین پنل تغییر دهید؛ پیش‌نمایش بلافاصله به‌روز می‌شود.</p></div><Field label="عنوان فارسی"><input required maxLength={120} className={field} value={draft.title} onChange={e => patch("title", e.target.value)}/></Field><Field label="عنوان انگلیسی"><input dir="ltr" className={field} value={draft.english_title} onChange={e => patch("english_title", e.target.value)}/></Field><Field label="شناسه صفحه (Slug)"><input required pattern="[A-Za-z0-9-]+" dir="ltr" className={field} value={draft.slug} onChange={e => patch("slug", e.target.value.toLowerCase())}/></Field><Field label="آیکون"><input className={field} value={draft.icon} onChange={e => patch("icon", e.target.value)}/></Field><Field label="توضیحات کوتاه فهرست"><textarea rows={3} className={field} value={draft.description} onChange={e => patch("description", e.target.value)}/></Field></section>}
        {tab === "detail" && <section className="rounded-2xl border border-white/[.08] bg-[#101D2D] p-3"><ServiceDetailEditor serviceSlug={draft.slug} value={detailContent} onChange={setDetailContent}/></section>}
        {tab === "content" && <section className="space-y-4 rounded-2xl border border-white/[.08] bg-[#101D2D] p-4"><div><h2 className="text-sm font-black text-white">محتوای تکمیلی صفحه</h2><p className="mt-1 text-[10px] leading-6 text-slate-500">محتوای متنی و بلوک‌های سفارشی بعد از سکشن‌های اصلی قرار می‌گیرند.</p></div><Field label="متن تفصیلی"><RichTextEditor value={draft.content} onChange={value => patch("content", value)} minHeight={220} placeholder="شرح کامل حوزه تخصصی را بنویسید…"/></Field><ItemChipEditor label="ویژگی‌ها و خدمات" value={draft.features} onChange={value => patch("features", value)}/><ItemChipEditor label="دستاوردها" value={draft.outcomes} onChange={value => patch("outcomes", value)}/><details className="group rounded-xl border border-white/[.08] bg-[#0b1827]"><summary className="cursor-pointer list-none px-3 py-3 text-xs font-bold text-white [&::-webkit-details-marker]:hidden">مدیریت بخش‌های سفارشی <span className="float-left text-slate-500">⌄</span></summary><div className="border-t border-white/[.07] p-3"><PageBuilder value={sections} onChange={setSections}/></div></details></section>}
        {tab === "seo" && <section className="space-y-4 rounded-2xl border border-white/[.08] bg-[#101D2D] p-4"><div><h2 className="text-sm font-black text-white">SEO و انتشار</h2><p className="mt-1 text-[10px] leading-6 text-slate-500">تنظیمات نمایش در موتورهای جست‌وجو و وضعیت انتشار.</p></div><Field label="عنوان SEO"><input className={field} value={draft.seo_title} onChange={e => patch("seo_title", e.target.value)}/></Field><Field label="توضیحات SEO"><textarea rows={3} className={field} value={draft.seo_description} onChange={e => patch("seo_description", e.target.value)}/></Field><label className="flex items-center gap-3 text-xs text-slate-200"><input type="checkbox" checked={draft.enabled} onChange={e => patch("enabled", e.target.checked)} className="h-4 w-4 accent-cyan-500"/> انتشار و نمایش در وب‌سایت</label></section>}
      </aside>
      <footer className="sticky bottom-3 z-30 col-span-full flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#55cfc9]/20 bg-[#101D2D]/95 p-3 shadow-[0_-12px_40px_rgba(0,0,0,.24)] backdrop-blur-xl"><button type="button" onClick={() => router.push("/admin/services")} className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/[.05]">انصراف</button><div className="flex items-center gap-3"><span className="hidden text-[10px] text-slate-500 sm:inline">تغییرات فقط پس از ذخیره در سایت ثبت می‌شوند.</span><button disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-emerald-400 to-emerald-600 px-6 py-3 text-xs font-extrabold text-[#04130D] shadow-lg shadow-emerald-900/20 transition hover:-translate-y-0.5 disabled:opacity-50"><AdminIcon name="save"/>{saving ? "در حال ذخیره…" : "ذخیره تغییرات"}</button></div></footer>
    </form>
  </div>;
}
