"use client";

import { useEffect, useState } from "react";

type BlogResult = { title: string; excerpt: string; category: string; type: string; url: string };

function SearchIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/></svg>;
}
function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
}

export default function BlogSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<BlogResult[]>([]);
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
        const response = await fetch(`/api/blog-search?q=${encodeURIComponent(normalized)}`, {
          headers: { Accept: "application/json" }, signal: controller.signal,
        });
        const payload = await response.json();
        if (!response.ok) throw new Error(payload?.message || "ارتباط با سرویس جستجوی مجله برقرار نشد.");
        const data = Array.isArray(payload?.data) ? payload.data : [];
        setResults(data.filter((item: BlogResult) => typeof item.url === "string" && item.url.startsWith("/blog")));
        setMessage(data.length === 0 ? "برای این عبارت مطلبی در مجله پیدا نشد." : "");
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        setResults([]);
        setMessage(error instanceof Error ? error.message : "جستجو در حال حاضر در دسترس نیست.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 320);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [query]);

  return (
    <div className="journal-searchbox">
      <div className="academy-search-panel academy-search-live journal-search-panel">
        <div className="academy-search-heading journal-search-heading">
          <span className="academy-search-heading-icon"><SearchIcon/></span>
          <div><span className="academy-search-eyebrow">RADMAN JOURNAL SEARCH</span><label htmlFor="journal-live-search">دنبال چه موضوعی هستید؟</label></div>
          <span className="academy-search-scope"><i/> جستجو فقط در مطالب مجله</span>
        </div>
        <div className="academy-search-control journal-search-control">
          <span className="academy-search-input-icon"><SearchIcon/></span>
          <input id="journal-live-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="عنوان مقاله، موضوع یا کلیدواژه را بنویسید..." autoComplete="off" aria-label="جستجو در مطالب وبلاگ رادمان" aria-autocomplete="list" aria-controls="journal-search-results" aria-expanded={results.length > 0}/>
          {query && <button type="button" className="academy-search-clear" onClick={() => setQuery("")} aria-label="پاک کردن جستجو"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button>}
          <span className="academy-search-divider"/>
          {loading ? <span className="academy-search-spinner" aria-label="در حال جستجو"/> : <span className="academy-search-enter"><kbd>⌕</kbd></span>}
          <span className="academy-search-shortcut">جستجو</span>
        </div>
        <p className="academy-search-status journal-search-status" aria-live="polite" role="status">{message || (loading ? "در حال جستجو در آرشیو مجله..." : "")}</p>
        {results.length > 0 && <div id="journal-search-results" className="academy-search-results journal-search-results" role="listbox" aria-label="نتایج جستجوی مجله">
          <div className="academy-search-results-head"><span>مطالب مرتبط</span><span>{results.length.toLocaleString("fa-IR")} نتیجه</span></div>
          {results.map((item, index) => <a key={item.url + item.title + index} href={item.url} className="academy-search-result" role="option">
            <span className="academy-search-result-icon"><SearchIcon/></span><span className="min-w-0 flex-1"><strong>{item.title}</strong>{item.excerpt && <small>{item.excerpt}</small>}</span><span className="academy-search-result-category">{item.category}</span><span className="academy-search-result-arrow"><ArrowIcon/></span>
          </a>)}
        </div>}
      </div>
    </div>
  );
}
