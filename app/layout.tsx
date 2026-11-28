import type { Metadata } from "next";
import "./globals.css";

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
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var m=localStorage.getItem("radman-theme-mode")||"auto";var h=m==="auto"?(new Date().getHours()>=7&&new Date().getHours()<19?"light":"dark"):m;document.documentElement.dataset.theme=h;document.documentElement.dataset.themeMode=m;document.documentElement.style.colorScheme=h;}catch(e){document.documentElement.dataset.theme="dark";}})();` }} />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
