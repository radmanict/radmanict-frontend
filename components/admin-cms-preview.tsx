"use client";

import { useEffect, useState } from "react";
import PublicCmsPageContent from "@/components/public-cms-page-content";
import { getAdminPage, type CmsPage } from "@/lib/admin-api";

export default function AdminCmsPreview({slug,site}:{slug:string;site:"main"|"blog"|"academy"}) {
 const [page,setPage]=useState<CmsPage|null>(null),[error,setError]=useState(""),[retry,setRetry]=useState(0);
 const [english,setEnglish]=useState(false);
 useEffect(()=>{
  let active=true;
  setEnglish(document.documentElement.lang==="en" || window.location.pathname.startsWith("/en/"));
  setError("");setPage(null);
  // The editor writes the exact server-saved response before navigating this tab.
  // This makes draft previews reliable even when the browser blocks cross-port admin cookies.
  try{
   const raw=localStorage.getItem("radman-cms-preview:"+slug);
   if(raw){
    const snapshot=JSON.parse(raw) as {savedAt?:number;site?:string;page?:CmsPage};
    if(snapshot.page&&snapshot.page.slug===slug&&snapshot.page.site===site&&Date.now()-(snapshot.savedAt||0)<30*60*1000){
     if(active){setPage(snapshot.page);return ()=>{active=false;};}
    }
   }
  }catch{/* Fall back to the authenticated API when no valid local snapshot exists. */}
  getAdminPage(slug).then(result=>{
   if(!active)return;
   if(result.data.site!==site)throw new Error("این صفحه به بخش دیگری از سایت تعلق دارد.");
   setPage(result.data);
  }).catch(e=>{if(active)setError(e instanceof Error?e.message:"دریافت پیش‌نمایش انجام نشد.");});
  return ()=>{active=false;};
 },[slug,site,retry]);
 if(error)return <main className="grid min-h-screen place-items-center bg-[#f5f8fa] p-8 text-center"><div className="max-w-lg rounded-2xl border border-rose-200 bg-white p-8 shadow-xl"><h1 className="text-lg font-black text-slate-800">پیش‌نمایش بارگذاری نشد</h1><p className="mt-3 text-sm leading-7 text-rose-700">{error}</p><p className="mt-2 text-xs leading-6 text-slate-500">اگر صفحه پیش‌نویس است، مطمئن شوید از داخل ویرایشگر و با نشست معتبر مدیریت وارد پیش‌نمایش شده‌اید.</p><button type="button" onClick={()=>setRetry(v=>v+1)} className="mt-5 rounded-xl bg-cyan-700 px-5 py-3 text-xs font-bold text-white">تلاش مجدد</button></div></main>;
 if(!page)return <main className="grid min-h-screen place-items-center bg-[#f5f8fa] text-sm text-slate-600">در حال آماده‌سازی پیش‌نمایش ذخیره‌شده…</main>;
 return <PublicCmsPageContent title={(english&&page.title_en)||page.title} excerpt={(english&&page.excerpt_en)||page.excerpt} blocks={page.blocks||[]} english={english} site={site}/>;
}
