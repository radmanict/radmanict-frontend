"use client";

import { useState } from "react";

type Props = {
  articleUrl: string;
  initialComments: number;
  initialLikes: number;
  readingTime: string;
};

export default function AcademyBlogActions({
  articleUrl,
  initialComments,
  initialLikes,
  readingTime,
}: Props) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const formatFa = (value: number) => new Intl.NumberFormat("fa-IR").format(value);

  return (
    <aside className="academy-blog-actions" aria-label="آمار و ابزارهای مقاله">
      <div className="academy-blog-action-group">
        <a
          className="academy-blog-action academy-blog-action--comments"
          href={`${articleUrl}#comments-list`}
          aria-label={`مشاهده ${initialComments} دیدگاه`}
          title="دیدگاه‌ها"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M5.99646 0.827528C7.17456 0.827528 8.09169 0.881027 8.80899 1.01903C9.52386 1.15656 10.0045 1.37154 10.3411 1.66825C11.0098 2.25772 11.2804 3.32306 11.2804 5.47101C11.2804 6.85518 11.1561 7.87367 10.8215 8.53718C10.661 8.85564 10.4576 9.07995 10.2017 9.22916C9.94304 9.37996 9.59628 9.474 9.11892 9.474C8.5035 9.474 8.0416 9.61219 7.68041 9.85692C7.32786 10.0958 7.11521 10.4085 6.95703 10.6574C6.9331 10.6951 6.91069 10.7307 6.88949 10.7643C6.75685 10.9749 6.67103 11.1111 6.55187 11.2181C6.44568 11.3134 6.29728 11.3954 5.99659 11.3954C5.69593 11.3954 5.54754 11.3133 5.44133 11.218C5.32218 11.1111 5.23635 10.9749 5.10373 10.7643C5.08251 10.7307 5.0601 10.6951 5.03616 10.6574C4.87797 10.4085 4.66531 10.0958 4.31276 9.8569C3.95156 9.61218 3.48966 9.474 2.87424 9.474C2.39941 9.474 2.05376 9.37759 1.79518 9.22368C1.53855 9.07092 1.33387 8.84146 1.17225 8.51818C0.836472 7.84655 0.712507 6.82628 0.712507 5.47101C0.712507 3.35035 0.982347 2.28225 1.65335 1.68581C1.99094 1.38572 2.47232 1.1667 3.18628 1.02566C3.90284 0.884101 4.81936 0.827528 5.99646 0.827528Z" stroke="currentColor" strokeWidth="0.96" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6.47668 4.67017H8.39812M3.59465 6.5918H8.39825" stroke="currentColor" strokeWidth="0.96" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>{formatFa(initialComments)}</span>
        </a>
        <button
          type="button"
          className={liked ? "academy-blog-action academy-blog-action--like is-active" : "academy-blog-action academy-blog-action--like"}
          aria-label="پسندیدن مقاله"
          title="پسندیدن"
          aria-pressed={liked}
          onClick={() => setLiked(value => !value)}
        >
          <svg width="13" height="11" viewBox="0 0 13 11" fill="none" aria-hidden="true">
            <path d="M3.95035 1.229C4.81955 1.229 5.61243 1.66166 6.21284 2.15457C6.81326 1.66166 7.60614 1.229 8.47534 1.229C10.3497 1.229 11.8691 2.62275 11.8691 4.34192C11.8691 7.80824 7.92382 9.82702 6.62321 10.3984C6.36123 10.5134 6.06445 10.5134 5.80248 10.3984C4.50187 9.827 0.556602 7.80816 0.556602 4.34184C0.556602 2.62267 2.07603 1.229 3.95035 1.229Z" stroke="currentColor" strokeWidth="0.76"/>
          </svg>
          <span>{formatFa(initialLikes + (liked ? 1 : 0))}</span>
        </button>
        <button
          type="button"
          className={saved ? "academy-blog-action academy-blog-action--save is-saved" : "academy-blog-action academy-blog-action--save"}
          aria-label={saved ? "حذف از مطالب ذخیره‌شده" : "ذخیره مقاله"}
          title={saved ? "حذف از ذخیره‌شده‌ها" : "ذخیره مقاله"}
          aria-pressed={saved}
          onClick={() => setSaved(value => !value)}
        >
          <svg width="10" height="12" viewBox="0 0 10 12" fill="none" aria-hidden="true">
            <path d="M2.51974 10.651L2.51972 10.651L2.51551 10.654C2.00961 11.009 1.31115 10.6877 1.26272 10.0631C1.20578 9.32899 1.12994 7.98392 1.12995 6.02793V5.99265V5.99264C1.12994 5.21616 1.13036 4.53967 1.18575 3.97518C1.24191 3.40288 1.35849 2.89041 1.62915 2.47298C2.19514 1.60008 3.28533 1.34809 4.99817 1.34104C6.71301 1.33397 7.80474 1.58477 8.37131 2.46321C8.64158 2.88225 8.75804 3.39711 8.81416 3.97134C8.86955 4.538 8.86997 5.21625 8.86995 5.993V6.02794C8.86995 7.98392 8.7941 9.32899 8.73716 10.0631C8.68873 10.6877 7.99029 11.009 7.48439 10.654L7.48441 10.654L7.48016 10.651C7.03638 10.3475 6.6257 10.0207 6.30567 9.76593L6.29989 9.76133C6.15447 9.64555 6.02249 9.54047 5.91897 9.46373C5.7247 9.31973 5.56248 9.2214 5.41218 9.16087C5.24859 9.095 5.11648 9.08089 4.99995 9.08089C4.88342 9.08089 4.75131 9.095 4.58772 9.16088C4.43742 9.2214 4.2752 9.31973 4.08093 9.46373C3.97737 9.49049 3.8453 9.54047 3.69982 9.76147C3.3742 10.0207 2.96352 10.3475 2.51974 10.651Z" stroke="currentColor" strokeWidth="0.86" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M5.86 3.06262C6.29 3.06262 6.505 3.06099 6.8275 3.38265C7.15 3.70432 7.15 4.78095 7.15 5.21094" stroke="currentColor" strokeWidth="0.86" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
      <span className="academy-blog-reading"><svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.1" stroke="currentColor" strokeWidth="1.25"/><path d="M8 4.3v3.9l2.5 1.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/></svg><span>زمان مطالعه: {readingTime.replace(/\d+/g, value => formatFa(Number(value)))}</span></span>
    </aside>
  );
}
