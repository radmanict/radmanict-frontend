"use client";

import { useEffect, useState } from "react";

type SearchItem = {
  title: string;
  excerpt: string;
  category: string;
  type: string;
  url: string;
};

function SearchIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/></svg>;
}

function hasPersian(value: string) { return [...value].some((char) => { const code = char.charCodeAt(0); return code >= 0x0600 && code <= 0x06ff; }); }

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
}

export default function AcademySearch({ locale = "fa" }: { locale?: "fa" | "en" }) {
  const en = locale === "en";
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const normalized = query.trim();
    if (normalized.length < 2) {
      setResults([]);
      setLoading(false);
      setMessage(normalized ? en ? "Enter at least two characters to search." : "برای جستجو حداقل دو نویسه وارد کنید." : "");
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setMessage("");
      try {
        const response = await fetch(`/api/academy-search?q=${encodeURIComponent(normalized)}&locale=${locale}`, {
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });
        const payload = await response.json();
        if (!response.ok) throw new Error(payload?.message || (en ? "Search service is unavailable." : "ارتباط با سرویس جستجو برقرار نشد."));
        setResults(Array.isArray(payload?.data) ? payload.data : []);
        setMessage(Array.isArray(payload?.data) && payload.data.length === 0 ? en ? "No courses found. Try another search." : "برای این عبارت دوره‌ای پیدا نشد. عبارت دیگری را امتحان کنید." : "");
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        setResults([]);
        setMessage(error instanceof Error ? error.message : en ? "Search is temporarily unavailable." : "جستجو در حال حاضر در دسترس نیست.");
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
    <div className="academy-search-shell">
      <div className="academy-search-panel academy-search-live">
        <div className="academy-search-heading">
          <span className="academy-search-heading-icon"><SearchIcon /></span>
          <div>
            <span className="academy-search-eyebrow">{en ? "FIND YOUR NEXT SKILL" : "مهارت بعدی خود را پیدا کنید"}</span>
            <label htmlFor="academy-search">{en ? "What skill are you looking for?" : "دنبال چه مهارتی هستید؟"}</label>
          </div>
          <span className="academy-search-scope"><i /> {en ? "Search Academy courses" : "جستجو در دوره‌های آکادمی"}</span>
        </div>

        <div className="academy-search-control">
          <span className="academy-search-input-icon"><SearchIcon /></span>
          <input
            id="academy-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={en ? "Search by course, skill or topic..." : "نام دوره، مهارت یا موضوع موردنظرتان را بنویسید..."}
            className="w-full bg-transparent outline-none"
            autoComplete="off"
            aria-label={en ? "Search Radman Academy courses" : "جستجو در دوره‌های آکادمی رادمان"}
            aria-autocomplete="list"
            aria-controls="academy-search-results"
            aria-expanded={results.length > 0}
          />
          {query && (
            <button type="button" className="academy-search-clear" onClick={() => setQuery("")} aria-label={en ? "Clear search" : "پاک کردن جستجو"}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg>
            </button>
          )}
          <span className="academy-search-divider" />
          {loading ? <span className="academy-search-spinner" aria-label={en ? "Searching" : "در حال جستجو"} /> : <span className="academy-search-enter"><kbd>⌕</kbd></span>}
          <span className="academy-search-shortcut">{en ? "Search" : "جستجو"}</span>
        </div>

        <p className="academy-search-status" aria-live="polite" role="status">{message || (loading ? (en ? "Searching Academy courses..." : "در حال بررسی دوره‌های آکادمی...") : "")}</p>

        {results.length > 0 && (
          <div id="academy-search-results" className="academy-search-results" role="listbox" aria-label={en ? "Academy search results" : "نتایج جستجوی دوره‌های آکادمی"}>
            <div className="academy-search-results-head">
              <span>{en ? "Suggested results" : "نتایج پیشنهادی"}</span>
              <span>{results.length.toLocaleString(en ? "en-US" : "fa-IR")} {en ? "results" : "نتیجه"}</span>
            </div>
            {results.map((item, index) => (
              <a key={item.url + item.title + index} href={item.url.startsWith("/academy/") ? item.url : "/academy/courses"} className="academy-search-result" role="option">
                <span className="academy-search-result-icon"><SearchIcon /></span>
                <span className="min-w-0 flex-1">
                  <strong>{en ? (hasPersian(item.title) ? "Course title" : item.title) : (hasPersian(item.title) ? item.title : "عنوان دوره")}</strong>
                  {(en ? item.excerpt && !hasPersian(item.excerpt) : item.excerpt && hasPersian(item.excerpt)) && <small>{item.excerpt}</small>}
                </span>
                <span className="academy-search-result-category">{en ? (hasPersian(item.category) ? "Academy course" : item.category) : (hasPersian(item.category) ? item.category : "دوره آموزشی")}</span>
                <span className="academy-search-result-arrow"><ArrowIcon /></span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
