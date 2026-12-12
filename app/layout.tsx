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



export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/IranSans.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/IRANYekan.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <Script src="/radman-theme-bootstrap.js" strategy="beforeInteractive" />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
