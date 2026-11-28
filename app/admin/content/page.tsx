"use client";

import { useEffect, useState } from "react";
import { getSiteContent, updateSiteContent, uploadBrandLogo } from "@/lib/admin-api";
import type { HeroCard, SiteContent } from "@/lib/admin-api";

const emptyContent: SiteContent = {
  header: { brand_name: "RADMAN", brand_subtitle: "ICT SOLUTIONS", logo: "/brand/radman-mark.svg", menu: [] },
  hero: {
    eyebrow: "", title_line1: "", title_highlight: "", description: "",
    primary_label: "", primary_href: "", secondary_label: "", secondary_href: "",
    feature_cards: [
      { icon: "⌘", title: "طراحی وب", description: "تجربه دیجیتال", href: "/services", enabled: true },
      { icon: "◉", title: "علم داده", description: "تحلیل هوشمند", href: "/services", enabled: true },
      { icon: "⌁", title: "آموزش", description: "یادگیری کاربردی", href: "/services", enabled: true },
      { icon: "↗", title: "زیرساخت IT", description: "شبکه و امنیت", href: "/services", enabled: true },
    ],
    callout_cards: [
      { icon: "⌘", title: "WEB & SOFTWARE", description: "طراحی وب و توسعه نرم‌افزار", href: "/services", enabled: true },
      { icon: "◈", title: "NETWORK & SECURITY", description: "شبکه، زیرساخت و امنیت", href: "/services", enabled: true },
      { icon: "⌁", title: "DATA SCIENCE", description: "علم داده و هوشمندسازی", href: "/services", enabled: true },
      { icon: "✧", title: "ACADEMY", description: "آموزش و توسعه مهارت", href: "/services", enabled: true },
    ],
  },
};

function Field({ label, value, onChange, hint, multiline = false, dir }: {
  label: string; value: string; onChange: (value: string) => void; hint?: string; multiline?: boolean; dir?: "rtl" | "ltr";
}) {
  const cls = "mt-2 w-full rounded-[13px] border border-white/[.09] bg-[#081421] px-4 py-3.5 text-[13px] text-slate-100 outline-none transition duration-200 placeholder:text-slate-600 hover:border-white/[.16] focus:border-[#D4AF37]/55 focus:bg-[#0B1B2C] focus:ring-4 focus:ring-[#D4AF37]/[.07]";
  return <label className="block"><span className="flex items-center gap-2 text-[11px] font-semibold text-slate-300"><span className="h-1 w-1 rounded-full bg-[#D4AF37]/70" />{label}</span>{multiline
    ? <textarea dir={dir || "rtl"} rows={3} value={value} onChange={(e) => onChange(e.target.value)} className={cls + " resize-y leading-7"} />
    : <input dir={dir || "rtl"} value={value} onChange={(e) => onChange(e.target.value)} className={cls} />}{hint && <span className="mt-2 block text-[9px] leading-5 text-slate-600">{hint}</span>}</label>;
}

