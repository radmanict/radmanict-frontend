import type { Metadata } from "next";
import Link from "next/link";
import "./blog.css";
import "../academy/academy.css";
import PublicFooter from "@/components/public-footer";
import { getPublicLocale } from "@/lib/server-locale";

export async function generateMetadata(): Promise<Metadata> {
  const english = (await getPublicLocale()) === "en";
  return {
    title: english ? "Radman Journal | Technology, Ideas & Experience" : "مجله رادمان | روایت فناوری، ایده و تجربه",
    description: english ? "Radman Journal: insights, analysis and experience across technology, software development and infrastructure." : "مجله تخصصی رادمان؛ یادداشت‌ها، تحلیل‌ها و تجربه‌های دنیای فناوری، برنامه‌نویسی و زیرساخت.",
  };
}

export default async function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const english = (await getPublicLocale()) === "en";
  return (
    <div className="radman-journal academy-root" lang={english ? "en" : "fa"} dir={english ? "ltr" : "rtl"}>
      {children}
      <PublicFooter site="blog" />
    </div>
  );
}
