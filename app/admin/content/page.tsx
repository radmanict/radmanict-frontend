"use client";

import { useEffect, useState } from "react";
import { getSiteContent, updateSiteContent, uploadBrandLogo } from "@/lib/admin-api";
import type { HeroCard, MenuItem, MenuTrashItem, SiteContent } from "@/lib/admin-api";

const emptyContent: SiteContent = {
  header: { brand_name: "RADMAN", brand_subtitle: "ICT SOLUTIONS", logo: "/brand/radman-mark.svg", menu: [] },
  menu_trash: [],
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
  const cls = "mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-[13px] text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-sky-500 focus:ring-3 focus:ring-sky-500/10";
  return <label className="block"><span className="flex items-center gap-2 text-[11px] font-semibold text-slate-700"><span className="h-1 w-1 rounded-full bg-[#D4AF37]/70" />{label}</span>{multiline
    ? <textarea dir={dir || "rtl"} rows={3} value={value} onChange={(e) => onChange(e.target.value)} className={cls + " resize-y leading-7"} />
    : <input dir={dir || "rtl"} value={value} onChange={(e) => onChange(e.target.value)} className={cls} />}{hint && <span className="mt-2 block text-[9px] leading-5 text-slate-500">{hint}</span>}</label>;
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
  return <label className="block"><span className="text-[11px] font-semibold text-slate-700">انتخاب آیکون</span><select value={value} onChange={(e) => onChange(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-slate-800 outline-none focus:border-[#D4AF37]">{iconOptions.map((item) => <option key={item.value} value={item.value}>{item.glyph} — {item.label}</option>)}</select></label>;
}
function FontPicker({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <label className="block"><span className="text-[11px] font-semibold text-white">فونت کارت</span><select value={value} onChange={(e) => onChange(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-slate-800 outline-none focus:border-[#D4AF37]"><option value="IRANSans">ایران‌سنس</option><option value="IRANYekan">ایران‌یکان</option><option value="Tahoma">Tahoma</option><option value="Arial">Arial</option></select></label>;
}

function SectionHeading({ number, eyebrow, title, description, icon }: { number: string; eyebrow: string; title: string; description: string; icon: string }) {
  return <div className="relative flex items-center gap-4 border-b border-slate-200 bg-slate-50 px-5 py-5 sm:px-7">
    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-[16px] border border-sky-100 bg-sky-50 text-xl text-sky-700 shadow-[inset_0_1px_0_rgba(255,255,255,.05)]">{icon}</div>
    <div className="min-w-0 flex-1"><p className="text-[8px] font-bold tracking-[.22em] text-sky-700" dir="ltr">{number} / {eyebrow}</p><h2 className="mt-1.5 text-[15px] font-black text-slate-800 sm:text-base">{title}</h2><p className="mt-1 text-[10px] leading-5 text-slate-500">{description}</p></div>
    <span className="hidden rounded-full border border-white/[.08] px-3 py-1.5 text-[8px] tracking-[.12em] text-slate-500 sm:block" dir="ltr">EDITABLE</span>
  </div>;
}

function slugifyEnglish(value: string) {
  return value.trim().toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function createPageHref(englishSlug: string, existingMenu: MenuItem[]) {
  const base = slugifyEnglish(englishSlug) || "category";
  const used = new Set(existingMenu.filter((item) => item.type === "category").map((item) => item.href));
  let slug = base, suffix = 2;
  while (used.has("/pages/" + slug)) slug = base + "-" + suffix++;
  return "/pages/" + slug;
}

export default function ContentManagementPage({ section = "header" }: { section?: "header" | "menu" | "hero" | "trash" }) {
  const [content, setContent] = useState<SiteContent>(emptyContent);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [logoUploading, setLogoUploading] = useState(false);
  const [menuModal, setMenuModal] = useState<null | { mode: "category" | "link" | "child" | "edit-root-link" | "edit-root-category" | "edit-child"; parentIndex?: number; childIndex?: number }>(null);
  const [menuDraft, setMenuDraft] = useState({ label: "", href: "", englishSlug: "" });
  const [dragRootIndex, setDragRootIndex] = useState<number | null>(null);
  const [dragChild, setDragChild] = useState<{ parentIndex: number; childIndex: number } | null>(null);
  const [selectedMenu, setSelectedMenu] = useState<string[]>([]);
  const [selectedTrash, setSelectedTrash] = useState<string[]>([]);
  const [bulkBusy, setBulkBusy] = useState(false);

  function toggleSelection(list: string[], value: string, setter: (next: string[]) => void) {
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  }
  async function bulkMoveMenuToTrash() {
    if (!selectedMenu.length) return;
    const selected = new Set(selectedMenu);
    const moved: MenuTrashItem[] = [];
    const menu = content.header.menu.flatMap((entry, i) => {
      if (selected.has("root:" + i)) {
        moved.push({ id: `bulk-menu-${Date.now()}-${i}`, deleted_at: new Date().toISOString(), parent_href: null, type: entry.type, label: entry.label, href: entry.href, ...(entry.type === "category" ? { children: entry.children } : {}) });
        return [];
      }
      if (entry.type !== "category") return [entry];
      const children = entry.children.filter((child, j) => {
        if (!selected.has(`child:${i}:${j}`)) return true;
        moved.push({ id: `bulk-child-${Date.now()}-${i}-${j}`, deleted_at: new Date().toISOString(), parent_href: entry.href, type: "link", label: child.label, href: child.href });
        return false;
      });
      return [{ ...entry, children }];
    });
    if (!moved.length) return;
    setBulkBusy(true);
    await persistMenuChange({ ...content, header: { ...content.header, menu }, menu_trash: [...content.menu_trash, ...moved] }, "موارد انتخاب‌شده به سطل زباله منتقل شدند.");
    setSelectedMenu([]); setBulkBusy(false);
  }
  function restoreTrashItems(ids: string[]) {
    const chosen = new Set(ids);
    const restored = content.menu_trash.filter((item) => chosen.has(item.id));
    let menu = [...content.header.menu];
    for (const item of restored) {
      if (item.parent_href) {
        const parent = menu.findIndex((entry) => entry.type === "category" && entry.href === item.parent_href);
        if (parent >= 0 && menu[parent].type === "category") menu[parent] = { ...menu[parent], children: [...menu[parent].children, { type: "link", label: item.label, href: item.href }] };
        else menu.push({ type: "link", label: item.label, href: item.href });
      } else if (item.type === "category") menu.push({ type: "category", label: item.label, href: item.href, children: item.children || [] });
      else menu.push({ type: "link", label: item.label, href: item.href });
    }
    void persistMenuChange({ ...content, header: { ...content.header, menu }, menu_trash: content.menu_trash.filter((item) => !chosen.has(item.id)) }, "موارد انتخاب‌شده بازیابی شدند.");
    setSelectedTrash([]);
  }
  function permanentlyDeleteTrashItems(ids: string[]) {
    if (!ids.length || !window.confirm(`تعداد ${ids.length} مورد برای همیشه حذف شوند؟`)) return;
    const chosen = new Set(ids);
    void persistMenuChange({ ...content, menu_trash: content.menu_trash.filter((item) => !chosen.has(item.id)) }, "موارد انتخاب‌شده برای همیشه حذف شدند.");
    setSelectedTrash([]);
  }

  const [heroOpen, setHeroOpen] = useState({ main: true, features: false, callouts: false });

  async function persistMenuChange(next: SiteContent, message: string) {
    setContent(next);
    setError(""); setSuccess("");
    try {
      const result = await updateSiteContent(next);
      setContent(result.data);
      setSuccess(message);
    } catch (e) {
      setError(e instanceof Error ? e.message : "ذخیره تغییرات منو انجام نشد.");
    }
  }
  function moveRootToTrash(index: number) {
    const item = content.header.menu[index];
    if (!item) return;
    const next: SiteContent = {
      ...content,
      header: { ...content.header, menu: content.header.menu.filter((_, i) => i !== index) },
      menu_trash: [...content.menu_trash, { id: `menu-${Date.now()}-${index}`, deleted_at: new Date().toISOString(), parent_href: null, type: item.type, label: item.label, href: item.href, ...(item.type === "category" ? { children: item.children } : {}) }],
    };
    void persistMenuChange(next, "آیتم منو به سطل زباله منتقل و در سرور ذخیره شد.");
  }
  function moveChildToTrash(parentIndex: number, childIndex: number) {
    const parent = content.header.menu[parentIndex];
    if (!parent || parent.type !== "category") return;
    const child = parent.children[childIndex];
    if (!child) return;
    const next: SiteContent = {
      ...content,
      header: { ...content.header, menu: content.header.menu.map((entry, i) => i === parentIndex && entry.type === "category" ? { ...entry, children: entry.children.filter((_, j) => j !== childIndex) } : entry) },
      menu_trash: [...content.menu_trash, { id: `child-${Date.now()}-${childIndex}`, deleted_at: new Date().toISOString(), parent_href: parent.href, type: "link", label: child.label, href: child.href }],
    };
    void persistMenuChange(next, "زیرمنو به سطل زباله منتقل و در سرور ذخیره شد.");
  }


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

  return <div className="radman-admin-content space-y-6">
    <section className="relative isolate overflow-hidden rounded-[28px] border border-white/[.09] bg-[radial-gradient(ellipse_at_82%_0%,rgba(212,175,55,.13),transparent_35%),linear-gradient(125deg,#142A40_0%,#0D1B2A_48%,#101A2B_100%)] p-6 shadow-[0_20px_65px_rgba(0,0,0,.18)] sm:p-8">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[.16]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px),linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px)", backgroundSize: "34px 34px", maskImage: "linear-gradient(135deg,black,transparent 75%)" }} />
      <div className="pointer-events-none absolute -left-16 -top-20 -z-10 h-64 w-64 rounded-full border border-[#D4AF37]/10" /><div className="pointer-events-none absolute -left-8 -top-12 -z-10 h-48 w-48 rounded-full border border-[#D4AF37]/10" />
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl"><div className="flex items-center gap-2"><span className="h-px w-7 bg-[#D4AF37]" /><p className="text-[9px] font-bold tracking-[.25em] text-[#E8CD79]" dir="ltr">WEBSITE CONTENT STUDIO</p></div><h1 className="mt-4 text-2xl font-black leading-relaxed text-white sm:text-3xl">{section === "header" ? "مدیریت هویت و هدر" : section === "menu" ? "مدیریت منوی اصلی" : section === "trash" ? "سطل زباله منو" : "مدیریت Hero و کارت‌ها"}</h1><p className="mt-2 max-w-xl text-[11px] leading-7 text-slate-400 sm:text-xs">تمام بخش‌های وب‌سایت را از یک فضای یکپارچه، دقیق و حرفه‌ای مدیریت کنید. تغییرات پس از ذخیره در پایگاه داده ثبت می‌شوند.</p></div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-2xl border border-white/[.09] bg-black/15 px-4 py-3"><p className="text-[8px] tracking-[.15em] text-slate-500" dir="ltr">ACTIVE SECTIONS</p><p className="mt-1 text-lg font-black text-white">03 <span className="text-[9px] font-medium text-slate-500">/ 07</span></p></div>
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
        {section === "header" && <section id="header" className="scroll-mt-28 adminlte-card overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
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
        </section>}
        {(section === "menu" || section === "trash") && section === "menu" && <section id="menu" className="adminlte-card overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <SectionHeading number="02" eyebrow="DYNAMIC NAVIGATION" title="ساختار منوی اصلی" description="دسته‌ها و پیوندهای مستقل را مدیریت کنید؛ آدرس دسته‌ها به‌صورت خودکار ساخته می‌شود." icon="☷" />
          <div className="border-t border-slate-200 bg-slate-50 px-5 py-6 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div><h3 className="text-[13px] font-black text-slate-800">ساختار منوی اصلی</h3><p className="mt-1 text-[10px] leading-6 text-slate-500">منو را به‌صورت درختی بسازید؛ هر دسته می‌تواند چند پیوند زیرمجموعه داشته باشد.</p><a href="/admin/content/trash" className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#E8D9B2] bg-[#FFF9E9] px-4 py-2.5 text-[11px] font-extrabold text-[#80621B] shadow-sm transition hover:-translate-y-0.5 hover:border-[#D4AF37] hover:bg-[#FFF3CE]">▣ سطل زباله <span className="rounded-full bg-rose-200 px-2 py-0.5 text-[9px]">{content.menu_trash.length}</span></a></div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => { setMenuDraft({ label: "", href: "", englishSlug: "" }); setMenuModal({ mode: "link" }); }} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-[11px] font-extrabold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-[#C5A34B] hover:bg-[#FFFCF4] hover:text-[#80621B]">+ پیوند مستقل</button>
                <button type="button" onClick={() => { setMenuDraft({ label: "", href: "", englishSlug: "" }); setMenuModal({ mode: "category" }); }} className="inline-flex items-center gap-2 rounded-xl bg-[#172B3D] px-4 py-3 text-[11px] font-extrabold text-white shadow-[0_5px_14px_rgba(15,35,52,.16)] transition hover:-translate-y-0.5 hover:bg-[#243F55] hover:shadow-lg">+ دسته جدید</button>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3">
              <label className="flex items-center gap-2 text-[11px] font-bold text-slate-700"><input type="checkbox" checked={selectedMenu.length > 0 && selectedMenu.length === content.header.menu.length + content.header.menu.reduce((n, item) => n + (item.type === "category" ? item.children.length : 0), 0)} onChange={(e) => setSelectedMenu(e.target.checked ? content.header.menu.flatMap((item, i) => ["root:" + i, ...(item.type === "category" ? item.children.map((_, j) => `child:${i}:${j}`) : [])]) : [])} className="h-4 w-4 accent-[#172B3D]" /> انتخاب همه موارد</label>
              <div className="flex items-center gap-2"><span className="text-[10px] text-slate-500">{selectedMenu.length} مورد انتخاب شده</span><button type="button" disabled={!selectedMenu.length || bulkBusy} onClick={() => void bulkMoveMenuToTrash()} className="radman-menu-action radman-menu-action-danger">انتقال انتخاب‌شده‌ها به سطل زباله</button></div>
            </div>
            <div className="mt-3 space-y-3">
              {content.header.menu.length === 0 && <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-9 text-center text-[11px] text-slate-500">هنوز موردی به منو اضافه نشده است. از «دسته جدید» یا «پیوند مستقل» شروع کنید.</div>}
              {content.header.menu.map((item, index) => <div key={index} draggable onDragStart={() => setDragRootIndex(index)} onDragOver={(e) => e.preventDefault()} onDrop={() => { if (dragRootIndex !== null && dragRootIndex !== index) { const next = [...content.header.menu]; const [moved] = next.splice(dragRootIndex, 1); next.splice(index, 0, moved); updateHeader("menu", next); } setDragRootIndex(null); }} onDragEnd={() => setDragRootIndex(null)} className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_3px_14px_rgba(15,23,42,.045)] transition duration-200 hover:border-[#D7C38F] hover:shadow-[0_10px_28px_rgba(15,23,42,.08)] ${dragRootIndex === index ? "opacity-50" : ""}`}>
                <div className="flex flex-wrap items-center gap-3 border-r-[3px] border-[#D4AF37] bg-gradient-to-l from-[#FAF8F1] to-white p-4 sm:p-5">
                  <input aria-label={`انتخاب ${item.label}`} type="checkbox" checked={selectedMenu.includes("root:" + index)} onChange={() => toggleSelection(selectedMenu, "root:" + index, setSelectedMenu)} className="h-4 w-4 accent-[#172B3D]" />
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#E9DFC5] bg-[#F8F3E6] text-lg text-[#92752F] shadow-sm">{item.type === "category" ? "▤" : "↗"}</span>
                  <div className="min-w-[120px] flex-1">
                    <div className="flex flex-wrap items-center gap-2"><span className="text-[13px] font-extrabold text-slate-800">{item.label}</span><span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-[9px] font-semibold text-slate-600">{item.type === "category" ? "دسته منو" : "پیوند مستقل"}</span></div>
                    <p dir="ltr" className="mt-1.5 truncate text-left text-[10px] font-medium text-slate-500">{item.href || (item.type === "category" ? "فقط عنوان دسته" : "")}</p>
                  </div>
                  {item.type === "category" && <button type="button" onClick={() => { setMenuDraft({ label: "", href: "", englishSlug: "" }); setMenuModal({ mode: "child", parentIndex: index }); }} className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9C58F] bg-[#FFFCF4] px-3 py-2 text-[10px] font-bold text-[#80621B] transition hover:border-[#B99A4C] hover:bg-[#F9F0D8]">+ افزودن زیرمنو</button>}
                  <span title="برای تغییر ترتیب، بکشید و رها کنید" className="cursor-grab select-none rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-slate-400 transition hover:border-slate-300 hover:text-slate-700 active:cursor-grabbing">⠿</span>
                  <button type="button" onClick={() => { setMenuDraft({ label: item.label, href: item.href, englishSlug: item.type === "category" ? item.href.split("/").filter(Boolean).at(-1) || "" : "" }); setMenuModal({ mode: item.type === "category" ? "edit-root-category" : "edit-root-link", parentIndex: index }); }} className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-[#B99A4C] hover:bg-[#FFF8E8] hover:text-[#80621B] hover:shadow-md" aria-label="ویرایش منو" title="ویرایش"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m14 5 5 5M4 20l4.2-.8L19 8.4a2.1 2.1 0 0 0-3-3L5.2 16.2 4 20Z"/></svg></button>
                  {item.type === "link" && <button type="button" onClick={() => updateHeader("menu", content.header.menu.map((entry, i) => i === index ? { type: "category", label: entry.label, href: entry.href, children: [] } : entry))} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[10px] font-bold text-slate-600 transition hover:border-[#B99A4C] hover:bg-[#FFF8E8] hover:text-[#80621B]">تبدیل به دسته</button>}
                  <button type="button" onClick={() => moveRootToTrash(index)} className="grid h-9 w-9 place-items-center rounded-xl border border-[#F0D4D4] bg-white text-[#B94A48] shadow-sm transition hover:-translate-y-0.5 hover:border-[#D98A86] hover:bg-[#FFF1F0] hover:text-[#963936] hover:shadow-md" aria-label="انتقال به سطل زباله" title="حذف"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 3v6m4-6v6"/></svg></button>
                </div>
                {item.type === "category" && <div className="border-t border-slate-100 bg-[#FBFCFD] px-4 py-4 sm:pl-6">
                  {(item.children || []).length === 0 && <p className="py-2 text-[9px] text-slate-500">زیرمنویی برای این دسته ثبت نشده است.</p>}
                  {(item.children || []).map((child, childIndex) => <div key={childIndex} draggable onDragStart={(e) => { e.stopPropagation(); setDragChild({ parentIndex: index, childIndex }); }} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.stopPropagation(); if (dragChild && dragChild.parentIndex === index && dragChild.childIndex !== childIndex) { updateHeader("menu", content.header.menu.map((entry, i) => { if (i !== index || entry.type !== "category") return entry; const children = [...entry.children]; const [moved] = children.splice(dragChild.childIndex, 1); children.splice(childIndex, 0, moved); return { ...entry, children }; })); } setDragChild(null); }} onDragEnd={() => setDragChild(null)} className={`mb-2 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-3 shadow-[0_1px_4px_rgba(15,23,42,.04)] transition last:mb-0 hover:border-[#D7C38F] ${dragChild?.parentIndex === index && dragChild.childIndex === childIndex ? "opacity-50" : ""}`}>
                    <input aria-label={`انتخاب ${child.label}`} type="checkbox" checked={selectedMenu.includes(`child:${index}:${childIndex}`)} onChange={() => toggleSelection(selectedMenu, `child:${index}:${childIndex}`, setSelectedMenu)} className="h-4 w-4 accent-[#172B3D]" />
                    <span className="text-[#A88A42]">↳</span><div className="min-w-[110px] flex-1"><p className="text-[11px] font-bold text-slate-800">{child.label}</p><p dir="ltr" className="mt-1.5 truncate text-left text-[10px] font-medium text-slate-500">{child.href}</p></div>
                    <span title="برای تغییر ترتیب، بکشید و رها کنید" className="cursor-grab select-none px-2 text-slate-400">⠿</span>
                    <button type="button" onClick={() => { setMenuDraft({ label: child.label, href: child.href, englishSlug: child.href.split("/").filter(Boolean).at(-1) || "" }); setMenuModal({ mode: "edit-child", parentIndex: index, childIndex }); }} className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-[#B99A4C] hover:bg-[#FFF8E8] hover:text-[#80621B]" aria-label="ویرایش زیرمنو" title="ویرایش"><svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m14 5 5 5M4 20l4.2-.8L19 8.4a2.1 2.1 0 0 0-3-3L5.2 16.2 4 20Z"/></svg></button>
                    <button type="button" onClick={() => moveChildToTrash(index, childIndex)} className="grid h-8 w-8 place-items-center rounded-lg border border-[#F0D4D4] bg-white text-[#B94A48] shadow-sm transition hover:border-[#D98A86] hover:bg-[#FFF1F0] hover:text-[#963936]" aria-label="انتقال زیرمنو به سطل زباله" title="حذف"><svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 3v6m4-6v6"/></svg></button>
                  </div>)}
                </div>}
              </div>)}
            </div>
            {menuModal && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="menu-dialog-title">
              <div className="w-full max-w-lg rounded-[22px] border border-slate-200/80 bg-white p-6 text-slate-800 shadow-[0_24px_80px_rgba(2,8,23,.32)] sm:p-7">
                <div className="flex items-start justify-between gap-3"><div><p className="text-[9px] font-bold tracking-[.16em] text-teal-700" dir="ltr">MENU BUILDER</p><h3 id="menu-dialog-title" className="mt-1 text-base font-black">{menuModal.mode === "category" ? "ایجاد دسته جدید" : menuModal.mode === "child" ? "افزودن پیوند به زیرمنو" : menuModal.mode === "edit-root-link" || menuModal.mode === "edit-root-category" || menuModal.mode === "edit-child" ? "ویرایش مورد منو" : "افزودن پیوند مستقل"}</h3><p className="mt-1 text-[10px] leading-5 text-slate-500">{menuModal.mode === "category" ? "عنوان فارسی و شناسه انگلیسی دسته را وارد کنید؛ مسیر صفحه خودکار ساخته می‌شود." : menuModal.mode.includes("child") ? "برای زیرمنو عنوان و شناسه انگلیسی وارد کنید؛ لینک به‌صورت خودکار ساخته می‌شود." : "عنوان و آدرس مقصد این پیوند را مشخص کنید."}</p></div><button type="button" onClick={() => setMenuModal(null)} className="rounded-lg px-2 py-1 text-slate-400 hover:bg-slate-100">✕</button></div>
                <div className="mt-5 space-y-4">
                  <label className="block"><span className="text-[10px] font-bold text-slate-600">عنوان نمایشی</span><input autoFocus value={menuDraft.label} onChange={(e) => setMenuDraft({ ...menuDraft, label: e.target.value })} placeholder={menuModal.mode === "category" ? "مثلاً آموزش و آکادمی" : "مثلاً دوره‌های آموزشی"} className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs outline-none focus:border-teal-600 focus:bg-white" /></label>
                  {(menuModal.mode === "category" || menuModal.mode === "edit-root-category" || menuModal.mode.includes("child")) && <label className="block"><span className="text-[10px] font-bold text-slate-600">شناسه انگلیسی برای لینک خودکار</span><input dir="ltr" value={menuDraft.englishSlug} onChange={(e) => setMenuDraft({ ...menuDraft, englishSlug: slugifyEnglish(e.target.value) })} placeholder={menuModal.mode.includes("child") ? "web-development" : "academy"} className="mt-2 h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-left text-xs text-slate-800 outline-none focus:border-teal-600 focus:bg-white" /><span dir="ltr" className="mt-1.5 block text-[9px] text-slate-400">{menuModal.mode.includes("child") ? "آدرس زیرمنو به مسیر دسته اضافه می‌شود" : "/pages/" + (menuDraft.englishSlug || "your-category")}</span></label>}{!menuModal.mode.includes("child") && menuModal.mode !== "category" && menuModal.mode !== "edit-root-category" && <label className="block"><span className="text-[10px] font-bold text-slate-600">آدرس مقصد</span><input dir="ltr" value={menuDraft.href} onChange={(e) => setMenuDraft({ ...menuDraft, href: e.target.value })} placeholder="/academy/courses" className="mt-2 h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-left text-xs text-slate-800 outline-none focus:border-teal-600 focus:bg-white" /></label>}
                </div>
                <div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setMenuModal(null)} className="rounded-lg border border-slate-200 px-4 py-2.5 text-[10px] font-bold text-slate-600">انصراف</button><button type="button" disabled={!menuDraft.label.trim() || ((menuModal.mode === "category" || menuModal.mode === "edit-root-category" || menuModal.mode.includes("child")) && !menuDraft.englishSlug.trim()) || (!menuModal.mode.includes("child") && menuModal.mode !== "category" && menuModal.mode !== "edit-root-category" && !menuDraft.href.trim())} onClick={() => {
                  const label = menuDraft.label.trim(), href = menuDraft.href.trim(), slug = slugifyEnglish(menuDraft.englishSlug);
                  if (menuModal.mode === "category") updateHeader("menu", [...content.header.menu, { type: "category", label, href: createPageHref(slug, content.header.menu), children: [] }]);
                  else if (menuModal.mode === "link") updateHeader("menu", [...content.header.menu, { type: "link", label, href }]);
                  else if (menuModal.mode === "child") updateHeader("menu", content.header.menu.map((entry, i) => i === menuModal.parentIndex && entry.type === "category" ? { ...entry, children: [...entry.children, { type: "link", label, href: entry.href + "/" + slug }] } : entry));
                  else if (menuModal.mode === "edit-root-link") updateHeader("menu", content.header.menu.map((entry, i) => i === menuModal.parentIndex ? { ...entry, label, href } : entry));
                  else if (menuModal.mode === "edit-root-category") updateHeader("menu", content.header.menu.map((entry, i) => i === menuModal.parentIndex && entry.type === "category" ? { ...entry, label, href: createPageHref(slug, content.header.menu.filter((_, j) => j !== i)) } : entry));
                  else updateHeader("menu", content.header.menu.map((entry, i) => i === menuModal.parentIndex && entry.type === "category" ? { ...entry, children: entry.children.map((child, j) => j === menuModal.childIndex ? { type: "link", label, href: entry.href + "/" + slug } : child) } : entry));
                  setMenuModal(null);
                }} className="rounded-xl bg-[#172B3D] px-5 py-3 text-[11px] font-extrabold text-white shadow-sm transition hover:bg-[#243F55] disabled:cursor-not-allowed disabled:opacity-40">افزودن به منو</button></div>
              </div>
            </div>}
          </div>
        </section>}

        {section === "trash" && <section className="adminlte-card overflow-hidden rounded-xl border shadow-sm">
          <SectionHeading number="04" eyebrow="MENU RECYCLE BIN" title="سطل زباله منو و دسته‌بندی‌ها" description="موارد حذف‌شده را بازیابی کنید یا برای همیشه از پایگاه داده پاک کنید." icon="▣" />
          <div className="space-y-3 p-5 sm:p-7">
            {content.menu_trash.length > 0 && <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <label className="flex items-center gap-2 text-[11px] font-bold text-slate-700"><input type="checkbox" checked={selectedTrash.length === content.menu_trash.length && content.menu_trash.length > 0} onChange={(e) => setSelectedTrash(e.target.checked ? content.menu_trash.map((item) => item.id) : [])} className="h-4 w-4 accent-[#172B3D]" /> انتخاب همه موارد</label>
              <div className="flex flex-wrap items-center gap-2"><span className="text-[10px] text-slate-500">{selectedTrash.length} مورد انتخاب شده</span><button type="button" disabled={!selectedTrash.length || bulkBusy} onClick={() => restoreTrashItems(selectedTrash)} className="radman-menu-action radman-menu-action-primary">بازیابی انتخاب‌شده‌ها</button><button type="button" disabled={!selectedTrash.length || bulkBusy} onClick={() => permanentlyDeleteTrashItems(selectedTrash)} className="radman-menu-action radman-menu-action-danger">حذف دائمی انتخاب‌شده‌ها</button></div>
            </div>
            {content.menu_trash.length === 0 && <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-10 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-xl text-slate-400">▣</div><p className="mt-3 text-sm font-bold text-slate-700">سطل زباله خالی است</p><p className="mt-1 text-xs text-slate-500">مواردی که از منو حذف شوند اینجا نمایش داده می‌شوند.</p></div>}
            {content.menu_trash.map((item) => <article key={item.id} className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <input aria-label={`انتخاب ${item.label}`} type="checkbox" checked={selectedTrash.includes(item.id)} onChange={() => toggleSelection(selectedTrash, item.id, setSelectedTrash)} className="h-4 w-4 accent-[#172B3D]" />
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-lg text-slate-500">▤</span>
              <div className="min-w-[150px] flex-1"><div className="flex items-center gap-2"><p className="text-sm font-bold text-slate-800">{item.label}</p><span className="rounded bg-slate-100 px-2 py-1 text-[9px] text-slate-500">{item.type === "category" ? "دسته" : item.parent_href ? "زیرمنو" : "پیوند"}</span></div><p dir="ltr" className="mt-1 text-left text-[10px] text-slate-500">{item.href}</p><p className="mt-1 text-[9px] text-slate-400">حذف‌شده در {new Date(item.deleted_at).toLocaleString("fa-IR")}</p></div>
              <button type="button" onClick={() => restoreTrashItems([item.id])} className="radman-menu-action radman-menu-action-primary">بازیابی</button>
              <button type="button" onClick={() => permanentlyDeleteTrashItems([item.id])} className="radman-menu-action radman-menu-action-danger">حذف دائمی</button>
            </article>)}
            {content.menu_trash.length > 0 && <div className="flex justify-end border-t border-slate-200 pt-4"><button type="button" onClick={() => { if (window.confirm("تمام موارد سطل زباله برای همیشه حذف شوند؟")) setContent((current) => ({ ...current, menu_trash: [] })); }} className="rounded-lg bg-rose-600 px-4 py-2.5 text-[10px] font-bold text-white hover:bg-rose-700">خالی کردن سطل زباله</button></div>}
          </div>
        </section>}

        {section === "hero" && <>
        <details open className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"><summary className="flex cursor-pointer list-none items-center justify-between bg-slate-100 px-5 py-4 text-sm font-bold text-slate-800 transition hover:bg-slate-200"><span>01 · محتوای اصلی Hero</span><span className="text-sky-700">⌄</span></summary>
        <section id="hero" className="scroll-mt-28 adminlte-card overflow-hidden rounded-xl border-0 bg-white shadow-none">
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

        </details>
        <details className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"><summary className="flex cursor-pointer list-none items-center justify-between bg-slate-100 px-5 py-4 text-sm font-bold text-slate-800 transition hover:bg-slate-200"><span>02 · باکس‌های زیر محتوای سمت راست</span><span className="text-sky-700">⌄</span></summary>
        <section id="hero-feature-cards" className="scroll-mt-28 adminlte-card overflow-hidden rounded-xl border-0 bg-white shadow-none">
          <SectionHeading number="03" eyebrow="HERO FEATURE CARDS" title="۴ باکس زیر محتوای سمت راست" description="عنوان، توضیح، نماد، لینک و نمایش هر کارت را جداگانه مدیریت کنید." icon="▦" />
          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-8">{content.hero.feature_cards.map((card, index) => <article key={index} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"><div className="mb-4 flex items-center justify-between"><span className="text-[9px] font-bold tracking-[.18em] text-sky-700" dir="ltr">FEATURE {String(index + 1).padStart(2, "0")}</span><label className="flex items-center gap-2 text-[10px] text-slate-500"><input type="checkbox" checked={card.enabled} onChange={(e) => updateHeroCard("feature_cards", index, "enabled", e.target.checked)} className="accent-[#D4AF37]" />نمایش در سایت</label></div><div className="grid grid-cols-[76px_1fr] gap-3"><IconPicker value={card.icon} onChange={(v) => updateHeroCard("feature_cards", index, "icon", v)} /><Field label="عنوان" value={card.title} onChange={(v) => updateHeroCard("feature_cards", index, "title", v)} /></div><div className="mt-4 grid gap-3"><Field label="توضیح کوتاه" value={card.description} onChange={(v) => updateHeroCard("feature_cards", index, "description", v)} /><FontPicker value={card.font_family || "IRANSans"} onChange={(v) => updateHeroCard("feature_cards", index, "font_family", v)} /><Field label="لینک مقصد" value={card.href} onChange={(v) => updateHeroCard("feature_cards", index, "href", v)} dir="ltr" /></div></article>)}</div>
          <div className="border-t border-slate-200 p-5"><button type="button" onClick={() => addHeroCard("feature_cards")} className="rounded-xl border border-[#D4AF37]/30 px-4 py-3 text-xs font-bold text-white transition hover:bg-[#D4AF37]/10">+ افزودن باکس جدید</button></div>
        </section>

        </details>
        <details className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"><summary className="flex cursor-pointer list-none items-center justify-between bg-slate-100 px-5 py-4 text-sm font-bold text-slate-800 transition hover:bg-slate-200"><span>03 · باکس‌های شناور روی تصویر سمت چپ</span><span className="text-sky-700">⌄</span></summary>
        <section id="hero-callout-cards" className="scroll-mt-28 adminlte-card overflow-hidden rounded-xl border-0 bg-white shadow-none">
          <SectionHeading number="04" eyebrow="FLOATING IMAGE CARDS" title="۴ باکس شناور روی تصویر سمت چپ" description="عنوان انگلیسی، توضیح فارسی، آیکون، لینک و وضعیت نمایش کارت‌های شناور." icon="✧" />
          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-8">{content.hero.callout_cards.map((card, index) => <article key={index} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"><div className="mb-4 flex items-center justify-between"><span className="text-[9px] font-bold tracking-[.18em] text-sky-700" dir="ltr">FLOATING 0{index + 1}</span><label className="flex items-center gap-2 text-[10px] text-slate-500"><input type="checkbox" checked={card.enabled} onChange={(e) => updateHeroCard("callout_cards", index, "enabled", e.target.checked)} className="accent-[#D4AF37]" />نمایش در سایت</label></div><div className="grid grid-cols-[76px_1fr] gap-3"><IconPicker value={card.icon} onChange={(v) => updateHeroCard("callout_cards", index, "icon", v)} /><Field label="عنوان انگلیسی" value={card.title} onChange={(v) => updateHeroCard("callout_cards", index, "title", v)} dir="ltr" /></div><div className="mt-4 grid gap-3"><Field label="توضیح فارسی" value={card.description} onChange={(v) => updateHeroCard("callout_cards", index, "description", v)} /><FontPicker value={card.font_family || "IRANSans"} onChange={(v) => updateHeroCard("callout_cards", index, "font_family", v)} /><Field label="لینک مقصد" value={card.href} onChange={(v) => updateHeroCard("callout_cards", index, "href", v)} dir="ltr" /></div></article>)}</div>
          <div className="border-t border-slate-200 p-5"><button type="button" onClick={() => addHeroCard("callout_cards")} className="rounded-xl border border-[#D4AF37]/30 px-4 py-3 text-xs font-bold text-white transition hover:bg-[#D4AF37]/10">+ افزودن باکس جدید</button></div>
        </section>
        </details>
        </>}
        <div className="flex flex-col justify-between gap-3 rounded-[20px] border border-[#D4AF37]/15 bg-gradient-to-l from-[#D4AF37]/[.075] to-transparent p-5 sm:flex-row sm:items-center"><div><p className="text-[11px] font-bold text-[#E8CD79]">ذخیره‌سازی امن در سرور</p><p className="mt-1 text-[9px] leading-6 text-slate-500">اطلاعات با نشست Sanctum ارسال و در Laravel اعتبارسنجی می‌شوند.</p></div><button onClick={save} disabled={saving} className="rounded-xl bg-[#D4AF37] px-5 py-3 text-[10px] font-black text-[#101820] transition hover:brightness-110 disabled:opacity-60">{saving ? "در حال ذخیره..." : "ذخیره نهایی"}</button></div>
      </div>

      <aside className="hidden xl:block">
        <div className="sticky top-28 space-y-3">
          <div className="rounded-[20px] border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-[8px] font-bold tracking-[.2em] text-slate-400" dir="ltr">QUICK NAVIGATION</p><p className="mt-2 text-[11px] font-bold text-slate-800">دسترسی سریع به بخش‌ها</p>
            {[
              { href: "/admin/content/header", label: "هویت و هدر", desc: "نام برند و لوگو", icon: "⌑", number: "01", active: section === "header" },
              { href: "/admin/content/menu", label: "منوی اصلی", desc: "دسته‌ها و پیوندهای سایت", icon: "☷", number: "02", active: section === "menu" },
              { href: "/admin/content/hero", label: "بخش Hero", desc: "محتوای اصلی و کارت‌ها", icon: "✧", number: "03", active: section === "hero" },
              { href: "/admin/content/trash", label: "سطل زباله", desc: "بازیابی و حذف دائمی", icon: "▣", number: "04", active: section === "trash" },
            ].map((item) => <a key={item.number} href={item.href} aria-current={item.active ? "page" : undefined} className={`mt-2 flex items-center gap-3 rounded-xl border p-3 transition ${item.active ? "border-teal-200 bg-teal-50 shadow-sm" : "border-slate-100 bg-slate-50 hover:border-slate-200 hover:bg-slate-100"}`}><span className={`grid h-8 w-8 place-items-center rounded-lg ${item.active ? "bg-teal-100 text-teal-800" : "bg-white text-slate-500"}`}>{item.icon}</span><span className="flex-1"><span className={`block text-[10px] font-bold ${item.active ? "text-teal-900" : "text-slate-700"}`}>{item.label}</span><span className="mt-1 block text-[8px] text-slate-500">{item.desc}</span></span><span className={`text-[9px] ${item.active ? "text-teal-700" : "text-slate-400"}`}>{item.number}</span></a>)}
          </div>
          <div className="rounded-[20px] border border-white/[.07] bg-gradient-to-br from-[#142A40] to-[#0B1725] p-4"><div className="flex items-center justify-between"><span className="text-[8px] tracking-[.16em] text-slate-500" dir="ltr">CONTENT STATUS</span><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /></div><p className="mt-3 text-2xl font-black text-white">03<span className="mr-1 text-[11px] text-slate-500">/ 07</span></p><p className="mt-1 text-[9px] text-slate-500">بخش آماده مدیریت</p><div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[.07]"><div className="h-full w-[42.85%] rounded-full bg-gradient-to-l from-[#D4AF37] to-[#F1D98A]" /></div></div>
        </div>
      </aside>
    </div>
  </div>;
}
