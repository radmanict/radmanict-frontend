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
      <footer className="journal-footer journal-footer-premium">
        <div className="journal-container journal-footer-topline"><span className="journal-footer-kicker">RADMAN JOURNAL / IDEAS INTO INSIGHT</span><span>{english ? "Technology · Engineering · Perspective" : "فناوری · مهندسی · نگاه تحلیلی"}</span></div>
        <div className="journal-container journal-footer-main">
          <div className="journal-footer-editorial">
            <Link href="/blog" className="journal-footer-brand">RADMAN<span>.</span> JOURNAL</Link>
            <p>{english ? "A place for thoughtful technology stories, practical knowledge and perspectives that help you see beyond the obvious." : "جایی برای روایت‌های عمیق فناوری، دانش کاربردی و نگاه‌هایی که کمک می‌کنند فراتر از اتفاقات روزمره فکر کنیم."}</p>
            <div className="journal-footer-topics"><span>INSIGHT</span><i/> <span>EXPERIENCE</span><i/> <span>INNOVATION</span></div>
            <div className="journal-footer-socials" aria-label={english ? "Social media" : "شبکه‌های اجتماعی"}>
              <a href="https://instagram.com/radmanict.ir" target="_blank" rel="noreferrer" aria-label="Instagram">ig</a>
              {process.env.NEXT_PUBLIC_SOCIAL_TELEGRAM_URL && <a href={process.env.NEXT_PUBLIC_SOCIAL_TELEGRAM_URL} target="_blank" rel="noreferrer" aria-label="Telegram">tg</a>}
              {process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL && <a href={process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>}
              {process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE_URL && <a href={process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE_URL} target="_blank" rel="noreferrer" aria-label="YouTube">yt</a>}
              {process.env.NEXT_PUBLIC_SOCIAL_APARAT_URL && <a href={process.env.NEXT_PUBLIC_SOCIAL_APARAT_URL} target="_blank" rel="noreferrer" aria-label="Aparat">ap</a>}
            </div>
          </div>
          <div className="journal-footer-column"><strong>{english ? "Explore the journal" : "در مجله بخوانید"}</strong><Link href="/blog">{english ? "Latest articles" : "تازه‌ترین مطالب"}</Link><Link href="/blog?category=artificial-intelligence">{english ? "Artificial intelligence" : "هوش مصنوعی"}</Link><Link href="/blog?category=nodejs">{english ? "Development & programming" : "توسعه و برنامه‌نویسی"}</Link><Link href="/blog?category=technology">{english ? "Technology insights" : "نگاه فناوری"}</Link></div>
          <div className="journal-footer-column"><strong>{english ? "From the editors" : "بخش‌های مجله"}</strong><Link href="/blog">{english ? "Editor's selection" : "منتخب تحریریه"}</Link><Link href="/blog">{english ? "Guides & tutorials" : "راهنما و آموزش"}</Link><Link href="/blog">{english ? "Analysis & opinion" : "تحلیل و دیدگاه"}</Link><Link href="/academy">{english ? "Continue learning" : "ادامه مسیر یادگیری"}</Link></div>
          <div className="journal-footer-contact"><span className="journal-footer-contact-index">HAVE A STORY OR IDEA?</span><h3>{english ? "Let’s make knowledge travel further." : "دانش را فراتر از این صفحه ببریم."}</h3><p>{english ? "Questions, suggestions or collaboration ideas are always welcome." : "برای پیشنهاد موضوع، همکاری محتوایی یا ارتباط با تحریریه، با ما در تماس باشید."}</p><a href="mailto:info@radmanict.ir?subject=Radman%20Journal" dir="ltr">info@radmanict.ir <b>↗</b></a></div>
        </div>
        <div className="journal-footer-bottom"><div className="journal-container"><span>© {new Date().getFullYear()} RADMAN JOURNAL</span><span>{english ? "Part of Radman Iranian Technology Development Company" : "رسانه تخصصی شرکت توسعه فناوری رادمان ایرانیان"}</span><Link href="/">{english ? "RADMAN MAIN WEBSITE ↗" : "وب‌سایت اصلی رادمان ↗"}</Link></div></div>
      </footer>
    </div>
  );
}
