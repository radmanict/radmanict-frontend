"use client";

import { useEffect, useState } from "react";
import { getSiteContent, updateSiteContent } from "@/lib/admin-api";
import type { SiteContent } from "@/lib/admin-api";

const emptyContent: SiteContent = {
  header: { brand_name: "RADMAN", brand_subtitle: "ICT SOLUTIONS", logo: "/brand/radman-mark.svg", menu: [] },
  hero: {
    eyebrow: "", title_line1: "", title_highlight: "", description: "",
    primary_label: "", primary_href: "", secondary_label: "", secondary_href: "",
  },
};

function Field({ label, value, onChange, hint, multiline = false, dir }: {
  label: string; value: string; onChange: (value: string) => void; hint?: string; multiline?: boolean; dir?: "rtl" | "ltr";
}) {
  const cls = "mt-2 w-full rounded-xl border border-white/10 bg-[#091522] px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-[#D4AF37]/50 focus:ring-2 focus:ring-[#D4AF37]/10";
  return <label className="block"><span className="text-xs font-semibold text-slate-300">{label}</span>{multiline
    ? <textarea dir={dir || "rtl"} rows={3} value={value} onChange={(e) => onChange(e.target.value)} className={cls + " resize-y leading-7"} />
    : <input dir={dir || "rtl"} value={value} onChange={(e) => onChange(e.target.value)} className={cls} />}{hint && <span className="mt-1.5 block text-[10px] text-slate-500">{hint}</span>}</label>;
}

