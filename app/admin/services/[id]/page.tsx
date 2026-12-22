"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useParams,useRouter} from "next/navigation";
import {getAdminServices,saveAdminService} from "@/lib/admin-api";
import { AdminIcon, EditorField } from "@/components/admin/editor-ui";
import PageBuilder,{type PageSection} from "@/components/admin/page-builder";
import ItemChipEditor from "@/components/admin/item-chip-editor";
import RichTextEditor from "@/components/admin/rich-text-editor";
import ServiceDetailEditor from "@/components/admin/service-detail-editor";
import { servicePageDefaults, type ServiceDetail } from "@/lib/service-page-content";
import { englishServiceCopy } from "@/lib/service-english-content";
type BilingualServiceDetail = { fa: Partial<ServiceDetail>; en: Partial<ServiceDetail> };
const blank={slug:"",title:"",english_title:"",description:"",lead:"",content:"",features:[] as string[],outcomes:[] as string[],seo_title:"",seo_description:"",icon:"✧",enabled:true};
const field="w-full rounded-xl border border-white/10 bg-[#091625] px-4 py-3.5 text-sm leading-7 text-slate-100 outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-[#D4AF37]/60 focus:ring-4 focus:ring-[#D4AF37]/[.07]";
function Field({label,children}:{label:string;children:React.ReactNode}){return <EditorField label={label}>{children}</EditorField>;}
function mergeEditorContent<T>(defaults: T, overrides: unknown): T {
 if (Array.isArray(defaults)) {
  if (!Array.isArray(overrides) || overrides.length === 0) return defaults;
  return overrides.map((item, index) => mergeEditorContent(defaults[index] ?? item, item)) as T;
 }
 const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
 if (isRecord(defaults) || isRecord(overrides)) {
  const base: Record<string, unknown> = isRecord(defaults) ? defaults : {};
  const incoming: Record<string, unknown> = isRecord(overrides) ? overrides : {};
  const merged: Record<string, unknown> = { ...base };
  for (const key of Object.keys(incoming)) {
   merged[key] = key in base ? mergeEditorContent(base[key], incoming[key]) : incoming[key];
  }
  return merged as T;
 }
 if (typeof defaults === "string") return (typeof overrides === "string" && overrides.trim() ? overrides : defaults) as T;
 return (overrides ?? defaults) as T;
}
export default function ServiceEditorPage(){
 const {id}=useParams<{id:string}>(),router=useRouter(),isNew=id==="new";
 const [draft,setDraft]=useState(blank),[sections,setSections]=useState<PageSection[]>([]),[detailContent,setDetailContent]=useState<BilingualServiceDetail>({ fa: {}, en: {} }),[loading,setLoading]=useState(!isNew),[saving,setSaving]=useState(false),[error,setError]=useState(""),[tab,setTab]=useState("basic");
 useEffect(()=>{if(isNew)return;getAdminServices().then(r=>{const x=r.data.find(v=>v.id===id);if(!x)throw new Error("حوزه موردنظر پیدا نشد.");setDraft({slug:x.slug,title:x.title,english_title:x.english_title||"",description:x.description,lead:x.lead||"",content:x.content||"",features:x.features||[],outcomes:x.outcomes||[],seo_title:x.seo_title||"",seo_description:x.seo_description||"",icon:x.icon||"✧",enabled:x.enabled});setSections(x.page_sections||[]);const base = servicePageDefaults[x.slug] || {};
const saved = x.detail_content || {};
const savedRecord = saved as Record<string, unknown>;
const faSaved = savedRecord.fa && typeof savedRecord.fa === "object" ? savedRecord.fa : saved;
const enSaved = savedRecord.en && typeof savedRecord.en === "object" ? savedRecord.en : {};
const makeEnglish = (source: unknown): unknown => {
 if (Array.isArray(source)) return source.map(item => makeEnglish(item));
 if (source && typeof source === "object") return Object.fromEntries(Object.entries(source as Record<string, unknown>).map(([key,item]) => [key,makeEnglish(item)]));
 return typeof source === "string" ? "" : source;
};
setDetailContent({
 fa: mergeEditorContent(base, faSaved) as Partial<ServiceDetail>,
 en: mergeEditorContent({
  ...makeEnglish(base) as Partial<ServiceDetail>,
  ...(englishServiceCopy[x.slug] ? {
   eyebrow: x.english_title || englishServiceCopy[x.slug].title.toUpperCase(),
   heroTitle: englishServiceCopy[x.slug].title,
   heroLead: englishServiceCopy[x.slug].lead,
   challengeTitle: "Operational challenges",
   challenge: englishServiceCopy[x.slug].description,
   solutionTitle: "The Radman approach",
   solution: englishServiceCopy[x.slug].outcome,
   proof: ["Designed around operational needs", "Scalable and documented", "Security and reliability by design"],
   capabilities: englishServiceCopy[x.slug].items.map((title, index) => ({ title, body: "", tag: `CAPABILITY 0${index + 1}` })),
  } : {}),
 }, enSaved) as Partial<ServiceDetail>,
});}).catch(e=>setError(e instanceof Error?e.message:"خطا در دریافت صفحه")).finally(()=>setLoading(false));},[id,isNew]);
 const patch=(key:keyof typeof blank,value:unknown)=>setDraft(v=>({...v,[key]:value}));
 async function submit(e:React.FormEvent){e.preventDefault();setSaving(true);setError("");try{await saveAdminService({...draft,page_sections:sections,detail_content:detailContent as unknown as Record<string,unknown>},isNew?undefined:id);router.push("/admin/services");}catch(e){setError(e instanceof Error?e.message:"ذخیره انجام نشد.");}finally{setSaving(false);}}
 if(loading)return <div className="p-16 text-center text-sm text-slate-400">در حال بارگذاری محتوای صفحه…</div>;
 return <div dir="rtl" className="mx-auto max-w-6xl space-y-6">
 <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[.08] bg-gradient-to-br from-[#142438] to-[#0E1A29] p-6 shadow-[0_18px_55px_rgba(0,0,0,.18)]"><div><div className="flex flex-wrap items-center gap-4"><Link href="/admin/services" className="inline-flex items-center gap-2 text-xs font-semibold text-[#E8CD79] transition hover:text-white"><AdminIcon name="arrow-right" /> بازگشت به فهرست حوزه‌های تخصصی</Link><Link href={"/services/"+draft.slug} target="_blank" className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-200 transition hover:text-white">مشاهده صفحه عمومی ↗</Link></div><h1 className="mt-3 text-2xl font-black tracking-tight text-white">{isNew?"ایجاد حوزه تخصصی جدید":"ویرایش صفحه حوزه تخصصی"}</h1><p className="mt-1 text-xs text-slate-500">اطلاعات را در مراحل زیر تکمیل و در پایان ذخیره کنید.</p></div><span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/[.07] px-3 py-2 text-xs font-semibold text-[#E8CD79]"><AdminIcon name="sparkles" className="h-3.5 w-3.5" /> ویرایشگر محتوا</span></header>
 {error&&<p role="alert" className="rounded-xl border border-rose-400/20 bg-rose-400/[.08] p-4 text-sm text-rose-200">{error}</p>}
 <nav className="sticky top-2 z-30 grid grid-cols-2 gap-2 rounded-2xl border border-white/[.08] bg-[#101D2D]/95 p-2 shadow-xl shadow-black/20 backdrop-blur-xl sm:grid-cols-4">{[{id:"basic",t:"۱. اطلاعات اصلی"},{id:"detail",t:"۲. محتوای تخصصی صفحه"},{id:"content",t:"۳. سکشن‌های تکمیلی"},{id:"seo",t:"۴. انتشار و SEO"}].map(x=><button type="button" key={x.id} onClick={()=>setTab(x.id)} className={tab===x.id?"inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-[#E8CD79] to-[#C9A84C] px-4 py-3 text-xs font-extrabold text-[#111B27] shadow-lg shadow-[#D4AF37]/10":"inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-slate-400 transition hover:bg-white/[.05] hover:text-white"}><AdminIcon name={x.id==="basic"?"file":x.id==="detail"?"file":x.id==="content"?"layers":"settings"} className="h-4 w-4" /><span>{x.t}</span></button>)}</nav>
 <form onSubmit={submit} className="space-y-6">
 {tab==="basic"&&<section className="grid gap-5 rounded-2xl border border-white/[.08] bg-[#101D2D] p-6 shadow-xl shadow-black/10 sm:grid-cols-2"><div className="sm:col-span-2"><h2 className="font-bold text-white">اطلاعات شناسنامه‌ای صفحه</h2><p className="mt-1 text-xs text-slate-500">عنوان و توضیحات اولیه که در فهرست و صفحه سایت نمایش داده می‌شوند.</p></div><Field label="عنوان فارسی"><input required maxLength={120} className={field} value={draft.title} onChange={e=>patch("title",e.target.value)}/></Field><Field label="عنوان انگلیسی"><input dir="ltr" className={field} value={draft.english_title} onChange={e=>patch("english_title",e.target.value)}/></Field><Field label="شناسه صفحه (Slug)"><input required pattern="[A-Za-z0-9-]+" dir="ltr" className={field} value={draft.slug} onChange={e=>patch("slug",e.target.value.toLowerCase())} placeholder="network-infrastructure"/></Field><Field label="آیکون"><input className={field} value={draft.icon} onChange={e=>patch("icon",e.target.value)}/></Field><div className="sm:col-span-2"><Field label="توضیحات کوتاه"><textarea required rows={3} className={field} value={draft.description} onChange={e=>patch("description",e.target.value)}/></Field></div><div className="sm:col-span-2"><Field label="تیتر اصلی صفحه"><input className={field} value={draft.lead} onChange={e=>patch("lead",e.target.value)}/></Field></div></section>}
 {tab==="detail"&&<section className="space-y-3 rounded-2xl border border-white/[.08] bg-[#101D2D] p-5 shadow-xl shadow-black/10"><div><h2 className="font-bold text-white">محتوای تخصصی صفحه خدمات</h2><p className="mt-1 text-xs leading-6 text-slate-400">بخش‌های محتوایی به‌صورت آکاردئونی دسته‌بندی شده‌اند؛ فقط قسمت موردنظر را باز کنید.</p></div><ServiceDetailEditor serviceSlug={draft.slug} value={detailContent} onChange={setDetailContent}/></section>}
 {tab==="content"&&<section className="space-y-3 rounded-2xl border border-white/[.08] bg-[#101D2D] p-5 shadow-xl shadow-black/10"><details className="group rounded-xl border border-white/[.08] bg-[#0b1827]"><summary className="flex cursor-pointer list-none items-center justify-between px-4 py-4 text-sm font-bold text-white [&::-webkit-details-marker]:hidden">متن تفصیلی و محتوای اصلی <span className="transition group-open:rotate-180">⌄</span></summary><div className="border-t border-white/[.07] p-4"><div><h2 className="font-bold text-slate-800 dark:text-white">محتوای صفحه</h2><p className="mt-1 text-xs text-slate-500">متن اصلی، خدمات و بلوک‌های اختصاصی صفحه را تکمیل کنید.</p></div><Field label="متن تفصیلی"><RichTextEditor value={draft.content} onChange={value=>patch("content",value)} minHeight={300} placeholder="شرح کامل حوزه تخصصی را بنویسید…"/></Field></div></details><details className="group rounded-xl border border-white/[.08] bg-[#0b1827]"><summary className="flex cursor-pointer list-none items-center justify-between px-4 py-4 text-sm font-bold text-white [&::-webkit-details-marker]:hidden">ویژگی‌ها و خدمات و دستاوردها <span className="transition group-open:rotate-180">⌄</span></summary><div className="grid gap-4 border-t border-white/[.07] p-4 sm:grid-cols-2"><ItemChipEditor label="ویژگی‌ها و خدمات" value={draft.features} onChange={v=>patch("features",v)}/><ItemChipEditor label="دستاوردها" value={draft.outcomes} onChange={v=>patch("outcomes",v)}/></div></details><details className="group rounded-xl border border-white/[.08] bg-[#0b1827]"><summary className="flex cursor-pointer list-none items-center justify-between px-4 py-4 text-sm font-bold text-white [&::-webkit-details-marker]:hidden">بخش‌های سفارشی صفحه (Page Builder) <span className="transition group-open:rotate-180">⌄</span></summary><div className="border-t border-white/[.07] p-4"><PageBuilder value={sections} onChange={setSections}/></div></details></section>}
 {tab==="seo"&&<section className="grid gap-6 rounded-2xl border border-white/[.08] bg-[#101D2D] p-6 shadow-xl shadow-black/10 sm:grid-cols-2"><div className="sm:col-span-2"><h2 className="font-bold text-slate-800 dark:text-white">انتشار و بهینه‌سازی موتور جست‌وجو</h2></div><Field label="عنوان SEO"><input className={field} value={draft.seo_title} onChange={e=>patch("seo_title",e.target.value)}/></Field><Field label="توضیحات SEO"><textarea rows={3} className={field} value={draft.seo_description} onChange={e=>patch("seo_description",e.target.value)}/></Field><label className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200"><input type="checkbox" checked={draft.enabled} onChange={e=>patch("enabled",e.target.checked)} className="h-4 w-4 accent-blue-600"/> انتشار و نمایش در وب‌سایت</label></section>}
 <footer className="sticky bottom-3 z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4AF37]/20 bg-[#101D2D]/95 p-4 shadow-[0_-12px_40px_rgba(0,0,0,.24)] backdrop-blur-xl"><button type="button" onClick={()=>router.push("/admin/services")} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[.03] px-5 py-3 text-xs font-semibold text-slate-300 transition hover:bg-white/[.07]"><AdminIcon name="x" /><span>انصراف</span></button><div className="flex gap-2">{tab!=="basic"&&<button type="button" onClick={()=>setTab(tab==="seo"?"content":tab==="content"?"detail":"basic")} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[.03] px-5 py-3 text-xs font-semibold text-slate-300 transition hover:bg-white/[.07]"><AdminIcon name="arrow-right" /><span>مرحله قبل</span></button>}{tab!=="seo"?<button type="button" onClick={()=>setTab(tab==="basic"?"detail":tab==="detail"?"content":"seo")} className="rounded-xl bg-gradient-to-l from-[#E8CD79] to-[#C9A84C] px-5 py-3 text-xs font-extrabold text-[#111B27] shadow-lg shadow-[#D4AF37]/10 transition hover:-translate-y-0.5"><span>مرحله بعد</span><AdminIcon name="arrow-left" /></button>:<button disabled={saving} className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-emerald-400 to-emerald-600 px-6 py-3 text-xs font-extrabold text-[#04130D] shadow-lg shadow-emerald-900/20 transition hover:-translate-y-0.5 disabled:opacity-50"><AdminIcon name="save" />{saving?"در حال ذخیره…":"ذخیره و ثبت صفحه"}</button>}</div></footer>
 </form></div>;
}