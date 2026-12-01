"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  deleteAdminService,
  deleteAdminSolution,
  getAdminServices,
  getAdminSolutions,
  type AdminService,
  type AdminSolution,
} from "@/lib/admin-api";

type ContentItem = AdminService | AdminSolution;
type ContentKind = "services" | "solutions";

const iconClass = "h-4 w-4";

function SearchIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClass} aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>;
}
function RefreshIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClass} aria-hidden="true"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.7-2L20 12M4 12l2.7 5a7 7 0 0 0 11.7-2"/></svg>;
}
function EditIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClass} aria-hidden="true"><path d="m14 5 5 5M4 20l4.2-.8L19 8.4a2.1 2.1 0 0 0-3-3L5.2 16.2 4 20Z"/></svg>;
}
function TrashIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClass} aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m4 4v5m4-5v5"/></svg>;
}
function ExternalIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClass} aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>;
}

export default function ContentIndex({ kind }: { kind: ContentKind }) {
  const isServices = kind === "services";
  const basePath = isServices ? "/admin/services" : "/admin/solutions";
  const publicPath = isServices ? "/services/" : "/solutions/";
  const title = isServices ? "حوزه‌های تخصصی" : "راهکارهای سازمانی";
  const eyebrow = isServices ? "SERVICES / CONTENT MANAGEMENT" : "ENTERPRISE SOLUTIONS / CMS";
  const description = isServices
    ? "هر حوزه یک صفحه مستقل دارد؛ ساختار، محتوا و وضعیت انتشار را از این بخش مدیریت کنید."
    : "صفحات راهکارهای سازمانی را با محتوای اختصاصی، بلوک‌های پویا و انتشار کنترل‌شده مدیریت کنید.";

  const [items, setItems] = useState<ContentItem[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | "published" | "draft">("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = isServices ? await getAdminServices() : await getAdminSolutions();
      setItems(response.data);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "دریافت اطلاعات با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  }, [isServices]);

  useEffect(() => {
    let active = true;

    async function fetchInitialItems() {
      try {
        const response = isServices ? await getAdminServices() : await getAdminSolutions();
        if (active) setItems(response.data);
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : "دریافت اطلاعات با خطا مواجه شد.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void fetchInitialItems();
    return () => { active = false; };
  }, [isServices]);

  const counts = useMemo(() => ({
    all: items.length,
    published: items.filter((item) => item.enabled).length,
    draft: items.filter((item) => !item.enabled).length,
  }), [items]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return items
      .filter((item) => status === "all" || (status === "published" ? item.enabled : !item.enabled))
      .filter((item) => !normalized || [item.title, item.slug, item.description, item.english_title]
        .some((value) => value?.toLocaleLowerCase().includes(normalized)))
      .sort((a, b) => a.sort_order - b.sort_order);
  }, [items, query, status]);

  async function remove(item: ContentItem) {
    const label = isServices ? "حوزه تخصصی" : "راهکار";
    if (!window.confirm(`آیا از حذف «${item.title}» مطمئن هستید؟ این عملیات صفحه را از وب‌سایت حذف می‌کند.`)) return;

    setBusyId(item.id);
    setError("");
    try {
      if (isServices) await deleteAdminService(item.id);
      else await deleteAdminSolution(item.id);
      setItems((current) => current.filter((entry) => entry.id !== item.id));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : `حذف ${label} انجام نشد.`);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div dir="rtl" className="mx-auto max-w-6xl space-y-6">
      <header className="relative overflow-hidden rounded-[24px] border border-[#D4AF37]/15 bg-gradient-to-l from-[#172B43] via-[#122238] to-[#101B2B] p-6 sm:p-8">
        <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-[#D4AF37]/[.07] blur-3xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-5">
          <div>
            <p dir="ltr" className="text-[10px] font-semibold tracking-[.22em] text-[#D4AF37]">{eyebrow}</p>
            <h1 className="mt-3 text-2xl font-black text-white sm:text-3xl">{title}</h1>
            <p className="mt-2 max-w-2xl text-xs leading-7 text-slate-400 sm:text-sm">{description}</p>
          </div>
          <Link href={basePath + "/new"} className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-xs font-extrabold text-[#111B27] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-[#E8CD79]">
            <span className="text-lg leading-none">＋</span>
            {isServices ? "افزودن حوزه تخصصی" : "افزودن راهکار"}
          </Link>
        </div>
      </header>

      {error && <div role="alert" className="flex items-start justify-between gap-3 rounded-xl border border-rose-400/20 bg-rose-400/[.07] px-4 py-3 text-xs leading-6 text-rose-200"><span>{error}</span><button type="button" onClick={() => setError("")} aria-label="بستن پیام خطا" className="text-lg leading-none text-rose-200/70 hover:text-white">×</button></div>}

      <section className="overflow-hidden rounded-2xl border border-white/[.08] bg-[#101D2D] shadow-[0_16px_50px_rgba(0,0,0,.12)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[.07] px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-sm font-bold text-white">فهرست محتوا</h2>
            <p className="mt-1 text-[10px] text-slate-500">برای ورود به ویرایشگر، ردیف یا آیکون مداد را انتخاب کنید.</p>
          </div>
          <button type="button" onClick={() => void load()} disabled={loading} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-[10px] text-slate-300 transition hover:border-[#D4AF37]/30 hover:text-[#E8CD79] disabled:opacity-40"><RefreshIcon/> بروزرسانی</button>
        </div>

        <div className="grid gap-3 border-b border-white/[.07] p-4 sm:grid-cols-[minmax(220px,1fr)_auto] sm:items-center sm:px-6">
          <label className="relative block">
            <span className="sr-only">جست‌وجوی محتوا</span>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"><SearchIcon/></span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جست‌وجو بر اساس عنوان یا شناسه..." className="w-full rounded-xl border border-white/[.09] bg-[#0B1726] py-3 pr-10 pl-4 text-xs text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-[#D4AF37]/45"/>
          </label>
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[.07] bg-[#0B1726] p-1">
            {([
              ["all", "همه", counts.all],
              ["published", "منتشرشده", counts.published],
              ["draft", "پیش‌نویس", counts.draft],
            ] as const).map(([value, label, count]) => (
              <button key={value} type="button" onClick={() => setStatus(value)} className={`rounded-lg px-3 py-2 text-[10px] transition ${status === value ? "bg-[#D4AF37]/15 font-bold text-[#E8CD79]" : "text-slate-500 hover:text-slate-200"}`}>
                {label}<span className="mr-1.5 tabular-nums opacity-70">{count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="hidden grid-cols-[52px_minmax(0,1fr)_130px_112px] items-center gap-4 bg-white/[.025] px-6 py-3 text-[9px] font-bold tracking-wider text-slate-500 sm:grid">
          <span>ردیف</span><span>عنوان و شناسه صفحه</span><span>وضعیت انتشار</span><span className="text-center">عملیات</span>
        </div>

        {loading ? (
          <div className="space-y-3 p-5">{[1,2,3].map((n) => <div key={n} className="h-[68px] animate-pulse rounded-xl bg-white/[.035]"/>)}</div>
        ) : filtered.length ? (
          <div>
            {filtered.map((item, index) => (
              <div key={item.id} className="group grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-3 border-t border-white/[.055] px-4 py-4 transition hover:bg-white/[.025] sm:grid-cols-[52px_minmax(0,1fr)_130px_112px] sm:gap-4 sm:px-6">
                <span className="text-[10px] tabular-nums text-slate-600">{String(index + 1).padStart(2, "0")}</span>
                <Link href={basePath + "/" + item.id} className="flex min-w-0 items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#D4AF37]/10 bg-[#D4AF37]/[.06] text-lg text-[#E8CD79]">{item.icon || "◈"}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-slate-100 transition group-hover:text-[#E8CD79]">{item.title}</span>
                    <span dir="ltr" className="mt-1 block truncate text-left text-[10px] text-slate-500">{item.slug}</span>
                  </span>
                </Link>
                <span className="col-start-2 row-start-2 inline-flex w-fit items-center gap-1.5 text-[10px] sm:col-start-3 sm:row-start-1">
                  <i className={`h-1.5 w-1.5 rounded-full ${item.enabled ? "bg-emerald-400" : "bg-slate-500"}`}/>
                  <span className={item.enabled ? "text-emerald-300" : "text-slate-500"}>{item.enabled ? "منتشرشده" : "پیش‌نویس"}</span>
                </span>
                <div className="col-start-3 row-start-1 flex items-center justify-end gap-1 sm:col-start-4 sm:justify-center">
                  <Link href={publicPath + item.slug} target="_blank" rel="noreferrer" title="مشاهده صفحه عمومی" aria-label={`مشاهده صفحه ${item.title}`} className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition hover:bg-cyan-300/10 hover:text-cyan-200"><ExternalIcon/></Link>
                  <Link href={basePath + "/" + item.id} title="ویرایش محتوا" aria-label={`ویرایش ${item.title}`} className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition hover:bg-[#D4AF37]/10 hover:text-[#E8CD79]"><EditIcon/></Link>
                  <button type="button" onClick={() => void remove(item)} disabled={busyId === item.id} title="حذف صفحه" aria-label={`حذف ${item.title}`} className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 transition hover:bg-rose-400/10 hover:text-rose-300 disabled:opacity-40"><TrashIcon/></button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-white/[.08] bg-white/[.025] text-xl text-slate-500">⌕</span>
            <p className="mt-4 text-sm font-bold text-slate-300">{items.length ? "موردی با این فیلتر پیدا نشد." : "هنوز محتوایی ثبت نشده است."}</p>
            <p className="mt-2 text-[11px] text-slate-500">{items.length ? "عبارت جست‌وجو یا وضعیت انتشار را تغییر دهید." : "با افزودن اولین مورد، ساخت صفحه اختصاصی را آغاز کنید."}</p>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-white/[.07] bg-white/[.015] px-5 py-3 text-[10px] text-slate-500 sm:px-6">
          <span>{filtered.length} مورد از {items.length} مورد</span>
          <span dir="ltr" className="tracking-[.14em]">RADMAN CONTENT STUDIO</span>
        </div>
      </section>
    </div>
  );
}
