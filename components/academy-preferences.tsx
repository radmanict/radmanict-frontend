"use client";

import { useEffect, useState } from "react";

type ThemeMode = "light" | "dark" | "auto";

export default function AcademyPreferences() {
  const [theme, setTheme] = useState<ThemeMode>("auto");
  const [language, setLanguage] = useState<"fa" | "en">("fa");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("radman-academy-theme");
    const savedLanguage = window.location.pathname.match(/^\/(en|fa)(?:\/|$)/)?.[1] || window.localStorage.getItem("radman-locale");
    const nextTheme: ThemeMode = savedTheme === "dark" || savedTheme === "light" || savedTheme === "auto" ? savedTheme : "auto";
    const nextLanguage = savedLanguage === "en" ? "en" : "fa";
    setTheme(nextTheme);
    setLanguage(nextLanguage);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = (mode: ThemeMode) => {
      const resolved = mode === "auto" ? (media.matches ? "dark" : "light") : mode;
      document.documentElement.dataset.academyTheme = resolved;
      document.documentElement.dataset.academyThemeMode = mode;
      document.querySelector(".academy-root")?.setAttribute("data-academy-theme", resolved);
      document.querySelector(".academy-root")?.setAttribute("data-academy-theme-mode", mode);
    };
    applyTheme(nextTheme);
    const onSystemThemeChange = () => {
      if ((window.localStorage.getItem("radman-academy-theme") || "auto") === "auto") applyTheme("auto");
    };
    media.addEventListener?.("change", onSystemThemeChange);
    document.documentElement.lang = nextLanguage;
    document.documentElement.dir = nextLanguage === "en" ? "ltr" : "rtl";
    document.querySelector(".academy-root")?.setAttribute("dir", nextLanguage === "en" ? "ltr" : "rtl");
    return () => media.removeEventListener?.("change", onSystemThemeChange);
  }, []);

  function changeTheme() {
    const next: ThemeMode = theme === "light" ? "dark" : theme === "dark" ? "auto" : "light";
    setTheme(next);
    window.localStorage.setItem("radman-academy-theme", next);
    const resolved = next === "auto"
      ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      : next;
    document.documentElement.dataset.academyTheme = resolved;
    document.documentElement.dataset.academyThemeMode = next;
    document.querySelector(".academy-root")?.setAttribute("data-academy-theme", resolved);
    document.querySelector(".academy-root")?.setAttribute("data-academy-theme-mode", next);
  }

  function toggleLanguage() {
    const next = language === "fa" ? "en" : "fa";
    window.localStorage.setItem("radman-locale", next);
    const clean = window.location.pathname.replace(/^\/(?:fa|en)(?=\/|$)/, "") || "/";
    window.location.assign((next === "en" ? "/en" : "/fa") + (clean === "/" ? "" : clean) + window.location.search + window.location.hash);
  }

  return (
    <div className="academy-preferences" aria-label={language === "en" ? "Academy display settings" : "تنظیمات نمایش آکادمی"}>
      <button type="button" onClick={toggleLanguage} aria-label={language === "fa" ? "Switch language to English" : "تغییر زبان به فارسی"} title={language === "fa" ? "English" : "فارسی"} className={`rd-language-toggle inline-flex h-9 items-center gap-1 rounded-xl border-0 bg-transparent p-1.5 transition-colors duration-200 ${theme === "dark" ? "text-white/65 hover:text-white" : "text-slate-500 hover:text-slate-900"}`}>
        <span className="text-[13px] leading-none" aria-hidden="true">{language === "fa" ? "🇬🇧" : "🇮🇷"}</span>
        <span className="text-[8px] font-medium tracking-[.04em] opacity-70">{language === "fa" ? "EN" : "FA"}</span>
      </button>
      <button type="button" onClick={changeTheme} aria-pressed={theme !== "auto"} aria-label={language === "en" ? `Current theme: ${theme}` : `پوسته فعلی: ${theme === "auto" ? "خودکار" : theme === "light" ? "روز" : "شب"}`} title={language === "en" ? `Theme: ${theme}. Click to change.` : `پوسته: ${theme === "auto" ? "خودکار" : theme === "light" ? "روز" : "شب"} (برای تغییر کلیک کنید)`} className={`rd-theme-toggle group grid h-11 w-11 place-items-center rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 ${theme === "dark" ? "border-white/10 bg-white/[.05] text-[#F2C75C] hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10" : "border-slate-200 bg-slate-100 text-[#2563A6] hover:border-blue-300 hover:bg-blue-50"}`}>
        {theme === "auto" ? <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18Z"/></svg> : theme === "light" ? <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg> : <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:-rotate-12" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/></svg>}
      </button>
    </div>
  );
}
