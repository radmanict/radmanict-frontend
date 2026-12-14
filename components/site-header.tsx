"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { fetchPublicSiteContent, type PublicMenuItem, type PublicMenuLink } from "@/lib/public-content";

type SearchResult = { title: string; excerpt: string; category: string; type: string; url: string; score?: number };
const EN_LABELS: Record<string, string> = {
  "صفحه اصلی":"Home","خدمات":"Services","راهکارهای سازمانی":"Enterprise Solutions","درباره رادمان":"About Radman","آموزش و آکادمی":"Academy","وبلاگ":"Journal","ارتباط با ما":"Contact",
  "شبکه و زیرساخت":"Network & Infrastructure","امنیت و نظارت هوشمند":"Security & Smart Surveillance","توسعه نرم‌افزار و وب":"Software & Web Development","هوش مصنوعی و داده":"AI & Data","سرور و دیتاسنتر":"Servers & Data Centers","مشاوره و راهکار سازمانی":"Enterprise IT Consulting","پشتیبانی و نگهداری IT":"IT Support & Maintenance",
  "شهرداری‌ها و سازمان‌های عمومی":"Municipalities & Public Sector","شرکت‌ها و کسب‌وکارها":"Businesses & Enterprises","مراکز آموزشی و درمانی":"Education & Healthcare","پروژه‌های زیرساختی":"Infrastructure Projects",
  "صفحه اصلی آکادمی":"Academy Home","همه دوره‌های آموزشی":"All Courses","کلاس‌های آنلاین":"Live Classes","دوره‌های ویدیویی":"Video Courses","دسته‌بندی دوره‌ها":"Course Categories","اساتید آکادمی":"Instructors","اشتراک ویژه":"Premium Membership",
};
function localizedMenu(items: PublicMenuItem[]): PublicMenuItem[] {
  return items.map((item) => ({
    ...item,
    label: EN_LABELS[item.label] || item.label,
    href: item.href,
    ...(item.type === "category" ? { children: item.children.map((child) => ({ ...child, label: EN_LABELS[child.label] || child.label })) } : {}),
  }));
}
function localePath(path: string, locale: "fa" | "en") {
  const clean = path.replace(/^\/(?:fa|en)(?=\/|$)/, "") || "/";
  return locale === "fa" ? (clean === "/" ? "/fa" : "/fa" + clean) : (clean === "/" ? "/en" : "/en" + clean);
}
const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");

const links: PublicMenuItem[] = [
  { type: "link", label: "صفحه اصلی", href: "/" },
  { type: "category", label: "خدمات", href: "/services", children: [] },
  { type: "link", label: "راهکارهای سازمانی", href: "/solutions" },
  { type: "link", label: "درباره رادمان", href: "/about" },
  { type: "category", label: "آموزش و آکادمی", href: "/academy", children: [] },
  { type: "link", label: "وبلاگ", href: "/blog" },
  { type: "link", label: "ارتباط با ما", href: "/#contact" },
];

const serviceMenuChildren: PublicMenuLink[] = [
  { type: "link", label: "شبکه و زیرساخت", href: "/services/network-infrastructure" },
  { type: "link", label: "امنیت و نظارت هوشمند", href: "/services/security-surveillance" },
  { type: "link", label: "توسعه نرم‌افزار و وب", href: "/services/software-web-development" },
  { type: "link", label: "هوش مصنوعی و داده", href: "/services/artificial-intelligence-data" },
  { type: "link", label: "سرور و دیتاسنتر", href: "/services/servers-datacenter" },
  { type: "link", label: "مشاوره و راهکار سازمانی", href: "/services/enterprise-it-consulting" },
  { type: "link", label: "پشتیبانی و نگهداری IT", href: "/services/it-support-maintenance" },
];


const solutionMenuChildren: PublicMenuLink[] = [
  { type: "link", label: "شهرداری‌ها و سازمان‌های عمومی", href: "/solutions/public-sector" },
  { type: "link", label: "شرکت‌ها و کسب‌وکارها", href: "/solutions/enterprise" },
  { type: "link", label: "مراکز آموزشی و درمانی", href: "/solutions/education-health" },
  { type: "link", label: "پروژه‌های زیرساختی", href: "/solutions/infrastructure-projects" },
];

