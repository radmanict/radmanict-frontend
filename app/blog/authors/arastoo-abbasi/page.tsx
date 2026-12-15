import Link from "next/link";
import { getPublicLocale } from "@/lib/server-locale";

const posts = [
  { title: "Vibe Coding در حال نابود کردن پروژه‌های متن‌باز است", category: "هوش مصنوعی", href: "/blog?article=vibe-coding-open-source" },
  { title: "چرا ادغام Event Loopها کار ساده‌ای نیست؟", category: "نودجی‌اس", href: "/blog?article=nodejs-event-loop-integration" },
  { title: "تجربه یک سال توسعه اپلیکیشن موبایل با GoMobile", category: "توسعه موبایل", href: "/blog?article=gomobile-one-year" },
  { title: "چگونه OpenAI با PostgreSQL به ۸۰۰ میلیون کاربر رسید؟", category: "پایگاه داده", href: "/blog?article=openai-postgresql-scale" },
];

const englishPosts = [
  { title: "Vibe Coding Is Undermining Open-Source Projects", category: "Artificial intelligence", href: "/blog?article=vibe-coding-open-source" },
  { title: "Why Combining Event Loops Is Not That Simple", category: "Node.js", href: "/blog?article=nodejs-event-loop-integration" },
  { title: "One Year of Mobile App Development with GoMobile", category: "Mobile development", href: "/blog?article=gomobile-one-year" },
  { title: "How OpenAI Scaled PostgreSQL for 800 Million Users", category: "Databases", href: "/blog?article=openai-postgresql-scale" },
];

export default async function JournalAuthorPage() {
  const locale = await getPublicLocale();
  const english = locale === "en";
  return (
    <main lang={english?"en":"fa"} dir={english?"ltr":"rtl"} className="journal-content-section min-h-[65vh]">
      <div className="journal-container">
        <Link href="/blog" className="journal-back-link">{english?"← Back to journal":"← بازگشت به مجله"}</Link>
        <section className="journal-author-profile">
          <div className="journal-author-profile-cover"><span>RADMAN JOURNAL / CONTRIBUTORS</span><b>01</b></div>
          <div className="journal-author-profile-main">
            <img src="/images/ali-author.jpg?v=5da4f10" alt={english?"Arastoo Abbasi":"ارسطو عباسی"}/>
            <div><span className="journal-feature-label">{english?"Radman Journal contributor":"نویسنده مجله رادمان"}</span><h1>{english?"Arastoo Abbasi":"ارسطو عباسی"}</h1><p>{english?"Author of selected articles on software development, technology and engineering practice, with a focus on technical experience and emerging ideas in the digital world.":"نویسنده مطالب منتخب حوزه برنامه‌نویسی، فناوری و تجربه‌های توسعه نرم‌افزار؛ با تمرکز بر روایت تجربه‌های فنی و بررسی ایده‌های تازه دنیای دیجیتال."}</p></div>
          </div>
          <div className="journal-author-profile-posts"><div className="journal-latest-heading"><div><p className="journal-overline">AUTHOR ARCHIVE</p><h2>{english?"Published articles":"مطالب منتشرشده"}</h2></div><span>04 STORIES</span></div><div className="journal-author-post-list">{(english?englishPosts:posts).map((post,index)=><Link href={post.href} key={post.href}><span>0{index+1}</span><div><small>{post.category}</small><strong>{post.title}</strong></div><b>↗</b></Link>)}</div></div>
        </section>
      </div>
    </main>
  );
}
