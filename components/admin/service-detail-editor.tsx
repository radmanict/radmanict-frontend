"use client";

import ItemChipEditor from "@/components/admin/item-chip-editor";
import type { ServiceDetail } from "@/lib/service-page-content";

type Props = { value: Partial<ServiceDetail>; onChange: (value: Partial<ServiceDetail>) => void; serviceSlug: string };
type CardItem = Record<string, string>;

function TextField({label,value,onChange,multiline=false,dir="rtl"}:{label:string;value:string;onChange:(value:string)=>void;multiline?:boolean;dir?:"rtl"|"ltr"}) {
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
      <div className="grid gap-3 sm:grid-cols-2">{fields.map(f=><TextField key={f.key} label={f.label} multiline={!!f.multiline} dir={f.key==="tag"?"ltr":"rtl"} value={item[f.key]||""} onChange={v=>patch(index,f.key,v)}/>)}</div>
    </article>)}</div>
    <button type="button" onClick={()=>onChange([...value,blank()])} className="mt-3 w-full rounded-xl border border-dashed border-cyan-300 bg-cyan-50 px-4 py-3 text-xs font-extrabold text-cyan-800">＋ افزودن {label}</button>
  </section>;
}
const str=(v:unknown)=>typeof v==="string"?v:"";
const list=(v:unknown)=>Array.isArray(v)?v.filter((x):x is string=>typeof x==="string"):[];
const records=(v:unknown)=>Array.isArray(v)?v.filter((x):x is CardItem=>!!x&&typeof x==="object").map(x=>x as CardItem):[];

