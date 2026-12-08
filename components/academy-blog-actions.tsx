"use client";

import { useState } from "react";

type Props = {
  articleUrl: string;
  initialComments: number;
  initialLikes: number;
  initialBookmarks: number;
  readingTime: string;
};

export default function AcademyBlogActions({
  articleUrl,
  initialComments,
  initialLikes,
  initialBookmarks,
  readingTime,
}: Props) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="academy-blog-actions" aria-label="آمار و ابزارهای مقاله">
      <div className="academy-blog-action-group">
        <a className="academy-blog-action" href={`${articleUrl}#comments`} aria-label={`مشاهده ${initialComments} دیدگاه`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 1 1 20 11.5Z"/><path d="M8 11h8M8 14.5h5"/></svg>
          <span>{initialComments}</span>
        </a>
        <button type="button" className={liked ? "academy-blog-action is-active" : "academy-blog-action"} aria-label="پسندیدن مقاله" aria-pressed={liked} onClick={() => setLiked(v => !v)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.8 2.3Z"/></svg>
          <span>{initialLikes + (liked ? 1 : 0)}</span>
        </button>
        <button type="button" className={saved ? "academy-blog-action is-active" : "academy-blog-action"} aria-label="ذخیره مقاله" aria-pressed={saved} onClick={() => setSaved(v => !v)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-4-6 4V4.8Z"/></svg>
          <span>{initialBookmarks + (saved ? 1 : 0)}</span>
        </button>
      </div>
      <span className="academy-blog-reading">زمان مطالعه: {readingTime}</span>
    </div>
  );
}