function withSolutionMenu(items: PublicMenuItem[]): PublicMenuItem[] {
  return items.map((item) => item.label === "راهکارهای سازمانی"
    ? { type: "category", label: item.label, href: "/solutions", children: [...solutionMenuChildren, ...(item.type === "category" ? item.children.filter((child) => !solutionMenuChildren.some((solution) => solution.href === child.href)) : [])] }
    : item);
}

const academyMenuChildren: PublicMenuLink[] = [
  { type: "link", label: "صفحه اصلی آکادمی", href: "/academy" },
  { type: "link", label: "همه دوره‌های آموزشی", href: "/academy/courses" },
  { type: "link", label: "کلاس‌های آنلاین", href: "/academy/online" },
  { type: "link", label: "دوره‌های ویدیویی", href: "/academy/video" },
  { type: "link", label: "دسته‌بندی دوره‌ها", href: "/academy/categories" },
  { type: "link", label: "اساتید آکادمی", href: "/academy/instructors" },
  { type: "link", label: "اشتراک ویژه", href: "/academy/membership" },
];

function withAcademyMenu(items: PublicMenuItem[]): PublicMenuItem[] {
  return items.map((item) => item.label === "آموزش و آکادمی"
    ? { type: "link", label: item.label, href: "/academy" }
    : item);
}

function withServiceMenu(items: PublicMenuItem[]): PublicMenuItem[] {
  return items.map((item) => item.type === "category" && item.label === "خدمات"
    ? { ...item, href: "/services", children: [...serviceMenuChildren, ...item.children.filter((child) => !serviceMenuChildren.some((service) => service.href === child.href))] }
    : item);
}

