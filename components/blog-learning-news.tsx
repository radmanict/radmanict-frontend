"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
type Course={slug:string;title:string;category:string;image:string;production:string};
type Article={slug:string;title:string;categoryLabel:string;image:string;imageAlt:string;date:string;reading:string};
export default function BlogLearningNews({courses,articles}:{courses:Course[];articles:Article[]}) {
 const read=()=>typeof window==="undefined"?"[]":localStorage.getItem("radman-academy-saved")||"[]";
 const subscribe=(cb:()=>void)=>{window.addEventListener("storage",cb);window.addEventListener("radman-academy-change",cb);return()=>{window.removeEventListener("storage",cb);window.removeEventListener("radman-academy-change",cb)}};
 const snapshot=useSyncExternalStore(subscribe,read,()=>"[]");
  let ids:string[]=[];try{const parsed:unknown=JSON.parse(snapshot);if(Array.isArray(parsed))ids=parsed.filter((v):v is string=>typeof v==="string")}catch{/* empty saved list */}
 const saved=ids.map(id=>courses.find(c=>c.slug===id)).filter((c):c is Course=>Boolean(c));
 return <section className="journal-learning-section"><div className="journal-learning-container">
  <div className="journal-learning-heading"><div><span>LEARNING & INSIGHTS</span><h2>یادگیری و تازه‌های فناوری</h2><p>دوره‌های منتخب شما در کنار تازه‌ترین مطالب مجله رادمان.</p></div><span className="journal-learning-mark">RADMAN / JOURNAL</span></div>
  <div className="journal-learning-layout">
   <aside className="journal-saved-panel"><div className="journal-saved-heading"><span className="journal-saved-icon"><svg viewBox="0 0 24 24"><path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-3.8L6 21V4.8Z"/></svg></span><div><span>YOUR LEARNING LIST</span><h3>دوره‌های نشان‌شده</h3></div></div>
   {saved.length?<div className="journal-saved-list">{saved.map(c=><Link href={`/academy/course/${c.slug}`} key={c.slug} className="journal-saved-course"><span className="journal-saved-thumb"><img src={c.image} alt="" loading="lazy"/><i/></span><span className="journal-saved-copy"><b>{c.title}</b><small>{c.category} · {c.production}</small><em>مشاهده دوره <span>←</span></em></span></Link>)}</div>:<div className="journal-saved-empty"><span className="journal-saved-empty-art"><svg viewBox="0 0 24 24"><path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-3.8L6 21V4.8Z"/></svg></span><b>هنوز دوره‌ای نشان نکرده‌اید</b><p>دوره‌های موردعلاقه‌تان را در آکادمی نشان‌گذاری کنید تا اینجا در دسترس باشند.</p><Link href="/academy/courses">رفتن به آکادمی <span>←</span></Link></div>}
   <Link href="/academy/courses" className="journal-saved-all">کاوش در همه دوره‌ها <span>↗</span></Link></aside>
   <div className="journal-news-panel"><div className="journal-news-heading"><div><span>LATEST FROM RADMAN</span><h3>جدیدترین اخبار و مقاله‌ها</h3></div><Link href="/blog">همه مطالب <span>←</span></Link></div>
    <div className="journal-news-list">{articles.slice(0,3).map((a,i)=><Link href={`/blog?article=${a.slug}`} key={a.slug} className="journal-news-item"><span className="journal-news-image"><img src={a.image} alt={a.imageAlt} loading="lazy"/><i>0{i+1}</i></span><span className="journal-news-copy"><small>{a.categoryLabel}</small><b>{a.title}</b><span className="journal-news-meta">{a.date}<i/> {a.reading}</span></span><span className="journal-news-arrow">↗</span></Link>)}</div>
   </div>
  </div>
 </div></section>;
}