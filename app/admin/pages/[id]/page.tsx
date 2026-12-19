"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { createAdminPage, getAdminPage, updateAdminPage, uploadCmsMedia, type CmsPage, type CmsPageBlock, type CmsPageBlockType, type CmsPageItem } from "@/lib/admin-api";
import { cmsPreviewPath, createCmsBlock, moveCmsBlock, normalizeCmsSlug, validateCmsPageForPreview } from "@/lib/cms-page-studio";
import PublicCmsPageContent from "@/components/public-cms-page-content";
const RichTextEditor = dynamic(() => import("@/components/radman-rich-text-editor"), { ssr: false, loading: () => <div className="radman-editor-loading">در حال بارگذاری ویرایشگر حرفه‌ای…</div> });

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
function resolveAdminMediaUrl(value:string) {
 const apiRaw=process.env.NEXT_PUBLIC_API_URL||"http://localhost:8000";
 const api=apiRaw.endsWith("/")?apiRaw.slice(0,-1):apiRaw;
 try {
  const parsed=new URL(value,api);
  const legacy=parsed.pathname.match(new RegExp("^/storage/pages/(image|video|audio)/([A-Za-z0-9._-]+)$"));
  if(legacy)return api+"/api/v1/media/pages/"+legacy[1]+"/"+legacy[2];
  if(!value.startsWith("http://")&&!value.startsWith("https://")&&parsed.pathname.startsWith("/"))return api+parsed.pathname+parsed.search+parsed.hash;
  return parsed.toString();
 } catch { return value; }
}
function slugFromTitle(value:string):string {
 const map:Record<string,string>={ "ا":"a","آ":"a","أ":"a","إ":"e","ب":"b","پ":"p","ت":"t","ث":"s","ج":"j","چ":"ch","ح":"h","خ":"kh","د":"d","ذ":"z","ر":"r","ز":"z","ژ":"zh","س":"s","ش":"sh","ص":"s","ض":"z","ط":"t","ظ":"z","ع":"a","غ":"gh","ف":"f","ق":"q","ک":"k","ك":"k","گ":"g","ل":"l","م":"m","ن":"n","و":"v","ه":"h","ۀ":"h","ة":"h","ی":"y","ي":"y","ئ":"y","ؤ":"v","ء":"" };
 const latin=Array.from(value.trim().toLowerCase()).map(char=>map[char]??char).join("");
 return normalizeCmsSlug(latin);
}
const emptyPage:Partial<CmsPage>={slug:"",site:"main",title:"",title_en:"",excerpt:"",excerpt_en:"",status:"draft",blocks:[],seo_title:"",seo_description:""};
function Field({label,value,onChange,dir="rtl",multiline=false,placeholder=""}:{label:string;value:string;onChange:(v:string)=>void;dir?:"rtl"|"ltr";multiline?:boolean;placeholder?:string}){
 return <label className="block text-[11px] font-semibold text-slate-400">{label}{multiline?<textarea rows={5} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className={field+" resize-y"} />:<input dir={dir} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className={field}/>}</label>;
}
function MediaField({label,value,kind,onChange}:{label:string;value:string;kind:"image"|"video"|"audio";onChange:(url:string)=>void}) {
 const [busy,setBusy]=useState(false),[error,setError]=useState(""),[progress,setProgress]=useState(0),[previewError,setPreviewError]=useState(false);
 const accept=kind==="image"?"image/jpeg,image/png,image/webp,image/gif,image/avif":kind==="video"?"video/mp4,video/webm,video/quicktime":"audio/mpeg,audio/wav,audio/ogg,audio/mp4,audio/aac";
 async function upload(file?:File) {
  if(!file)return;
  setBusy(true);setError("");setProgress(0);
  try { const result=await uploadCmsMedia(file,kind,setProgress);onChange(result.url);setPreviewError(false);setProgress(100); }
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
   {value&&<button type="button" onClick={()=>{onChange("");setPreviewError(false);}} className="rounded-xl border border-rose-300/20 px-3 py-2.5 text-xs font-bold text-rose-300 hover:bg-rose-300/10">حذف فایل</button>}
   <span className="text-[10px] text-slate-500">{kind==="image"?"حداکثر ۱۰ مگابایت":kind==="video"?"حداکثر ۲۰۰ مگابایت":"حداکثر ۵۰ مگابایت"}</span>
  </div>
  {busy&&<div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-l from-cyan-300 to-blue-500 transition-all" style={{width:progress+"%"}}/></div>}
  {value&&<div className="overflow-hidden rounded-xl border border-white/10 bg-black/20 p-2">
   {kind==="image"?<><img key={value} src={resolveAdminMediaUrl(value)} alt="پیش‌نمایش تصویر بارگذاری‌شده" referrerPolicy="no-referrer" onError={()=>setPreviewError(true)} className="max-h-56 w-full rounded-lg bg-slate-100 object-contain"/>{previewError&&<p role="alert" className="mt-2 text-[10px] text-rose-600">آدرس فایل ثبت شده، اما تصویر از سرور دریافت نشد. مسیر فایل و پیوند storage را بررسی کنید.</p>}</>:kind==="video"?<video src={resolveAdminMediaUrl(value)} controls className="max-h-52 w-full rounded-lg"/>:<audio src={resolveAdminMediaUrl(value)} controls className="w-full"/>}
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
 const [page,setPage]=useState<Partial<CmsPage>>(emptyPage),[loading,setLoading]=useState(!isNew),[saving,setSaving]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState(""),[moduleSearch,setModuleSearch]=useState(""),[selectedBlockId,setSelectedBlockId]=useState<string>(""),[settingsOpen,setSettingsOpen]=useState(isNew),[panelTab,setPanelTab]=useState<"elements"|"content"|"style">("elements"),[viewport,setViewport]=useState<"desktop"|"tablet"|"mobile">("desktop");
 useEffect(()=>{if(isNew)return;getAdminPage(id).then(r=>{const loaded={...r.data,blocks:r.data.blocks||[]};setPage(loaded);setSelectedBlockId(loaded.blocks[0]?.id||"");if(loaded.blocks[0])setPanelTab("content");}).catch(e=>setError(e instanceof Error?e.message:"دریافت صفحه انجام نشد.")).finally(()=>setLoading(false));},[id,isNew]);
 const blocks=page.blocks||[];
 const foundSelectedIndex=blocks.findIndex(block=>block.id===selectedBlockId);
 const selectedBlockIndex=foundSelectedIndex>=0?foundSelectedIndex:0;
 const selectedBlock=blocks[selectedBlockIndex]||null;
 const patchPage=(patch:Partial<CmsPage>)=>setPage(v=>({...v,...patch}));
 function addBlock(type:CmsPageBlockType,index?:number){const moduleConfig=modules.find(x=>x.type===type)!;const block=createCmsBlock(type,moduleConfig.title);setSelectedBlockId(block.id);setPanelTab("content");setPage(v=>{const next=[...(v.blocks||[])];next.splice(index===undefined?next.length:index,0,block);return {...v,blocks:next};});}
 function patchBlock(index:number,patch:Partial<CmsPageBlock>){setPage(v=>({...v,blocks:(v.blocks||[]).map((b,i)=>i===index?{...b,...patch,data:{...b.data,...(patch.data||{})}}:b)}));}
 function reorder(from:number,to:number){setPage(v=>({...v,blocks:moveCmsBlock(v.blocks||[],from,to)}));}
 function patchInlineText(blockId:string,key:string,value:string){setPage(v=>({...v,blocks:(v.blocks||[]).map(b=>{if(b.id!==blockId)return b;const match=key.match(/^items\.(\d+)\.([a-z_]+)$/);if(!match)return {...b,data:{...b.data,[key]:value}};const index=Number(match[1]),fieldName=match[2],items=[...(b.data.items||[])];if(!items[index])return b;items[index]={...items[index],[fieldName]:value};return {...b,data:{...b.data,items}};})}));}
 async function openPreview(){
  const validation=validateCmsPageForPreview(page);
  if(validation){setError(validation);setSettingsOpen(true);return;}
  const tab=window.open("about:blank","_blank");
  if(!tab){setError("مرورگر اجازه بازشدن تب جدید را نداد؛ پنجره‌های بازشو را فعال کنید.");return;}
  setSaving(true);setError("");setNotice("");
  tab.document.title="در حال آماده‌سازی پیش‌نمایش رادمان";
  tab.document.body.innerHTML="<main style=\"font-family:Tahoma,sans-serif;direction:rtl;padding:48px;color:#203247\">در حال ذخیره و آماده‌سازی پیش‌نمایش صفحه…</main>";
  try{
   const payload={...page,site:(page.site||"main") as CmsPage["site"],blocks};
   const result=isNew?await createAdminPage(payload as CmsPage):await updateAdminPage(id,payload);
   setPage(result.data);
   const locale=window.location.pathname.match(/^\/([a-z]{2}(?:-[A-Z]{2})?)\/admin\//)?.[1];
   try{localStorage.setItem("radman-cms-preview:"+result.data.slug,JSON.stringify({savedAt:Date.now(),site:result.data.site,page:result.data}));}catch{/* Preview can still load from the authenticated API if browser storage is unavailable. */}
   const path=cmsPreviewPath(result.data.site,result.data.slug,locale);
   const previewUrl=new URL(path,window.location.origin);
   previewUrl.searchParams.set("preview",String(Date.now()));
   // Keep the synchronously opened tab alive and navigate it only after the
   // server confirms the save and the exact saved page snapshot is available.
   tab.location.href=previewUrl.toString();
   tab.focus();
   if(isNew){const locale=window.location.pathname.match(/^\/([a-z]{2}(?:-[A-Z]{2})?)\/admin\//)?.[1];router.replace((locale?"/"+locale:"")+"/admin/pages/"+result.data.slug);}
  }catch(e){tab.close();setError(e instanceof Error?e.message:"ذخیره پیش‌نمایش انجام نشد.");}
  finally{setSaving(false);}
 }
 async function saveChanges(){if(saving)return;const validation=validateCmsPageForPreview(page);if(validation){setError(validation);setSettingsOpen(true);return;}setSaving(true);setError("");setNotice("");try{const payload={...page,site:(page.site||"main") as CmsPage["site"],blocks};const result=isNew?await createAdminPage(payload as CmsPage):await updateAdminPage(id,payload);setPage(result.data);setNotice("تغییرات با موفقیت در سرور ذخیره شد.");if(isNew){const locale=window.location.pathname.match(/^\/([a-z]{2}(?:-[A-Z]{2})?)\/admin\//)?.[1];router.replace((locale?"/"+locale:"")+"/admin/pages/"+result.data.slug);}}catch(e){setError(e instanceof Error?e.message:"ذخیره صفحه انجام نشد.");}finally{setSaving(false);}}
 const moduleGroups=useMemo(()=>modules.filter(m=>(m.title+" "+m.description).toLowerCase().includes(moduleSearch.trim().toLowerCase())),[moduleSearch]);
 if(loading)return <div className="p-16 text-center text-sm text-slate-400">در حال بارگذاری صفحه‌ساز…</div>;
 return <form dir="rtl" onSubmit={e=>{e.preventDefault();void saveChanges();}} className="cms-page-studio mx-auto w-full max-w-none space-y-4 pb-10">
  <header className="cms-studio-toolbar sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-5 py-4 shadow-sm backdrop-blur-xl">
   <div className="flex items-center gap-3"><Link href="/admin/pages" className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[.04] text-slate-300 transition hover:border-cyan-300/30 hover:text-white" title="بازگشت">←</Link><div><p dir="ltr" className="text-[9px] font-bold tracking-[.24em] text-cyan-300">RADMAN PAGE STUDIO</p><h1 className="mt-1 text-sm font-black text-white">{isNew?"طراحی صفحه جدید":"ویرایشگر بصری صفحه"}</h1></div><span className="hidden rounded-full border border-white/10 bg-white/[.04] px-3 py-1 text-[10px] text-slate-400 sm:inline">{blocks.length} سکشن</span></div>
   <div className="flex items-center gap-2"><button type="button" onClick={()=>setSettingsOpen(v=>!v)} aria-expanded={settingsOpen} className={"rounded-xl border px-3 py-2.5 text-[11px] font-bold transition "+(settingsOpen?"border-cyan-300/40 bg-cyan-300/10 text-cyan-100":"border-white/10 text-slate-300 hover:bg-white/[.06]")}>تنظیمات صفحه</button><button type="button" onClick={()=>void openPreview()} disabled={saving} className="cms-action-secondary rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[11px] font-extrabold text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50">↗ ذخیره و نمایش زنده</button><button type="button" onClick={()=>void saveChanges()} disabled={saving} className="cms-action-primary rounded-xl bg-gradient-to-l from-[#00a99d] to-[#4055df] px-5 py-2.5 text-[11px] font-extrabold text-white shadow-lg shadow-cyan-950/30 disabled:opacity-50">{saving?"در حال ذخیره…":"ذخیره تغییرات"}</button></div>
  </header>
  {error&&<div role="alert" className="rounded-xl border border-rose-400/20 bg-rose-400/[.08] p-4 text-xs text-rose-200">{error}</div>}{notice&&<div role="status" className="rounded-xl border border-emerald-400/20 bg-emerald-400/[.08] p-4 text-xs text-emerald-200">{notice}</div>}
  {settingsOpen&&<section className="cms-page-settings grid gap-3 rounded-2xl border p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
   <Field label="عنوان فارسی صفحه" value={String(page.title||"")} onChange={v=>setPage(current=>({...current,title:v,slug:(!current.slug||current.slug===slugFromTitle(String(current.title||"")))?slugFromTitle(v):current.slug}))}/><Field label="عنوان انگلیسی" dir="ltr" value={String(page.title_en||"")} onChange={v=>patchPage({title_en:v})}/>
   <label className="block text-[11px] font-semibold text-slate-400">محل انتشار<select value={page.site||"main"} onChange={e=>patchPage({site:e.target.value as CmsPage["site"]})} className={field}><option value="main">وب‌سایت اصلی</option><option value="blog">مجله رادمان</option><option value="academy">آکادمی رادمان</option></select></label>
   <Field label="شناسه URL" dir="ltr" value={String(page.slug||"")} onChange={v=>patchPage({slug:normalizeCmsSlug(v)})} placeholder="about-us"/>
   <label className="block text-[11px] font-semibold text-slate-400">وضعیت انتشار<select value={page.status||"draft"} onChange={e=>patchPage({status:e.target.value as CmsPage["status"]})} className={field}><option value="draft">پیش‌نویس</option><option value="published">منتشرشده</option></select></label>
   <div className="sm:col-span-2"><Field label="خلاصه فارسی" value={String(page.excerpt||"")} onChange={v=>patchPage({excerpt:v})} multiline/></div><div className="sm:col-span-2"><Field label="خلاصه انگلیسی" dir="ltr" value={String(page.excerpt_en||"")} onChange={v=>patchPage({excerpt_en:v})} multiline/></div>
   <Field label="SEO Title" dir="ltr" value={String(page.seo_title||"")} onChange={v=>patchPage({seo_title:v})}/><Field label="SEO Description" dir="ltr" value={String(page.seo_description||"")} onChange={v=>patchPage({seo_description:v})}/>
  </section>}
  <div className="cms-studio-layout">
   <section className="cms-studio-canvas min-w-0">
    <div className="cms-canvas-toolbar flex flex-wrap items-center justify-between gap-3 rounded-t-2xl border border-b-0 border-slate-200 bg-white px-4 py-3">
     <div><p className="text-[9px] font-bold tracking-[.18em] text-slate-400">LIVE CANVAS</p><h2 className="mt-1 text-sm font-extrabold text-slate-800">بوم طراحی زنده</h2></div>
     <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
      {(["desktop","tablet","mobile"] as const).map(v=><button type="button" key={v} onClick={()=>setViewport(v)} aria-pressed={viewport===v} className={"rounded-lg px-3 py-2 text-[10px] font-bold "+(viewport===v?"bg-white text-cyan-800 shadow":"text-slate-500 hover:text-slate-800")}>{v==="desktop"?"نمای دسکتاپ":v==="tablet"?"تبلت":"موبایل"}</button>)}
     </div>
     <span className="text-[10px] text-slate-400">برای ویرایش، روی هر بخش از صفحه کلیک کنید</span>
    </div>
    {selectedBlock&&<div className="flex flex-wrap items-center justify-between gap-2 border-x border-slate-200 bg-white px-4 py-2.5"><span className="text-[10px] font-bold text-slate-600">بخش انتخاب‌شده: {labels[selectedBlock.type]}</span><div className="flex items-center gap-1"><button type="button" disabled={selectedBlockIndex===0} onClick={()=>reorder(selectedBlockIndex,selectedBlockIndex-1)} className="rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-bold text-slate-600 disabled:opacity-30">↑ انتقال</button><button type="button" disabled={selectedBlockIndex===blocks.length-1} onClick={()=>reorder(selectedBlockIndex,selectedBlockIndex+1)} className="rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-bold text-slate-600 disabled:opacity-30">↓ انتقال</button><button type="button" onClick={()=>{const copy={...selectedBlock,id:createCmsBlock(selectedBlock.type,"").id,data:{...selectedBlock.data,items:selectedBlock.data.items?.map(item=>({...item}))}};setPage(v=>({...v,blocks:[...(v.blocks||[]).slice(0,selectedBlockIndex+1),copy,...(v.blocks||[]).slice(selectedBlockIndex+1)]}));setSelectedBlockId(copy.id);setPanelTab("content");}} className="rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-bold text-slate-600">تکثیر</button><button type="button" onClick={()=>{setPage(v=>({...v,blocks:(v.blocks||[]).filter(b=>b.id!==selectedBlock.id)}));setSelectedBlockId(blocks[selectedBlockIndex+1]?.id||blocks[selectedBlockIndex-1]?.id||"");setPanelTab("elements");}} className="rounded-lg border border-rose-200 px-3 py-2 text-[10px] font-bold text-rose-600">حذف</button><button type="button" onClick={()=>setPanelTab("style")} className="rounded-lg bg-cyan-700 px-3 py-2 text-[10px] font-bold text-white">تنظیم ظاهر</button></div></div>}
   <div className="cms-live-canvas-outer rounded-b-2xl border border-slate-200 bg-[#e8eef3] p-3 sm:p-5">
     <div className={"cms-live-canvas mx-auto overflow-hidden rounded-xl bg-white shadow-[0_18px_60px_rgba(20,42,62,.14)] transition-all "+(viewport==="desktop"?"w-full":viewport==="tablet"?"w-[768px] max-w-full":"w-[390px] max-w-full")}>
      {blocks.length===0?<div className="grid min-h-[620px] place-items-center bg-white p-8 text-center"><div><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-cyan-50 text-3xl text-cyan-700">＋</span><h3 className="mt-5 text-lg font-black text-slate-800">صفحه را از اینجا بسازید</h3><p className="mt-2 max-w-sm text-sm leading-7 text-slate-500">از پنل سمت راست یک المان انتخاب کنید. نتیجه بلافاصله در این قسمت نمایش داده می‌شود.</p><button type="button" onClick={()=>setPanelTab("elements")} className="mt-5 rounded-xl bg-cyan-700 px-5 py-3 text-xs font-extrabold text-white">مشاهده کتابخانه المان‌ها</button></div></div>:<PublicCmsPageContent title={String(page.title||"عنوان صفحه")} excerpt={page.excerpt} blocks={blocks} english={false} site={page.site||"main"} editable selectedBlockId={selectedBlockId} onSelectBlock={id=>{setSelectedBlockId(id);setPanelTab("content");}} onInlineTextChange={patchInlineText}/>}
     </div>
    </div>
    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-[10px] text-slate-500"><span>{blocks.length} بخش در صفحه · تغییرات روی بوم به‌صورت زنده نمایش داده می‌شود</span><button type="button" onClick={()=>void openPreview()} disabled={saving} className="rounded-lg border border-cyan-200 bg-cyan-50 px-3 py-2 font-bold text-cyan-800 hover:bg-cyan-100">↗ پیش‌نمایش در تب جدید</button></div>
   </section>
   <aside className="cms-studio-panel">
    <div className="cms-panel-tabs grid grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1">
     <button type="button" onClick={()=>setPanelTab("elements")} className={"rounded-lg px-2 py-3 text-[11px] font-extrabold "+(panelTab==="elements"?"bg-white text-cyan-800 shadow":"text-slate-500")}>المان‌ها</button>
     <button type="button" onClick={()=>{if(selectedBlock)setPanelTab("content");}} disabled={!selectedBlock} className={"rounded-lg px-2 py-3 text-[11px] font-extrabold "+(panelTab==="content"?"bg-white text-cyan-800 shadow":"text-slate-500 disabled:opacity-40")}>محتوا</button>
     <button type="button" onClick={()=>{if(selectedBlock)setPanelTab("style");}} disabled={!selectedBlock} className={"rounded-lg px-2 py-3 text-[11px] font-extrabold "+(panelTab==="style"?"bg-white text-cyan-800 shadow":"text-slate-500 disabled:opacity-40")}>استایل</button>
    </div>
    {panelTab==="elements"&&<div className="cms-studio-library space-y-4 rounded-2xl border p-4 shadow-sm">
     <div><p dir="ltr" className="text-[9px] font-bold tracking-[.2em] text-indigo-500">WIDGETS</p><h2 className="mt-1 text-base font-black text-slate-800">کتابخانه المان‌ها</h2><p className="mt-1 text-[11px] leading-6 text-slate-500">برای افزودن، روی المان کلیک کنید.</p></div>
     <input value={moduleSearch} onChange={e=>setModuleSearch(e.target.value)} placeholder="جست‌وجوی المان…" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-800 outline-none placeholder:text-slate-400 focus:border-cyan-400"/>
     <div className="grid grid-cols-2 gap-2">{moduleGroups.map(m=><button type="button" key={m.type} onClick={()=>addBlock(m.type)} aria-label={"افزودن المان "+m.title} className="group rounded-xl border border-slate-200 bg-white p-3 text-center transition hover:-translate-y-0.5 hover:border-cyan-300 hover:bg-cyan-50 hover:shadow-md"><span className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-50 to-indigo-50 text-xl text-cyan-800">{m.icon}</span><strong className="mt-2 block text-[11px] text-slate-700 group-hover:text-cyan-800">{m.title}</strong><span className="mt-1 block text-[9px] leading-4 text-slate-400">{m.description}</span></button>)}</div>
    </div>}
    {panelTab==="content"&&selectedBlock&&<div className="cms-studio-properties space-y-4 rounded-2xl border p-4 shadow-sm">
     <div className="flex items-center justify-between"><div><p dir="ltr" className="text-[9px] font-bold tracking-[.2em] text-cyan-700">CONTENT</p><h2 className="mt-1 text-base font-black text-slate-800">ویرایش محتوا</h2><p className="mt-1 text-[10px] text-slate-500">{labels[selectedBlock.type]}</p></div><button type="button" onClick={()=>setPanelTab("elements")} className="rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-bold text-slate-600">بازگشت</button></div>
     <Field label="برچسب کوچک" value={String(selectedBlock.data.eyebrow||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{eyebrow:v}})}/>
     <Field label="عنوان فارسی" value={String(selectedBlock.data.title||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{title:v}})}/>
     <Field label="عنوان انگلیسی" dir="ltr" value={String(selectedBlock.data.title_en||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{title_en:v}})}/>
     {["hero","rich_text","text_image","quote","cta","contact"].includes(selectedBlock.type)&&<><RichTextEditor label="متن فارسی" value={String(selectedBlock.data.body||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{body:v}})} minHeight={300}/><RichTextEditor label="متن انگلیسی" value={String(selectedBlock.data.body_en||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{body_en:v}})} minHeight={240}/></>}
     {selectedBlock.type==="hero"&&<><Field label="متن دکمه اصلی" value={String(selectedBlock.data.button_label||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{button_label:v}})}/><Field label="متن دکمه انگلیسی" dir="ltr" value={String(selectedBlock.data.button_label_en||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{button_label_en:v}})}/><Field label="لینک دکمه" dir="ltr" value={String(selectedBlock.data.button_href||"/#contact")} onChange={v=>patchBlock(selectedBlockIndex,{data:{button_href:v}})}/></>}
     {["hero","text_image","image"].includes(selectedBlock.type)&&<><MediaField label="تصویر بخش" kind="image" value={String(selectedBlock.data.image||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{image:v}})}/><Field label="متن جایگزین تصویر (Alt)" value={String(selectedBlock.data.image_alt||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{image_alt:v}})}/>{selectedBlock.type==="image"&&<Field label="کپشن تصویر" value={String(selectedBlock.data.caption||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{caption:v}})}/>}</>}
     {selectedBlock.type==="text_image"&&<label className="block text-[11px] font-semibold text-slate-600">جایگاه تصویر<select value={String(selectedBlock.data.layout||"image-left")} onChange={e=>patchBlock(selectedBlockIndex,{data:{layout:e.target.value}})} className={field}><option value="image-left">سمت چپ</option><option value="image-right">سمت راست</option></select></label>}
     {["gallery","slider","feature_grid","stats","testimonials","faq","logo_cloud","team","pricing","comparison","process","downloads"].includes(selectedBlock.type)&&<ItemListEditor type={selectedBlock.type} items={selectedBlock.data.items||[]} onChange={items=>patchBlock(selectedBlockIndex,{data:{items}})}/>}
     {(selectedBlock.type==="cta"||selectedBlock.type==="contact")&&<><Field label="متن دکمه" value={String(selectedBlock.data.button_label||"درخواست مشاوره")} onChange={v=>patchBlock(selectedBlockIndex,{data:{button_label:v}})}/><Field label="لینک دکمه" dir="ltr" value={String(selectedBlock.data.button_href||"/#contact")} onChange={v=>patchBlock(selectedBlockIndex,{data:{button_href:v}})}/></>}
     {selectedBlock.type==="video"&&<MediaField label="فایل ویدئویی" kind="video" value={String(selectedBlock.data.video_url||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{video_url:v}})}/>}
     {selectedBlock.type==="audio"&&<MediaField label="فایل صوتی" kind="audio" value={String(selectedBlock.data.audio_url||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{audio_url:v}})}/>}
     {selectedBlock.type==="spacer"&&<Field label="ارتفاع فاصله (px)" dir="ltr" value={String(selectedBlock.data.height||"64")} onChange={v=>patchBlock(selectedBlockIndex,{data:{height:v}})}/>}
     <label className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-3 text-[11px] text-slate-600"><span>نمایش سکشن در سایت</span><input type="checkbox" checked={selectedBlock.enabled} onChange={e=>patchBlock(selectedBlockIndex,{enabled:e.target.checked})} className="h-4 w-4 accent-cyan-600"/></label>
    </div>}
    {panelTab==="style"&&selectedBlock&&<div className="cms-studio-properties space-y-4 rounded-2xl border p-4 shadow-sm">
     <div><p dir="ltr" className="text-[9px] font-bold tracking-[.2em] text-cyan-700">STYLE</p><h2 className="mt-1 text-base font-black text-slate-800">طراحی و ظاهر</h2><p className="mt-1 text-[10px] text-slate-500">تغییرات را بلافاصله در بوم سمت چپ ببینید.</p></div>
     <label className="block text-[11px] font-bold text-slate-600">رنگ پس‌زمینه<div className="mt-2 flex items-center gap-2"><input aria-label="رنگ پس‌زمینه" type="color" value={String(selectedBlock.data.background_color||"#ffffff")} onChange={e=>patchBlock(selectedBlockIndex,{data:{background_color:e.target.value}})} className="h-11 w-14 cursor-pointer rounded-lg border border-slate-200 bg-white p-1"/><input dir="ltr" value={String(selectedBlock.data.background_color||"")} onChange={e=>patchBlock(selectedBlockIndex,{data:{background_color:e.target.value}})} placeholder="#ffffff" className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-800"/></div></label>
     <label className="block text-[11px] font-bold text-slate-600">رنگ متن<div className="mt-2 flex items-center gap-2"><input aria-label="رنگ متن" type="color" value={String(selectedBlock.data.text_color||"#203247")} onChange={e=>patchBlock(selectedBlockIndex,{data:{text_color:e.target.value}})} className="h-11 w-14 cursor-pointer rounded-lg border border-slate-200 bg-white p-1"/><input dir="ltr" value={String(selectedBlock.data.text_color||"")} onChange={e=>patchBlock(selectedBlockIndex,{data:{text_color:e.target.value}})} placeholder="#203247" className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-800"/></div></label>
     <label className="block text-[11px] font-bold text-slate-600">رنگ تأکیدی<div className="mt-2 flex items-center gap-2"><input aria-label="رنگ تأکیدی" type="color" value={String(selectedBlock.data.accent_color||"#00a99d")} onChange={e=>patchBlock(selectedBlockIndex,{data:{accent_color:e.target.value}})} className="h-11 w-14 cursor-pointer rounded-lg border border-slate-200 bg-white p-1"/><input dir="ltr" value={String(selectedBlock.data.accent_color||"")} onChange={e=>patchBlock(selectedBlockIndex,{data:{accent_color:e.target.value}})} placeholder="#00a99d" className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-800"/></div></label>
     <Field label="فاصله از بالا (px)" dir="ltr" value={String(selectedBlock.data.padding_top||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{padding_top:v}})}/>
     <Field label="فاصله از پایین (px)" dir="ltr" value={String(selectedBlock.data.padding_bottom||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{padding_bottom:v}})}/>
     <Field label="گردی گوشه‌ها (px)" dir="ltr" value={String(selectedBlock.data.border_radius||"")} onChange={v=>patchBlock(selectedBlockIndex,{data:{border_radius:v}})}/>
     <label className="block text-[11px] font-bold text-slate-600">تراز متن<select value={selectedBlock.data.text_align||"right"} onChange={e=>patchBlock(selectedBlockIndex,{data:{text_align:e.target.value as "right"|"center"|"left"}})} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-800"><option value="right">راست‌چین</option><option value="center">وسط‌چین</option><option value="left">چپ‌چین</option></select></label>
     <label className="block text-[11px] font-bold text-slate-600">عرض محتوا<select value={selectedBlock.data.content_width||"normal"} onChange={e=>patchBlock(selectedBlockIndex,{data:{content_width:e.target.value as "narrow"|"normal"|"wide"|"full"}})} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-800"><option value="narrow">باریک</option><option value="normal">استاندارد</option><option value="wide">عریض</option><option value="full">تمام‌عرض</option></select></label>
    </div>}
   </aside>
  </div>
  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#101d2d] p-4"><span className="text-[10px] text-slate-500">مسیر صفحه: {(page.site==="blog"?"/blog/pages/":page.site==="academy"?"/academy/pages/":"/pages/")+(page.slug||"your-page")}</span><button type="button" onClick={()=>void saveChanges()} disabled={saving} className="rounded-xl bg-gradient-to-l from-[#087f91] to-[#4055df] px-6 py-3 text-xs font-extrabold text-white disabled:opacity-50">{saving?"در حال ذخیره…":"ذخیره و انتشار تغییرات"}</button></div>
 </form>;
}
