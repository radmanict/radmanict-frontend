import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "رادمان | راهکارهای هوشمند فناوری اطلاعات",
  description: "شرکت توسعه فناوری رادمان ایرانیان؛ ارائه‌دهنده خدمات زیرساخت شبکه، امنیت، طراحی وب و راهکارهای فناوری اطلاعات.",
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
    <html lang="fa" dir="rtl">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
