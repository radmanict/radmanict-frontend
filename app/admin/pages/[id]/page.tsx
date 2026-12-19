"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { createAdminPage, getAdminPage, updateAdminPage, uploadCmsMedia, type CmsPage, type CmsPageBlock, type CmsPageBlockType, type CmsPageItem } from "@/lib/admin-api";

const modules: {type:CmsPageBlockType;title:string;description:string;icon:string}[] = [
 {type:"hero",title:"هدر / هیرو",description:"عنوان شاخص، تصویر زمینه و دکمه اصلی",icon:"✧"},
 {type:"rich_text",title:"متن و محتوای غنی",description:"متن توضیحی و بخش‌های محتوایی",icon:"¶"},
 {type:"text_image",title:"متن + تصویر",description:"چیدمان دو ستونه متن و تصویر",icon:"▧"},
 {type:"image",title:"تصویر مستقل",description:"تصویر عریض با کپشن",icon:"▣"},
 {type:"gallery",title:"گالری تصاویر",description:"مجموعه تصاویر چندستونه",icon:"▦"},
 {type:"slider",title:"اسلایدر",description:"اسلایدهای تصویری و محتوایی",icon:"▤"},
 {type:"feature_grid",title:"کارت‌های ویژگی",description:"کارت‌های خدمات و مزیت‌ها",icon:"⊞"},
 {type:"stats",title:"آمار و ارقام",description:"شاخص‌های عددی و آماری",icon:"↗"},
 {type:"testimonials",title:"نظرات و دیدگاه‌ها",description:"نقل‌قول مشتریان و همکاران",icon:"❝"},
 {type:"faq",title:"سؤالات متداول",description:"پرسش و پاسخ‌های بازشونده",icon:"?"},
 {type:"quote",title:"نقل‌قول برجسته",description:"پیام یا گزاره کلیدی",icon:"❞"},
 {type:"cta",title:"دعوت به اقدام",description:"بخش تماس یا درخواست مشاوره",icon:"→"},
 {type:"video",title:"ویدئو",description:"بارگذاری و نمایش ویدئوی اختصاصی",icon:"▷"},
 {type:"audio",title:"فایل صوتی",description:"بارگذاری پادکست، پیام صوتی و فایل شنیداری",icon:"♫"},
 {type:"spacer",title:"فاصله‌گذار",description:"تنظیم فاصله بین سکشن‌ها",icon:"↕"},
 {type:"logo_cloud",title:"مجموعه لوگوها",description:"لوگوی مشتریان یا شرکای تجاری",icon:"◉"},
 {type:"process",title:"فرآیند مرحله‌ای",description:"نمایش مراحل انجام کار یا مسیر اجرا",icon:"⌁"},
 {type:"team",title:"اعضای تیم",description:"معرفی افراد، تخصص و راه ارتباطی",icon:"♙"},
 {type:"pricing",title:"پلن‌ها و تعرفه‌ها",description:"ارائه بسته‌ها و مقایسه قیمت خدمات",icon:"＄"},
 {type:"comparison",title:"مقایسه راهکارها",description:"مقایسه ویژگی‌ها و مزیت‌ها",icon:"⇄"},
 {type:"downloads",title:"فایل‌های دانلودی",description:"کاتالوگ، راهنما و اسناد قابل دریافت",icon:"⇩"},
 {type:"contact",title:"راه ارتباطی",description:"دعوت به تماس، درخواست مشاوره یا ثبت پیام",icon:"✆"},
];
const labels = Object.fromEntries(modules.map(x=>[x.type,x.title])) as Record<CmsPageBlockType,string>;
const field="mt-2 w-full rounded-xl border border-white/10 bg-[#091625] px-3.5 py-3 text-sm leading-6 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50 focus:ring-4 focus:ring-cyan-300/[.06]";
const uid=()=> "block-"+Math.random().toString(36).slice(2,10);
const emptyPage:Partial<CmsPage>={slug:"",site:"main",title:"",title_en:"",excerpt:"",excerpt_en:"",status:"draft",blocks:[],seo_title:"",seo_description:""};
function Field({label,value,onChange,dir="rtl",multiline=false,placeholder=""}:{label:string;value:string;onChange:(v:string)=>void;dir?:"rtl"|"ltr";multiline?:boolean;placeholder?:string}){
 return <label className="block text-[11px] font-semibold text-slate-400">{label}{multiline?<textarea rows={5} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className={field+" resize-y"} />:<input dir={dir} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className={field}/>}</label>;
}
function MediaField({label,value,kind,onChange}:{label:string;value:string;kind:"image"|"video"|"audio";onChange:(url:string)=>void}) {
 const [busy,setBusy]=useState(false),[error,setError]=useState(""),[progress,setProgress]=useState(0);
 const accept=kind==="image"?"image/jpeg,image/png,image/webp,image/gif,image/avif":kind==="video"?"video/mp4,video/webm,video/quicktime":"audio/mpeg,audio/wav,audio/ogg,audio/mp4,audio/aac";
 async function upload(file?:File) {
  if(!file)return;
  setBusy(true);setError("");setProgress(0);
  try { const result=await uploadCmsMedia(file,kind,setProgress);onChange(result.url);setProgress(100); }
  catch(e){setError(e instanceof Error?e.message:"بارگذاری فایل انجام نشد.");}
  finally{setBusy(false);}
 }
 return <div className="space-y-2">
  <label className="block text-[11px] font-bold text-slate-300">{label}</label>
  <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-dashed border-cyan-200/25 bg-[#091625] p-3">
   <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-l from-[#087f91] to-[#4055df] px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-cyan-950/20 transition hover:-translate-y-0.5">
    {busy?`در حال بارگذاری ${progress}٪`:"↑ انتخاب و بارگذاری فایل"}
    <input type="file" accept={accept} disabled={busy} className="hidden" onChange={e=>{void upload(e.target.files?.[0]);e.currentTarget.value="";}}/>
   </label>
   {value&&<button type="button" onClick={()=>onChange("")} className="rounded-xl border border-rose-300/20 px-3 py-2.5 text-xs font-bold text-rose-300 hover:bg-rose-300/10">حذف فایل</button>}
   <span className="text-[10px] text-slate-500">{kind==="image"?"حداکثر ۱۰ مگابایت":kind==="video"?"حداکثر ۲۰۰ مگابایت":"حداکثر ۵۰ مگابایت"}</span>
  </div>
  {busy&&<div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-l from-cyan-300 to-blue-500 transition-all" style={{width:progress+"%"}}/></div>}
  {value&&<div className="overflow-hidden rounded-xl border border-white/10 bg-black/20 p-2">
   {kind==="image"?<img src={value} alt="" className="max-h-44 w-full rounded-lg object-contain"/>:kind==="video"?<video src={value} controls className="max-h-52 w-full rounded-lg"/>:<audio src={value} controls className="w-full"/>}
   <p dir="ltr" className="mt-2 truncate text-[9px] text-slate-500">{value}</p>
  </div>}
  {error&&<p role="alert" className="text-[10px] text-rose-300">{error}</p>}
 </div>;
}
function ItemListEditor({type,items,onChange}:{type:CmsPageBlockType;items:CmsPageItem[];onChange:(items:CmsPageItem[])=>void}) {
 const schemas:Partial<Record<CmsPageBlockType,{key:keyof CmsPageItem;label:string;multiline?:boolean}[]>>={
  gallery:[{key:"image",label:"تصویر"},{key:"label",label:"عنوان یا کپشن"}],
  slider:[{key:"image",label:"تصویر"},{key:"title",label:"عنوان"},{key:"body",label:"توضیحات",multiline:true},{key:"href",label:"لینک مقصد"}],
  feature_grid:[{key:"title",label:"عنوان کارت"},{key:"body",label:"توضیحات",multiline:true},{key:"value",label:"برچسب یا مقدار اختیاری"}],
  stats:[{key:"value",label:"عدد یا شاخص"},{key:"label",label:"عنوان شاخص"}],
  testimonials:[{key:"quote",label:"متن دیدگاه",multiline:true},{key:"name",label:"نام"},{key:"role",label:"سمت یا سازمان"}],
  faq:[{key:"question",label:"پرسش"},{key:"answer",label:"پاسخ",multiline:true}],
  logo_cloud:[{key:"image",label:"لوگو"},{key:"label",label:"نام مجموعه"}],
  team:[{key:"image",label:"تصویر شخص"},{key:"title",label:"نام"},{key:"body",label:"سمت و معرفی",multiline:true},{key:"href",label:"لینک پروفایل"}],
  pricing:[{key:"title",label:"نام پلن"},{key:"value",label:"قیمت یا عنوان قیمت"},{key:"body",label:"امکانات و توضیحات",multiline:true},{key:"href",label:"لینک اقدام"}],
  comparison:[{key:"title",label:"عنوان ویژگی"},{key:"body",label:"توضیحات"},{key:"value",label:"مقدار یا وضعیت"}],
  process:[{key:"title",label:"عنوان مرحله"},{key:"body",label:"شرح مرحله",multiline:true},{key:"value",label:"شماره یا نشان مرحله"}],
  downloads:[{key:"title",label:"نام فایل"},{key:"body",label:"توضیحات"},{key:"href",label:"فایل یا لینک دانلود"},{key:"value",label:"نوع یا حجم فایل"}],
 };
 const fields=schemas[type]||[{key:"title",label:"عنوان"},{key:"body",label:"توضیحات",multiline:true},{key:"href",label:"لینک"}];
 const patch=(index:number,key:keyof CmsPageItem,value:string)=>onChange(items.map((item,i)=>i===index?{...item,[key]:value}:item));
 return <div className="mt-4 rounded-2xl border border-white/[.07] bg-[#0b1827] p-4">
  <div className="mb-3 flex items-center justify-between"><div><h4 className="text-xs font-extrabold text-white">محتوای آیتم‌ها</h4><p className="mt-1 text-[10px] text-slate-500">هر کارت را جداگانه تکمیل کنید؛ تصویرها را همین‌جا بارگذاری کنید.</p></div><span className="rounded-full bg-cyan-300/10 px-3 py-1 text-[10px] font-bold text-cyan-200">{items.length} آیتم</span></div>
  <div className="space-y-3">{items.map((item,index)=><div key={index} className="rounded-xl border border-white/10 bg-white/[.025] p-3">
   <div className="mb-3 flex items-center justify-between"><span className="text-[10px] font-bold text-cyan-200">آیتم {String(index+1).padStart(2,"0")}</span><button type="button" onClick={()=>onChange(items.filter((_,i)=>i!==index))} className="rounded-lg px-3 py-1.5 text-[10px] font-bold text-rose-300 hover:bg-rose-300/10">حذف آیتم</button></div>
   <div className="grid gap-3 sm:grid-cols-2">{fields.map(field=>field.key==="image"?<MediaField key={field.key} label={field.label} kind="image" value={String(item.image||"")} onChange={v=>patch(index,field.key,v)}/>:<Field key={field.key} label={field.label} dir={field.key==="href"?"ltr":"rtl"} multiline={!!field.multiline} value={String(item[field.key]||"")} onChange={v=>patch(index,field.key,v)}/>)}</div>
  </div>)}</div>
  <button type="button" onClick={()=>onChange([...items,{}])} className="mt-3 w-full rounded-xl border border-dashed border-cyan-200/30 bg-cyan-200/[.035] px-4 py-3 text-xs font-extrabold text-cyan-200 transition hover:border-cyan-200/60 hover:bg-cyan-200/[.08]">＋ افزودن آیتم جدید</button>
 </div>;
}

export default function CmsPageEditor(){
 const {id}=useParams<{id:string}>(),router=useRouter(),isNew=id==="new";
 const [page,setPage]=useState<Partial<CmsPage>>(emptyPage),[loading,setLoading]=useState(!isNew),[saving,setSaving]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState(""),[moduleSearch,setModuleSearch]=useState(""),[dragIndex,setDragIndex]=useState<number|null>(null),[draggingModule,setDraggingModule]=useState<CmsPageBlockType|null>(null),[selectedBlockId,setSelectedBlockId]=useState<string>(""),[settingsOpen,setSettingsOpen]=useState(false);
 useEffect(()=>{if(isNew)return;getAdminPage(id).then(r=>{const loaded={...r.data,blocks:r.data.blocks||[]};setPage(loaded);setSelectedBlockId(loaded.blocks[0]?.id||"");}).catch(e=>setError(e instanceof Error?e.message:"دریافت صفحه انجام نشد.")).finally(()=>setLoading(false));},[id,isNew]);
 const blocks=page.blocks||[];
 const foundSelectedIndex=blocks.findIndex(block=>block.id===selectedBlockId);
 const selectedBlockIndex=foundSelectedIndex>=0?foundSelectedIndex:0;
 const selectedBlock=blocks[selectedBlockIndex]||null;
 const patchPage=(patch:Partial<CmsPage>)=>setPage(v=>({...v,...patch}));
 function addBlock(type:CmsPageBlockType,index?:number){const module=modules.find(x=>x.type===type)!;const data:CmsPageBlock["data"]={title:module.title,body:"",items:[]};if(type==="spacer")data.height="64";const block:CmsPageBlock={id:uid(),type,enabled:true,data};setSelectedBlockId(block.id);setPage(v=>{const next=[...(v.blocks||[])];next.splice(index===undefined?next.length:index,0,block);return {...v,blocks:next};});}
 function patchBlock(index:number,patch:Partial<CmsPageBlock>){setPage(v=>({...v,blocks:(v.blocks||[]).map((b,i)=>i===index?{...b,...patch,data:{...b.data,...(patch.data||{})}}:b)}));}
 function reorder(from:number,to:number){if(from===to)return;setPage(v=>{const next=[...(v.blocks||[])];const [moved]=next.splice(from,1);next.splice(to,0,moved);return {...v,blocks:next};});}
 async function openPreview(){
  if(!page.slug){setError("ابتدا شناسه URL صفحه را تعیین کنید.");return;}
  const tab=window.open("about:blank","_blank");
  if(!tab){setError("مرورگر اجازه بازشدن تب جدید را نداد؛ پنجره‌های بازشو را فعال کنید.");return;}
  setSaving(true);setError("");setNotice("");
  try{
   const payload={...page,site:(page.site||"main") as CmsPage["site"],blocks};
   const result=isNew?await createAdminPage(payload as CmsPage):await updateAdminPage(id,payload);
   setPage(result.data);
   const path=(result.data.site==="blog"?"/blog/preview/":result.data.site==="academy"?"/academy/preview/":"/preview/")+result.data.slug;
   tab.location.href=path;
   if(isNew)router.replace("/admin/pages/"+result.data.slug);
  }catch(e){tab.close();setError(e instanceof Error?e.message:"ذخیره پیش‌نمایش انجام نشد.");}
  finally{setSaving(false);}
 }
 async function save(e:FormEvent){e.preventDefault();setSaving(true);setError("");setNotice("");try{const payload={...page,site:(page.site||"main") as CmsPage["site"],blocks};const result=isNew?await createAdminPage(payload as CmsPage):await updateAdminPage(id,payload);setPage(result.data);setNotice("صفحه با موفقیت ذخیره شد.");if(isNew)router.replace("/admin/pages/"+result.data.slug);}catch(e){setError(e instanceof Error?e.message:"ذخیره صفحه انجام نشد.");}finally{setSaving(false);}}
 const moduleGroups=useMemo(()=>modules.filter(m=>(m.title+" "+m.description).toLowerCase().includes(moduleSearch.trim().toLowerCase())),[moduleSearch]);
 if(loading)return <div className="p-16 text-center text-sm text-slate-400">در حال بارگذاری صفحه‌ساز…</div>;
 return <form dir="rtl" onSubmit={save} className="cms-page-studio mx-auto w-full max-w-none space-y-4 pb-10">
  <header className="cms-studio-toolbar sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-5 py-4 shadow-sm backdrop-blur-xl">
   <div className="flex items-center gap-3"><Link href="/admin/pages" className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[.04] text-slate-300 transition hover:border-cyan-300/30 hover:text-white" title="بازگشت">←</Link><div><p dir="ltr" className="text-[9px] font-bold tracking-[.24em] text-cyan-300">RADMAN PAGE STUDIO</p><h1 className="mt-1 text-sm font-black text-white">{isNew?"طراحی صفحه جدید":"ویرایشگر بصری صفحه"}</h1></div><span className="hidden rounded-full border border-white/10 bg-white/[.04] px-3 py-1 text-[10px] text-slate-400 sm:inline">{blocks.length} سکشن</span></div>
   <div className="flex items-center gap-2"><button type="button" onClick={()=>setSettingsOpen(v=>!v)} className={"rounded-xl border px-3 py-2.5 text-[11px] font-bold transition "+(settingsOpen?"border-cyan-300/40 bg-cyan-300/10 text-cyan-100":"border-white/10 text-slate-300 hover:bg-white/[.06]")}>تنظیمات صفحه</button><button type="button" onClick={()=>void openPreview()} disabled={saving} className="rounded-xl border border-white/15 bg-white/[.05] px-3 py-2.5 text-[11px] font-bold text-slate-200 transition hover:bg-white/10">↗ پیش‌نمایش</button><button type="submit" disabled={saving} className="rounded-xl bg-gradient-to-l from-[#00a99d] to-[#4055df] px-5 py-2.5 text-[11px] font-extrabold text-white shadow-lg shadow-cyan-950/30 disabled:opacity-50">{saving?"در حال ذخیره…":"ذخیره تغییرات"}</button></div>
  </header>
  {error&&<div role="alert" className="rounded-xl border border-rose-400/20 bg-rose-400/[.08] p-4 text-xs text-rose-200">{error}</div>}{notice&&<div role="status" className="rounded-xl border border-emerald-400/20 bg-emerald-400/[.08] p-4 text-xs text-emerald-200">{notice}</div>}
  {settingsOpen&&<section className="grid gap-3 rounded-2xl border border-white/10 bg-[#101d2d] p-5 shadow-xl sm:grid-cols-2 lg:grid-cols-4">
   <Field label="عنوان فارسی صفحه" value={String(page.title||"")} onChange={v=>patchPage({title:v})}/><Field label="عنوان انگلیسی" dir="ltr" value={String(page.title_en||"")} onChange={v=>patchPage({title_en:v})}/>
   <label className="block text-[11px] font-semibold text-slate-400">محل انتشار<select value={page.site||"main"} onChange={e=>patchPage({site:e.target.value as CmsPage["site"]})} className={field}><option value="main">وب‌سایت اصلی</option><option value="blog">مجله رادمان</option><option value="academy">آکادمی رادمان</option></select></label>
   <Field label="شناسه URL" dir="ltr" value={String(page.slug||"")} onChange={v=>patchPage({slug:v.toLowerCase().replace(/[^a-z0-9-]/g,"-").replace(/-+/g,"-")})} placeholder="about-us"/>
   <label className="block text-[11px] font-semibold text-slate-400">وضعیت انتشار<select value={page.status||"draft"} onChange={e=>patchPage({status:e.target.value as CmsPage["status"]})} className={field}><option value="draft">پیش‌نویس</option><option value="published">منتشرشده</option></select></label>
   <div className="sm:col-span-2"><Field label="خلاصه فارسی" value={String(page.excerpt||"")} onChange={v=>patchPage({excerpt:v})} multiline/></div><div className="sm:col-span-2"><Field label="خلاصه انگلیسی" dir="ltr" value={String(page.excerpt_en||"")} onChange={v=>patchPage({excerpt_en:v})} multiline/></div>
   <Field label="SEO Title" dir="ltr" value={String(page.seo_title||"")} onChange={v=>patchPage({seo_title:v})}/><Field label="SEO Description" dir="ltr" value={String(page.seo_description||"")} onChange={v=>patchPage({seo_description:v})}/>
  </section>}
  <div className="cms-studio-layout grid items-start gap-5 xl:grid-cols-[minmax(270px,310px)_minmax(0,1fr)_minmax(310px,360px)]">
   <section className="cms-studio-canvas min-w-0 space-y-4 xl:col-start-2">
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101d2d] shadow-xl">
     <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#132338] px-5 py-4">
      <div><p dir="ltr" className="text-[9px] font-bold tracking-[.2em] text-cyan-300">PAGE STRUCTURE</p><h2 className="mt-1 text-sm font-extrabold text-white">ساختار و چیدمان صفحه</h2><p className="mt-1 text-[10px] text-slate-400">هر سکشن را انتخاب کنید تا تنظیمات آن در پنل کناری باز شود.</p></div>
      <span className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-[10px] font-bold text-cyan-100">{blocks.length} سکشن</span>
     </div>
     <div className="space-y-2 p-4">
      {blocks.length===0?<div className="rounded-xl border border-dashed border-cyan-200/20 bg-cyan-200/[.025] px-5 py-14 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-cyan-300/10 text-2xl text-cyan-200">＋</div><h3 className="mt-4 text-sm font-extrabold text-white">صفحه هنوز خالی است</h3><p className="mt-2 text-xs text-slate-400">از کتابخانه المان‌ها یک سکشن انتخاب کنید تا طراحی را شروع کنید.</p></div>:blocks.map((block,index)=><div key={block.id} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();if(draggingModule)addBlock(draggingModule,index);else if(dragIndex!==null)reorder(dragIndex,index);setDragIndex(null);setDraggingModule(null);}} className={"group flex items-center gap-3 rounded-xl border p-3 transition "+(selectedBlockId===block.id?"border-cyan-300/50 bg-cyan-300/[.08] shadow-lg shadow-cyan-950/10":"border-white/[.07] bg-[#0b1928] hover:border-white/20")}>
       <button type="button" draggable onDragStart={()=>{setDragIndex(index);setDraggingModule(null);}} onDragEnd={()=>setDragIndex(null)} onClick={()=>setSelectedBlockId(block.id)} className="flex min-w-0 flex-1 items-center gap-3 text-right">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-300/15 to-blue-400/10 text-base text-cyan-200">{modules.find(m=>m.type===block.type)?.icon||"▧"}</span>
        <span className="min-w-0"><strong className="block truncate text-xs text-white">{labels[block.type]}</strong><small className="mt-1 block truncate text-[10px] text-slate-400">{String(block.data.title||"بدون عنوان")}</small></span>
       </button>
       <span className="hidden rounded-lg bg-white/[.05] px-2 py-1 text-[9px] text-slate-500 sm:inline">سکشن {String(index+1).padStart(2,"0")}</span>
       <button type="button" title="انتقال به بالا" disabled={index===0} onClick={()=>reorder(index,index-1)} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-white/10 disabled:opacity-20">↑</button>
       <button type="button" title="انتقال به پایین" disabled={index===blocks.length-1} onClick={()=>reorder(index,index+1)} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-white/10 disabled:opacity-20">↓</button>
       <button type="button" title={block.enabled?"مخفی کردن سکشن":"نمایش سکشن"} onClick={()=>patchBlock(index,{enabled:!block.enabled})} className={"grid h-8 w-8 place-items-center rounded-lg "+(block.enabled?"text-emerald-300 hover:bg-emerald-300/10":"text-amber-300 hover:bg-amber-300/10")}>{block.enabled?"◉":"○"}</button>
       <button type="button" title="حذف سکشن" onClick={()=>{setPage(v=>({...v,blocks:(v.blocks||[]).filter((_,i)=>i!==index)}));if(selectedBlockId===block.id)setSelectedBlockId(blocks[index+1]?.id||blocks[index-1]?.id||"");}} className="grid h-8 w-8 place-items-center rounded-lg text-rose-300 hover:bg-rose-300/10">×</button>
      </div>)}
     </div>
    </div>
    <div className="rounded-2xl border border-white/10 bg-[#101d2d] p-4"><h3 className="text-xs font-extrabold text-white">راهنمای کار با صفحه‌ساز</h3><div className="mt-3 grid gap-3 text-[10px] leading-6 text-slate-400 sm:grid-cols-3"><p><b className="text-cyan-200">۱. افزودن:</b> از ستون کتابخانه، المان موردنظر را انتخاب کنید.</p><p><b className="text-cyan-200">۲. ویرایش:</b> سکشن را در این فهرست انتخاب کنید و فیلدهای آن را در پنل تنظیمات تغییر دهید.</p><p><b className="text-cyan-200">۳. مشاهده:</b> دکمه پیش‌نمایش، صفحه را در یک تب مستقل باز می‌کند.</p></div></div>
   </section>
   <aside className="cms-studio-properties sticky top-[112px] h-fit max-h-[calc(100vh-128px)] xl:col-start-3 space-y-4 overflow-y-auto rounded-2xl border p-5 shadow-sm">
    <div><p dir="ltr" className="text-[9px] font-bold tracking-[.2em] text-cyan-300">PROPERTIES</p><h2 className="mt-1 text-sm font-extrabold text-white">تنظیمات المان</h2><p className="mt-1 text-[10px] leading-5 text-slate-500">{selectedBlock?labels[selectedBlock.type]+" · ویرایش محتوای انتخاب‌شده":"برای شروع یک سکشن انتخاب کنید."}</p></div>
    {!selectedBlock?<div className="rounded-xl border border-dashed border-white/10 p-5 text-center text-xs text-slate-500">از کتابخانه، یک المان اضافه کنید.</div>:<>
     <div className="flex items-center justify-between rounded-xl bg-cyan-300/[.07] p-3"><span className="text-[10px] font-bold text-cyan-100">{labels[selectedBlock.type]}</span><span className="text-[9px] text-slate-500">#{selectedBlockIndex+1}</span></div>
     <Field label="برچسب کوچک" value={String(selectedBlock.data.eyebrow||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{eyebrow:v}})}/>
     <Field label="عنوان فارسی" value={String(selectedBlock.data.title||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{title:v}})}/>
     <Field label="عنوان انگلیسی" dir="ltr" value={String(selectedBlock.data.title_en||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{title_en:v}})}/>
     {["hero","rich_text","text_image","quote","cta","contact"].includes(selectedBlock.type)&&<><Field label="متن فارسی" value={String(selectedBlock.data.body||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{body:v}})} multiline/><Field label="متن انگلیسی" dir="ltr" value={String(selectedBlock.data.body_en||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{body_en:v}})} multiline/></>}
     {selectedBlock.type==="hero"&&<><Field label="متن دکمه اصلی" value={String(selectedBlock.data.button_label||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{button_label:v}})}/><Field label="متن دکمه انگلیسی" dir="ltr" value={String(selectedBlock.data.button_label_en||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{button_label_en:v}})}/><Field label="لینک دکمه" dir="ltr" value={String(selectedBlock.data.button_href||"/#contact")} onChange={v=>patchBlock(selectedBlockIndex,{data:{button_href:v}})}/></>}
     {["hero","text_image","image"].includes(selectedBlock.type)&&<><MediaField label={selectedBlock.type==="hero"?"تصویر پس‌زمینه هیرو":"تصویر بخش"} kind="image" value={String(selectedBlock.data.image||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{image:v}})}/><Field label="متن جایگزین تصویر (Alt)" value={String(selectedBlock.data.image_alt||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{image_alt:v}})}/>{selectedBlock.type==="image"&&<Field label="کپشن تصویر" value={String(selectedBlock.data.caption||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{caption:v}})}/>}</>}
     {selectedBlock.type==="text_image"&&<label className="block text-[11px] font-semibold text-slate-400">جایگاه تصویر<select value={String(selectedBlock.data.layout||"image-left")} onChange={e=>patchBlock(selectedBlockIndex,{data:{layout:e.target.value}})} className={field}><option value="image-left">سمت چپ</option><option value="image-right">سمت راست</option></select></label>}
     {["gallery","slider","feature_grid","stats","testimonials","faq","logo_cloud","team","pricing","comparison","process","downloads"].includes(selectedBlock.type)&&<ItemListEditor type={selectedBlock.type} items={selectedBlock.data.items||[]} onChange={items=>patchBlock(selectedBlockIndex,{data:{items}})}/>}
     {(selectedBlock.type==="cta"||selectedBlock.type==="contact")&&<><Field label="متن دکمه" value={String(selectedBlock.data.button_label||"درخواست مشاوره")} onChange={v=>patchBlock(selectedBlockIndex,{data:{button_label:v}})}/><Field label="لینک دکمه" dir="ltr" value={String(selectedBlock.data.button_href||"/#contact")} onChange={v=>patchBlock(selectedBlockIndex,{data:{button_href:v}})}/></>}
     {selectedBlock.type==="video"&&<MediaField label="فایل ویدئویی" kind="video" value={String(selectedBlock.data.video_url||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{video_url:v}})}/>}
     {selectedBlock.type==="audio"&&<MediaField label="فایل صوتی" kind="audio" value={String(selectedBlock.data.audio_url||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{audio_url:v}})}/>}
     {selectedBlock.type==="spacer"&&<Field label="ارتفاع فاصله (px)" dir="ltr" value={String(selectedBlock.data.height||"64")} onChange={v=>patchBlock(selectedBlockIndex,{data:{height:v}})}/>}
     <label className="flex items-center justify-between rounded-xl border border-white/10 px-3 py-3 text-[11px] text-slate-300"><span>نمایش سکشن در سایت</span><input type="checkbox" checked={selectedBlock.enabled} onChange={e=>patchBlock(selectedBlockIndex,{enabled:e.target.checked})} className="h-4 w-4 accent-cyan-400"/></label>
    </>}
   </aside>
   <aside className="cms-studio-library sticky top-[112px] h-fit max-h-[calc(100vh-128px)] space-y-4 overflow-y-auto xl:col-start-1 rounded-2xl border p-5 shadow-sm">
    <div><p dir="ltr" className="text-[9px] font-bold tracking-[.2em] text-cyan-300">ELEMENTS</p><h2 className="mt-1 text-sm font-extrabold text-white">کتابخانه المان‌ها</h2><p className="mt-1 text-[10px] leading-5 text-slate-500">برای افزودن به صفحه کلیک کنید یا روی بوم بکشید.</p></div>
    <input value={moduleSearch} onChange={e=>setModuleSearch(e.target.value)} placeholder="جست‌وجوی المان…" className="w-full rounded-xl border border-white/10 bg-[#091625] px-3 py-2.5 text-xs text-white outline-none placeholder:text-slate-600 focus:border-cyan-300/50"/>
    <div className="grid grid-cols-2 gap-2">{moduleGroups.map(m=><button type="button" key={m.type} draggable onDragStart={e=>{setDraggingModule(m.type);setDragIndex(null);e.dataTransfer.effectAllowed="copy";}} onDragEnd={()=>setDraggingModule(null)} onClick={()=>addBlock(m.type)} className="group rounded-xl border border-white/[.07] bg-white/[.025] p-3 text-center transition hover:-translate-y-0.5 hover:border-cyan-300/35 hover:bg-cyan-300/[.07]"><span className="mx-auto grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-300/15 to-blue-400/10 text-lg text-cyan-200">{m.icon}</span><strong className="mt-2 block text-[10px] text-slate-200 group-hover:text-white">{m.title}</strong></button>)}</div>
    <div className="rounded-xl border border-dashed border-cyan-300/20 p-3 text-center text-[9px] leading-5 text-slate-500">می‌توانید المان‌ها را با Drag & Drop به ترتیب دلخواه اضافه کنید.</div>
   </aside>
  </div>
  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#101d2d] p-4"><span className="text-[10px] text-slate-500">مسیر صفحه: {(page.site==="blog"?"/blog/pages/":page.site==="academy"?"/academy/pages/":"/pages/")+(page.slug||"your-page")}</span><button type="submit" disabled={saving} className="rounded-xl bg-gradient-to-l from-[#087f91] to-[#4055df] px-6 py-3 text-xs font-extrabold text-white disabled:opacity-50">{saving?"در حال ذخیره…":"ذخیره و انتشار تغییرات"}</button></div>
 </form>;
}
