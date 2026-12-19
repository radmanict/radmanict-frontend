"use client";

import { useEffect, useState } from "react";
import SiteHeader from "@/components/site-header";
import PublicFooter from "@/components/public-footer";
import PublicCmsPageContent from "@/components/public-cms-page-content";
import { getAdminPage, type CmsPage } from "@/lib/admin-api";

export default function AdminCmsPreview({slug,site}:{slug:string;site:"main"|"blog"|"academy"}) {
 const [page,setPage]=useState<CmsPage|null>(null),[error,setError]=useState("");
 const [english,setEnglish]=useState(false);
 useEffect(()=>{
  setEnglish(document.documentElement.lang==="en" || window.location.pathname.startsWith("/en/"));
  getAdminPage(slug).then(result=>{
   if(result.data.site!==site)throw new Error("این صفحه به بخش دیگری از سایت تعلق دارد.");
   setPage(result.data);
  }).catch(e=>setError(e instanceof Error?e.message:"دریافت پیش‌نمایش انجام نشد."));
 },[slug,site]);
 if(error)return <main className="grid min-h-screen place-items-center bg-[#0b1420] p-8 text-center text-rose-200">{error}</main>;
 if(!page)return <main className="grid min-h-screen place-items-center bg-[#0b1420] text-sm text-slate-300">در حال آماده‌سازی پیش‌نمایش واقعی صفحه…</main>;
 return <>
  {site==="main"&&<SiteHeader/>}
  <PublicCmsPageContent title={(english&&page.title_en)||page.title} excerpt={(english&&page.excerpt_en)||page.excerpt} blocks={page.blocks||[]} english={english} site={site}/>
  {site==="main"&&<PublicFooter site="main"/>}
 </>;
}