function UserIcon() { return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.7-3.3 3.2-5 7-5s6.3 1.7 7 5"/></svg>; }
function UserPlusIcon() { return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M2.8 20c.6-3.2 2.7-4.8 6.2-4.8 1.4 0 2.6.3 3.5.8M18 8v8m-4-4h8"/></svg>; }

function SearchIcon() {
  return <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>;
}

export default function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [siteLinks, setSiteLinks] = useState(links);
  const [brandName, setBrandName] = useState("RADMAN");
  const [brandSubtitle, setBrandSubtitle] = useState("ICT SOLUTIONS");
  const [brandLogo, setBrandLogo] = useState("/brand/radman-mark.svg");
  const [query, setQuery] = useState("");
  const [matches, setMatches] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [focused, setFocused] = useState(false);
  const [mode, setMode] = useState<"auto" | "light" | "dark">("auto");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [locale, setLocale] = useState<"fa" | "en">("fa");
  const displayLinks = useMemo<PublicMenuItem[]>(() => locale === "en" ? localizedMenu(siteLinks) : siteLinks, [locale, siteLinks]);
  const quickMatches = useMemo<SearchResult[]>(() => displayLinks.flatMap((item) => {
    const own = [{ title: item.label, excerpt: "رفتن به بخش سایت", category: "دسترسی سریع", type: "menu", url: localePath(item.href, locale) }];
    const children = item.type === "category" ? item.children.map((child) => ({ title: child.label, excerpt: "زیرمجموعه " + item.label, category: item.label, type: "menu", url: localePath(child.href, locale) })) : [];
    return [...own, ...children];
  }).slice(0, 5), [displayLinks, locale]);

  useEffect(() => {
    const normalized = query.trim();
    if (normalized.length < 2) {
      setMatches([]);
      setSearching(false);
      setSearchError(false);
      setSelectedIndex(0);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setSearching(true);
      setSearchError(false);
      setMatches([]);
      setSelectedIndex(0);
      try {
        const response = await fetch(`${API_URL}/api/v1/search?q=${encodeURIComponent(normalized)}`, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Search request failed");
        const payload = await response.json();
        if (!Array.isArray(payload.data)) throw new Error("Invalid search response");
        setMatches(payload.data);
        setSelectedIndex(0);
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          setMatches([]);
          setSearchError(true);
        }
      } finally {
        if (!controller.signal.aborted) setSearching(false);
      }
    }, 220);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const visibleMatches = query.trim().length === 0 ? quickMatches : query.trim().length >= 2 ? matches : [];

  useEffect(() => {
    let active = true;
    fetchPublicSiteContent().then((data) => {
      if (!active || !data?.header) return;
      setSiteLinks(withAcademyMenu(withSolutionMenu(withServiceMenu(data.header.menu))));
      setBrandName(data.header.brand_name);
      setBrandSubtitle(data.header.brand_subtitle);
      setBrandLogo(data.header.logo);
    });
    const savedLocale = window.localStorage.getItem("radman-locale");
    const cookieLocale = document.cookie.split("; ").find((item) => item.startsWith("radman-locale="))?.split("=")[1];
    const pathLocale = window.location.pathname.match(/^\/(en|fa)(?:\/|$)/)?.[1];
    const initialLocale = pathLocale === "en" || (!pathLocale && (cookieLocale === "en" || savedLocale === "en")) ? "en" : "fa";
    setLocale(initialLocale);
    document.documentElement.lang = initialLocale;
    document.documentElement.dir = initialLocale === "en" ? "ltr" : "rtl";
    document.documentElement.dataset.locale = initialLocale;

    const saved = window.localStorage.getItem("radman-theme-mode");
    const initialMode = saved === "light" || saved === "dark" || saved === "auto" ? saved : "auto";
    setMode(initialMode);

    const applyTheme = (selectedMode: "auto" | "light" | "dark") => {
      const resolved = selectedMode === "auto"
        ? (new Date().getHours() >= 7 && new Date().getHours() < 19 ? "light" : "dark")
        : selectedMode;
      setTheme(resolved);
      document.documentElement.dataset.theme = resolved;
      document.documentElement.dataset.themeMode = selectedMode;
      document.documentElement.style.colorScheme = resolved;
    };

    applyTheme(initialMode);
    const timer = window.setInterval(() => {
      if (document.documentElement.dataset.themeMode === "auto") applyTheme("auto");
    }, 60_000);
    return () => { active = false; window.clearInterval(timer); };
  }, []);

  function changeLocale(nextLocale: "fa" | "en") {
    window.localStorage.setItem("radman-locale", nextLocale);
    const query = window.location.search + window.location.hash;
    window.location.assign(localePath(window.location.pathname, nextLocale) + query);
  }

  function changeTheme() {
    const nextMode = mode === "auto" ? "light" : mode === "light" ? "dark" : "auto";
    setMode(nextMode);
    window.localStorage.setItem("radman-theme-mode", nextMode);
    const resolved = nextMode === "auto"
      ? (new Date().getHours() >= 7 && new Date().getHours() < 19 ? "light" : "dark")
      : nextMode;
    setTheme(resolved);
    document.documentElement.dataset.theme = resolved;
    document.documentElement.dataset.themeMode = nextMode;
    document.documentElement.style.colorScheme = resolved;
  }

  return (
    <header data-site-header data-theme={theme} className={`radman-header relative z-50 mx-auto mt-5 w-[calc(100%-1.5rem)] max-w-[1320px] overflow-visible rounded-[30px] border backdrop-blur-2xl transition-colors duration-200 sm:mt-7 sm:w-[calc(100%-3rem)] lg:w-[calc(100%-5rem)] ${theme === "dark" ? "border-white/10 bg-[#0D1B2A]/75 text-[#E5E7EB] shadow-[0_24px_80px_rgba(0,0,0,.32),0_1px_0_rgba(255,255,255,.07)_inset]" : "border-slate-200/80 bg-white/85 text-slate-800 shadow-[0_24px_70px_rgba(15,23,42,.13),0_1px_0_rgba(255,255,255,.9)_inset]"}`}>
      <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/70 to-transparent" />
      <div className="pointer-events-none absolute -left-16 -top-20 h-44 w-44 rounded-full bg-[#00D4FF]/[.07] blur-3xl" />
      <div className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-[#D4AF37]/[.08] blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-7 lg:px-9">
        <div className="flex min-h-[92px] flex-wrap items-center justify-between gap-4 py-4">
          <a href="/" aria-label="رادمان، صفحه اصلی" className="group flex shrink-0 items-center gap-3">
            <span className={`relative grid h-[58px] w-[58px] place-items-center rounded-2xl border shadow-[0_8px_24px_rgba(0,0,0,.18)] transition duration-300 group-hover:-translate-y-0.5 ${theme === "dark" ? "border-[#00D4FF]/25 bg-gradient-to-br from-white/[.09] to-[#07111F]/90 group-hover:border-[#00D4FF]/55" : "border-[#00D4FF]/45 bg-gradient-to-br from-[#16324A] to-[#071522] ring-1 ring-[#D4AF37]/35 group-hover:border-[#00D4FF]/75"}`}>
              <img src={brandLogo} alt="نشان رادمان" className="h-12 w-12 object-contain" />
            </span>
            <span dir="ltr" className="leading-tight">
              <b className={`block text-[19px] font-black tracking-[.2em] ${theme === "dark" ? "text-white" : "text-[#10243A]"}`}>{brandName}</b>
              <small className="mt-1.5 block text-[9px] font-semibold tracking-[.29em] text-[#00AFCF]">{brandSubtitle}</small>
              <span className="mt-1 block h-px w-9 bg-gradient-to-r from-[#D4AF37] to-transparent transition-all duration-300 group-hover:w-full" />
            </span>
          </a>

          <div className="order-3 relative w-full flex-1 sm:order-none sm:max-w-[520px]">
            <form onSubmit={(event) => { event.preventDefault(); const selected = visibleMatches[selectedIndex] ?? visibleMatches[0]; if (selected) window.location.href = selected.url; }} className="relative">
              <span className={`rd-site-search-icon pointer-events-none absolute ${locale === "en" ? "left-4" : "right-4"} top-1/2 -translate-y-1/2 ${theme === "dark" ? "text-[#00D4FF]/80" : "text-[#168AA5]"}`}><SearchIcon /></span>
              <input value={query} onChange={(event) => { setQuery(event.target.value); setSelectedIndex(0); }} onKeyDown={(event) => { if (event.key === "ArrowDown" && visibleMatches.length) { event.preventDefault(); setSelectedIndex((current) => Math.min(current + 1, visibleMatches.length - 1)); } else if (event.key === "ArrowUp" && visibleMatches.length) { event.preventDefault(); setSelectedIndex((current) => Math.max(current - 1, 0)); } else if (event.key === "Escape") { setFocused(false); } }} onFocus={() => setFocused(true)} onBlur={() => window.setTimeout(() => setFocused(false), 140)} aria-expanded={focused} aria-controls="radman-search-results" aria-autocomplete="list" placeholder={locale === "en" ? "Search Radman services and solutions..." : "در خدمات و راهکارهای رادمان جستجو کنید..."} aria-label={locale === "en" ? "Search the website" : "جستجو در سایت"} className={`rd-site-search-input h-[50px] w-full rounded-2xl border ${locale === "en" ? "pl-12 pr-4 text-left" : "pr-12 pl-4 text-right"} text-sm placeholder:text-[13px] outline-none transition-all duration-300 focus:ring-4 ${theme === "dark" ? "border-white/10 bg-[#07111F]/65 text-white placeholder:text-white/35 focus:border-[#00D4FF]/55 focus:ring-[#00D4FF]/[.08]" : "border-slate-200 bg-slate-100/80 text-slate-800 placeholder:text-slate-400 focus:border-cyan-600/50 focus:ring-cyan-600/[.08]"}`} />
            </form>
            {focused && <div id="radman-search-results" role="listbox" aria-label="نتایج جستجو" className={`absolute right-0 left-0 top-[calc(100%+10px)] z-50 overflow-hidden rounded-2xl border p-2 shadow-2xl backdrop-blur-2xl ${theme === "dark" ? "border-white/10 bg-[#101E30]/95" : "border-slate-200 bg-white/95"}`}>
              <p className={`px-3 py-2 text-[10px] ${theme === "dark" ? "text-white/35" : "text-slate-400"}`}>{query ? (locale === "en" ? "Suggested results" : "نتایج پیشنهادی") : (locale === "en" ? "Quick access" : "دسترسی سریع")}</p>
              {searching && <p role="status" className={`px-3 py-2 text-[10px] ${theme === "dark" ? "text-white/45" : "text-slate-400"}`}>{locale === "en" ? "Searching across the website…" : "در حال جستجو در تمام بخش‌های سایت…"}</p>}
              {searchError && !searching && <p role="alert" className="px-3 py-3 text-xs text-amber-500">{locale === "en" ? "Search is temporarily unavailable. Please try again shortly." : "ارتباط با سرویس جستجو برقرار نشد. کمی بعد دوباره تلاش کنید."}</p>}
              {query.trim().length === 1 ? <p className="px-3 py-3 text-xs opacity-50">{locale === "en" ? "Enter at least two characters to search." : "برای جستجو حداقل دو حرف وارد کنید."}</p> : visibleMatches.length ? visibleMatches.map((item, index) => <a key={item.url + "-" + item.title + "-" + index} href={item.url} role="option" aria-selected={selectedIndex === index} onMouseEnter={() => setSelectedIndex(index)} className={`group flex items-start justify-between gap-4 rounded-xl px-3 py-3 transition ${selectedIndex === index ? (theme === "dark" ? "bg-white/[.07]" : "bg-slate-100") : ""} ${theme === "dark" ? "text-white/80 hover:bg-white/[.06]" : "text-slate-700 hover:bg-slate-100"}`}>
                <span className="min-w-0 flex-1">
                  <span className={`inline-flex w-fit max-w-full items-center rounded-md border px-2 py-1 text-[11px] font-bold leading-5 ${theme === "dark" ? "border-white/10 bg-white/[.055] text-white group-hover:border-[#00D4FF]/25 group-hover:text-[#69DCEB]" : "border-slate-200 bg-white text-slate-800 group-hover:border-cyan-200 group-hover:text-cyan-800"}`}>{item.title}</span>
                  {item.excerpt && <span className={`mt-1.5 block line-clamp-2 text-[10px] leading-5 ${theme === "dark" ? "text-white/45" : "text-slate-500"}`}>{item.excerpt}</span>}
                  <span className={`mt-1.5 inline-flex w-fit rounded-full px-2 py-0.5 text-[9px] ${theme === "dark" ? "bg-[#00D4FF]/10 text-[#69DCEB]" : "bg-cyan-50 text-cyan-800"}`}>{item.category}</span>
                </span>
                <span className="mt-1 shrink-0 text-xs opacity-40 transition group-hover:-translate-x-1">↖</span>
              </a>) : query.trim().length >= 2 && !searching ? <p className="px-3 py-3 text-xs opacity-50">{locale === "en" ? "No results found." : "نتیجه‌ای پیدا نشد."}</p> : null}
            </div>}
          </div>

          <div className="order-2 flex shrink-0 items-center gap-2 sm:order-none">
            <button type="button" onClick={() => changeLocale(locale === "fa" ? "en" : "fa")} aria-label={locale === "fa" ? "Switch language to English" : "تغییر زبان به فارسی"} title={locale === "fa" ? "English" : "فارسی"} className={`rd-language-toggle inline-flex h-9 items-center gap-1 rounded-xl border-0 bg-transparent p-1.5 transition-colors duration-200 ${theme === "dark" ? "text-white/65 hover:text-white" : "text-slate-500 hover:text-slate-900"}`}>
              <span className="text-[13px] leading-none" aria-hidden="true">{locale === "fa" ? "🇬🇧" : "🇮🇷"}</span>
              <span className="text-[8px] font-medium tracking-[.04em] opacity-70">{locale === "fa" ? "EN" : "FA"}</span>
            </button>
            <button type="button" onClick={changeTheme} aria-pressed={mode !== "auto"} aria-label={`پوسته فعلی: ${mode === "auto" ? "خودکار" : mode === "light" ? "روز" : "شب"}`} title={`پوسته: ${mode === "auto" ? "خودکار" : mode === "light" ? "روز" : "شب"} (برای تغییر کلیک کنید)`} className={`rd-theme-toggle group grid h-11 w-11 place-items-center rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 ${theme === "dark" ? "border-white/10 bg-white/[.05] text-[#F2C75C] hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10" : "border-slate-200 bg-slate-100 text-[#2563A6] hover:border-blue-300 hover:bg-blue-50"}`}>
              {mode === "auto" ? <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18Z"/></svg> : theme === "light" ? <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg> : <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:-rotate-12" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/></svg>}
            </button>
            <a href="/login" className={`rd-auth-login inline-flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-bold transition-all hover:-translate-y-0.5 ${theme === "dark" ? "border-white/10 text-white/75 hover:border-[#00D4FF]/50 hover:text-[#00D4FF]" : "border-slate-200 text-slate-700 hover:border-cyan-600/40 hover:text-cyan-700"}`}><UserIcon /> <span>{locale === "en" ? "Sign in" : "ورود"}</span></a>
            <a href="/register" className="rd-auth-register inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-[#D4AF37] to-[#F0D47A] px-4 py-3 text-xs font-black text-[#0B1220] shadow-[0_7px_22px_rgba(212,175,55,.2)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(212,175,55,.3)]"><UserPlusIcon /> <span>{locale === "en" ? "Register" : "عضویت"}</span></a>
          </div>
        </div>

        <nav aria-label={locale === "en" ? "Main navigation" : "منوی اصلی"} className={`rd-primary-nav relative flex min-h-[62px] flex-wrap items-center gap-x-7 gap-y-1 overflow-visible border-t py-2 text-sm ${theme === "dark" ? "border-white/[.08]" : "border-slate-200/80"}`}>
          {displayLinks.map((item, index) => {
            const normalizedPath = pathname.replace(/^\/(?:fa|en)(?=\/|$)/, "") || "/";
            const active = item.href === "/" ? normalizedPath === "/" : !item.href.includes("#") && (normalizedPath === item.href || normalizedPath.startsWith(item.href + "/") || (item.type === "category" && item.children.some((child) => normalizedPath === child.href || normalizedPath.startsWith(child.href + "/"))));
            const tone = theme === "dark" ? "text-white/75" : "text-slate-700";
            const activeTone = theme === "dark" ? "text-[#69DCEB]" : "text-[#087F9E]";
            if (item.type === "category") return (
              <div key={"menu-" + index} className={"rd-nav-entry group/menu relative flex shrink-0 items-center " + (active ? activeTone : tone)}>
                <a href={localePath(item.href || "#", locale)} aria-current={active ? "page" : undefined} className={"rd-nav-label " + (active ? "is-current" : "")}>{item.label}</a>
                <button type="button" aria-label={locale === "en" ? "Open submenu for " + item.label : "نمایش زیرمنوی " + item.label} aria-haspopup="true" className="rd-nav-chevron" >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-[850ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover/menu:rotate-180 group-focus-within/menu:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                </button>
                {item.children.length > 0 && <div className={"invisible absolute " + (locale === "en" ? "left-0 " : "right-0 ") + "top-full z-[70] min-w-[230px] translate-y-2 rounded-2xl border p-2 opacity-0 shadow-2xl backdrop-blur-xl transition-all duration-[650ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover/menu:visible group-hover/menu:translate-y-0 group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:translate-y-0 group-focus-within/menu:opacity-100 " + (theme === "dark" ? "border-white/10 bg-[#101E30]/[.97]" : "border-slate-200 bg-white/[.98]")}>
                  {item.children.map((child, childIndex) => <a key={"child-" + index + "-" + childIndex} href={localePath(child.href, locale)} className={"block rounded-xl px-3 py-3 text-[12px] transition-all duration-[650ms] ease-[cubic-bezier(.16,1,.3,1)] " + (theme === "dark" ? "text-white/75 hover:bg-white/[.06] hover:text-[#69DCEB]" : "text-slate-700 hover:bg-slate-100 hover:text-[#087F9E]")}>{child.label}<span className={`${locale === "en" ? "float-right" : "float-left"} opacity-40`}>↖</span></a>)}
                </div>}
              </div>
            );
            return <a key={"link-" + index} href={localePath(item.href, locale)} aria-current={active ? "page" : undefined} className={"rd-nav-entry rd-nav-label shrink-0 " + (active ? "is-current " + activeTone : tone)}>{item.label}</a>;
          })}
        </nav>
      </div>
      <div className={`pointer-events-none absolute inset-x-8 -bottom-5 h-8 rounded-full blur-2xl ${theme === "dark" ? "bg-[#00D4FF]/[.10]" : "bg-cyan-700/[.08]"}`} />
    </header>
  );
}
