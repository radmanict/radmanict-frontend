import type { Metadata } from "next";
import Link from "next/link";
import "./blog.css";
import "../academy/academy.css";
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
      <footer className="journal-footer">
        <div className="journal-container journal-footer-main">
          <div><Link href="/blog" className="journal-footer-brand">RADMAN<span>.</span> JOURNAL</Link><p>{english ? "An independent perspective on technology for curious minds who look beyond the headlines." : "روایتی مستقل از فناوری؛ برای کسانی که فراتر از خبر، به فهم عمیق‌تر دنیای دیجیتال فکر می‌کنند."}</p></div>
          <div className="journal-footer-links"><strong>{english ? "Quick links" : "دسترسی سریع"}</strong><Link href="/blog">{english ? "Journal home" : "صفحه اصلی مجله"}</Link><Link href="/blog?category=artificial-intelligence">{english ? "Artificial intelligence" : "هوش مصنوعی"}</Link><Link href="/blog?category=nodejs">{english ? "Software development" : "برنامه‌نویسی"}</Link></div>
          <div className="journal-footer-links"><strong>رادمان</strong><Link href="/">{english ? "Main website" : "وب‌سایت اصلی"}</Link><Link href="/academy">{english ? "Radman Academy" : "آکادمی رادمان"}</Link><a href="mailto:info@radmanict.ir">{english ? "Contact us" : "ارتباط با ما"}</a></div>
        </div>
        <div className="journal-footer-bottom"><div className="journal-container"><span>© 2026 RADMAN JOURNAL</span><span>{english ? "Part of Radman Iranian Technology Development Company" : "بخشی از خانواده توسعه فناوری رادمان ایرانیان"}</span></div></div>
      </footer>
    </div>
  );
}