const iconOptions = [
  { value: "✦", label: "درخشش", glyph: "✦" }, { value: "⌘", label: "کدنویسی", glyph: "⌘" },
  { value: "◎", label: "وب", glyph: "◎" }, { value: "⬡", label: "امنیت", glyph: "⬡" },
  { value: "⌁", label: "شبکه", glyph: "⌁" }, { value: "▥", label: "تحلیل داده", glyph: "▥" },
  { value: "✧", label: "آموزش", glyph: "✧" }, { value: "▤", label: "سرور", glyph: "▤" },
  { value: "◉", label: "نظارت تصویری", glyph: "◉" }, { value: "▱", label: "لایه‌ها", glyph: "▱" },
  { value: "↯", label: "سرعت", glyph: "↯" }, { value: "▣", label: "سازمانی", glyph: "▣" }, { value: "◈", label: "راهکار", glyph: "◈" }, { value: "↗", label: "ارتباط", glyph: "↗" },
];
function IconPicker({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <label className="block"><span className="text-[11px] font-semibold text-white">انتخاب آیکون</span><select value={value} onChange={(e) => onChange(e.target.value)} className="mt-2 w-full rounded-[13px] border border-white/15 bg-[#081421] px-3 py-3 text-sm text-white outline-none focus:border-[#D4AF37]">{iconOptions.map((item) => <option key={item.value} value={item.value}>{item.glyph} — {item.label}</option>)}</select></label>;
}
function FontPicker({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <label className="block"><span className="text-[11px] font-semibold text-white">فونت کارت</span><select value={value} onChange={(e) => onChange(e.target.value)} className="mt-2 w-full rounded-[13px] border border-white/15 bg-[#081421] px-3 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"><option value="IRANSans">ایران‌سنس</option><option value="IRANYekan">ایران‌یکان</option><option value="Tahoma">Tahoma</option><option value="Arial">Arial</option></select></label>;
}

function SectionHeading({ number, eyebrow, title, description, icon }: { number: string; eyebrow: string; title: string; description: string; icon: string }) {
  return <div className="relative flex items-center gap-4 border-b border-white/[.07] px-5 py-5 sm:px-8">
    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-[16px] border border-[#D4AF37]/20 bg-gradient-to-br from-[#D4AF37]/[.14] to-[#D4AF37]/[.025] text-xl text-[#E8CD79] shadow-[inset_0_1px_0_rgba(255,255,255,.05)]">{icon}</div>
    <div className="min-w-0 flex-1"><p className="text-[8px] font-bold tracking-[.22em] text-[#D4AF37]" dir="ltr">{number} / {eyebrow}</p><h2 className="mt-1.5 text-[15px] font-black text-white sm:text-base">{title}</h2><p className="mt-1 text-[10px] leading-5 text-slate-500">{description}</p></div>
    <span className="hidden rounded-full border border-white/[.08] px-3 py-1.5 text-[8px] tracking-[.12em] text-slate-500 sm:block" dir="ltr">EDITABLE</span>
  </div>;
}

export default function ContentManagementPage({ section = "header" }: { section?: "header" | "hero" }) {
  const [content, setContent] = useState<SiteContent>(emptyContent);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [logoUploading, setLogoUploading] = useState(false);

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
  function updateHeroCard(group: "feature_cards" | "callout_cards", index: number, key: "icon" | "title" | "description" | "href" | "enabled" | "font_family", value: string | boolean) {
    setContent((current) => ({ ...current, hero: { ...current.hero, [group]: current.hero[group].map((card, i) => i === index ? { ...card, [key]: value } : card) } }));
  }
  function addHeroCard(group: "feature_cards" | "callout_cards") {
    const card: HeroCard = { icon: "✦", title: "عنوان جدید", description: "توضیحات کوتاه", href: "/services", enabled: true, font_family: "IRANSans" };
    setContent((current) => ({ ...current, hero: { ...current.hero, [group]: [...current.hero[group], card] } }));
  }
  function removeHeroCard(group: "feature_cards" | "callout_cards", index: number) {
    setContent((current) => ({ ...current, hero: { ...current.hero, [group]: current.hero[group].filter((_, i) => i !== index) } }));
  }
  async function handleLogoUpload(file?: File) {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp", "image/svg+xml"].includes(file.type)) { setError("فرمت لوگو باید PNG، JPG، WEBP یا SVG باشد."); return; }
    if (file.size > 2 * 1024 * 1024) { setError("حجم لوگو نباید بیشتر از ۲ مگابایت باشد."); return; }
    setLogoUploading(true); setError(""); setSuccess("");
    try {
      const result = await uploadBrandLogo(file);
      updateHeader("logo", result.data.logo);
      setSuccess("لوگو بارگذاری شد؛ برای ثبت نهایی، تغییرات را ذخیره کنید.");
    } catch (e) { setError(e instanceof Error ? e.message : "بارگذاری لوگو انجام نشد."); }
    finally { setLogoUploading(false); }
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

  if (loading) return <div className="relative overflow-hidden rounded-[26px] border border-white/[.08] bg-[#0D1B2A] p-12 text-center"><div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-[#D4AF37]/20 border-t-[#D4AF37]" /><p className="text-xs text-slate-400">در حال دریافت محتوای ذخیره‌شده از سرور...</p></div>;

  return <div className="space-y-6">
    <section className="relative isolate overflow-hidden rounded-[28px] border border-white/[.09] bg-[radial-gradient(ellipse_at_82%_0%,rgba(212,175,55,.13),transparent_35%),linear-gradient(125deg,#142A40_0%,#0D1B2A_48%,#101A2B_100%)] p-6 shadow-[0_20px_65px_rgba(0,0,0,.18)] sm:p-8">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[.16]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px),linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px)", backgroundSize: "34px 34px", maskImage: "linear-gradient(135deg,black,transparent 75%)" }} />
      <div className="pointer-events-none absolute -left-16 -top-20 -z-10 h-64 w-64 rounded-full border border-[#D4AF37]/10" /><div className="pointer-events-none absolute -left-8 -top-12 -z-10 h-48 w-48 rounded-full border border-[#D4AF37]/10" />
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl"><div className="flex items-center gap-2"><span className="h-px w-7 bg-[#D4AF37]" /><p className="text-[9px] font-bold tracking-[.25em] text-[#E8CD79]" dir="ltr">WEBSITE CONTENT STUDIO</p></div><h1 className="mt-4 text-2xl font-black leading-relaxed text-white sm:text-3xl">{section === "header" ? "مدیریت هدر و منو" : "مدیریت Hero و کارت‌ها"}</h1><p className="mt-2 max-w-xl text-[11px] leading-7 text-slate-400 sm:text-xs">تمام بخش‌های وب‌سایت را از یک فضای یکپارچه، دقیق و حرفه‌ای مدیریت کنید. تغییرات پس از ذخیره در پایگاه داده ثبت می‌شوند.</p></div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-2xl border border-white/[.09] bg-black/15 px-4 py-3"><p className="text-[8px] tracking-[.15em] text-slate-500" dir="ltr">ACTIVE SECTIONS</p><p className="mt-1 text-lg font-black text-white">02 <span className="text-[9px] font-medium text-slate-500">/ 07</span></p></div>
          <button onClick={save} disabled={saving} className="inline-flex items-center gap-2 rounded-[13px] bg-gradient-to-l from-[#D4AF37] to-[#F1D98A] px-5 py-3.5 text-[11px] font-black text-[#101820] shadow-[0_8px_24px_rgba(212,175,55,.16)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(212,175,55,.22)] disabled:cursor-wait disabled:opacity-60"><span className="text-base">↥</span>{saving ? "در حال ذخیره..." : "ذخیره همه تغییرات"}</button>
        </div>
      </div>
      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[{ n: "01", label: "هدر و منو", state: "قابل ویرایش" }, { n: "02", label: "بخش Hero", state: "قابل ویرایش" }, { n: "03", label: "خدمات", state: "در برنامه توسعه" }, { n: "04", label: "درباره ما", state: "در برنامه توسعه" }].map((item) => <div key={item.n} className="rounded-[15px] border border-white/[.07] bg-black/[.13] px-3.5 py-3"><div className="flex items-center justify-between"><span className="text-[9px] tracking-wider text-[#D4AF37]" dir="ltr">{item.n}</span><span className={`h-1.5 w-1.5 rounded-full ${item.n < "03" ? "bg-emerald-400" : "bg-slate-600"}`} /></div><p className="mt-2 text-[10px] font-bold text-slate-200">{item.label}</p><p className="mt-1 text-[8px] text-slate-500">{item.state}</p></div>)}
      </div>
    </section>

    {error && <div role="alert" className="flex items-start gap-3 rounded-2xl border border-rose-400/20 bg-rose-400/[.07] px-5 py-4 text-[11px] leading-6 text-rose-200"><span className="text-base">!</span><span>{error}</span></div>}
    {success && <div role="status" className="flex items-center gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/[.07] px-5 py-4 text-[11px] leading-6 text-emerald-200"><span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-400/10">✓</span><span>{success}</span></div>}

    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_250px]">
      <div className="min-w-0 space-y-5">
        {section === "header" && <section id="header" className="scroll-mt-28 overflow-hidden rounded-[25px] border border-white/[.085] bg-gradient-to-br from-[#112236] to-[#0D1928] shadow-[0_16px_45px_rgba(0,0,0,.14)]">
          <SectionHeading number="01" eyebrow="GLOBAL HEADER" title="هدر و هویت برند" description="نام تجاری، نشان برند و پیوندهای منوی اصلی وب‌سایت" icon="⌑" />
          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-8">
            <Field label="نام برند" value={content.header.brand_name} onChange={(v) => updateHeader("brand_name", v)} dir="ltr" />
            <Field label="زیرعنوان برند" value={content.header.brand_subtitle} onChange={(v) => updateHeader("brand_subtitle", v)} dir="ltr" />
            <div className="sm:col-span-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-white p-2">
                      {content.header.logo ? <img src={content.header.logo} alt="پیش‌نمایش لوگو" className="max-h-full max-w-full object-contain" /> : <span className="text-xl text-slate-400">R</span>}
                    </div>
                    <div className="min-w-0"><p className="text-xs font-bold text-slate-700">لوگوی برند</p><p className="mt-1 text-[10px] text-slate-500">PNG، JPG، WEBP یا SVG · حداکثر ۲ مگابایت</p></div>
                  </div>
                  <label className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-teal-700/15 bg-teal-700 px-4 py-2.5 text-[11px] font-bold text-white transition hover:bg-teal-800">
                    {logoUploading ? "در حال بارگذاری..." : "بارگذاری تصویر لوگو"}
                    <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" className="hidden" disabled={logoUploading} onChange={(e) => { void handleLogoUpload(e.target.files?.[0]); e.currentTarget.value = ""; }} />
                  </label>
                </div>
                <div className="mt-3"><Field label="مسیر لوگو (قابل ویرایش)" value={content.header.logo} onChange={(v) => updateHeader("logo", v)} dir="ltr" hint="پس از بارگذاری، مسیر فایل به‌صورت خودکار ثبت می‌شود." /></div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/[.06] bg-black/[.09] px-5 py-5 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-[12px] font-bold text-white">پیوندهای منوی اصلی</h3><p className="mt-1 text-[9px] text-slate-500">ترتیب این فهرست، ترتیب نمایش منو در سایت را تعیین می‌کند.</p></div><button onClick={() => updateHeader("menu", [...content.header.menu, { label: "لینک جدید", href: "/" }])} className="rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/[.05] px-3.5 py-2.5 text-[10px] font-bold text-[#E8CD79] transition hover:bg-[#D4AF37]/[.12]">+ افزودن پیوند</button></div>
            <div className="mt-4 space-y-3">{content.header.menu.map((item, index) => <div key={index} className="grid gap-3 rounded-[16px] border border-white/[.06] bg-[#091522]/80 p-3.5 sm:grid-cols-[1fr_1.2fr_auto] sm:items-end"><Field label={`عنوان پیوند ${index + 1}`} value={item.label} onChange={(v) => updateHeader("menu", content.header.menu.map((x, i) => i === index ? { ...x, label: v } : x))} /><Field label="آدرس مقصد" value={item.href} onChange={(v) => updateHeader("menu", content.header.menu.map((x, i) => i === index ? { ...x, href: v } : x))} dir="ltr" /><button aria-label="حذف پیوند" onClick={() => updateHeader("menu", content.header.menu.filter((_, i) => i !== index))} className="h-11 rounded-xl px-3 text-[10px] text-rose-300 transition hover:bg-rose-400/10">حذف</button></div>)}</div>
          </div>
        </section>}

        {section === "hero" && <>
        <section id="hero" className="scroll-mt-28 overflow-hidden rounded-[25px] border border-white/[.085] bg-gradient-to-br from-[#112236] to-[#0D1928] shadow-[0_16px_45px_rgba(0,0,0,.14)]">
          <SectionHeading number="02" eyebrow="HOMEPAGE HERO" title="بخش اصلی صفحه نخست" description="عنوان، توضیحات و دکمه‌های دعوت به اقدام در ابتدای صفحه" icon="✧" />
          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-8">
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

        <section id="hero-feature-cards" className="scroll-mt-28 overflow-hidden rounded-[25px] border border-white/[.085] bg-gradient-to-br from-[#112236] to-[#0D1928] shadow-[0_16px_45px_rgba(0,0,0,.14)]">
          <SectionHeading number="03" eyebrow="HERO FEATURE CARDS" title="۴ باکس زیر محتوای سمت راست" description="عنوان، توضیح، نماد، لینک و نمایش هر کارت را جداگانه مدیریت کنید." icon="▦" />
          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-8">{content.hero.feature_cards.map((card, index) => <article key={index} className="rounded-2xl border border-white/[.07] bg-[#091522]/75 p-4 sm:p-5"><div className="mb-4 flex items-center justify-between"><span className="text-[9px] font-bold tracking-[.18em] text-[#D4AF37]" dir="ltr">FEATURE {String(index + 1).padStart(2, "0")}</span><label className="flex items-center gap-2 text-[10px] text-slate-400"><input type="checkbox" checked={card.enabled} onChange={(e) => updateHeroCard("feature_cards", index, "enabled", e.target.checked)} className="accent-[#D4AF37]" />نمایش در سایت</label></div><div className="grid grid-cols-[76px_1fr] gap-3"><IconPicker value={card.icon} onChange={(v) => updateHeroCard("feature_cards", index, "icon", v)} /><Field label="عنوان" value={card.title} onChange={(v) => updateHeroCard("feature_cards", index, "title", v)} /></div><div className="mt-4 grid gap-3"><Field label="توضیح کوتاه" value={card.description} onChange={(v) => updateHeroCard("feature_cards", index, "description", v)} /><FontPicker value={card.font_family || "IRANSans"} onChange={(v) => updateHeroCard("feature_cards", index, "font_family", v)} /><Field label="لینک مقصد" value={card.href} onChange={(v) => updateHeroCard("feature_cards", index, "href", v)} dir="ltr" /></div></article>)}</div>
          <div className="border-t border-white/[.06] p-5"><button type="button" onClick={() => addHeroCard("feature_cards")} className="rounded-xl border border-[#D4AF37]/30 px-4 py-3 text-xs font-bold text-white transition hover:bg-[#D4AF37]/10">+ افزودن باکس جدید</button></div>
        </section>

        <section id="hero-callout-cards" className="scroll-mt-28 overflow-hidden rounded-[25px] border border-white/[.085] bg-gradient-to-br from-[#112236] to-[#0D1928] shadow-[0_16px_45px_rgba(0,0,0,.14)]">
          <SectionHeading number="04" eyebrow="FLOATING IMAGE CARDS" title="۴ باکس شناور روی تصویر سمت چپ" description="عنوان انگلیسی، توضیح فارسی، آیکون، لینک و وضعیت نمایش کارت‌های شناور." icon="✧" />
          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-8">{content.hero.callout_cards.map((card, index) => <article key={index} className="rounded-2xl border border-white/[.07] bg-[#091522]/75 p-4 sm:p-5"><div className="mb-4 flex items-center justify-between"><span className="text-[9px] font-bold tracking-[.18em] text-[#D4AF37]" dir="ltr">FLOATING 0{index + 1}</span><label className="flex items-center gap-2 text-[10px] text-slate-400"><input type="checkbox" checked={card.enabled} onChange={(e) => updateHeroCard("callout_cards", index, "enabled", e.target.checked)} className="accent-[#D4AF37]" />نمایش در سایت</label></div><div className="grid grid-cols-[76px_1fr] gap-3"><IconPicker value={card.icon} onChange={(v) => updateHeroCard("callout_cards", index, "icon", v)} /><Field label="عنوان انگلیسی" value={card.title} onChange={(v) => updateHeroCard("callout_cards", index, "title", v)} dir="ltr" /></div><div className="mt-4 grid gap-3"><Field label="توضیح فارسی" value={card.description} onChange={(v) => updateHeroCard("callout_cards", index, "description", v)} /><FontPicker value={card.font_family || "IRANSans"} onChange={(v) => updateHeroCard("callout_cards", index, "font_family", v)} /><Field label="لینک مقصد" value={card.href} onChange={(v) => updateHeroCard("callout_cards", index, "href", v)} dir="ltr" /></div></article>)}</div>
          <div className="border-t border-white/[.06] p-5"><button type="button" onClick={() => addHeroCard("callout_cards")} className="rounded-xl border border-[#D4AF37]/30 px-4 py-3 text-xs font-bold text-white transition hover:bg-[#D4AF37]/10">+ افزودن باکس جدید</button></div>
        </section>
        </>}
        <div className="flex flex-col justify-between gap-3 rounded-[20px] border border-[#D4AF37]/15 bg-gradient-to-l from-[#D4AF37]/[.075] to-transparent p-5 sm:flex-row sm:items-center"><div><p className="text-[11px] font-bold text-[#E8CD79]">ذخیره‌سازی امن در سرور</p><p className="mt-1 text-[9px] leading-6 text-slate-500">اطلاعات با نشست Sanctum ارسال و در Laravel اعتبارسنجی می‌شوند.</p></div><button onClick={save} disabled={saving} className="rounded-xl bg-[#D4AF37] px-5 py-3 text-[10px] font-black text-[#101820] transition hover:brightness-110 disabled:opacity-60">{saving ? "در حال ذخیره..." : "ذخیره نهایی"}</button></div>
      </div>

      <aside className="hidden xl:block">
        <div className="sticky top-28 space-y-3">
          <div className="rounded-[20px] border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-[8px] font-bold tracking-[.2em] text-slate-400" dir="ltr">QUICK NAVIGATION</p><p className="mt-2 text-[11px] font-bold text-slate-800">دسترسی سریع به بخش‌ها</p>
            {[
              { href: "/admin/content/header", label: "هدر و منو", desc: "تنظیم هویت و ناوبری", icon: "⌑", number: "01", active: section === "header" },
              { href: "/admin/content/hero", label: "بخش Hero", desc: "ویرایش محتوای صفحه نخست", icon: "✧", number: "02", active: section === "hero" },
              { href: "/admin/content/hero", label: "۴ باکس زیر متن", desc: "کارت‌های خدمات و قابلیت‌ها", icon: "▦", number: "03", active: section === "hero" },
              { href: "/admin/content/hero", label: "۴ باکس روی تصویر", desc: "کارت‌های شناور تصویر", icon: "✧", number: "04", active: section === "hero" },
            ].map((item) => <a key={item.number} href={item.href} aria-current={item.active ? "page" : undefined} className={`mt-2 flex items-center gap-3 rounded-xl border p-3 transition ${item.active ? "border-teal-200 bg-teal-50 shadow-sm" : "border-slate-100 bg-slate-50 hover:border-slate-200 hover:bg-slate-100"}`}><span className={`grid h-8 w-8 place-items-center rounded-lg ${item.active ? "bg-teal-100 text-teal-800" : "bg-white text-slate-500"}`}>{item.icon}</span><span className="flex-1"><span className={`block text-[10px] font-bold ${item.active ? "text-teal-900" : "text-slate-700"}`}>{item.label}</span><span className="mt-1 block text-[8px] text-slate-500">{item.desc}</span></span><span className={`text-[9px] ${item.active ? "text-teal-700" : "text-slate-400"}`}>{item.number}</span></a>)}
          </div>
          <div className="rounded-[20px] border border-white/[.07] bg-gradient-to-br from-[#142A40] to-[#0B1725] p-4"><div className="flex items-center justify-between"><span className="text-[8px] tracking-[.16em] text-slate-500" dir="ltr">CONTENT STATUS</span><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /></div><p className="mt-3 text-2xl font-black text-white">02<span className="mr-1 text-[11px] text-slate-500">/ 07</span></p><p className="mt-1 text-[9px] text-slate-500">بخش آماده مدیریت</p><div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[.07]"><div className="h-full w-[28.5%] rounded-full bg-gradient-to-l from-[#D4AF37] to-[#F1D98A]" /></div></div>
        </div>
      </aside>
    </div>
  </div>;
}
