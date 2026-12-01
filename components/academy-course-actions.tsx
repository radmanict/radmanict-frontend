"use client";

import { useEffect, useState } from "react";

type Props = { courseId: string; initialLikes?: number; compact?: boolean };

export default function AcademyCourseActions({ courseId, initialLikes = 42, compact = false }: Props) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likes, setLikes] = useState(initialLikes);
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    try {
      const likedIds = JSON.parse(localStorage.getItem("radman-academy-liked") || "[]") as string[];
      const savedIds = JSON.parse(localStorage.getItem("radman-academy-saved") || "[]") as string[];
      setLiked(likedIds.includes(courseId));
      setLikes(initialLikes + (likedIds.includes(courseId) ? 1 : 0));
      setSaved(savedIds.includes(courseId));
    } catch {
      setLiked(false);
      setSaved(false);
      setLikes(initialLikes);
    }
  }, [courseId, initialLikes]);

  function toggleList(key: string, active: boolean, setter: (value: boolean) => void, countLikes = false) {
    try {
      const current = JSON.parse(localStorage.getItem(key) || "[]") as string[];
      const exists = current.includes(courseId);
      const next = exists ? current.filter((id) => id !== courseId) : [...current, courseId];
      localStorage.setItem(key, JSON.stringify(next));
      setter(!exists);
      if (countLikes) setLikes((value) => Math.max(0, value + (exists ? -1 : 1)));
    } catch {
      setter(!active);
      if (countLikes) setLikes((value) => Math.max(0, value + (active ? -1 : 1)));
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
      <button type="button" aria-pressed={liked} aria-label={liked ? "حذف پسندیدن دوره" : "پسندیدن دوره"} onClick={() => toggleList("radman-academy-liked", liked, setLiked, true)} className={base + (liked ? " border-rose-200 bg-rose-50 text-rose-600" : " border-[#171918]/10 bg-white text-[#66716C] hover:border-rose-200 hover:text-rose-600")}>
        <span aria-hidden="true" className={compact ? "text-sm" : "text-base"}>{liked ? "♥" : "♡"}</span><span>{compact ? likes : `پسندیدم · ${likes}`}</span>
      </button>
      <button type="button" aria-pressed={saved} aria-label={saved ? "حذف از نشان‌شده‌ها" : "ذخیره دوره"} onClick={() => toggleList("radman-academy-saved", saved, setSaved)} className={base + (saved ? " border-[#9B6A2D]/30 bg-[#F4EEE5] text-[#8A5E29]" : " border-[#171918]/10 bg-white text-[#66716C] hover:border-[#9B6A2D]/40 hover:text-[#8A5E29]")}>
        <span aria-hidden="true" className={compact ? "text-sm" : "text-base"}>{saved ? "▣" : "▢"}</span><span>{compact ? (saved ? "ذخیره شد" : "ذخیره") : (saved ? "ذخیره‌شده" : "افزودن به نشان‌شده‌ها")}</span>
      </button>
      {!compact && <button type="button" onClick={shareCourse} className={base + " border-[#171918]/10 bg-white text-[#66716C] hover:border-[#9B6A2D]/40 hover:text-[#8A5E29]"}><span aria-hidden="true">↗</span><span>اشتراک‌گذاری</span></button>}
      {shareMessage && <span role="status" className="text-[10px] text-[#8A5E29]">{shareMessage}</span>}
    </div>
  );
}
