"use client";

import { useLayoutEffect } from "react";

export default function ThemeBootstrap() {
  useLayoutEffect(() => {
    try {
      const root = document.documentElement;
      const savedLocale = localStorage.getItem("radman-locale");
      const locale = savedLocale === "en" ? "en" : "fa";
      root.lang = locale;
      root.dir = locale === "en" ? "ltr" : "rtl";
      root.dataset.locale = locale;

      const saved = localStorage.getItem("radman-theme-mode");
      const mode = saved === "light" || saved === "dark" || saved === "auto" ? saved : "auto";
      const hour = new Date().getHours();
      const resolved = mode === "auto" ? (hour >= 7 && hour < 19 ? "light" : "dark") : mode;
      root.dataset.theme = resolved;
      root.dataset.themeMode = mode;
      root.style.colorScheme = resolved;
    } catch {
      // Keep the document defaults if browser storage is unavailable.
    }
  }, []);

  return null;
}
