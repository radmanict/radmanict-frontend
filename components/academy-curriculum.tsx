"use client";

import { useState } from "react";

type Props = { chapters: readonly string[] };

export default function AcademyCurriculum({ chapters }: Props) {
  const [openChapters, setOpenChapters] = useState<number[]>([]);
  const toggle = (index: number) => setOpenChapters((current) =>
    current.includes(index) ? current.filter((item) => item !== index) : [...current, index]
  );

  return (
    <div className="academy-curriculum" dir="rtl">
      <div className="academy-curriculum-topline">
        <span>نقشه راه یادگیری</span>
        <span>{chapters.length} فصل آموزشی</span>
      </div>
      <div className="academy-curriculum-list">
        {chapters.map((chapter, index) => {
          const isOpen = openChapters.includes(index);
          const chapterNumber = String(index + 1).padStart(2, "0");
          return (
            <section className={`academy-curriculum-item ${isOpen ? "is-open" : ""}`} key={chapter}>
              <button type="button" className="academy-curriculum-trigger" aria-expanded={isOpen} onClick={() => toggle(index)}>
                <span className="academy-curriculum-number">{chapterNumber}</span>
                <span className="academy-curriculum-title-wrap">
                  <span className="academy-curriculum-eyebrow">CHAPTER {chapterNumber}</span>
                  <strong>{chapter}</strong>
                  <small>مشاهده محتوای این فصل</small>
                </span>
                <span className="academy-curriculum-count">فصل {index + 1}</span>
                <span className="academy-curriculum-chevron" aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && (
                <div className="academy-curriculum-content">
                  <div className="academy-curriculum-lesson">
                    <span className="academy-curriculum-play" aria-hidden="true">▶</span>
                    <span><b>محتوای فصل</b><small>جلسات و جزئیات آموزشی این فصل پس از بارگذاری محتوای دوره نمایش داده می‌شود.</small></span>
                    <em>به‌زودی</em>
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
