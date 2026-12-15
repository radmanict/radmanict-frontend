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
              <a href="https://instagram.com/radmanict.ir" target="_blank" rel="noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.7" cy="6.6" r="1" className="social-icon-fill"/></svg></a>
              {process.env.NEXT_PUBLIC_SOCIAL_TELEGRAM_URL ? <a href={process.env.NEXT_PUBLIC_SOCIAL_TELEGRAM_URL} target="_blank" rel="noreferrer" aria-label="Telegram"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11.4 17.1-7-3.1 16.2-5.2-4.1-2.8 2.7.4-5.2 8.2-7.3-10.1 6.2L3 11.4Z"/></svg></a> : <span className="social-link-unconfigured" role="img" aria-label="Telegram (link not configured)" title="Telegram">{<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11.4 17.1-7-3.1 16.2-5.2-4.1-2.8 2.7.4-5.2 8.2-7.3-10.1 6.2L3 11.4Z"/></svg>}</span>}{process.env.NEXT_PUBLIC_SOCIAL_WHATSAPP_URL ? <a href={process.env.NEXT_PUBLIC_SOCIAL_WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.1 11.7a8.1 8.1 0 0 1-12 7.1L3 20l1.3-4.8a8.1 8.1 0 1 1 15.8-3.5Z"/><path d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 2 .3.2.5.2.7 0l.8-.9c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.7-2 .5-1-.2-2.3-.8-3.7-2-1.2-1-2.1-2.3-2.4-3.3-.3-.9 0-1.7.6-2.4Z"/></svg></a> : <span className="social-link-unconfigured" role="img" aria-label="WhatsApp (link not configured)" title="WhatsApp">{<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.1 11.7a8.1 8.1 0 0 1-12 7.1L3 20l1.3-4.8a8.1 8.1 0 1 1 15.8-3.5Z"/><path d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 2 .3.2.5.2.7 0l.8-.9c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.7-2 .5-1-.2-2.3-.8-3.7-2-1.2-1-2.1-2.3-2.4-3.3-.3-.9 0-1.7.6-2.4Z"/></svg>}</span>}
              {process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL ? <a href={process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.5 10h3v10h-3zM10 10h2.9v1.4h.1c.4-.8 1.4-1.7 3-1.7 3.2 0 3.8 2.1 3.8 4.8V20h-3v-4.9c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V20h-3z"/></svg></a> : <span className="social-link-unconfigured" role="img" aria-label="LinkedIn (link not configured)" title="LinkedIn">{<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.5 10h3v10h-3zM10 10h2.9v1.4h.1c.4-.8 1.4-1.7 3-1.7 3.2 0 3.8 2.1 3.8 4.8V20h-3v-4.9c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V20h-3z"/></svg>}</span>}
              {process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE_URL ? <a href={process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE_URL} target="_blank" rel="noreferrer" aria-label="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 7.2a2.5 2.5 0 0 0-1.8-1.8C17.6 5 12 5 12 5s-5.6 0-7.2.4A2.5 2.5 0 0 0 3 7.2 26 26 0 0 0 2.6 12 26 26 0 0 0 3 16.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.2.4 7.2.4s5.6 0 7.2-.4a2.5 2.5 0 0 0 1.8-1.8 26 26 0 0 0 .4-4.8 26 26 0 0 0-.4-4.8Z"/><path className="social-icon-cutout" d="m10 15.5 5-3.5-5-3.5z"/></svg></a> : <span className="social-link-unconfigured" role="img" aria-label="YouTube (link not configured)" title="YouTube">{<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 7.2a2.5 2.5 0 0 0-1.8-1.8C17.6 5 12 5 12 5s-5.6 0-7.2.4A2.5 2.5 0 0 0 3 7.2 26 26 0 0 0 2.6 12 26 26 0 0 0 3 16.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.2.4 7.2.4s5.6 0 7.2-.4a2.5 2.5 0 0 0 1.8-1.8 26 26 0 0 0 .4-4.8 26 26 0 0 0-.4-4.8Z"/><path className="social-icon-cutout" d="m10 15.5 5-3.5-5-3.5z"/></svg>}</span>}
              {process.env.NEXT_PUBLIC_SOCIAL_APARAT_URL ? <a href={process.env.NEXT_PUBLIC_SOCIAL_APARAT_URL} target="_blank" rel="noreferrer" aria-label="Aparat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17.5 8.3 6h2.1l4.3 11.5h-2.5l-.9-2.6H7.4l-.9 2.6H4Zm4.1-4.6h2.5L9.4 9.3l-1.3 3.6ZM15.5 17.5V6h2.2v4.3c.6-.8 1.4-1.2 2.4-1.2 2 0 3.4 1.7 3.4 4.3s-1.4 4.3-3.5 4.3c-1 0-1.8-.4-2.4-1.2v1h-2.1Zm4-1.8c1.1 0 1.8-.9 1.8-2.4s-.7-2.4-1.8-2.4-1.9.9-1.9 2.4.7 2.4 1.9 2.4Z"/></svg></a> : <span className="social-link-unconfigured" role="img" aria-label="Aparat (link not configured)" title="Aparat">{<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17.5 8.3 6h2.1l4.3 11.5h-2.5l-.9-2.6H7.4l-.9 2.6H4Zm4.1-4.6h2.5L9.4 9.3l-1.3 3.6ZM15.5 17.5V6h2.2v4.3c.6-.8 1.4-1.2 2.4-1.2 2 0 3.4 1.7 3.4 4.3s-1.4 4.3-3.5 4.3c-1 0-1.8-.4-2.4-1.2v1h-2.1Zm4-1.8c1.1 0 1.8-.9 1.8-2.4s-.7-2.4-1.8-2.4-1.9.9-1.9 2.4.7 2.4 1.9 2.4Z"/></svg>}</span>}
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
