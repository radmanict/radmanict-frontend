"use client";

import { useEffect, useState } from "react";

type ThemeMode = "light" | "dark" | "auto";

export default function AcademyPreferences() {
  const [theme, setTheme] = useState<ThemeMode>("auto");
  const [language, setLanguage] = useState<"fa" | "en">("fa");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("radman-academy-theme");
    const savedLanguage = window.localStorage.getItem("radman-academy-language");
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

  function changeTheme(next: ThemeMode) {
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
    setLanguage(next);
    window.localStorage.setItem("radman-academy-language", next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "en" ? "ltr" : "rtl";
    document.querySelector(".academy-root")?.setAttribute("dir", next === "en" ? "ltr" : "rtl");
  }

  return (
    <div className="academy-preferences" aria-label="تنظیمات نمایش آکادمی">
      <div className="academy-theme-switch" role="group" aria-label="انتخاب حالت نمایش">
        <button type="button" onClick={() => changeTheme("light")} className={`academy-theme-option ${theme === "light" ? "is-active" : ""}`} aria-pressed={theme === "light"} title="حالت روز">☀ <span>روز</span></button>
        <button type="button" onClick={() => changeTheme("dark")} className={`academy-theme-option ${theme === "dark" ? "is-active" : ""}`} aria-pressed={theme === "dark"} title="حالت شب">☾ <span>شب</span></button>
        <button type="button" onClick={() => changeTheme("auto")} className={`academy-theme-option ${theme === "auto" ? "is-active" : ""}`} aria-pressed={theme === "auto"} title="هماهنگ با دستگاه">◐ <span>خودکار</span></button>
      </div>
      <button type="button" onClick={toggleLanguage} className="academy-language-button" aria-label={language === "fa" ? "Switch to English" : "تغییر زبان به فارسی"} title={language === "fa" ? "English" : "فارسی"}>
        {language === "fa" ? "EN" : "فا"}
      </button>
    </div>
  );
}
