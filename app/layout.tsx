import type { Metadata } from "next";
import "./globals.css";
import "./text-justification.css";
import "./hero-callouts.css";
import ThemeBootstrap from "@/components/theme-bootstrap";
import BackToTop from "@/components/back-to-top";
import { cookies } from "next/headers";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const english = (await cookies()).get("radman-locale")?.value === "en";
  const title = english
    ? "Radman ICT | Intelligent Technology Solutions"
    : "رادمان | راهکارهای هوشمند فناوری اطلاعات";
  const description = english
    ? "Radman Iranian Technology Development Company delivers enterprise solutions in IT infrastructure, networking, cybersecurity, smart surveillance, software and managed IT services."
    : "توسعه فناوری رادمان ایرانیان؛ راهکارهای سازمانی در شبکه و زیرساخت، امنیت اطلاعات، سیستم‌های نظارتی، نرم‌افزار و پشتیبانی فناوری اطلاعات.";

  return {
    title,
    description,
    applicationName: "Radman ICT",
    metadataBase: new URL("https://radmanict.ir"),
    alternates: {
      languages: {
        fa: "/fa",
        en: "/en",
      },
    },
    openGraph: {
      title,
      description,
      url: english ? "https://radmanict.ir/en" : "https://radmanict.ir/fa",
      siteName: "Radman ICT",
      locale: english ? "en_US" : "fa_IR",
      type: "website",
    },
  };
}



export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = (await cookies()).get("radman-locale")?.value === "en" ? "en" : "fa";
  return (
    <html lang={locale} dir={locale === "en" ? "ltr" : "rtl"} suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/IranSans.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/IRANYekan.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen antialiased"><ThemeBootstrap />{children}<BackToTop /></body>
    </html>
  );
}