export default function ServiceDetailEditor({value,onChange,serviceSlug}:Props) {
  const patch=(key:keyof ServiceDetail,v:unknown)=>onChange({...value,[key]:v} as Partial<ServiceDetail>);
  const web=(key:string,v:unknown)=>onChange({...value,webDesign:{...(value.webDesign||{intro:"",types:[],stages:[],outputs:[]}),[key]:v} as NonNullable<ServiceDetail["webDesign"]>});
  const webDesign=value.webDesign||{intro:"",types:[],stages:[],outputs:[]};
  const isNetwork = serviceSlug === "network-infrastructure";
  const hasWebDesignSection = serviceSlug === "software-web-development" || isNetwork;
  const webSectionTitle = isNetwork ? "محتوای تخصصی معماری و طراحی شبکه" : "محتوای اختصاصی طراحی وب";
  const webSectionDescription = isNetwork ? "این محتوا در بخش اتصال‌پذیری دیجیتال، حوزه‌های راهکار، روش طراحی و اقلام قابل تحویل صفحه شبکه نمایش داده می‌شود." : "این محتوا در بخش طراحی وب، انواع راهکارها، روش اجرا و خروجی‌های پروژه در صفحه توسعه نرم‌افزار و وب نمایش داده می‌شود.";
  return <div dir="rtl" className="space-y-6">
    <div className="rounded-2xl border border-cyan-200 bg-cyan-50 p-4 text-xs leading-7 text-cyan-950">
      این ویرایشگر محتوای اصلی صفحه خدمات را کنترل می‌کند. عنوان و توضیح معرفی، چالش و راهکار، کارت‌های تخصصی، مراحل اجرا، خروجی‌ها، مخاطبان، پرسش‌های متداول و پنل گرافیکی را از همین‌جا تغییر دهید. ترتیب آیتم‌ها در فهرست‌ها، ترتیب نمایش در سایت است.
    </div>
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
      <div><h3 className="text-sm font-black text-slate-900">۱. معرفی و بخش آغازین</h3><p className="mt-1 text-[10px] text-slate-500">محتوای اصلی اولین نمای صفحه خدمات</p></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="عنوان انگلیسی / شناسه بصری" dir="ltr" value={str(value.eyebrow)} onChange={v=>patch("eyebrow",v)}/>
        <TextField label="عنوان اصلی صفحه" value={str(value.heroTitle)} onChange={v=>patch("heroTitle",v)}/>
        <div className="sm:col-span-2"><TextField label="توضیح و پیام اصلی" multiline value={str(value.heroLead)} onChange={v=>patch("heroLead",v)}/></div>
      </div>
      <TextList label="سه مزیت کوتاه زیر معرفی (هر مورد یک خط)" value={list(value.proof)} onChange={v=>patch("proof",v)}/>
    </section>
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
      <div><h3 className="text-sm font-black text-slate-900">۲. مسئله، چالش و راهکار رادمان</h3><p className="mt-1 text-[10px] text-slate-500">متن تحلیلی که مسئله مخاطب و رویکرد راه‌حل را توضیح می‌دهد.</p></div>
      <TextField label="عنوان بخش چالش" value={str(value.challengeTitle)} onChange={v=>patch("challengeTitle",v)}/>
      <TextField label="شرح چالش مخاطب" multiline value={str(value.challenge)} onChange={v=>patch("challenge",v)}/>
      <TextField label="عنوان راهکار رادمان" value={str(value.solutionTitle)} onChange={v=>patch("solutionTitle",v)}/>
      <TextField label="شرح راهکار" multiline value={str(value.solution)} onChange={v=>patch("solution",v)}/>
    </section>
    <ObjectList label="ملاحظات کلیدی در طراحی و اجرای راهکار" value={records(value.principles)} fields={[{key:"title",label:"عنوان ملاحظه"},{key:"body",label:"توضیحات",multiline:true}]} onChange={v=>patch("principles",v)}/>
    <ObjectList label="قابلیت‌ها و خدمات تخصصی" value={records(value.capabilities)} fields={[{key:"title",label:"عنوان قابلیت"},{key:"tag",label:"برچسب انگلیسی",},{key:"body",label:"توضیحات",multiline:true}]} onChange={v=>patch("capabilities",v)}/>
    <ObjectList label="مراحل اجرا و تحویل" value={records(value.process)} fields={[{key:"title",label:"عنوان مرحله"},{key:"body",label:"شرح مرحله",multiline:true}]} onChange={v=>patch("process",v)}/>
    <TextList label="خروجی‌ها و اقلام قابل تحویل (هر مورد یک خط)" value={list(value.deliverables)} onChange={v=>patch("deliverables",v)}/>
    <TextList label="مخاطبان و صنایع هدف (هر مورد یک خط)" value={list(value.sectors)} onChange={v=>patch("sectors",v)}/>
    <ObjectList label="پرسش‌های متداول" value={records(value.faqs)} fields={[{key:"q",label:"پرسش"},{key:"a",label:"پاسخ",multiline:true}]} onChange={v=>patch("faqs",v)}/>
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
      <div><h3 className="text-sm font-black text-slate-900">۸. پنل گرافیکی و نمای سیستمی</h3><p className="mt-1 text-[10px] text-slate-500">متن‌هایی که داخل پنل تصویری کنار بخش معرفی نمایش داده می‌شوند.</p></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="عنوان پنل" value={str(value.visualTitle)} onChange={v=>patch("visualTitle",v)}/>
        <TextField label="زیرعنوان پنل" value={str(value.visualSubtitle)} onChange={v=>patch("visualSubtitle",v)}/>
        <TextField label="شاخص پایانی" dir="ltr" value={str(value.visualMetric)} onChange={v=>patch("visualMetric",v)}/>
      </div>
      <TextList label="لایه‌ها یا گره‌های نمای سیستمی (هر مورد یک خط)" value={list(value.visualNodes)} onChange={v=>patch("visualNodes",v)}/>
    </section>
    {hasWebDesignSection && <section className="space-y-4 rounded-2xl border border-cyan-200 bg-gradient-to-br from-white to-cyan-50/50 p-5">
      <div><h3 className="text-sm font-black text-slate-900">۹. {webSectionTitle}</h3><p className="mt-1 text-[10px] leading-6 text-slate-500">{webSectionDescription}</p></div>
      <TextField label={isNetwork ? "معرفی معماری و زیرساخت شبکه" : "مقدمه طراحی وب و حضور دیجیتال"} multiline value={str(webDesign.intro)} onChange={v=>web("intro",v)}/>
      <ObjectList label={isNetwork ? "حوزه‌های راهکار شبکه و زیرساخت" : "انواع خدمات طراحی وب"} value={records(webDesign.types)} fields={[{key:"title",label:"عنوان"},{key:"body",label:"توضیحات",multiline:true}]} onChange={v=>web("types",v)}/>
      <ObjectList label={isNetwork ? "مراحل طراحی و پیاده‌سازی شبکه" : "مراحل طراحی و توسعه وب"} value={records(webDesign.stages)} fields={[{key:"title",label:"عنوان مرحله"},{key:"body",label:"شرح مرحله",multiline:true}]} onChange={v=>web("stages",v)}/>
      <TextList label={isNetwork ? "مستندات و اقلام قابل تحویل زیرساخت" : "خروجی‌های پروژه طراحی وب"} value={list(webDesign.outputs)} onChange={v=>web("outputs",v)}/>
    </section>}
  </div>;
}
