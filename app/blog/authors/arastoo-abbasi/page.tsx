import Link from "next/link";

const posts = [
  { title: "Vibe Coding در حال نابود کردن پروژه‌های متن‌باز است", category: "هوش مصنوعی", href: "/blog?article=vibe-coding-open-source" },
  { title: "چرا ادغام Event Loopها کار ساده‌ای نیست؟", category: "نودجی‌اس", href: "/blog?article=nodejs-event-loop-integration" },
  { title: "تجربه یک سال توسعه اپلیکیشن موبایل با GoMobile", category: "توسعه موبایل", href: "/blog?article=gomobile-one-year" },
  { title: "چگونه OpenAI با PostgreSQL به ۸۰۰ میلیون کاربر رسید؟", category: "پایگاه داده", href: "/blog?article=openai-postgresql-scale" },
];

export default function JournalAuthorPage() {
  return (
    <main className="journal-content-section min-h-[65vh]">
      <div className="journal-container">
        <Link href="/blog" className="journal-back-link">← بازگشت به مجله</Link>
        <section className="journal-author-profile">
          <div className="journal-author-profile-cover"><span>RADMAN JOURNAL / CONTRIBUTORS</span><b>01</b></div>
          <div className="journal-author-profile-main">
            <img src="/images/ali-author.jpg?v=5da4f10" alt="ارسطو عباسی"/>
            <div><span className="journal-feature-label">نویسنده مجله رادمان</span><h1>ارسطو عباسی</h1><p>نویسنده مطالب منتخب حوزه برنامه‌نویسی، فناوری و تجربه‌های توسعه نرم‌افزار؛ با تمرکز بر روایت تجربه‌های فنی و بررسی ایده‌های تازه دنیای دیجیتال.</p></div>
          </div>
          <div className="journal-author-profile-posts"><div className="journal-latest-heading"><div><p className="journal-overline">AUTHOR ARCHIVE</p><h2>مطالب منتشرشده</h2></div><span>04 STORIES</span></div><div className="journal-author-post-list">{posts.map((post,index)=><Link href={post.href} key={post.href}><span>0{index+1}</span><div><small>{post.category}</small><strong>{post.title}</strong></div><b>↗</b></Link>)}</div></div>
        </section>
      </div>
    </main>
  );
}
