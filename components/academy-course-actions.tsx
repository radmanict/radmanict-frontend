"use client";

import { useState, useSyncExternalStore } from "react";

type Props = { courseId: string; initialLikes?: number; compact?: boolean };

function readIds(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("radman-academy-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("radman-academy-change", callback);
  };
}

export default function AcademyCourseActions({ courseId, initialLikes = 42, compact = false }: Props) {
  const liked = useSyncExternalStore(
    subscribe,
    () => readIds("radman-academy-liked").includes(courseId),
    () => false
  );
  const saved = useSyncExternalStore(
    subscribe,
    () => readIds("radman-academy-saved").includes(courseId),
    () => false
  );
  const [shareMessage, setShareMessage] = useState("");
  const likes = initialLikes + (liked ? 1 : 0);

  function toggleList(key: string) {
    try {
      const current = readIds(key);
      const next = current.includes(courseId)
        ? current.filter((id) => id !== courseId)
        : [...current, courseId];
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event("radman-academy-change"));
    } catch {
      setShareMessage("ذخیره‌سازی در این مرورگر در دسترس نیست");
    }
  }

  async function shareCourse() {
    const url = `${window.location.origin}/academy/course/${courseId}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "دوره آکادمی رادمان", url });
      } else {
        await navigator.clipboard.writeText(url);
        setShareMessage("لینک دوره کپی شد");
      }
    } catch {
      setShareMessage("اشتراک‌گذاری انجام نشد");
    }
  }

  const base = compact
    ? "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10px] font-bold transition"
    : "inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-extrabold transition";

  return (
    <div className={compact ? "flex items-center gap-2" : "flex flex-wrap items-center gap-2.5"} aria-label="تعامل با دوره">
      <button type="button" aria-pressed={liked} aria-label={liked ? "حذف پسندیدن دوره" : "پسندیدن دوره"} onClick={() => toggleList("radman-academy-liked")} className={base + (liked ? " border-rose-200 bg-rose-50 text-rose-600" : " border-[#171918]/10 bg-white text-[#66716C] hover:border-rose-200 hover:text-rose-600")}>
        <span aria-hidden="true" className={compact ? "text-sm" : "text-base"}>{liked ? "♥" : "♡"}</span><span>{compact ? likes : `پسندیدم · ${likes}`}</span>
      </button>
      <button type="button" aria-pressed={saved} aria-label={saved ? "حذف از نشان‌شده‌ها" : "ذخیره دوره"} onClick={() => toggleList("radman-academy-saved")} className={base + (saved ? " border-[#9B6A2D]/30 bg-[#F4EEE5] text-[#8A5E29]" : " border-[#171918]/10 bg-white text-[#66716C] hover:border-[#9B6A2D]/40 hover:text-[#8A5E29]")}>
        <span aria-hidden="true" className={compact ? "text-sm" : "text-base"}>{saved ? "▣" : "▢"}</span><span>{compact ? (saved ? "ذخیره شد" : "ذخیره") : (saved ? "ذخیره‌شده" : "افزودن به نشان‌شده‌ها")}</span>
      </button>
      {!compact && <button type="button" onClick={shareCourse} className={base + " border-[#171918]/10 bg-white text-[#66716C] hover:border-[#9B6A2D]/40 hover:text-[#8A5E29]"}><span aria-hidden="true">↗</span><span>اشتراک‌گذاری</span></button>}
      {shareMessage && <span role="status" className="text-[10px] text-[#8A5E29]">{shareMessage}</span>}
    </div>
  );
}
