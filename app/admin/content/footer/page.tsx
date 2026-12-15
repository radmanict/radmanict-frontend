"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { getSiteContent, updateSiteContent, type FooterSettings, type FooterSiteContent, type SiteContent } from "@/lib/admin-api";

const fallback: FooterSettings = {
  main: { enabled:true, brand_title:"توسعه فناوری رادمان ایرانیان", description:"راهکارهای هوشمند فناوری اطلاعات، زیرساخت و توسعه دیجیتال برای سازمان‌ها و کسب‌وکارها.", columns:[{title:"دسترسی سریع",links:[{label:"صفحه اصلی",href:"/"},{label:"خدمات",href:"/services"},{label:"راهکارهای سازمانی",href:"/solutions"},{label:"درباره ما",href:"/about"}]},{title:"بخش‌های رادمان",links:[{label:"آکادمی",href:"/academy"},{label:"وبلاگ",href:"/blog"},{label:"ارتباط با ما",href:"/#contact"}]}],contact:{email:"info@radmanict.ir",phone:"",address:""},socials:[],legal_links:[],copyright:"© تمامی حقوق این وب‌سایت متعلق به شرکت توسعه فناوری رادمان ایرانیان است." },
  blog: { enabled:true, brand_title:"مجله رادمان", description:"ایده‌ها، تجربه‌ها و تازه‌ترین مطالب دنیای فناوری و برنامه‌نویسی.", columns:[{title:"مطالب مجله",links:[{label:"آخرین مقاله‌ها",href:"/blog"},{label:"دسته‌بندی‌ها",href:"/blog/categories"},{label:"نویسندگان",href:"/blog/authors"}]},{title:"دسترسی سریع",links:[{label:"صفحه اصلی رادمان",href:"/"},{label:"آکادمی رادمان",href:"/academy"},{label:"ارتباط با ما",href:"/#contact"}]}],contact:{email:"info@radmanict.ir",phone:"",address:""},socials:[],legal_links:[],copyright:"© تمامی حقوق مطالب و محتوای مجله رادمان محفوظ است." },
  academy: { enabled:true, brand_title:"آکادمی رادمان", description:"یادگیری مهارت‌های کاربردی، آموزش پروژه‌محور و همراهی در مسیر رشد حرفه‌ای.", columns:[{title:"آموزش",links:[{label:"همه دوره‌ها",href:"/academy"},{label:"دسته‌بندی دوره‌ها",href:"/academy/categories"},{label:"اساتید",href:"/academy/instructors"}]},{title:"دسترسی سریع",links:[{label:"وبلاگ رادمان",href:"/blog"},{label:"وب‌سایت اصلی",href:"/"},{label:"ارتباط با ما",href:"/#contact"}]}],contact:{email:"info@radmanict.ir",phone:"",address:""},socials:[],legal_links:[],copyright:"© تمامی حقوق آکادمی رادمان محفوظ است." }
};
const sites = [{key:"main",title:"وب‌سایت اصلی",subtitle:"فوتر سازمانی رادمان",accent:"from-[#087f91] to-[#4055df]"},{key:"blog",title:"مجله رادمان",subtitle:"فوتر وبلاگ و مقالات",accent:"from-[#267d72] to-[#a5a66a]"},{key:"academy",title:"آکادمی رادمان",subtitle:"فوتر فضای آموزشی",accent:"from-[#286b56] to-[#91b77c]"}] as const;
type SiteKey = keyof FooterSettings;
function ActionIcon({name}:{name:"plus"|"trash"|"save"}) { return name==="plus" ? <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg> : name==="trash" ? <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/></svg> : <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h12l3 3v13H4V4h1Zm3 0v6h8V4M8 20v-7h8v7"/></svg>; }
function TextField({label,value,onChange,placeholder="",multiline=false,dir}:{label:string;value:string;onChange:(v:string)=>void;placeholder?:string;multiline?:boolean;dir?:"rtl"|"ltr"}) {
 const cls="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-[13px] leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#087f91] focus:ring-4 focus:ring-[#087f91]/10";
 return <label className="block text-[12px] font-semibold text-slate-600">{label}{multiline?<textarea dir={dir} rows={3} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className={cls+" resize-y"}/>:<input dir={dir} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className={cls}/>}</label>;
}
function LinkEditor({items,onChange,title,showIcon=false}:{items:{label:string;href:string;icon?:string}[];onChange:(items:{label:string;href:string;icon?:string}[])=>void;title:string;showIcon?:boolean}) {
 const patch=(index:number,key:"label"|"href",value:string)=>onChange(items.map((item,i)=>i===index?{...item,[key]:value}:item));
 return <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
  <div className="flex items-center justify-between gap-3"><h4 className="text-sm font-bold text-slate-800">{title}</h4><button type="button" title="افزودن لینک" aria-label="افزودن لینک" onClick={()=>onChange([...items,{label:showIcon?"شبکه اجتماعی جدید":"لینک جدید",href:showIcon?"https://":"/",...(showIcon?{icon:"globe"}:{})}])} className="grid h-9 w-9 place-items-center rounded-lg border border-[#087f91]/20 bg-white text-[#087f91] transition hover:bg-[#087f91]/10"><ActionIcon name="plus"/></button></div>
  {items.length===0&&<p className="text-xs text-slate-400">هنوز لینکی اضافه نشده است.</p>}
  {items.map((item,index)=><div key={index} className="grid gap-2 sm:grid-cols-[1fr_1.2fr_auto]">
   <input aria-label="عنوان لینک" value={item.label} onChange={e=>patch(index,"label",e.target.value)} className="min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-800"/>
   <input aria-label="آدرس لینک" dir="ltr" value={item.href} onChange={e=>patch(index,"href",e.target.value)} className="min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-left text-xs text-slate-800"/>
   <button type="button" title="حذف لینک" aria-label="حذف لینک" onClick={()=>onChange(items.filter((_,i)=>i!==index))} className="grid h-10 w-10 place-items-center rounded-lg text-rose-600 transition hover:bg-rose-50"><ActionIcon name="trash"/></button>
  </div>)}
 </div>;
}
export default function FooterAdminPage(){
 const pathname = usePathname();
 const [content,setContent]=useState<SiteContent|null>(null);
 const [draft,setDraft]=useState<FooterSettings>(fallback);
 const [active,setActive]=useState<SiteKey>("main");
 useEffect(()=>{ setActive(pathname.startsWith("/admin/blog/footer") ? "blog" : pathname.startsWith("/admin/academy/footer") ? "academy" : "main"); },[pathname]);
 const [loading,setLoading]=useState(true),[saving,setSaving]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState("");
 useEffect(()=>{let alive=true;getSiteContent().then(r=>{if(!alive)return;setContent(r.data);setDraft(r.data.footer??fallback);}).catch(e=>{if(alive)setError(e instanceof Error?e.message:"دریافت تنظیمات فوتر انجام نشد.");}).finally(()=>{if(alive)setLoading(false);});return()=>{alive=false};},[]);
 const current=draft[active];
 const setCurrent=(patch:Partial<FooterSiteContent>)=>setDraft(prev=>({...prev,[active]:{...prev[active],...patch}}));
 const updateColumn=(index:number,patch:Partial<FooterSiteContent["columns"][number]>)=>setCurrent({columns:current.columns.map((c,i)=>i===index?{...c,...patch}:c)});
 async function save(){if(!content)return;setSaving(true);setError("");setNotice("");try{const result=await updateSiteContent({...content,footer:draft});setContent(result.data);setDraft(result.data.footer??draft);setNotice("تنظیمات هر سه فوتر با موفقیت ذخیره شد.");}catch(e){setError(e instanceof Error?e.message:"ذخیره تنظیمات انجام نشد.");}finally{setSaving(false);}}
 const activeSite=useMemo(()=>sites.find(s=>s.key===active)!,[active]);
 if(loading)return <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">در حال دریافت تنظیمات فوترها...</div>;
 return <div className="space-y-6" dir="rtl">
  <header className="relative overflow-hidden rounded-[24px] bg-gradient-to-l from-[#14283d] via-[#18374b] to-[#087f91] p-6 text-white sm:p-8">
   <div className="pointer-events-none absolute -left-12 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl"/>
   <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><span className="text-[10px] font-bold tracking-[.22em] text-cyan-100">RADMAN CMS / FOOTER</span><h1 className="mt-3 text-2xl font-black sm:text-3xl">مدیریت فوترهای سه بخش</h1><p className="mt-2 max-w-2xl text-sm leading-7 text-slate-200">محتوای پایانی وب‌سایت اصلی، مجله و آکادمی را به‌صورت مستقل مدیریت کنید.</p></div><span className="rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs">۳ فضای مستقل</span></div>
  </header>
  {error&&<div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
  {notice&&<div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">{notice}</div>}
  <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4"><div><p className="text-xs text-slate-500">محل تنظیم</p><h2 className="mt-1 text-base font-extrabold text-slate-900">{activeSite.title}</h2></div><span className={`h-1.5 w-16 rounded-full bg-gradient-to-l ${activeSite.accent}`}/></div>
  <section className="space-y-5 rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
   <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4"><div><h2 className="text-lg font-extrabold text-slate-900">{activeSite.title}</h2><p className="mt-1 text-xs text-slate-500">تنظیمات این بخش مستقل از دو فوتر دیگر ذخیره می‌شود.</p></div><label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-600"><input type="checkbox" checked={current.enabled} onChange={e=>setCurrent({enabled:e.target.checked})} className="h-4 w-4 accent-[#087f91]"/> نمایش فوتر</label></div>
   <div className="grid gap-4 md:grid-cols-2"><TextField label="عنوان برند / فوتر" value={current.brand_title} onChange={v=>setCurrent({brand_title:v})}/><TextField label="ایمیل تماس" value={current.contact.email} dir="ltr" onChange={v=>setCurrent({contact:{...current.contact,email:v}})}/><div className="md:col-span-2"><TextField label="معرفی کوتاه" multiline value={current.description} onChange={v=>setCurrent({description:v})}/></div><TextField label="شماره تماس" value={current.contact.phone} dir="ltr" onChange={v=>setCurrent({contact:{...current.contact,phone:v}})}/><TextField label="نشانی" value={current.contact.address} onChange={v=>setCurrent({contact:{...current.contact,address:v}})}/></div>
   <div className="space-y-4"><div className="flex items-center justify-between"><h3 className="text-sm font-extrabold text-slate-800">ستون‌های دسترسی</h3><button type="button" title="افزودن ستون" aria-label="افزودن ستون" onClick={()=>setCurrent({columns:[...current.columns,{title:"ستون جدید",links:[]}]})} className="grid h-9 w-9 place-items-center rounded-lg bg-[#087f91]/10 text-[#087f91] transition hover:bg-[#087f91]/20"><ActionIcon name="plus"/></button></div>
    {current.columns.map((column,index)=><div key={index} className="space-y-3 rounded-2xl border border-slate-200 p-4"><div className="flex items-center gap-3"><input value={column.title} onChange={e=>updateColumn(index,{title:e.target.value})} aria-label="عنوان ستون" className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-bold text-slate-800"/><button type="button" title="حذف ستون" aria-label="حذف ستون" onClick={()=>setCurrent({columns:current.columns.filter((_,i)=>i!==index)})} className="grid h-9 w-9 place-items-center rounded-lg text-rose-600 transition hover:bg-rose-50"><ActionIcon name="trash"/></button></div><LinkEditor title="لینک‌های ستون" items={column.links} onChange={links=>updateColumn(index,{links})}/></div>)}
   </div>
   <div className="space-y-3"><h3 className="text-sm font-extrabold text-slate-800">شبکه‌های اجتماعی</h3><LinkEditor title="شبکه‌های اجتماعی (عنوان، آدرس و آیکون)" items={current.socials} onChange={socials=>setCurrent({socials})} showIcon/></div>
   <div className="space-y-3"><h3 className="text-sm font-extrabold text-slate-800">لینک‌های حقوقی</h3><LinkEditor title="حریم خصوصی، قوانین و..." items={current.legal_links} onChange={legal_links=>setCurrent({legal_links})}/></div>
   <TextField label="متن کپی‌رایت" multiline value={current.copyright} onChange={v=>setCurrent({copyright:v})}/>
   <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5"><p className="text-xs leading-6 text-slate-500">تغییرات هر سه فوتر در یک عملیات امن در پایگاه داده ذخیره می‌شوند.</p><button type="button" disabled={saving} onClick={save} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-[#087f91] to-[#4055df] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-sky-900/10 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"><ActionIcon name="save"/>{saving?"در حال ذخیره...":"ذخیره تنظیمات"}</button></div>
  </section>
 </div>;
}
