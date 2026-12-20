"use client";

import { useState } from "react";
import ItemChipEditor from "@/components/admin/item-chip-editor";
import type { ServiceDetail } from "@/lib/service-page-content";

type Locale = "fa" | "en";
type BilingualServiceDetail = { fa: Partial<ServiceDetail>; en: Partial<ServiceDetail> };
type Props = { value: BilingualServiceDetail; onChange: (value: BilingualServiceDetail) => void; serviceSlug: string };
type CardItem = Record<string, string>;

function Accordion({title,description,number,children}:{title:string;description?:string;number:string;children:React.ReactNode}) {
 return <details className="group rounded-2xl border border-white/[.08] bg-[#0b1827] open:border-[#D4AF37]/25 open:shadow-lg open:shadow-black/10">
  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 transition hover:bg-white/[.025] [&::-webkit-details-marker]:hidden">
   <span className="flex min-w-0 items-center gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/[.08] text-[11px] font-black text-[#E8CD79]">{number}</span><span className="min-w-0"><span className="block text-sm font-extrabold text-white">{title}</span>{description&&<span className="mt-1 block text-[10px] leading-5 text-slate-500">{description}</span>}</span></span>
   <span className="flex shrink-0 items-center gap-2 text-[10px] text-slate-500"><span className="hidden sm:inline">برای مشاهده و ویرایش باز کنید</span><span className="text-lg transition-transform duration-300 group-open:rotate-180">⌄</span></span>
  </summary><div className="space-y-4 border-t border-white/[.07] p-4 sm:p-5">{children}</div>
 </details>;
}
function TextField({label,value,onChange,multiline=false,dir}:{label:string;value:string;onChange:(value:string)=>void;multiline?:boolean;dir?:"rtl"|"ltr"}) {
  const cls="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-xs leading-7 text-slate-800 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-600/10";
  return <label className="block text-[11px] font-bold text-slate-600">{label}{multiline?<textarea dir={dir} rows={4} value={value} onChange={e=>onChange(e.target.value)} className={cls}/>:<input dir={dir} value={value} onChange={e=>onChange(e.target.value)} className={cls}/>}</label>;
}
function TextList({label,value,onChange}:{label:string;value:string[];onChange:(value:string[])=>void}) {
  return <ItemChipEditor label={label.replace(/\s*\(هر مورد.*\)$/,"")} value={value} onChange={onChange}/>;
}
function ObjectList({label,value,fields,onChange}:{label:string;value:CardItem[];fields:{key:string;label:string;multiline?:boolean}[];onChange:(value:CardItem[])=>void}) {
  const patch=(i:number,key:string,v:string)=>onChange(value.map((item,index)=>index===i?{...item,[key]:v}:item));
  const blank=()=>Object.fromEntries(fields.map(f=>[f.key,""])) as CardItem;
  return <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
    <div className="mb-3 flex items-center justify-between gap-3"><h4 className="text-xs font-black text-slate-800">{label}</h4><span className="rounded-full bg-cyan-50 px-3 py-1 text-[10px] font-bold text-cyan-800">{value.length} مورد</span></div>
    <div className="space-y-3">{value.map((item,index)=><article key={index} className="rounded-xl border border-slate-200 bg-white p-3">
      <div className="mb-3 flex items-center justify-between"><span className="text-[10px] font-extrabold text-cyan-800">مورد {String(index+1).padStart(2,"0")}</span><button type="button" onClick={()=>onChange(value.filter((_,i)=>i!==index))} className="rounded-lg border border-rose-200 px-3 py-1.5 text-[10px] font-bold text-rose-600">حذف</button></div>
      <div className="grid gap-3 sm:grid-cols-2">{fields.map(f=><TextField key={f.key} label={f.label} multiline={!!f.multiline} dir={f.key==="tag"?"ltr":undefined} value={item[f.key]||""} onChange={v=>patch(index,f.key,v)}/>)}</div>
    </article>)}</div>
    <button type="button" onClick={()=>onChange([...value,blank()])} className="mt-3 w-full rounded-xl border border-dashed border-cyan-300 bg-cyan-50 px-4 py-3 text-xs font-extrabold text-cyan-800">＋ افزودن {label}</button>
  </section>;
}
const str=(v:unknown)=>typeof v==="string"?v:"";
const list=(v:unknown)=>Array.isArray(v)?v.filter((x):x is string=>typeof x==="string"):[];
const records=(v:unknown)=>Array.isArray(v)?v.filter((x):x is CardItem=>!!x&&typeof x==="object").map(x=>x as CardItem):[];

