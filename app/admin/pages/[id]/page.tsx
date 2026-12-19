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
 {type:"video",title:"ویدئو",description:"بارگذاری و نمایش ویدئوی اختصاصی",icon:"▷"},\n {type:"audio",title:"فایل صوتی",description:"بارگذاری پادکست، پیام صوتی و فایل شنیداری",icon:"♫"},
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
function itemLine(item:CmsPageItem,type:CmsPageBlockType){
 if(type==="stats")return [item.value,item.label].filter(Boolean).join("|");
 if(type==="faq")return [item.question,item.answer].filter(Boolean).join("|");
 if(type==="testimonials")return [item.quote,item.name,item.role].filter(Boolean).join("|");
 if(type==="gallery")return String(item.image||"");
 if(type==="logo_cloud")return [item.label,item.image].filter(Boolean).join("|");
 if(type==="team")return [item.title,item.body,item.image,item.href].filter(Boolean).join("|");
 if(type==="pricing"||type==="comparison"||type==="process")return [item.title,item.body,item.value].filter(Boolean).join("|");
 if(type==="downloads")return [item.title,item.body,item.href,item.value].filter(Boolean).join("|");
 return [item.title,item.body,item.href].filter(Boolean).join("|");
}
function parseItems(text:string,type:CmsPageBlockType):CmsPageItem[]{
 return text.split("\n").map(line=>line.trim()).filter(Boolean).map(line=>{
  const p=line.split("|").map(x=>x.trim());
  if(type==="stats")return {value:p[0]||"",label:p[1]||""};
  if(type==="faq")return {question:p[0]||"",answer:p[1]||""};
  if(type==="testimonials")return {quote:p[0]||"",name:p[1]||"",role:p[2]||""};
  if(type==="gallery")return {image:p[0]||"",label:p[1]||""};
  if(type==="logo_cloud")return {label:p[0]||"",image:p[1]||""};
  if(type==="team")return {title:p[0]||"",body:p[1]||"",image:p[2]||"",href:p[3]||""};
  if(type==="downloads")return {title:p[0]||"",body:p[1]||"",href:p[2]||"",value:p[3]||""};
  if(type==="pricing"||type==="comparison"||type==="process")return {title:p[0]||"",body:p[1]||"",value:p[2]||""};
  return {title:p[0]||"",body:p[1]||"",href:p[2]||""};
 });
}
function Field({label,value,onChange,dir="rtl",multiline=false,placeholder=""}:{label:string;value:string;onChange:(v:string)=>void;dir?:"rtl"|"ltr";multiline?:boolean;placeholder?:string}){
 return <label className="block text-[11px] font-semibold text-slate-400">{label}{multiline?<textarea rows={5} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className={field+" resize-y"} />:<input dir={dir} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className={field}/>}</label>;
}
function MediaField({label,value,kind,onChange}:{label:string;value:string;kind:"image"|"video"|"audio";onChange:(url:string)=>void}) {
 const [busy,setBusy]=useState(false),[error,setError]=useState("");
 const accept=kind==="image"?"image/jpeg,image/png,image/webp,image/gif,image/avif":kind==="video"?"video/mp4,video/webm,video/quicktime":"audio/mpeg,audio/wav,audio/ogg,audio/mp4,audio/aac";
 async function upload(file?:File) {
  if(!file)return;
  setBusy(true);setError("");
  try { const result=await uploadCmsMedia(file,kind);onChange(result.url); }
  catch(e){setError(e instanceof Error?e.message:"بارگذاری فایل انجام نشد.");}
  finally{setBusy(false);}
 }
 return <div className="space-y-2">
  <label className="block text-[11px] font-bold text-slate-300">{label}</label>
  <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-dashed border-cyan-200/25 bg-[#091625] p-3">
   <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-l from-[#087f91] to-[#4055df] px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-cyan-950/20 transition hover:-translate-y-0.5">
    {busy?"در حال بارگذاری…":"↑ انتخاب و بارگذاری فایل"}
    <input type="file" accept={accept} disabled={busy} className="hidden" onChange={e=>{void upload(e.target.files?.[0]);e.currentTarget.value="";}}/>
   </label>
   {value&&<button type="button" onClick={()=>onChange("")} className="rounded-xl border border-rose-300/20 px-3 py-2.5 text-xs font-bold text-rose-300 hover:bg-rose-300/10">حذف فایل</button>}
   <span className="text-[10px] text-slate-500">{kind==="image"?"حداکثر ۱۰ مگابایت":kind==="video"?"حداکثر ۲۰۰ مگابایت":"حداکثر ۵۰ مگابایت"}</span>
  </div>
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
 const [page,setPage]=useState<Partial<CmsPage>>(emptyPage),[loading,setLoading]=useState(!isNew),[saving,setSaving]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState(""),[dragIndex,setDragIndex]=useState<number|null>(null),[draggingModule,setDraggingModule]=useState<CmsPageBlockType|null>(null);
 useEffect(()=>{if(isNew)return;getAdminPage(id).then(r=>setPage({...r.data,blocks:r.data.blocks||[]})).catch(e=>setError(e instanceof Error?e.message:"دریافت صفحه انجام نشد.")).finally(()=>setLoading(false));},[id,isNew]);
 const blocks=page.blocks||[];
 const patchPage=(patch:Partial<CmsPage>)=>setPage(v=>({...v,...patch}));
 function addBlock(type:CmsPageBlockType,index?:number){const module=modules.find(x=>x.type===type)!;const data:CmsPageBlock["data"]={title:module.title,body:"",items:[]};if(type==="spacer")data.height="64";setPage(v=>{const next=[...(v.blocks||[])];const block:CmsPageBlock={id:uid(),type,enabled:true,data};next.splice(index===undefined?next.length:index,0,block);return {...v,blocks:next};});}
 function patchBlock(index:number,patch:Partial<CmsPageBlock>){setPage(v=>({...v,blocks:(v.blocks||[]).map((b,i)=>i===index?{...b,...patch,data:{...b.data,...(patch.data||{})}}:b)}));}
 function reorder(from:number,to:number){if(from===to)return;setPage(v=>{const next=[...(v.blocks||[])];const [moved]=next.splice(from,1);next.splice(to,0,moved);return {...v,blocks:next};});}
 function updateItems(index:number,text:string){const block=blocks[index];patchBlock(index,{data:{items:parseItems(text,block.type)}});}
 async function save(e:FormEvent){e.preventDefault();setSaving(true);setError("");setNotice("");try{const payload={...page,site:(page.site||"main") as CmsPage["site"],blocks};const result=isNew?await createAdminPage(payload as CmsPage):await updateAdminPage(id,payload);setPage(result.data);setNotice("صفحه با موفقیت ذخیره شد.");if(isNew)router.replace("/admin/pages/"+result.data.slug);}catch(e){setError(e instanceof Error?e.message:"ذخیره صفحه انجام نشد.");}finally{setSaving(false);}}
 const moduleGroups=useMemo(()=>modules,[ ]);
 if(loading)return <div className="p-16 text-center text-sm text-slate-400">در حال بارگذاری صفحه…</div>;
 return <form dir="rtl" onSubmit={save} className="mx-auto max-w-[1500px] space-y-5">
  <header className="relative overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-l from-[#10243a] via-[#15374b] to-[#087f91] p-6 shadow-2xl sm:p-8"><div className="pointer-events-none absolute -left-16 -top-20 h-60 w-60 rounded-full bg-cyan-300/10 blur-3xl"/><div className="relative flex flex-wrap items-end justify-between gap-4"><div><Link href="/admin/pages" className="text-xs font-semibold text-cyan-100 hover:text-white">← بازگشت به فهرست صفحات</Link><p dir="ltr" className="mt-4 text-[9px] font-bold tracking-[.28em] text-cyan-100">RADMAN VISUAL PAGE STUDIO</p><h1 className="mt-2 text-2xl font-black text-white">{isNew?"ساخت صفحه اختصاصی":"ویرایش صفحه اختصاصی"}</h1><p className="mt-2 text-xs leading-6 text-slate-200">ساختار صفحه را با افزودن، ویرایش و جابه‌جایی ماژول‌ها طراحی کنید.</p></div><div className="flex items-center gap-2"><button type="button" onClick={()=>{const path=(page.site==="blog"?"/blog/pages/":page.site==="academy"?"/academy/pages/":"/pages/")+(page.slug||"");if(!page.slug){setError("ابتدا شناسه URL صفحه را تعیین کنید.");return;}if(page.status!=="published"){setError("برای مشاهده در سایت، ابتدا صفحه را ذخیره و منتشر کنید.");return;}window.open(path,"_blank","noopener,noreferrer");}} className="rounded-xl border border-white/20 bg-white/[.08] px-4 py-3 text-xs font-bold text-white transition hover:bg-white/15">↗ مشاهده در سایت</button><button type="submit" disabled={saving} className="rounded-xl bg-white px-5 py-3 text-xs font-extrabold text-[#102b3c] shadow-lg transition hover:-translate-y-0.5 disabled:opacity-50">{saving?"در حال ذخیره…":"ذخیره صفحه"}</button></div></div></header>
  {error&&<div role="alert" className="rounded-xl border border-rose-400/20 bg-rose-400/[.08] p-4 text-sm text-rose-200">{error}</div>}{notice&&<div role="status" className="rounded-xl border border-emerald-400/20 bg-emerald-400/[.08] p-4 text-sm text-emerald-200">{notice}</div>}
  <section className="grid gap-4 rounded-2xl border border-white/[.08] bg-[#101d2d] p-5 shadow-xl sm:grid-cols-2 lg:grid-cols-4">
   <Field label="عنوان صفحه" value={String(page.title||"")} onChange={v=>patchPage({title:v})}/>
   <Field label="عنوان انگلیسی (اختیاری)" dir="ltr" value={String(page.title_en||"")} onChange={v=>patchPage({title_en:v})}/>
   <label className="block text-[11px] font-semibold text-slate-400">محل انتشار<select value={page.site||"main"} onChange={ev=>patchPage({site:ev.target.value as CmsPage["site"]})} className={field}><option value="main">وب‌سایت اصلی رادمان</option><option value="blog">مجله رادمان</option><option value="academy">آکادمی رادمان</option></select></label>
   <Field label="شناسه URL (فقط حروف انگلیسی و خط تیره)" dir="ltr" value={String(page.slug||"")} onChange={v=>patchPage({slug:v.toLowerCase().replace(/[^a-z0-9-]/g,"-").replace(/-+/g,"-")})} placeholder="terms-and-conditions"/>
   <label className="block text-[11px] font-semibold text-slate-400">وضعیت انتشار<select value={page.status||"draft"} onChange={e=>patchPage({status:e.target.value as CmsPage["status"]})} className={field}><option value="draft">پیش‌نویس</option><option value="published">انتشار عمومی</option></select></label>
   <div className="sm:col-span-2"><Field label="خلاصه فارسی صفحه" value={String(page.excerpt||"")} onChange={v=>patchPage({excerpt:v})} multiline/></div>
   <div className="sm:col-span-2"><Field label="خلاصه انگلیسی صفحه" dir="ltr" value={String(page.excerpt_en||"")} onChange={v=>patchPage({excerpt_en:v})} multiline/></div>
  </section>
  <div className="grid gap-5 xl:grid-cols-[260px_minmax(0,1fr)]">
   <aside className="h-fit rounded-2xl border border-white/[.08] bg-[#101d2d] p-4"><div className="mb-4"><p dir="ltr" className="text-[9px] font-bold tracking-[.2em] text-cyan-300">MODULE LIBRARY</p><h2 className="mt-1 font-bold text-white">کتابخانه ماژول‌ها</h2><p className="mt-1 text-[10px] leading-6 text-slate-500">برای افزودن هر ماژول روی آن کلیک کنید.</p></div><div className="grid grid-cols-2 gap-2 2xl:grid-cols-1">{moduleGroups.map(m=><button type="button" key={m.type} draggable onDragStart={e=>{setDraggingModule(m.type);setDragIndex(null);e.dataTransfer.effectAllowed="copy";}} onDragEnd={()=>setDraggingModule(null)} onClick={()=>addBlock(m.type)} className="group flex items-center gap-2 rounded-xl border border-white/[.07] bg-white/[.025] p-3 text-right transition hover:border-cyan-300/30 hover:bg-cyan-300/[.06]"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-cyan-300/[.08] text-lg text-cyan-200">{m.icon}</span><span className="min-w-0"><strong className="block text-[10px] text-slate-200 group-hover:text-white">{m.title}</strong><small className="mt-1 block text-[9px] leading-4 text-slate-500">{m.description}</small></span></button>)}</div></aside>
   <section className="min-w-0 space-y-3"><div className="flex items-center justify-between rounded-xl border border-white/[.08] bg-[#101d2d] px-4 py-3"><div><h2 className="text-sm font-bold text-white">ساختار صفحه</h2><p className="mt-1 text-[10px] text-slate-500">برای تغییر ترتیب، کارت ماژول را بکشید و در جای جدید رها کنید.</p></div><span className="rounded-lg bg-cyan-300/[.08] px-3 py-2 text-[10px] font-bold text-cyan-200">{blocks.length} ماژول</span></div>
    {<div onDragOver={e=>{if(draggingModule)e.preventDefault();}} onDrop={e=>{e.preventDefault();if(draggingModule)addBlock(draggingModule);setDraggingModule(null);}} className="rounded-xl border border-dashed border-cyan-300/20 px-4 py-3 text-center text-[10px] text-slate-500 transition hover:border-cyan-300/50 hover:text-cyan-200">ماژول را از کتابخانه به اینجا بکشید و رها کنید</div>}
    {blocks.length===0&&<div className="rounded-2xl border border-dashed border-cyan-200/20 bg-[#101d2d]/60 px-6 py-16 text-center"><div className="text-3xl text-cyan-200">＋</div><h3 className="mt-3 font-bold text-white">صفحه هنوز خالی است</h3><p className="mt-2 text-xs text-slate-500">از کتابخانه ماژول‌ها، اولین بخش صفحه را اضافه کنید.</p></div>}
    {blocks.map((block,index)=><article key={block.id} draggable onDragStart={()=>setDragIndex(index)} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();if(draggingModule)addBlock(draggingModule,index);else if(dragIndex!==null)reorder(dragIndex,index);setDragIndex(null);setDraggingModule(null);}} onDragEnd={()=>{setDragIndex(null);setDraggingModule(null);}} className={"rounded-2xl border bg-[#101d2d] p-4 transition "+(dragIndex===index?"border-cyan-300/60 opacity-60":"border-white/[.08]")}><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><span title="برای جابه‌جایی بکشید" className="cursor-grab rounded-lg border border-white/10 px-2 py-1 text-slate-400 active:cursor-grabbing">⠿</span><span className="text-[10px] font-bold text-cyan-200">{String(index+1).padStart(2,"0")}</span><div><h3 className="text-xs font-extrabold text-white">{labels[block.type]}</h3><p className="mt-1 text-[9px] text-slate-500">{block.id}</p></div></div><div className="flex items-center gap-1"><button type="button" title="انتقال به بالا" disabled={index===0} onClick={()=>reorder(index,index-1)} className="grid h-8 w-8 place-items-center rounded-lg text-slate-300 hover:bg-white/10 disabled:opacity-25">↑</button><button type="button" title="انتقال به پایین" disabled={index===blocks.length-1} onClick={()=>reorder(index,index+1)} className="grid h-8 w-8 place-items-center rounded-lg text-slate-300 hover:bg-white/10 disabled:opacity-25">↓</button><button type="button" title={block.enabled?"مخفی کردن":"نمایش دادن"} onClick={()=>patchBlock(index,{enabled:!block.enabled})} className={"grid h-8 w-8 place-items-center rounded-lg text-xs "+(block.enabled?"text-emerald-300 hover:bg-emerald-300/10":"text-amber-200 hover:bg-amber-200/10")}>{block.enabled?"◉":"○"}</button><button type="button" title="حذف ماژول" onClick={()=>patchPage({blocks:blocks.filter((_,i)=>i!==index)})} className="grid h-8 w-8 place-items-center rounded-lg text-rose-300 hover:bg-rose-400/10">⌫</button></div></div>
      <div className="grid gap-3 sm:grid-cols-2"><Field label="برچسب کوچک (اختیاری)" value={String(block.data.eyebrow||"")} onChange={v=>patchBlock(index,{data:{eyebrow:v}})}/><Field label="عنوان بخش" value={String(block.data.title||"")} onChange={v=>patchBlock(index,{data:{title:v}})}/><Field label="عنوان انگلیسی بخش" dir="ltr" value={String(block.data.title_en||"")} onChange={v=>patchBlock(index,{data:{title_en:v}})}/></div>
      {["hero","rich_text","text_image","quote","cta","contact"].includes(block.type)&&<div className="mt-3"><Field label="متن / توضیحات فارسی" value={String(block.data.body||"")} onChange={v=>patchBlock(index,{data:{body:v}})} multiline/><Field label="متن / توضیحات انگلیسی" dir="ltr" value={String(block.data.body_en||"")} onChange={v=>patchBlock(index,{data:{body_en:v}})} multiline/></div>}
      {["hero","text_image","image"].includes(block.type)&&<div className="mt-3 grid gap-3 sm:grid-cols-2"><Field label="آدرس تصویر (URL)" dir="ltr" value={String(block.data.image||"")} onChange={v=>patchBlock(index,{data:{image:v}})} placeholder="https://..."/><Field label="متن جایگزین تصویر / کپشن" value={String(block.data.image_alt||block.data.caption||"")} onChange={v=>patchBlock(index,{data:{image_alt:v,caption:v}})}/></div>}
      {block.type==="text_image"&&<label className="mt-3 block text-[11px] text-slate-400">چیدمان تصویر<select value={String(block.data.layout||"image-left")} onChange={e=>patchBlock(index,{data:{layout:e.target.value}})} className={field}><option value="image-left">تصویر سمت چپ</option><option value="image-right">تصویر سمت راست</option></select></label>}
      {["gallery","slider","feature_grid","stats","testimonials","faq","logo_cloud","team","pricing","comparison","process","downloads"].includes(block.type)&&<ItemListEditor type={block.type} items={block.data.items||[]} onChange={items=>patchBlock(index,{data:{items}})}/ >}
      {(block.type==="cta"||block.type==="contact")&&<div className="mt-3 grid gap-3 sm:grid-cols-2"><Field label="متن دکمه" value={String(block.data.button_label||"درخواست مشاوره")} onChange={v=>patchBlock(index,{data:{button_label:v}})}/><Field label="لینک دکمه" dir="ltr" value={String(block.data.button_href||"/#contact")} onChange={v=>patchBlock(index,{data:{button_href:v}})}/></div>}
      {block.type==="video"&&<div className="mt-4"><MediaField label="فایل ویدئویی" kind="video" value={String(block.data.video_url||"")} onChange={v=>patchBlock(index,{data:{video_url:v}})}/></div>}\n      {block.type==="audio"&&<div className="mt-4"><MediaField label="فایل صوتی" kind="audio" value={String(block.data.audio_url||"")} onChange={v=>patchBlock(index,{data:{audio_url:v}})}/></div>}
      {block.type==="spacer"&&<div className="mt-3"><Field label="ارتفاع فاصله (px)" dir="ltr" value={String(block.data.height||"64")} onChange={v=>patchBlock(index,{data:{height:v}})}/></div>}
      {!block.enabled&&<p className="mt-3 rounded-lg bg-amber-300/[.07] px-3 py-2 text-[10px] text-amber-200">این ماژول در صفحه عمومی نمایش داده نمی‌شود.</p>}
    </article>)}
   </section>
   {preview&&<aside className="h-fit min-w-0 rounded-2xl border border-white/[.08] bg-[#071321] p-4"><div className="mb-4 flex items-center justify-between"><div><p dir="ltr" className="text-[9px] font-bold tracking-[.2em] text-cyan-300">LIVE CANVAS</p><h2 className="mt-1 text-sm font-bold text-white">پیش‌نمایش صفحه</h2></div><span className="rounded-full bg-cyan-300/10 px-2.5 py-1 text-[9px] text-cyan-200">تقریبی</span></div><div className="mb-4 rounded-xl border border-white/10 bg-[#102338] p-4"><p className="text-[9px] text-cyan-200">RADMAN ICT / PAGE PREVIEW</p><h2 className="mt-2 text-lg font-black text-white">{String(page.title||"عنوان صفحه")}</h2><p className="mt-1 text-[10px] leading-6 text-slate-400">{String(page.excerpt||"خلاصه صفحه در این قسمت نمایش داده می‌شود.")}</p></div><div className="space-y-3">{blocks.filter(b=>b.enabled).map((b,i)=><BlockPreview key={b.id} block={b} index={i}/>)}</div></aside>}
  </div>
  <section className="grid gap-4 rounded-2xl border border-white/[.08] bg-[#101d2d] p-5 sm:grid-cols-2"><div className="sm:col-span-2"><h2 className="font-bold text-white">تنظیمات موتورهای جست‌وجو</h2><p className="mt-1 text-[10px] text-slate-500">عنوان و توضیحات متا برای نمایش بهتر در نتایج جست‌وجو.</p></div><Field label="SEO Title" dir="ltr" value={String(page.seo_title||"")} onChange={v=>patchPage({seo_title:v})}/><Field label="SEO Description" dir="ltr" value={String(page.seo_description||"")} onChange={v=>patchPage({seo_description:v})}/></section>
  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[.08] bg-[#101d2d] p-4"><Link href="/admin/pages" className="text-xs text-slate-400 hover:text-white">بازگشت بدون ذخیره</Link><div className="flex items-center gap-3"><span className="text-[10px] text-slate-500">آدرس صفحه: {(page.site==="blog"?"/blog/pages/":page.site==="academy"?"/academy/pages/":"/pages/")+(page.slug||"your-page")}</span><button type="submit" disabled={saving} className="rounded-xl bg-gradient-to-l from-[#087f91] to-[#4055df] px-6 py-3 text-xs font-extrabold text-white shadow-lg disabled:opacity-50">{saving?"در حال ذخیره…":"ذخیره و ثبت تغییرات"}</button></div></div>
 </form>;
}
