"use client";

import { useState, useSyncExternalStore } from "react";

type Props = { courseId: string; initialLikes?: number; compact?: boolean };

function readIds(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch { return []; }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("radman-academy-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("radman-academy-change", callback);
  };
}

function HeartIcon({ active }: { active: boolean }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[19px] w-[19px]" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.8 8.7c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z"/></svg>;
}
function BookmarkIcon({ active }: { active: boolean }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[19px] w-[19px]" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-4-6 4V4.8Z"/></svg>;
}
function ShareIcon({ active }: { active: boolean }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[19px] w-[19px]" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.6 6.6-4.2M8.7 13.4l6.6 4.2"/></svg>;
}

export default function AcademyCourseActions({ courseId, initialLikes = 42, compact = false }: Props) {
  const liked = useSyncExternalStore(subscribe, () => readIds("radman-academy-liked").includes(courseId), () => false);
  const saved = useSyncExternalStore(subscribe, () => readIds("radman-academy-saved").includes(courseId), () => false);
  const [shared, setShared] = useState(false);
  const [shareMessage, setShareMessage] = useState("");
  const likes = initialLikes + (liked ? 1 : 0);

  function toggleList(key: string) {
    try {
      const current = readIds(key);
      const next = current.includes(courseId) ? current.filter((id) => id !== courseId) : [...current, courseId];
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event("radman-academy-change"));
    } catch { setShareMessage("ذخیره‌سازی در این مرورگر در دسترس نیست"); }
  }

  async function shareCourse() {
    setShared(true);
    const url = `${window.location.origin}/academy/course/${courseId}`;
    try {
      if (navigator.share) await navigator.share({ title: "دوره آکادمی رادمان", url });
      else { await navigator.clipboard.writeText(url); setShareMessage("لینک دوره کپی شد"); }
      setShared(true);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setShareMessage("اشتراک‌گذاری انجام نشد");
    }
  }

  const button = "group inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B6A2D]";
  const buttonSmall = "h-8 w-8";
  return (
    <div className={compact ? "flex items-center gap-1.5" : "flex flex-wrap items-center gap-2"} aria-label="تعامل با دوره">
      <button type="button" aria-pressed={liked} aria-label={liked ? "حذف پسندیدن دوره" : "پسندیدن دوره"} title={liked ? "پسندیده‌شده" : "پسندیدن"} onClick={() => toggleList("radman-academy-liked")} className={button + (compact ? " " + buttonSmall : "") + (liked ? " border-rose-200 bg-rose-50 text-rose-600" : " border-[#171918]/10 bg-white text-[#7D8782] hover:border-rose-200 hover:text-rose-600")}>
        <HeartIcon active={liked}/><span className="sr-only">پسندیدن</span>
      </button>
      {compact && <span className="min-w-[1ch] text-[10px] font-bold tabular-nums text-[#7D8782]">{likes}</span>}
      {!compact && <span className="text-[11px] font-semibold tabular-nums text-[#7D8782]">{likes}</span>}
      <button type="button" aria-pressed={saved} aria-label={saved ? "حذف از نشان‌شده‌ها" : "ذخیره دوره"} title={saved ? "ذخیره‌شده" : "ذخیره دوره"} onClick={() => toggleList("radman-academy-saved")} className={button + (compact ? " " + buttonSmall : "") + (saved ? " border-[#9B6A2D]/30 bg-[#F4EEE5] text-[#9B6A2D]" : " border-[#171918]/10 bg-white text-[#7D8782] hover:border-[#9B6A2D]/40 hover:text-[#9B6A2D]")}>
        <BookmarkIcon active={saved}/><span className="sr-only">ذخیره دوره</span>
      </button>
      <button type="button" aria-pressed={shared} aria-label={shared ? "لینک دوره به اشتراک گذاشته شد" : "اشتراک‌گذاری دوره"} title={shared ? "اشتراک‌گذاری انجام شد" : "اشتراک‌گذاری"} onClick={shareCourse} className={button + (compact ? " " + buttonSmall : "") + (shared ? " border-[#9B6A2D]/30 bg-[#F4EEE5] text-[#9B6A2D]" : " border-[#171918]/10 bg-white text-[#7D8782] hover:border-[#9B6A2D]/40 hover:text-[#9B6A2D]")}>
        <ShareIcon active={shared}/><span className="sr-only">اشتراک‌گذاری</span>
      </button>
      {shareMessage && <span role="status" className="text-[10px] text-[#8A5E29]">{shareMessage}</span>}
    </div>
  );
}
