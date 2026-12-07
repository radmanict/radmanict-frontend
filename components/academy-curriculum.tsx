"use client";

import { useState } from "react";

type Props = { chapters: readonly string[] };

function ClockIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.2 2"/></svg>;
}
function EyeIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.2-6 9.5-6 9.5 6 9.5 6-3.2 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.6"/></svg>;
}
function DownloadIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5v11"/><path d="m7.5 10 4.5 4.5 4.5-4.5"/><path d="M4.5 17v3h15v-3"/></svg>;
}
function ChevronIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6.5 9 5.5 5.5L17.5 9"/></svg>;
}

export default function AcademyCurriculum({ chapters }: Props) {
  const [openChapter, setOpenChapter] = useState<number | null>(null);
  const toggle = (index: number) => setOpenChapter((current) => current === index ? null : index);

  return (
    <div className="academy-curriculum" dir="rtl">
      <div className="academy-curriculum-topline">
        <span>نقشه راه یادگیری</span>
        <span>{chapters.length} فصل آموزشی</span>
      </div>
      <div className="academy-curriculum-list">
        {chapters.map((chapter, index) => {
          const isOpen = openChapter === index;
          const chapterNumber = String(index + 1).padStart(2, "0");
          return (
            <section className={`academy-curriculum-item ${isOpen ? "is-open" : ""}`} key={chapter}>
              <button type="button" className="academy-curriculum-trigger" aria-expanded={isOpen} onClick={() => toggle(index)}>
                <span className="academy-curriculum-number">{chapterNumber}</span>
                <span className="academy-curriculum-title-wrap">
                  <span className="academy-curriculum-eyebrow">CHAPTER {chapterNumber}</span>
                  <strong>{chapter}</strong>
                  <small>برای مشاهده جلسات این فصل انتخاب کنید</small>
                </span>
                <span className="academy-curriculum-count">فصل {index + 1}</span>
                <span className="academy-curriculum-chevron" aria-hidden="true"><ChevronIcon /></span>
              </button>
              {isOpen && (
                <div className="academy-curriculum-content">
                  <div className="academy-curriculum-lesson">
                    <span className="academy-curriculum-play" aria-hidden="true">▶</span>
                    <span className="academy-curriculum-lesson-info">
                      <b>محتوای آموزشی این فصل</b>
                      <small>ویدئوها و فایل‌های این فصل پس از بارگذاری در دسترس قرار می‌گیرند.</small>
                    </span>
                    <span className="academy-curriculum-duration"><ClockIcon /><span>زمان ویدئو: <b>به‌زودی</b></span></span>
                    <span className="academy-curriculum-actions" aria-label="امکانات جلسه">
                      <button type="button" className="academy-curriculum-action is-view" disabled aria-label="مشاهده ویدئو پس از بارگذاری فعال می‌شود" title="مشاهده پس از بارگذاری"><EyeIcon /></button>
                      <button type="button" className="academy-curriculum-action is-download" disabled aria-label="دانلود فایل پس از بارگذاری فعال می‌شود" title="دانلود پس از بارگذاری"><DownloadIcon /></button>
                    </span>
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
