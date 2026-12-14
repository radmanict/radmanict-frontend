import type { Metadata } from "next";
import "./globals.css";
import "./hero-callouts.css";
import ThemeBootstrap from "@/components/theme-bootstrap";
import { cookies } from "next/headers";

export const instant = false;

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



export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = (await cookies()).get("radman-locale")?.value === "en" ? "en" : "fa";
  return (
    <html lang={locale} dir={locale === "en" ? "ltr" : "rtl"} suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/IranSans.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/IRANYekan.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen antialiased"><ThemeBootstrap />{children}</body>
    </html>
  );
}
