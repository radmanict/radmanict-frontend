"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { fetchPublicSiteContent, type PublicMenuItem } from "@/lib/public-content";

const links: PublicMenuItem[] = [
  { type: "link", label: "صفحه اصلی", href: "/" },
  { type: "category", label: "خدمات", href: "/services", children: [] },
  { type: "link", label: "راهکارهای سازمانی", href: "/solutions" },
  { type: "link", label: "درباره رادمان", href: "/about" },
  { type: "category", label: "آموزش و آکادمی", href: "/academy", children: [] },
  { type: "link", label: "وبلاگ", href: "/blog" },
  { type: "link", label: "ارتباط با ما", href: "/#contact" },
];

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
  const [focused, setFocused] = useState(false);
  const [mode, setMode] = useState<"auto" | "light" | "dark">("auto");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const matches = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("fa");
    const allLinks = siteLinks.flatMap((item) => item.type === "category" ? [item, ...item.children] : [item]);
    if (!q) return allLinks.slice(0, 4);
    return allLinks.filter((item) => item.label.toLocaleLowerCase("fa").includes(q));
  }, [query, siteLinks]);

  useEffect(() => {
    let active = true;
    fetchPublicSiteContent().then((data) => {
      if (!active || !data?.header) return;
      setSiteLinks(data.header.menu);
      setBrandName(data.header.brand_name);
      setBrandSubtitle(data.header.brand_subtitle);
      setBrandLogo(data.header.logo);
    });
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
            <form onSubmit={(event) => { event.preventDefault(); if (matches[0]) window.location.href = matches[0].href; }} className="relative">
              <span className={`rd-site-search-icon pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 ${theme === "dark" ? "text-[#00D4FF]/80" : "text-[#168AA5]"}`}><SearchIcon /></span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} onFocus={() => setFocused(true)} onBlur={() => window.setTimeout(() => setFocused(false), 140)} placeholder="در خدمات و راهکارهای رادمان جستجو کنید..." aria-label="جستجو در سایت" className={`rd-site-search-input h-[50px] w-full rounded-2xl border pr-12 pl-4 text-sm placeholder:text-[13px] outline-none transition-all duration-300 focus:ring-4 ${theme === "dark" ? "border-white/10 bg-[#07111F]/65 text-white placeholder:text-white/35 focus:border-[#00D4FF]/55 focus:ring-[#00D4FF]/[.08]" : "border-slate-200 bg-slate-100/80 text-slate-800 placeholder:text-slate-400 focus:border-cyan-600/50 focus:ring-cyan-600/[.08]"}`} />
            </form>
            {focused && <div className={`absolute right-0 left-0 top-[calc(100%+10px)] z-50 overflow-hidden rounded-2xl border p-2 shadow-2xl backdrop-blur-2xl ${theme === "dark" ? "border-white/10 bg-[#101E30]/95" : "border-slate-200 bg-white/95"}`}>
              <p className={`px-3 py-2 text-[10px] ${theme === "dark" ? "text-white/35" : "text-slate-400"}`}>{query ? "نتایج پیشنهادی" : "دسترسی سریع"}</p>
              {matches.length ? matches.map((item) => <a key={item.href} href={item.href} className={`block rounded-xl px-3 py-2.5 text-sm transition ${theme === "dark" ? "text-white/75 hover:bg-white/[.06] hover:text-[#00D4FF]" : "text-slate-700 hover:bg-slate-100 hover:text-cyan-700"}`}>{item.label}<span className="float-left opacity-40">↖</span></a>) : <p className="px-3 py-3 text-xs opacity-50">نتیجه‌ای پیدا نشد.</p>}
            </div>}
          </div>

          <div className="order-2 flex shrink-0 items-center gap-2 sm:order-none">
            <button type="button" onClick={changeTheme} aria-pressed={mode !== "auto"} aria-label={`پوسته فعلی: ${mode === "auto" ? "خودکار" : mode === "light" ? "روز" : "شب"}`} title={`پوسته: ${mode === "auto" ? "خودکار" : mode === "light" ? "روز" : "شب"} (برای تغییر کلیک کنید)`} className={`rd-theme-toggle group grid h-11 w-11 place-items-center rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 ${theme === "dark" ? "border-white/10 bg-white/[.05] text-[#F2C75C] hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10" : "border-slate-200 bg-slate-100 text-[#2563A6] hover:border-blue-300 hover:bg-blue-50"}`}>
              {mode === "auto" ? <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18Z"/></svg> : theme === "light" ? <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg> : <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:-rotate-12" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/></svg>}
            </button>
            <a href="/login" className={`rd-auth-login inline-flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-bold transition-all hover:-translate-y-0.5 ${theme === "dark" ? "border-white/10 text-white/75 hover:border-[#00D4FF]/50 hover:text-[#00D4FF]" : "border-slate-200 text-slate-700 hover:border-cyan-600/40 hover:text-cyan-700"}`}><UserIcon /> <span>ورود</span></a>
            <a href="/register" className="rd-auth-register inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-[#D4AF37] to-[#F0D47A] px-4 py-3 text-xs font-black text-[#0B1220] shadow-[0_7px_22px_rgba(212,175,55,.2)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(212,175,55,.3)]"><UserPlusIcon /> <span>عضویت</span></a>
          </div>
        </div>

        <nav aria-label="منوی اصلی" className={`relative flex min-h-[58px] flex-wrap items-center gap-1 overflow-visible border-t py-2 text-sm ${theme === "dark" ? "border-white/[.08]" : "border-slate-200/80"}`}>
          {siteLinks.map((item, index) => {
            const active = item.href === "/" ? pathname === "/" : !item.href.includes("#") && (pathname === item.href || pathname.startsWith(item.href + "/") || (item.type === "category" && item.children.some((child) => pathname === child.href || pathname.startsWith(child.href + "/"))));
            const tone = active ? (theme === "dark" ? "text-[#F0D47A]" : "text-[#087E9A]") : (theme === "dark" ? "text-white/65 hover:text-[#55DDF4]" : "text-slate-600 hover:text-cyan-800");
            if (item.type === "category") return <div key={"menu-" + index} className="group/menu relative shrink-0">
              <div className={"rd-menu-item flex items-center rounded-xl " + tone}>
                <a href={item.href || "#"} className="rd-menu-link rounded-l-xl px-4 py-3 font-semibold">{item.label}</a>
                <button type="button" aria-label={"نمایش زیرمنوی " + item.label} aria-haspopup="true" className="rd-menu-trigger rounded-r-xl px-2 py-3 opacity-90 hover:opacity-100" ><svg viewBox="0 0 24 24" className="h-[17px] w-[17px] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover/menu:rotate-180 group-focus-within/menu:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
              </div>
              {item.children.length > 0 && <div className={"invisible absolute right-0 top-full z-[70] min-w-[230px] translate-y-2 rounded-2xl border p-2 opacity-0 shadow-2xl backdrop-blur-xl transition-all duration-200 group-hover/menu:visible group-hover/menu:translate-y-0 group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:translate-y-0 group-focus-within/menu:opacity-100 " + (theme === "dark" ? "border-white/10 bg-[#101E30]/[.97]" : "border-slate-200 bg-white/[.98]")}>
                {item.children.map((child, childIndex) => <a key={"child-" + index + "-" + childIndex} href={child.href} className={"block rounded-xl px-3 py-3 text-[12px] transition " + (theme === "dark" ? "text-white/75 hover:bg-white/[.07] hover:text-[#55DDF4]" : "text-slate-700 hover:bg-slate-100 hover:text-cyan-800")}>{child.label}<span className="float-left opacity-40">↖</span></a>)}
              </div>}
              {active && <span className="rd-menu-active-line absolute inset-x-3 bottom-0 h-[3px] rounded-full" />}
            </div>;
            return <a key={"link-" + index} href={item.href} aria-current={active ? "page" : undefined} className={"rd-menu-link group relative shrink-0 rounded-xl px-4 py-3 font-semibold transition-all duration-300 " + tone + (active ? " is-active" : "")}>{item.label}{active && <span className="rd-menu-active-line absolute inset-x-3 bottom-0 h-[3px] rounded-full" />}</a>;
          })}
        </nav>
      </div>
      <div className={`pointer-events-none absolute inset-x-8 -bottom-5 h-8 rounded-full blur-2xl ${theme === "dark" ? "bg-[#00D4FF]/[.10]" : "bg-cyan-700/[.08]"}`} />
    </header>
  );
}
