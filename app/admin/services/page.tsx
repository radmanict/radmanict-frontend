"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { deleteAdminService, getAdminServices, saveAdminService, type AdminService } from "@/lib/admin-api";
import PageBuilder, { type PageSection } from "@/components/admin/page-builder";

const blank = { slug: "", title: "", english_title: "", description: "", lead: "", content: "", features: [] as string[], outcomes: [] as string[], seo_title: "", seo_description: "", icon: "✧", enabled: true };
const inputClass = "mt-2 w-full rounded-xl border border-white/10 bg-[#0B1726] px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-[#D4AF37]/60 focus:ring-2 focus:ring-[#D4AF37]/10";

export default function AdminServicesPage() {
  const [items, setItems] = useState<AdminService[]>([]);
  const [draft, setDraft] = useState(blank);
  const [pageSections, setPageSections] = useState<PageSection[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function refresh() {
    setLoading(true);
    try { const result = await getAdminServices(); setItems(result.data); setError(""); }
    catch (e) { setError(e instanceof Error ? e.message : "دریافت خدمات انجام نشد."); }
    finally { setLoading(false); }
  }
  useEffect(() => { void refresh(); }, []);

  function startEdit(item: AdminService) {
    setEditing(item.id);
    setPageSections(item.page_sections || []);
    setDraft({ slug: item.slug, title: item.title, english_title: item.english_title || "", description: item.description, lead: item.lead || "", content: item.content || "", features: item.features || [], outcomes: item.outcomes || [], seo_title: item.seo_title || "", seo_description: item.seo_description || "", icon: item.icon || "✧", enabled: item.enabled });
    setNotice("");
  }
  function reset() { setEditing(null); setDraft(blank); setPageSections([]); }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true); setError(""); setNotice("");
    try {
      await saveAdminService({ ...draft, page_sections: pageSections }, editing || undefined);
      await refresh(); reset(); setNotice(editing ? "خدمت با موفقیت به‌روزرسانی شد." : "خدمت جدید ایجاد شد.");
    } catch (e) { setError(e instanceof Error ? e.message : "ذخیره‌سازی انجام نشد."); }
    finally { setSaving(false); }
  }

  async function remove(item: AdminService) {
    if (!window.confirm("خدمت «" + item.title + "» حذف شود؟")) return;
    try { await deleteAdminService(item.id); await refresh(); setNotice("خدمت حذف شد."); }
    catch (e) { setError(e instanceof Error ? e.message : "حذف خدمت انجام نشد."); }
  }

  async function toggle(item: AdminService) {
    try {
      await saveAdminService({ slug: item.slug, title: item.title, english_title: item.english_title, description: item.description, lead:item.lead, content:item.content, features:item.features, outcomes:item.outcomes, seo_title:item.seo_title, seo_description:item.seo_description, icon: item.icon, enabled: !item.enabled, sort_order: item.sort_order }, item.id);
      await refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "تغییر وضعیت انجام نشد."); }
  }

  return <div dir="rtl" className="space-y-6">
    <header className="flex flex-wrap items-end justify-between gap-4 rounded-[24px] border border-[#D4AF37]/15 bg-gradient-to-l from-[#172B43] to-[#101D2D] p-6 sm:p-8">
      <div><p dir="ltr" className="text-[10px] tracking-[.22em] text-[#D4AF37]">SERVICE CATALOGUE / CMS</p><h1 className="mt-3 text-2xl font-black text-white">مدیریت خدمات رادمان</h1><p className="mt-2 text-xs leading-7 text-slate-400">خدمات قابل نمایش در سایت را مدیریت کنید؛ تغییرات پس از ذخیره در جست‌وجوی سایت نیز ایندکس می‌شوند.</p></div>
      <Link href="/admin" className="text-xs text-[#E6C96D] hover:text-white">بازگشت به داشبورد ←</Link>
    </header>

    {error && <div role="alert" className="rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">{error}</div>}
    {notice && <div role="status" className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">{notice}</div>}

    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(320px,.7fr)]">
      <section className="rounded-2xl border border-white/[.08] bg-[#101D2D] p-5 sm:p-6">
        <div className="mb-5 flex items-center justify-between"><div><h2 className="text-sm font-bold text-white">فهرست خدمات</h2><p className="mt-1 text-[10px] text-slate-500">{items.length} خدمت ثبت‌شده</p></div><button onClick={() => void refresh()} className="rounded-lg border border-white/10 px-3 py-2 text-[10px] text-slate-300 hover:border-[#D4AF37]/40">بروزرسانی</button></div>
        {loading ? <p className="py-12 text-center text-xs text-slate-500">در حال دریافت اطلاعات...</p> : items.length === 0 ? <p className="py-12 text-center text-xs text-slate-500">هنوز خدمتی ثبت نشده است.</p> : <div className="space-y-3">{items.map((item, index) => <article key={item.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-white/[.07] bg-white/[.02] p-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#D4AF37]/15 bg-[#D4AF37]/[.07] text-xl text-[#E6C96D]">{item.icon || "✧"}</span>
          <div className="min-w-[150px] flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="text-sm font-bold text-slate-100">{item.title}</h3><span className={"rounded-full px-2 py-1 text-[9px] " + (item.enabled ? "bg-emerald-400/10 text-emerald-300" : "bg-slate-500/10 text-slate-400")}>{item.enabled ? "فعال" : "غیرفعال"}</span></div><p dir="ltr" className="mt-1 text-left text-[9px] tracking-wider text-slate-500">{item.english_title}</p></div>
          <div className="flex items-center gap-2">
          <button type="button" onClick={() => startEdit(item)} className="rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 px-3 py-2 text-[10px] font-bold text-[#E6C96D] transition hover:bg-[#D4AF37]/20">ویرایش صفحه</button>
          <div className="flex items-center gap-1.5 rounded-2xl border border-white/[.07] bg-[#081421]/70 p-1.5 shadow-inner">
            <button type="button" onClick={() => void toggle(item)} title={item.enabled ? "غیرفعال‌سازی" : "فعال‌سازی"} aria-label={item.enabled ? "غیرفعال‌سازی خدمت" : "فعال‌سازی خدمت"} className="grid h-9 w-9 place-items-center rounded-xl text-slate-400 transition-all duration-300 hover:bg-amber-300/10 hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D4AF37]"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 3v9m6.4-6.4a9 9 0 1 1-12.8 0"/></svg></button>
            <button type="button" onClick={() => startEdit(item)} title="ویرایش محتوا" aria-label="ویرایش خدمت" className="grid h-9 w-9 place-items-center rounded-xl bg-[#D4AF37]/10 text-[#E6C96D] transition-all duration-300 hover:bg-[#D4AF37]/20 hover:shadow-[0_0_18px_rgba(212,175,55,.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D4AF37]"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="m14 5 5 5M4 20l4.2-.8L19 8.4a2.1 2.1 0 0 0-3-3L5.2 16.2 4 20Z"/></svg></button>
            <button type="button" onClick={() => void remove(item)} title="حذف خدمت" aria-label="حذف خدمت" className="grid h-9 w-9 place-items-center rounded-xl text-rose-300/75 transition-all duration-300 hover:bg-rose-400/10 hover:text-rose-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-400"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13M10 11v5m4-5v5"/></svg></button>
          </div></div>
        </article>)}</div>}
      </section>

      <section className="h-fit rounded-2xl border border-white/[.08] bg-[#101D2D] p-5 sm:p-6">
        <div className="mb-5"><p dir="ltr" className="text-[9px] tracking-[.2em] text-[#D4AF37]">{editing ? "EDIT SERVICE" : "NEW SERVICE"}</p><h2 className="mt-2 text-sm font-bold text-white">{editing ? "ویرایش خدمت" : "افزودن خدمت جدید"}</h2></div>
        <nav aria-label="بخش‌های ویرایش صفحه" className="sticky top-[88px] z-10 mb-4 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-[#0B1726]/95 p-2 backdrop-blur"><a href="#basic-info" className="rounded-lg px-2 py-2 text-center text-[10px] text-slate-300 transition hover:bg-[#D4AF37]/10 hover:text-[#E6C96D]">۱. اطلاعات اصلی</a><a href="#page-content" className="rounded-lg px-2 py-2 text-center text-[10px] text-slate-300 transition hover:bg-[#D4AF37]/10 hover:text-[#E6C96D]">۲. محتوای صفحه</a><a href="#publish-settings" className="rounded-lg px-2 py-2 text-center text-[10px] text-slate-300 transition hover:bg-[#D4AF37]/10 hover:text-[#E6C96D]">۳. انتشار و SEO</a></nav><form onSubmit={submit} className="space-y-4">
          <label id="basic-info" className="block scroll-mt-36 text-[11px] font-semibold text-slate-300">عنوان فارسی<input required maxLength={120} value={draft.title} onChange={e => setDraft(v => ({...v,title:e.target.value}))} className={inputClass} /></label>
          <label className="block text-[11px] font-semibold text-slate-300">شناسه انگلیسی (Slug)<input required pattern="[A-Za-z0-9-]+" maxLength={100} dir="ltr" value={draft.slug} onChange={e => setDraft(v => ({...v,slug:e.target.value.toLowerCase()}))} className={inputClass} placeholder="network-infrastructure" /></label>
          <label className="block text-[11px] font-semibold text-slate-300">عنوان انگلیسی<input maxLength={120} dir="ltr" value={draft.english_title} onChange={e => setDraft(v => ({...v,english_title:e.target.value}))} className={inputClass} /></label>
          <label className="block text-[11px] font-semibold text-slate-300">توضیحات<textarea required maxLength={1000} rows={4} value={draft.description} onChange={e => setDraft(v => ({...v,description:e.target.value}))} className={inputClass + " resize-y leading-7"} /></label>
          <label className="block text-[11px] font-semibold text-slate-300">تیتر اصلی صفحه تخصص<input maxLength={300} value={draft.lead} onChange={e => setDraft(v => ({...v,lead:e.target.value}))} className={inputClass} /></label>
          <label className="block text-[11px] font-semibold text-slate-300">محتوای تفصیلی صفحه<textarea rows={5} maxLength={3000} value={draft.content} onChange={e => setDraft(v => ({...v,content:e.target.value}))} className={inputClass + " resize-y leading-7"} /></label>
          <label className="block text-[11px] font-semibold text-slate-300">ویژگی‌ها و خدمات (هر مورد در یک خط)<textarea rows={4} value={draft.features.join("\n")} onChange={e => setDraft(v => ({...v,features:e.target.value.split("\n").map(x=>x.trim()).filter(Boolean)}))} className={inputClass + " resize-y leading-7"} /></label>
          <label className="block text-[11px] font-semibold text-slate-300">دستاوردها (هر مورد در یک خط)<textarea rows={3} value={draft.outcomes.join("\n")} onChange={e => setDraft(v => ({...v,outcomes:e.target.value.split("\n").map(x=>x.trim()).filter(Boolean)}))} className={inputClass + " resize-y leading-7"} /></label>
          <div id="page-content" className="scroll-mt-36"><PageBuilder value={pageSections} onChange={setPageSections} /></div>
          <label className="block text-[11px] font-semibold text-slate-300">عنوان SEO<input maxLength={160} value={draft.seo_title} onChange={e => setDraft(v => ({...v,seo_title:e.target.value}))} className={inputClass} /></label>
          <label className="block text-[11px] font-semibold text-slate-300">توضیحات SEO<textarea rows={2} maxLength={320} value={draft.seo_description} onChange={e => setDraft(v => ({...v,seo_description:e.target.value}))} className={inputClass + " leading-7"} /></label>
          <label className="block text-[11px] font-semibold text-slate-300">آیکون<input maxLength={12} value={draft.icon} onChange={e => setDraft(v => ({...v,icon:e.target.value}))} className={inputClass} /></label>
          <label id="publish-settings" className="flex scroll-mt-36 items-center gap-2 text-xs text-slate-300"><input type="checkbox" checked={draft.enabled} onChange={e => setDraft(v => ({...v,enabled:e.target.checked}))} className="h-4 w-4 accent-[#D4AF37]" />نمایش در وب‌سایت</label>
          <div className="flex gap-2 pt-2"><button disabled={saving} className="flex-1 rounded-xl bg-[#D4AF37] px-4 py-3 text-xs font-black text-[#101820] disabled:opacity-50">{saving ? "در حال ذخیره..." : editing ? "ثبت تغییرات" : "افزودن خدمت"}</button>{editing && <button type="button" onClick={reset} className="rounded-xl border border-white/10 px-4 py-3 text-xs text-slate-300">انصراف</button>}</div>
        </form>
      </section>
    </div>
  </div>;
}
