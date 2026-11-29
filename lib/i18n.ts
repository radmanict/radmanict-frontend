export const supportedLocales = ["fa", "en", "ar"] as const;

export type Locale = (typeof supportedLocales)[number];

export const defaultLocale: Locale = "fa";

export const localeConfig: Record<Locale, { label: string; nativeLabel: string; direction: "rtl" | "ltr"; flag: string }> = {
  fa: { label: "Persian", nativeLabel: "فارسی", direction: "rtl", flag: "🇮🇷" },
  en: { label: "English", nativeLabel: "English", direction: "ltr", flag: "🇬🇧" },
  ar: { label: "Arabic", nativeLabel: "العربية", direction: "rtl", flag: "🇸🇦" },
};

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "fa" || value === "en" || value === "ar";
}
