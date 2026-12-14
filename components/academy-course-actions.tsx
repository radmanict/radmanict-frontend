"use client";
import { useSyncExternalStore } from "react";
type Props={courseId:string;initialLikes?:number;compact?:boolean;locale?:"fa"|"en"};
function readIds(key:string):string[]{if(typeof window==="undefined")return [];try{const value:unknown=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(value)?value.filter((item):item is string=>typeof item==="string"):[]}catch{return []}}
function subscribe(callback:()=>void){window.addEventListener("storage",callback);window.addEventListener("radman-academy-change",callback);return()=>{window.removeEventListener("storage",callback);window.removeEventListener("radman-academy-change",callback)}}
function HeartIcon({active}:{active:boolean}){return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[16px] w-[16px]" fill={active?"currentColor":"none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.8 8.7c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z"/></svg>}
export default function AcademyCourseActions({courseId,initialLikes=42,compact=false,locale="fa"}:Props){\n const en=locale==="en";
 const liked=useSyncExternalStore(subscribe,()=>readIds("radman-academy-liked").includes(courseId),()=>false);
 const saved=useSyncExternalStore(subscribe,()=>readIds("radman-academy-saved").includes(courseId),()=>false);
 const likes=initialLikes+(liked?1:0);
 function toggleLike(){try{const current=readIds("radman-academy-liked");const next=current.includes(courseId)?current.filter(id=>id!==courseId):[...current,courseId];localStorage.setItem("radman-academy-liked",JSON.stringify(next));window.dispatchEvent(new Event("radman-academy-change"))}catch{/* no-op */}}
 function toggleSaved(){try{const current=readIds("radman-academy-saved");const next=current.includes(courseId)?current.filter(id=>id!==courseId):[...current,courseId];localStorage.setItem("radman-academy-saved",JSON.stringify(next));window.dispatchEvent(new Event("radman-academy-change"))}catch{/* no-op */}}
 return <div className={"academy-course-actions "+(compact?"is-compact":"is-full")} aria-label={en?"Course actions":"عملیات دوره"}>
  <button type="button" aria-pressed={liked} aria-label={liked?(en?"Unlike course":"حذف پسندیدن دوره"):(en?"Like course":"پسندیدن دوره")} title={liked?(en?"Liked":"پسندیده‌شده"):(en?"Like":"پسندیدن")} onClick={toggleLike} className="academy-like-button"><HeartIcon active={liked}/><span className="academy-like-count">{likes.toLocaleString(en?"en-US":"fa-IR")}</span></button>
  <button type="button" aria-pressed={saved} aria-label={saved?(en?"Remove bookmark":"حذف نشان‌گذاری دوره"):(en?"Bookmark course":"نشان‌گذاری دوره")} title={saved?(en?"Bookmarked":"نشان‌گذاری‌شده"):(en?"Save course":"ذخیره دوره")} onClick={toggleSaved} className="academy-save-button"><svg viewBox="0 0 24 24" aria-hidden="true" fill={saved?"currentColor":"none"}><path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-3.8L6 21V4.8Z"/></svg></button>
 </div>
}