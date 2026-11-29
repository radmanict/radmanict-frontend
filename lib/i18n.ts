export const supportedLocales = ["fa", "en"] as const;

export type Locale = (typeof supportedLocales)[number];

export const defaultLocale: Locale = "fa";

export const localeConfig: Record<Locale, { label: string; nativeLabel: string; direction: "rtl" | "ltr" }> = {
  fa: { label: "Persian", nativeLabel: "فارسی", direction: "rtl" },
  en: { label: "English", nativeLabel: "English", direction: "ltr" },
};

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "fa" || value === "en";
}