export default function ContentManagementPage() {
  const [content, setContent] = useState<SiteContent>(emptyContent);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let alive = true;
    getSiteContent().then((result) => { if (alive) setContent(result.data); })
      .catch((e: Error) => { if (alive) setError(e.message || "دریافت اطلاعات ناموفق بود."); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  function updateHeader<K extends keyof SiteContent["header"]>(key: K, value: SiteContent["header"][K]) {
    setContent((current) => ({ ...current, header: { ...current.header, [key]: value } }));
  }
  function updateHero<K extends keyof SiteContent["hero"]>(key: K, value: SiteContent["hero"][K]) {
    setContent((current) => ({ ...current, hero: { ...current.hero, [key]: value } }));
  }
  async function save() {
    setSaving(true); setError(""); setSuccess("");
    try {
      const result = await updateSiteContent(content);
      setContent(result.data);
      setSuccess(result.message || "تغییرات ذخیره شد.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "ذخیره‌سازی انجام نشد.");
    } finally { setSaving(false); }
  }

  if (loading) return <div className="rounded-2xl border border-white/[.08] bg-[#101D2D] p-10 text-center text-sm text-slate-400">در حال دریافت محتوای ذخیره‌شده از سرور...</div>;

  return <div className="space-y-6">
    <section className="flex flex-col justify-between gap-4 rounded-[24px] border border-white/[.08] bg-[#101D2D] p-6 sm:flex-row sm:items-center sm:p-8">
      <div><p className="text-[10px] tracking-[.22em] text-[#D4AF37]" dir="ltr">WEBSITE CONTENT STUDIO</p><h1 className="mt-3 text-xl font-black text-white sm:text-2xl">ویرایش هدر و بخش اصلی</h1><p className="mt-2 text-xs leading-7 text-slate-400">اطلاعات در پایگاه داده ذخیره می‌شوند و از طریق API در دسترس وب‌سایت قرار می‌گیرند.</p></div>
      <button onClick={save} disabled={saving} className="shrink-0 rounded-xl bg-gradient-to-l from-[#D4AF37] to-[#F0D47A] px-6 py-3.5 text-xs font-black text-[#101820] transition hover:brightness-105 disabled:cursor-wait disabled:opacity-60">{saving ? "در حال ذخیره..." : "ذخیره تغییرات"}</button>
    </section>

    {error && <div role="alert" className="rounded-xl border border-rose-400/20 bg-rose-400/[.07] px-4 py-3 text-xs leading-6 text-rose-200">{error}</div>}
    {success && <div role="status" className="rounded-xl border border-emerald-400/20 bg-emerald-400/[.07] px-4 py-3 text-xs leading-6 text-emerald-200">{success}</div>}

    <section className="overflow-hidden rounded-[24px] border border-white/[.08] bg-[#101D2D]">
      <div className="border-b border-white/[.07] px-6 py-5 sm:px-8"><p className="text-[9px] tracking-[.2em] text-[#D4AF37]" dir="ltr">01 / GLOBAL HEADER</p><h2 className="mt-2 text-base font-bold text-white">هدر و هویت برند</h2><p className="mt-1 text-[11px] text-slate-500">نام برند، زیرعنوان و مسیر لوگو</p></div>
      <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
        <Field label="نام برند" value={content.header.brand_name} onChange={(v) => updateHeader("brand_name", v)} dir="ltr" />
        <Field label="زیرعنوان برند" value={content.header.brand_subtitle} onChange={(v) => updateHeader("brand_subtitle", v)} dir="ltr" />
        <div className="sm:col-span-2"><Field label="مسیر لوگو" value={content.header.logo} onChange={(v) => updateHeader("logo", v)} dir="ltr" hint="مثال: /brand/radman-mark.svg" /></div>
      </div>
      <div className="border-t border-white/[.07] px-6 py-5 sm:px-8"><div className="flex items-center justify-between"><div><h3 className="text-sm font-bold text-slate-200">لینک‌های منوی اصلی</h3><p className="mt-1 text-[10px] text-slate-500">ترتیب نمایش منو از ترتیب این فهرست پیروی می‌کند.</p></div><button onClick={() => updateHeader("menu", [...content.header.menu, { label: "لینک جدید", href: "/" }])} className="rounded-lg border border-[#D4AF37]/25 px-3 py-2 text-[10px] font-bold text-[#E6C96D] hover:bg-[#D4AF37]/[.07]">+ افزودن لینک</button></div>
        <div className="mt-4 space-y-3">{content.header.menu.map((item, index) => <div key={index} className="grid gap-3 rounded-xl border border-white/[.06] bg-[#0B1725] p-3 sm:grid-cols-[1fr_1.2fr_auto] sm:items-end"><Field label={`عنوان لینک ${index + 1}`} value={item.label} onChange={(v) => updateHeader("menu", content.header.menu.map((x, i) => i === index ? { ...x, label: v } : x))} /><Field label="آدرس مقصد" value={item.href} onChange={(v) => updateHeader("menu", content.header.menu.map((x, i) => i === index ? { ...x, href: v } : x))} dir="ltr" /><button aria-label="حذف لینک" onClick={() => updateHeader("menu", content.header.menu.filter((_, i) => i !== index))} className="h-11 rounded-lg px-3 text-xs text-rose-300 hover:bg-rose-400/10">حذف</button></div>)}</div>
      </div>
    </section>

    <section className="overflow-hidden rounded-[24px] border border-white/[.08] bg-[#101D2D]">
      <div className="border-b border-white/[.07] px-6 py-5 sm:px-8"><p className="text-[9px] tracking-[.2em] text-[#D4AF37]" dir="ltr">02 / HOMEPAGE HERO</p><h2 className="mt-2 text-base font-bold text-white">محتوای بخش Hero</h2><p className="mt-1 text-[11px] text-slate-500">متن‌ها و دکمه‌های بخش ابتدایی صفحه اصلی</p></div>
      <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
        <Field label="متن بالای عنوان" value={content.hero.eyebrow} onChange={(v) => updateHero("eyebrow", v)} />
        <Field label="خط اول عنوان" value={content.hero.title_line1} onChange={(v) => updateHero("title_line1", v)} />
        <div className="sm:col-span-2"><Field label="عبارت برجسته عنوان" value={content.hero.title_highlight} onChange={(v) => updateHero("title_highlight", v)} /></div>
        <div className="sm:col-span-2"><Field label="توضیحات" value={content.hero.description} onChange={(v) => updateHero("description", v)} multiline /></div>
        <Field label="عنوان دکمه اصلی" value={content.hero.primary_label} onChange={(v) => updateHero("primary_label", v)} />
        <Field label="لینک دکمه اصلی" value={content.hero.primary_href} onChange={(v) => updateHero("primary_href", v)} dir="ltr" />
        <Field label="عنوان دکمه دوم" value={content.hero.secondary_label} onChange={(v) => updateHero("secondary_label", v)} />
        <Field label="لینک دکمه دوم" value={content.hero.secondary_href} onChange={(v) => updateHero("secondary_href", v)} dir="ltr" />
      </div>
    </section>
    <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#D4AF37]/15 bg-[#D4AF37]/[.04] p-5 sm:flex-row sm:items-center"><div><p className="text-xs font-bold text-[#E6C96D]">ذخیره امن و اعتبارسنجی سمت سرور</p><p className="mt-1 text-[10px] leading-6 text-slate-500">درخواست‌ها با نشست Sanctum ارسال می‌شوند و ورودی‌ها در Laravel اعتبارسنجی می‌شوند.</p></div><button onClick={save} disabled={saving} className="rounded-xl bg-[#D4AF37] px-5 py-3 text-xs font-black text-[#101820] disabled:opacity-60">{saving ? "..." : "ذخیره نهایی"}</button></div>
  </div>;
}
