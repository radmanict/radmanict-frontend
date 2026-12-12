"use client";

import { useSyncExternalStore } from "react";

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
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[16px] w-[16px]" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.8 8.7c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z"/></svg>;
}

export default function AcademyCourseActions({ courseId, initialLikes = 42, compact = false }: Props) {
  const liked = useSyncExternalStore(subscribe, () => readIds("radman-academy-liked").includes(courseId), () => false);
  const likes = initialLikes + (liked ? 1 : 0);\n  const saved = useSyncExternalStore(subscribe, () => readIds("radman-academy-saved").includes(courseId), () => false);

  function toggleLike() {
    try {
      const current = readIds("radman-academy-liked");
      const next = current.includes(courseId) ? current.filter((id) => id !== courseId) : [...current, courseId];
      localStorage.setItem("radman-academy-liked", JSON.stringify(next));
      window.dispatchEvent(new Event("radman-academy-change"));
    } catch { /* Keep the control usable without surfacing a disruptive message. */ }
  }

  return (
    <div className={"academy-course-actions " + (compact ? "is-compact" : "is-full")} aria-label="پسندیدن دوره">
      <button type="button" aria-pressed={liked} aria-label={liked ? "حذف پسندیدن دوره" : "پسندیدن دوره"} title={liked ? "پسندیده‌شده" : "پسندیدن"} onClick={toggleLike} className="academy-like-button">
        <HeartIcon active={liked}/><span className="academy-like-count">{likes.toLocaleString("fa-IR")}</span>
      </button>
    </div>
  );
}
