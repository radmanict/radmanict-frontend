(function () {
  try {
    var savedLocale = localStorage.getItem("radman-locale");
    var locale = savedLocale === "en" ? "en" : "fa";
    var root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "en" ? "ltr" : "rtl";
    root.dataset.locale = locale;
    var saved = localStorage.getItem("radman-theme-mode");
    var mode = saved === "light" || saved === "dark" || saved === "auto" ? saved : "auto";
    var hour = new Date().getHours();
    var resolved = mode === "auto" ? (hour >= 7 && hour < 19 ? "light" : "dark") : mode;
    root.dataset.theme = resolved;
    root.dataset.themeMode = mode;
    root.style.colorScheme = resolved;
  } catch (_) {}
})();
