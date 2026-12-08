"use client";

import { useState } from "react";

type Props = { articleUrl: string; initialLikes: number; readingTime: string };

export default function AcademyBlogActions({ articleUrl, initialLikes, readingTime }: Props) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);

  async function shareArticle() {
    const url = new URL(articleUrl, window.location.origin).toString();
    try {
      if (navigator.share) await navigator.share({ url });
      else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        window.setTimeout(() => setShared(false), 1800);
      }
    } catch {
      // A dismissed share sheet is not an error that needs user-facing feedback.
    }
  }

  return (
    <div className="academy-blog-actions" aria-label="ابزارهای مقاله">
      <span className="academy-blog-reading">زمان مطالعه: {readingTime}</span>
      <button type="button" className={liked ? "is-active" : ""} aria-label="پسندیدن مقاله" aria-pressed={liked} onClick={() => setLiked(v => !v)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.8 2.3Z"/></svg>
        <span>{initialLikes + (liked ? 1 : 0)}</span>
      </button>
      <button type="button" className={saved ? "is-active" : ""} aria-label="ذخیره مقاله" aria-pressed={saved} onClick={() => setSaved(v => !v)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-4-6 4V4.8Z"/></svg>
      </button>
      <button type="button" aria-label="اشتراک‌گذاری مقاله" onClick={shareArticle}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.5-4.5M8.2 13.2l7.5 4.5"/></svg>
        <span className="academy-blog-share-feedback">{shared ? "کپی شد" : ""}</span>
      </button>
    </div>
  );
}
