"use client";

import { useEffect, useState } from "react";

type SearchItem = {
  title: string;
  excerpt: string;
  category: string;
  type: string;
  url: string;
};

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");

export default function AcademySearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const normalized = query.trim();
    if (normalized.length < 2) {
      setResults([]);
      setLoading(false);
      setMessage(normalized ? "برای جستجو حداقل دو نویسه وارد کنید." : "");
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setMessage("");
      try {
        const response = await fetch(`${API_URL}/api/v1/search?q=${encodeURIComponent(normalized)}`, {
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });
        const payload = await response.json();
        if (!response.ok) throw new Error(payload?.message || "ارتباط با سرویس جستجو برقرار نشد.");
        setResults(Array.isArray(payload?.data) ? payload.data : []);
        setMessage(Array.isArray(payload?.data) && payload.data.length === 0 ? "نتیجه‌ای برای این عبارت پیدا نشد." : "");
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        setResults([]);
        setMessage(error instanceof Error ? error.message : "جستجو در حال حاضر در دسترس نیست.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 320);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <div className="academy-search-panel academy-search-live">
      <div className="min-w-0 flex-1">
        <label htmlFor="academy-search" className="mb-2 block text-[13px] font-bold text-[#59635F]">دنبال چه مهارتی هستید؟</label>
        <div className="flex items-center gap-3">
          <span className="text-2xl text-[#9B6A2D]" aria-hidden="true">⌕</span>
          <input id="academy-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="مثلاً آموزش Laravel، شبکه، هوش مصنوعی..." className="w-full bg-transparent text-base text-[#202624] outline-none placeholder:text-[#929C97]" autoComplete="off" />
          {loading && <span className="academy-search-spinner" aria-label="در حال جستجو" />}
        </div>
        {message && <p className="mt-3 text-xs text-[#77827D]" role="status">{message}</p>}
        {results.length > 0 && <div className="academy-search-results" role="listbox" aria-label="نتایج جستجو">
          {results.map((item, index) => <a key={item.url + item.title + index} href={item.url.startsWith("/") ? item.url : "/"} className="academy-search-result" role="option">
            <span className="academy-search-result-icon">⌕</span>
            <span className="min-w-0 flex-1"><strong>{item.title}</strong>{item.excerpt && <small>{item.excerpt}</small>}</span>
            <span className="academy-search-result-category">{item.category}</span>
            <span className="academy-search-result-arrow">←</span>
          </a>)}
        </div>}
      </div>
      <div className="hidden h-10 w-px bg-[#171918]/10 md:block" />
      <div className="hidden min-w-[170px] md:block"><p className="mb-2 text-[12px] font-bold text-[#59635F]">نوع آموزش</p><p className="text-sm font-bold text-[#343B38]">همه دوره‌ها <span className="mr-2 text-[#9B6A2D]">⌄</span></p></div>
      <a href="/academy/courses" className="academy-search-submit rounded-xl px-6 py-4 text-sm font-extrabold">مشاهده همه دوره‌ها</a>
    </div>
  );
}
