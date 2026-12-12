import type { Metadata } from "next";
import Link from "next/link";
import "./blog.css";
import "../academy/academy.css";

export const metadata: Metadata = {
  title: "مجله رادمان | روایت فناوری، ایده و تجربه",
  description: "مجله تخصصی رادمان؛ یادداشت‌ها، تحلیل‌ها و تجربه‌های دنیای فناوری، برنامه‌نویسی و زیرساخت.",
};

export default function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="radman-journal academy-root" lang="fa" dir="rtl">
      {children}
      <footer className="journal-footer">
        <div className="journal-container journal-footer-main">
          <div><Link href="/blog" className="journal-footer-brand">RADMAN<span>.</span> JOURNAL</Link><p>روایتی مستقل از فناوری؛ برای کسانی که فراتر از خبر، به فهم عمیق‌تر دنیای دیجیتال فکر می‌کنند.</p></div>
          <div className="journal-footer-links"><strong>دسترسی سریع</strong><Link href="/blog">صفحه اصلی مجله</Link><Link href="/blog?category=artificial-intelligence">هوش مصنوعی</Link><Link href="/blog?category=nodejs">برنامه‌نویسی</Link></div>
          <div className="journal-footer-links"><strong>رادمان</strong><Link href="/">وب‌سایت اصلی</Link><Link href="/academy">آکادمی رادمان</Link><a href="mailto:info@radmanict.ir">ارتباط با ما</a></div>
        </div>
        <div className="journal-footer-bottom"><div className="journal-container"><span>© 2026 RADMAN JOURNAL</span><span>بخشی از خانواده توسعه فناوری رادمان ایرانیان</span></div></div>
      </footer>
    </div>
  );
}
