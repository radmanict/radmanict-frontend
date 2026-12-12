import type { Metadata } from "next";
import Link from "next/link";
import "./blog.css";

export const metadata: Metadata = {
  title: "مجله رادمان | روایت فناوری، ایده و تجربه",
  description: "مجله تخصصی رادمان؛ یادداشت‌ها، تحلیل‌ها و تجربه‌های دنیای فناوری، برنامه‌نویسی و زیرساخت.",
};

const categories = [
  { label: "همه مطالب", href: "/blog" },
  { label: "هوش مصنوعی", href: "/blog?category=artificial-intelligence" },
  { label: "برنامه‌نویسی", href: "/blog?category=programming" },
  { label: "نودجی‌اس", href: "/blog?category=nodejs" },
  { label: "موبایل", href: "/blog?category=mobile-development" },
  { label: "پایگاه داده", href: "/blog?category=database" },
];

function SearchIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>;
}

export default function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="radman-journal" lang="fa" dir="rtl">
      <div className="journal-topline"><div className="journal-container journal-topline-inner"><span>مجله تخصصی توسعه فناوری رادمان</span><span className="journal-topline-note"><i/> ایده‌ها، تحلیل‌ها و روایت‌های دنیای فناوری</span><Link href="/">بازگشت به وب‌سایت رادمان <b>↗</b></Link></div></div>
      <header className="journal-header">
        <div className="journal-container journal-header-main">
          <Link href="/blog" className="journal-brand" aria-label="مجله رادمان">
            <span className="journal-brand-symbol"><i/><i/><i/><i/></span>
            <span className="journal-brand-type"><strong>RADMAN<span>.</span></strong><small>JOURNAL / مجله رادمان</small></span>
          </Link>
          <div className="journal-header-center"><span>دانش امروز، نگاه فردا</span><b>TECHNOLOGY · IDEAS · EXPERIENCE</b></div>
          <Link href="/blog?category=artificial-intelligence" className="journal-header-cta">مطالب منتخب <span>↗</span></Link>
        </div>
        <nav className="journal-nav" aria-label="منوی مجله">
          <div className="journal-container journal-nav-inner">
            <div className="journal-nav-links">{categories.map((item, index) => <Link key={item.href} href={item.href} className={index === 0 ? "journal-nav-link journal-nav-home" : "journal-nav-link"}>{item.label}</Link>)}</div>
            <Link href="/academy/authors/arastoo-abbasi" className="journal-nav-author">نویسندگان مجله <span>←</span></Link>
          </div>
        </nav>
      </header>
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