export default function ServiceDetailEditor({value,onChange,serviceSlug}:Props) {
  const [locale,setLocale]=useState<Locale>("fa");
  const current=value[locale];
  const patch=(key:keyof ServiceDetail,v:unknown)=>onChange({...value,[locale]:{...current,[key]:v}});
  const web=(key:string,v:unknown)=>onChange({...value,[locale]:{...current,webDesign:{...(current.webDesign||{intro:"",types:[],stages:[],outputs:[]}),[key]:v}}});
  const webDesign=current.webDesign||{intro:"",types:[],stages:[],outputs:[]};
  const isNetwork = serviceSlug === "network-infrastructure";
  const hasWebDesignSection = serviceSlug === "software-web-development" || isNetwork;
  const webSectionTitle = isNetwork ? "محتوای تخصصی معماری و طراحی شبکه" : "محتوای اختصاصی طراحی وب";
  const webSectionDescription = isNetwork ? "این محتوا در بخش اتصال‌پذیری دیجیتال، حوزه‌های راهکار، روش طراحی و اقلام قابل تحویل صفحه شبکه نمایش داده می‌شود." : "این محتوا در بخش طراحی وب، انواع راهکارها، روش اجرا و خروجی‌های پروژه در صفحه توسعه نرم‌افزار و وب نمایش داده می‌شود.";
  return <div dir={locale==="en"?"ltr":"rtl"} className="space-y-3">
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4AF37]/20 bg-[#0b1827] p-3"><div><p dir="ltr" className="text-[9px] font-bold tracking-[.18em] text-[#E8CD79]">SERVICE DETAIL CONTENT</p><p className="mt-1 text-[11px] text-slate-400">محتوای تخصصی این صفحه را به‌صورت مستقل برای هر زبان مدیریت کنید.</p></div><div className="flex rounded-xl border border-white/10 bg-black/20 p-1"><button type="button" onClick={()=>setLocale("fa")} className={locale==="fa"?"rounded-lg bg-[#D4AF37]/20 px-4 py-2 text-xs font-bold text-[#E8CD79]":"rounded-lg px-4 py-2 text-xs text-slate-400"}>فارسی</button><button type="button" onClick={()=>setLocale("en")} className={locale==="en"?"rounded-lg bg-[#D4AF37]/20 px-4 py-2 text-xs font-bold text-[#E8CD79]":"rounded-lg px-4 py-2 text-xs text-slate-400"}>English</button></div></div>
    <div className="rounded-2xl border border-cyan-200 bg-cyan-50 p-4 text-xs leading-7 text-cyan-950">
      این ویرایشگر محتوای اصلی صفحه خدمات را کنترل می‌کند. زبان انتخاب‌شده را از دکمه‌های بالا تغییر دهید؛ محتوای فارسی و انگلیسی مستقل ذخیره می‌شوند.
    </div>
    <Accordion number="01" title="معرفی و بخش آغازین" description="عنوان، پیام اصلی و مزیت‌های کلیدی که در ابتدای صفحه خدمات نمایش داده می‌شوند.">

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="عنوان انگلیسی / شناسه بصری" dir="ltr" value={str(current.eyebrow)} onChange={v=>patch("eyebrow",v)}/>
        <TextField label="عنوان اصلی صفحه" value={str(current.heroTitle)} onChange={v=>patch("heroTitle",v)}/>
        <div className="sm:col-span-2"><TextField label="توضیح و پیام اصلی" multiline value={str(current.heroLead)} onChange={v=>patch("heroLead",v)}/></div>
      </div>
      <TextList label="سه مزیت کوتاه زیر معرفی (هر مورد یک خط)" value={list(current.proof)} onChange={v=>patch("proof",v)}/>
    </Accordion>
    <Accordion number="02" title="مسئله، چالش و راهکار رادمان" description="شرح مسئله مخاطب و رویکرد راه‌حل پیشنهادی رادمان.">

      <TextField label="عنوان بخش چالش" value={str(current.challengeTitle)} onChange={v=>patch("challengeTitle",v)}/>
      <TextField label="شرح چالش مخاطب" multiline value={str(current.challenge)} onChange={v=>patch("challenge",v)}/>
      <TextField label="عنوان راهکار رادمان" value={str(current.solutionTitle)} onChange={v=>patch("solutionTitle",v)}/>
      <TextField label="شرح راهکار" multiline value={str(current.solution)} onChange={v=>patch("solution",v)}/>
    </Accordion>
    <Accordion number="03" title="ملاحظات کلیدی در طراحی و اجرای راهکار"><ObjectList label="ملاحظات کلیدی در طراحی و اجرای راهکار" value={records(current.principles)} fields={[{key:"title",label:"عنوان ملاحظه"},{key:"body",label:"توضیحات",multiline:true}]} onChange={v=>patch("principles",v)}/></Accordion>
    <Accordion number="04" title="قابلیت‌ها و خدمات تخصصی"><ObjectList label="قابلیت‌ها و خدمات تخصصی" value={records(current.capabilities)} fields={[{key:"title",label:"عنوان قابلیت"},{key:"tag",label:"برچسب انگلیسی",},{key:"body",label:"توضیحات",multiline:true}]} onChange={v=>patch("capabilities",v)}/></Accordion>
    <Accordion number="05" title="مراحل اجرا و تحویل"><ObjectList label="مراحل اجرا و تحویل" value={records(current.process)} fields={[{key:"title",label:"عنوان مرحله"},{key:"body",label:"شرح مرحله",multiline:true}]} onChange={v=>patch("process",v)}/></Accordion>
    <Accordion number="06" title="خروجی‌ها و اقلام قابل تحویل"><TextList label="خروجی‌ها و اقلام قابل تحویل (هر مورد یک خط)" value={list(current.deliverables)} onChange={v=>patch("deliverables",v)}/></Accordion>
    <Accordion number="07" title="مخاطبان و صنایع هدف"><TextList label="مخاطبان و صنایع هدف (هر مورد یک خط)" value={list(current.sectors)} onChange={v=>patch("sectors",v)}/></Accordion>
    <Accordion number="08" title="پرسش‌های متداول"><ObjectList label="پرسش‌های متداول" value={records(current.faqs)} fields={[{key:"q",label:"پرسش"},{key:"a",label:"پاسخ",multiline:true}]} onChange={v=>patch("faqs",v)}/></Accordion>
    <Accordion number="09" title="پنل گرافیکی و نمای سیستمی" description="متن‌ها و گره‌هایی که داخل پنل تصویری کنار بخش معرفی نمایش داده می‌شوند.">

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="عنوان پنل" value={str(current.visualTitle)} onChange={v=>patch("visualTitle",v)}/>
        <TextField label="زیرعنوان پنل" value={str(current.visualSubtitle)} onChange={v=>patch("visualSubtitle",v)}/>
        <TextField label="شاخص پایانی" dir="ltr" value={str(current.visualMetric)} onChange={v=>patch("visualMetric",v)}/>
      </div>
      <TextList label="لایه‌ها یا گره‌های نمای سیستمی (هر مورد یک خط)" value={list(current.visualNodes)} onChange={v=>patch("visualNodes",v)}/>
    </Accordion>
    {hasWebDesignSection && <Accordion number="10" title={webSectionTitle} description={webSectionDescription}>

      <TextField label={isNetwork ? "معرفی معماری و زیرساخت شبکه" : "مقدمه طراحی وب و حضور دیجیتال"} multiline value={str(webDesign.intro)} onChange={v=>web("intro",v)}/>
      <ObjectList label={isNetwork ? "حوزه‌های راهکار شبکه و زیرساخت" : "انواع خدمات طراحی وب"} value={records(webDesign.types)} fields={[{key:"title",label:"عنوان"},{key:"body",label:"توضیحات",multiline:true}]} onChange={v=>web("types",v)}/>
      <ObjectList label={isNetwork ? "مراحل طراحی و پیاده‌سازی شبکه" : "مراحل طراحی و توسعه وب"} value={records(webDesign.stages)} fields={[{key:"title",label:"عنوان مرحله"},{key:"body",label:"شرح مرحله",multiline:true}]} onChange={v=>web("stages",v)}/>
      <TextList label={isNetwork ? "مستندات و اقلام قابل تحویل زیرساخت" : "خروجی‌های پروژه طراحی وب"} value={list(webDesign.outputs)} onChange={v=>web("outputs",v)}/>
    </Accordion>}
  </div>;
}
