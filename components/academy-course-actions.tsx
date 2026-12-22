"use client";
import { useEffect, useState } from "react";
type Props={courseId:string;initialLikes?:number;compact?:boolean;locale?:"fa"|"en"};
const memoryIds:Record<string,string[]>={"radman-academy-liked":[],"radman-academy-saved":[]};
function readIds(key:string):string[]{if(typeof window==="undefined")return memoryIds[key]||[];try{const value:unknown=JSON.parse(localStorage.getItem(key)||"[]");const ids=Array.isArray(value)?value.filter((item):item is string=>typeof item==="string"):[];memoryIds[key]=ids;return ids}catch{return memoryIds[key]||[]}}
function writeIds(key:string,ids:string[]){memoryIds[key]=ids;if(typeof window!=="undefined"){try{localStorage.setItem(key,JSON.stringify(ids))}catch{/* In-memory state still works when storage is unavailable. */}window.dispatchEvent(new Event("radman-academy-change"))}}
function HeartIcon({active}:{active:boolean}){return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[16px] w-[16px]" fill={active?"currentColor":"none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.8 8.7c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z"/></svg>}
export default function AcademyCourseActions({courseId,initialLikes=42,compact=false,locale="fa"}:Props){
 const en=locale==="en";
 const [liked,setLiked]=useState(false);
 const [saved,setSaved]=useState(false);
 useEffect(()=>{
  const sync=()=>{setLiked(readIds("radman-academy-liked").includes(courseId));setSaved(readIds("radman-academy-saved").includes(courseId))};
  sync();window.addEventListener("storage",sync);window.addEventListener("radman-academy-change",sync);
  return()=>{window.removeEventListener("storage",sync);window.removeEventListener("radman-academy-change",sync)};
 },[courseId]);
 const likes=initialLikes+(liked?1:0);
 function toggleLike(){const current=readIds("radman-academy-liked");const next=current.includes(courseId)?current.filter(id=>id!==courseId):[...current,courseId];writeIds("radman-academy-liked",next);setLiked(next.includes(courseId))}
 function toggleSaved(){const current=readIds("radman-academy-saved");const next=current.includes(courseId)?current.filter(id=>id!==courseId):[...current,courseId];writeIds("radman-academy-saved",next);setSaved(next.includes(courseId))}
 return <div className={"academy-course-actions "+(compact?"is-compact":"is-full")} aria-label={en?"Course actions":"عملیات دوره"}>
  <button type="button" aria-pressed={liked} aria-label={liked?(en?"Unlike course":"حذف پسندیدن دوره"):(en?"Like course":"پسندیدن دوره")} title={liked?(en?"Liked":"پسندیده‌شده"):(en?"Like":"پسندیدن")} onPointerDown={event=>event.stopPropagation()} onClick={event=>{event.stopPropagation();toggleLike()}} className="academy-like-button"><HeartIcon active={liked}/><span className="academy-like-count">{likes.toLocaleString(en?"en-US":"fa-IR")}</span></button>
  <button type="button" aria-pressed={saved} aria-label={saved?(en?"Remove bookmark":"حذف نشان‌گذاری دوره"):(en?"Bookmark course":"نشان‌گذاری دوره")} title={saved?(en?"Bookmarked":"نشان‌گذاری‌شده"):(en?"Save course":"ذخیره دوره")} onPointerDown={event=>event.stopPropagation()} onClick={event=>{event.stopPropagation();toggleSaved()}} className="academy-save-button"><svg viewBox="0 0 24 24" aria-hidden="true" fill={saved?"currentColor":"none"}><path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-3.8L6 21V4.8Z"/></svg></button>
 </div>
}