import type { Metadata } from "next";
import "./globals.css";
import "./hero-callouts.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "رادمان | راهکارهای هوشمند فناوری اطلاعات",
  description: "توسعه فناوری رادمان ایرانیان؛ راهکارهای سازمانی در شبکه و زیرساخت، امنیت اطلاعات، سیستم‌های نظارتی، نرم‌افزار و پشتیبانی فناوری اطلاعات.",
  applicationName: "Radman ICT",
  metadataBase: new URL("https://radmanict.ir"),
  openGraph: {
    title: "رادمان | راهکارهای هوشمند فناوری اطلاعات",
    description: "فناوری را به مزیت رقابتی تبدیل کنید.",
    url: "https://radmanict.ir",
    siteName: "Radman ICT",
    locale: "fa_IR",
    type: "website",
  },
};

const themeBootstrap = `(function () {
  try {
    var savedLocale = localStorage.getItem("radman-locale");
    var locale = savedLocale === "en" ? "en" : "fa";\n    var root = document.documentElement;\n    root.lang = locale;\n    root.dir = locale === "en" ? "ltr" : "rtl";\n    root.dataset.locale = locale;\n    var saved = localStorage.getItem("radman-theme-mode");
    var mode = saved === "light" || saved === "dark" || saved === "auto" ? saved : "auto";
    var hour = new Date().getHours();
    var resolved = mode === "auto" ? (hour >= 7 && hour < 19 ? "light" : "dark") : mode;
    root.dataset.theme = resolved;
    root.dataset.themeMode = mode;
    root.style.colorScheme = resolved;
  } catch (_) {}
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/IranSans.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/IRANYekan.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <Script id="radman-theme-bootstrap" strategy="beforeInteractive">{themeBootstrap}</Script>
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
