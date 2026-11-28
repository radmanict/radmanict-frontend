"use client";

import { useMemo, useState } from "react";

const links = [
  { label: "صفحه اصلی", href: "/" },
  { label: "خدمات", href: "/services" },
  { label: "راهکارهای سازمانی", href: "/solutions" },
  { label: "درباره رادمان", href: "/about" },
  { label: "آموزش و آکادمی", href: "/academy" },
  { label: "وبلاگ", href: "/blog" },
  { label: "ارتباط با ما", href: "/#contact" },
];

export default function SiteHeader() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const matches = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("fa");
    if (!q) return links.slice(0, 4);
    return links.filter((item) => item.label.toLocaleLowerCase("fa").includes(q));
  }, [query]);

  function changeTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }

  return (
    <header data-site-header data-theme={theme} className="relative z-50 mx-auto mt-4 w-[calc(100%-2rem)] max-w-7xl overflow-visible rounded-[28px] border border-white/[.12] bg-gradient-to-b from-[#0D1B2A]/95 via-[#0D1B2A]/75 to-[#0D1B2A]/10 text-[#E5E7EB] shadow-[0_18px_55px_rgba(0,0,0,.24)] backdrop-blur-2xl sm:mt-6 sm:w-[calc(100%-3rem)] lg:w-[calc(100%-5rem)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-7 lg:px-10">
        <div className="flex min-h-[88px] flex-wrap items-center justify-between gap-4 py-4">
          <a href="/" aria-label="رادمان، صفحه اصلی" className="flex shrink-0 items-center gap-3">
            <img src="/brand/radman-mark.svg" alt="نشان رادمان" className="h-14 w-14 object-contain" />
            <span dir="ltr" className="leading-tight"><b className="block text-lg font-bold tracking-[.19em]">RADMAN</b><small className="mt-1 block text-[9px] tracking-[.3em] text-white/45">ICT SOLUTIONS</small></span>
          </a>

          <div className="order-3 relative w-full flex-1 sm:order-none sm:max-w-[430px]">
            <form onSubmit={(event) => { event.preventDefault(); if (matches[0]) window.location.href = matches[0].href; }} className="relative">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#00D4FF]/80" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>
              <input value={query} onChange={(event) => setQuery(event.target.value)} onFocus={() => setFocused(true)} onBlur={() => window.setTimeout(() => setFocused(false), 140)} placeholder="جستجو در رادمان..." aria-label="جستجو در سایت" className="h-12 w-full rounded-xl border border-white/10 bg-[#07111F]/80 pr-12 pl-4 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-[#00D4FF]/60 focus:ring-2 focus:ring-[#00D4FF]/10" />
              <kbd className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded border border-white/10 px-2 py-1 text-[10px] text-white/30 sm:block">جستجو</kbd>
            </form>
            {focused && <div className="absolute right-0 left-0 top-[calc(100%+8px)] overflow-hidden rounded-xl border border-white/10 bg-[#101E30] p-2 shadow-2xl">
              <p className="px-3 py-2 text-[10px] text-white/35">{query ? "نتایج پیشنهادی" : "دسترسی سریع"}</p>
              {matches.length ? matches.map((item) => <a key={item.href} href={item.href} className="block rounded-lg px-3 py-2.5 text-sm text-white/75 transition hover:bg-white/[.06] hover:text-[#00D4FF]">{item.label}<span className="float-left text-white/25">↖</span></a>) : <p className="px-3 py-3 text-xs text-white/40">نتیجه‌ای پیدا نشد.</p>}
            </div>}
          </div>

          <div className="order-2 flex shrink-0 items-center gap-2 sm:order-none">
            <button type="button" onClick={changeTheme} aria-label={theme === "dark" ? "فعال‌سازی حالت روز" : "فعال‌سازی حالت شب"} title={theme === "dark" ? "حالت روز" : "حالت شب"} className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[.04] text-[#D4AF37] transition hover:border-[#D4AF37]/50 hover:bg-white/[.08]">
              {theme === "dark" ? <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg> : <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/></svg>}
            </button>
            <a href="/login" className="rounded-xl border border-white/10 px-4 py-3 text-xs font-semibold text-white/75 transition hover:border-[#00D4FF]/50 hover:text-[#00D4FF]">ورود</a>
            <a href="/register" className="rounded-xl bg-[#D4AF37] px-4 py-3 text-xs font-bold text-[#0B1220] transition hover:bg-[#E5C76B]">عضویت</a>
          </div>
        </div>

        <nav aria-label="منوی اصلی" className="flex min-h-[54px] items-center gap-1 overflow-x-auto border-t border-white/[.07] py-2 text-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links.map((item, index) => <a key={item.href} href={item.href} className={`shrink-0 rounded-lg px-4 py-2.5 transition hover:bg-white/[.06] hover:text-[#00D4FF] ${index === 0 ? "text-[#D4AF37]" : "text-white/65"}`}>{item.label}</a>)}
        </nav>
      </div>
    </header>
  );
}
