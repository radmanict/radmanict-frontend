"use client";

import { useEffect, useState } from "react";

export default function AcademyPreferences() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [language, setLanguage] = useState<"fa" | "en">("fa");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("radman-academy-theme");
    const savedLanguage = window.localStorage.getItem("radman-academy-language");
    const nextTheme = savedTheme === "dark" ? "dark" : "light";
    const nextLanguage = savedLanguage === "en" ? "en" : "fa";
    setTheme(nextTheme);
    setLanguage(nextLanguage);
    document.documentElement.dataset.academyTheme = nextTheme;
    document.querySelector(".academy-root")?.setAttribute("data-academy-theme", nextTheme);
    document.documentElement.lang = nextLanguage;
    document.documentElement.dir = nextLanguage === "en" ? "ltr" : "rtl";
    document.querySelector(".academy-root")?.setAttribute("dir", nextLanguage === "en" ? "ltr" : "rtl");
  }, []);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    window.localStorage.setItem("radman-academy-theme", next);
    document.documentElement.dataset.academyTheme = next;
    document.querySelector(".academy-root")?.setAttribute("data-academy-theme", next);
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
      <button type="button" onClick={toggleTheme} className="academy-preference-button" aria-label={theme === "light" ? "فعال‌کردن حالت شب" : "فعال‌کردن حالت روز"} title={theme === "light" ? "حالت شب" : "حالت روز"}>
        <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
      </button>
      <button type="button" onClick={toggleLanguage} className="academy-language-button" aria-label={language === "fa" ? "Switch to English" : "تغییر زبان به فارسی"} title={language === "fa" ? "English" : "فارسی"}>
        {language === "fa" ? "EN" : "فا"}
      </button>
    </div>
  );
}
