"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { deleteAdminPage, getAdminPages, getAdminServices, type AdminService, type CmsPage } from "@/lib/admin-api";

const siteLabel = (site: CmsPage["site"]) => site === "blog" ? "مجله" : site === "academy" ? "آکادمی" : "وب‌سایت اصلی";

export default function AdminPagesList() {
  const [pages, setPages] = useState<CmsPage[]>([]);
  const [services, setServices] = useState<AdminService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);

  async function load() {
    setLoading(true); setError("");
    try { const [result, serviceResult] = await Promise.all([getAdminPages(), getAdminServices()]); setPages(result.data); setServices(serviceResult.data); }
    catch (e) { setError(e instanceof Error ? e.message : "دریافت صفحات انجام نشد."); }
    finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, []);

  async function remove(page: CmsPage) {
    if (!window.confirm("صفحه «" + page.title + "» حذف شود؟")) return;
    setDeleting(page.slug); setError("");
    try { await deleteAdminPage(page.slug); setPages(current => current.filter(item => item.slug !== page.slug)); }
    catch (e) { setError(e instanceof Error ? e.message : "حذف صفحه انجام نشد."); }
    finally { setDeleting(null); }
  }

  return <div dir="rtl" className="mx-auto max-w-7xl space-y-6">
    <header className="relative overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-l from-[#10243a] via-[#15374b] to-[#087f91] p-6 shadow-2xl sm:p-8">
      <div className="pointer-events-none absolute -left-10 -top-20 h-64 w-64 rounded-full bg-cyan-300/10 blur-3xl"/>
      <div className="relative flex flex-wrap items-end justify-between gap-5">
        <div><p dir="ltr" className="text-[10px] font-bold tracking-[.28em] text-cyan-100">RADMAN / VISUAL PAGE STUDIO</p><h1 className="mt-3 text-2xl font-black text-white sm:text-3xl">مدیریت صفحات اختصاصی</h1><p className="mt-2 max-w-2xl text-sm leading-7 text-slate-200">صفحات جدید بسازید، ماژول‌ها را با کشیدن و رها کردن مرتب کنید و قبل از انتشار پیش‌نمایش بگیرید.</p></div>
        <Link href="/admin/pages/new" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#102b3c] shadow-lg transition hover:-translate-y-0.5 hover:bg-cyan-50"><span className="text-lg">＋</span> ساخت صفحه جدید</Link>
      </div>
      <div className="relative mt-7 grid gap-3 sm:grid-cols-3">
        {[{label:"کل صفحات",value:pages.length+services.length},{label:"منتشرشده",value:pages.filter(p=>p.status==="published").length+services.filter(s=>s.enabled).length},{label:"پیش‌نویس",value:pages.filter(p=>p.status!=="published").length+services.filter(s=>!s.enabled).length}].map(item=><div key={item.label} className="rounded-2xl border border-white/10 bg-white/[.07] px-4 py-3 backdrop-blur"><p className="text-[11px] text-slate-200">{item.label}</p><strong className="mt-1 block text-2xl font-black text-white">{item.value.toLocaleString("fa-IR")}</strong></div>)}
      </div>
    </header>
    {error&&<div role="alert" className="rounded-xl border border-rose-400/20 bg-rose-400/[.08] p-4 text-sm text-rose-200">{error}</div>}
    <section className="overflow-hidden rounded-[22px] border border-white/[.08] bg-[#101d2d] shadow-xl shadow-black/10">
      <div className="flex items-center justify-between border-b border-white/[.07] px-5 py-4"><div><h2 className="font-bold text-white">فهرست صفحات</h2><p className="mt-1 text-[11px] text-slate-500">صفحات مستقل، مانند قوانین و مقررات، حریم خصوصی و معرفی خدمات</p></div><button onClick={()=>void load()} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 transition hover:border-cyan-300/30 hover:text-white">به‌روزرسانی</button></div>
      {loading?<div className="p-16 text-center text-sm text-slate-400">در حال دریافت صفحات…</div>:pages.length===0?<div className="px-6 py-16 text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-cyan-300/15 bg-cyan-300/[.06] text-2xl text-cyan-200">▤</div><h3 className="mt-4 font-bold text-white">هنوز صفحه‌ای ساخته نشده است</h3><p className="mt-2 text-xs leading-6 text-slate-500">اولین صفحه را بسازید و با افزودن ماژول‌ها، ساختار دلخواهتان را طراحی کنید.</p><Link href="/admin/pages/new" className="mt-5 inline-flex rounded-xl bg-[#D4AF37] px-5 py-3 text-xs font-extrabold text-slate-950">ایجاد اولین صفحه</Link></div>:<div className="divide-y divide-white/[.06]">{pages.map(page=><article key={page.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition hover:bg-white/[.025]"><div className="min-w-[220px] flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-bold text-white">{page.title}</h3><span className={page.status==="published"?"rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold text-emerald-300":"rounded-full bg-amber-400/10 px-2.5 py-1 text-[10px] font-bold text-amber-200"}>{page.status==="published"?"منتشر شده":"پیش‌نویس"}</span><span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-slate-400">{siteLabel(page.site)}</span></div><p className="mt-1.5 text-[11px] text-slate-500" dir="ltr">/pages/{page.slug} · {page.blocks?.length||0} ماژول</p></div><div className="flex items-center gap-2">{page.status==="published"&&<Link href={(page.site==="blog"?"/blog/pages/":page.site==="academy"?"/academy/pages/":"/pages/")+page.slug} target="_blank" className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-300 transition hover:border-cyan-300/30 hover:text-cyan-200" title="مشاهده صفحه" aria-label="مشاهده صفحه">↗</Link>}<Link href={"/admin/pages/"+page.slug} className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-300 transition hover:border-[#D4AF37]/40 hover:text-[#E8CD79]" title="ویرایش صفحه" aria-label="ویرایش صفحه">✎</Link><button onClick={()=>void remove(page)} disabled={deleting===page.slug} className="grid h-9 w-9 place-items-center rounded-lg border border-rose-400/10 text-rose-300 transition hover:bg-rose-400/10 disabled:opacity-40" title="حذف صفحه" aria-label="حذف صفحه">{deleting===page.slug?"…":"⌫"}</button></div></article>)}</div>}
    </section>
    <section className="overflow-hidden rounded-[22px] border border-white/[.08] bg-[#101d2d] shadow-xl shadow-black/10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[.07] px-5 py-4">
        <div><h2 className="font-bold text-white">صفحات هفت‌گانه خدمات رادمان</h2><p className="mt-1 text-[11px] text-slate-500">ویرایش محتوای واقعی صفحات خدمات، از معرفی و مزیت‌ها تا مراحل اجرا، پرسش‌های متداول و تنظیمات سئو</p></div>
        <span className="rounded-full border border-cyan-300/15 bg-cyan-300/[.06] px-3 py-1.5 text-[10px] font-bold text-cyan-200">{services.length.toLocaleString("fa-IR")} صفحه خدمات</span>
      </div>
      {services.length===0?<div className="p-8 text-center text-xs text-slate-500">صفحات خدمات دریافت نشدند؛ اتصال API را بررسی کنید.</div>:<div className="divide-y divide-white/[.06]">{services.map((service,index)=><article key={service.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition hover:bg-white/[.025]">
        <div className="flex min-w-[220px] flex-1 items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-300/15 bg-cyan-300/[.06] text-sm font-black text-cyan-200">{String(index+1).padStart(2,"0")}</span><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="font-bold text-white">{service.title}</h3><span className={service.enabled?"rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold text-emerald-300":"rounded-full bg-slate-400/10 px-2.5 py-1 text-[10px] font-bold text-slate-400"}>{service.enabled?"فعال و منتشرشده":"غیرفعال"}</span></div><p dir="ltr" className="mt-1.5 text-[10px] text-slate-500">/services/{service.slug}</p></div></div>
        <div className="flex items-center gap-2">{service.enabled&&<Link href={"/services/"+service.slug} target="_blank" className="rounded-lg border border-white/10 px-3 py-2 text-[10px] font-bold text-slate-300 transition hover:border-cyan-300/30 hover:text-cyan-200">مشاهده صفحه ↗</Link>}<Link href={"/admin/services/"+service.id} className="rounded-lg border border-cyan-300/20 bg-cyan-300/[.06] px-4 py-2 text-[10px] font-extrabold text-cyan-200 transition hover:border-cyan-300/50 hover:bg-cyan-300/[.12]">ویرایش کامل صفحه</Link></div>
      </article>)}</div>}
    </section>
  </div>;
}
