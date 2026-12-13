"use client";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import AcademyBlogActions from "@/components/academy-blog-actions";
type Course={slug:string;title:string;category:string;image:string;production:string};
type Article={slug:string;title:string;category:string;categoryLabel:string;image:string;imageAlt:string;date:string;reading:string;author?:string;likes?:number};
export default function BlogLearningNews({courses,articles,academyTitle="دوره‌های منتخب آکادمی",academyDescription="دوره‌هایی که آکادمی رادمان برای معرفی در مجله انتخاب کرده است."}:{courses:Course[];articles:Article[];academyTitle?:string;academyDescription?:string}) {
 const read=()=>typeof window==="undefined"?"[]":localStorage.getItem("radman-academy-saved")||"[]";
 const subscribe=(cb:()=>void)=>{window.addEventListener("storage",cb);window.addEventListener("radman-academy-change",cb);return()=>{window.removeEventListener("storage",cb);window.removeEventListener("radman-academy-change",cb)}};
 const snapshot=useSyncExternalStore(subscribe,read,()=>"[]");
  let ids:string[]=[];try{const parsed:unknown=JSON.parse(snapshot);if(Array.isArray(parsed))ids=parsed.filter((v):v is string=>typeof v==="string")}catch{/* empty saved list */}
 const saved=ids.map(id=>courses.find(c=>c.slug===id)).filter((c):c is Course=>Boolean(c));
 const [visibleCount,setVisibleCount]=useState(12);
 const loadMoreRef=useRef<HTMLDivElement|null>(null);
 useEffect(()=>{
  const target=loadMoreRef.current;
  if(!target||visibleCount>=articles.length)return;
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){const batchSize=window.matchMedia("(max-width: 640px)").matches?2:6;setVisibleCount(current=>Math.min(current+batchSize,articles.length));}
  },{rootMargin:"0px 0px 320px 0px"});
  observer.observe(target);
  return()=>observer.disconnect();
 },[visibleCount,articles.length]);
 const visibleArticles=articles.slice(0,visibleCount);
 return <section className="journal-learning-section"><div className="journal-learning-container">
  <div className="journal-learning-heading"><div><span>LEARNING & INSIGHTS</span><h2>یادگیری و تازه‌های فناوری</h2><p>دوره‌های منتخب شما در کنار تازه‌ترین مطالب مجله رادمان.</p></div><span className="journal-learning-mark">RADMAN / JOURNAL</span></div>
  {courses.length>0&&<div className="mb-8"><div className="mb-4"><h3 className="text-sm font-extrabold text-white">{academyTitle}</h3><p className="mt-1 text-[11px] text-slate-400">{academyDescription}</p></div><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{courses.map(course=><Link key={course.slug} href={`/academy/course/${course.slug}`} className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[.04] p-3 transition hover:border-[#D4AF37]/35 hover:bg-white/[.07]"><img src={course.image} alt="" className="h-20 w-24 shrink-0 rounded-xl object-cover"/><span className="min-w-0"><small className="block text-[9px] font-bold tracking-wider text-[#D4AF37]">RADMAN ACADEMY</small><b className="mt-1 block line-clamp-2 text-xs leading-6 text-white">{course.title}</b><small className="mt-1 block text-[10px] text-slate-400">{course.category} · {course.production}</small></span><span className="mr-auto text-[#D4AF37] transition group-hover:-translate-x-1">←</span></Link>)}</div></div>}
  <div className="journal-learning-layout">
   <aside className="journal-saved-panel"><div className="journal-saved-heading"><span className="journal-saved-icon"><svg viewBox="0 0 24 24"><path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-3.8L6 21V4.8Z"/></svg></span><div><span>YOUR LEARNING LIST</span><h3>دوره‌های نشان‌شده</h3></div></div>
   {saved.length?<div className="journal-saved-list">{saved.map(c=><Link href={`/academy/course/${c.slug}`} key={c.slug} className="journal-saved-course"><span className="journal-saved-thumb"><img src={c.image} alt="" loading="lazy"/><i/></span><span className="journal-saved-copy"><b>{c.title}</b><small>{c.category} · {c.production}</small><em>مشاهده دوره <span>←</span></em></span></Link>)}</div>:<div className="journal-saved-empty"><span className="journal-saved-empty-art"><svg viewBox="0 0 24 24"><path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-3.8L6 21V4.8Z"/></svg></span><b>هنوز دوره‌ای نشان نکرده‌اید</b><p>دوره‌های موردعلاقه‌تان را در آکادمی نشان‌گذاری کنید تا اینجا در دسترس باشند.</p><Link href="/academy/courses">رفتن به آکادمی <span>←</span></Link></div>}
   <Link href="/academy/courses" className="journal-saved-all">کاوش در همه دوره‌ها <span>↗</span></Link></aside>
   <div className="journal-news-panel"><div className="journal-news-heading"><div><span>LATEST FROM RADMAN</span><h3>جدیدترین اخبار و مقاله‌ها</h3></div><Link href="/blog">همه مطالب <span>←</span></Link></div>
    <div className="journal-news-list">{visibleArticles.map((a,i)=><article key={a.slug} className="journal-news-item radman-blog-card">
      <Link href={`/blog?article=${a.slug}`} className="journal-news-image radman-blog-cover" aria-label={a.title}>
       <img src={a.image} alt={a.imageAlt} loading="lazy"/>
      </Link>
      <div className="journal-news-copy radman-blog-card-body">
       <div className="radman-blog-title-wrap"><h3><Link href={`/blog?article=${a.slug}`}>{a.title}</Link></h3></div>
       <div className="radman-blog-author-row">
        <div className="radman-blog-author"><img src="/images/ali-author.jpg?v=5da4f10" alt={a.author||"ارسطو عباسی"}/><Link href="/blog/authors/arastoo-abbasi" aria-label="مشاهده صفحه نویسنده">{a.author||"ارسطو عباسی"}</Link></div>
        <Link className="radman-blog-category" href={`/blog/category/${a.category}`}>
         {a.category==="nodejs"?<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 14"/></svg>:a.category==="mobile-development"?<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10 5h4m-3 13h2"/></svg>:<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1"/><circle cx="12" cy="12" r="4"/></svg>}<span>{a.categoryLabel}</span>
        </Link>
       </div>
       <AcademyBlogActions articleUrl={`/blog?article=${a.slug}`} initialComments={0} initialLikes={a.likes??0} readingTime={a.reading.replace(" مطالعه","")}/>
      </div>
     </article>)}</div>
    {visibleCount<articles.length&&<div ref={loadMoreRef} className="journal-news-load-trigger" aria-live="polite">در حال آماده‌سازی مطالب بیشتر…</div>}
   </div>
  </div>
 </div></section>;
}