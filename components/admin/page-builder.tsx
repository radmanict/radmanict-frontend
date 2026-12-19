"use client";

import { useState } from "react";
import RichTextEditor from "@/components/admin/rich-text-editor";
import ItemChipEditor from "@/components/admin/item-chip-editor";

export type PageSection = {
  id: string;
  type: "text" | "list" | "features" | "process" | "faq" | "stats" | "image" | "gallery" | "quote" | "cta";
  eyebrow?: string;
  title: string;
  body?: string;
  items?: string[];
  faq_items?: { question: string; answer: string }[];
  image?: string;
  value?: string;
  label?: string;
  button_label?: string;
  button_href?: string;
};

const types: {value: PageSection["type"]; label: string; hint: string}[] = [
  {value:"text",label:"متن و توضیحات",hint:"بخش متنی با تیتر و پاراگراف"},
  {value:"list",label:"فهرست ساده",hint:"موارد کوتاه و نکات کلیدی"},
  {value:"features",label:"شبکه ویژگی‌ها",hint:"مزیت‌ها و قابلیت‌های یک خدمت"},
  {value:"process",label:"مراحل اجرا",hint:"گام‌های انجام و تحویل کار"},
  {value:"faq",label:"پرسش‌های متداول",hint:"فهرست پرسش‌های پرتکرار"},
  {value:"stats",label:"آمار شاخص",hint:"یک عدد برجسته و عنوان"},
  {value:"image",label:"تصویر شاخص",hint:"تصویر با توضیح و متن جایگزین"},
  {value:"gallery",label:"گالری تصاویر",hint:"چند تصویر در یک بخش"},
  {value:"quote",label:"نقل‌قول برجسته",hint:"جمله یا پیام کلیدی"},
  {value:"cta",label:"دعوت به اقدام",hint:"دکمه ارتباط یا درخواست مشاوره"},
];

const input = "mt-2 w-full rounded-xl border border-white/10 bg-[#0B1726] px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-[#D4AF37]/60";
const uid = () => "section-" + Math.random().toString(36).slice(2, 10);

export default function PageBuilder({ value, onChange }: { value: PageSection[]; onChange: (value: PageSection[]) => void }) {
  const [preview, setPreview] = useState(true);
  function patch(index: number, patch: Partial<PageSection>) {
    onChange(value.map((section, i) => i === index ? {...section, ...patch} : section));
  }
  function add(type: PageSection["type"]) {
    onChange([...value, {id:uid(),type,title:types.find(x=>x.value===type)?.label || "بخش جدید",body:"",items:[],faq_items:type==="faq"?[{question:"",answer:""}]:[]}]);
  }
  function patchFaq(sectionIndex:number,itemIndex:number,key:"question"|"answer",nextValue:string) { const rows=[...(value[sectionIndex].faq_items||[])]; rows[itemIndex]={...(rows[itemIndex]||{question:"",answer:""}),[key]:nextValue}; patch(sectionIndex,{faq_items:rows}); }
  function addFaq(sectionIndex:number) { patch(sectionIndex,{faq_items:[...(value[sectionIndex].faq_items||[]),{question:"",answer:""}]}); }
  function removeFaq(sectionIndex:number,itemIndex:number) { patch(sectionIndex,{faq_items:(value[sectionIndex].faq_items||[]).filter((_,i)=>i!==itemIndex)}); }
  function move(index: number, direction: -1 | 1) {
    const next = [...value]; const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]]; onChange(next);
  }
  return <section className="space-y-4 rounded-2xl border border-[#D4AF37]/15 bg-[#0c1928] p-4 sm:p-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><p dir="ltr" className="text-[9px] tracking-[.2em] text-[#D4AF37]">RADMAN PAGE BUILDER</p><h3 className="mt-1 text-sm font-bold text-white">طراحی محتوای صفحه اختصاصی</h3><p className="mt-1 text-[10px] text-slate-500">بخش‌ها را اضافه و مرتب کنید؛ پیش‌نمایش هم‌زمان در کنار ویرایشگر نمایش داده می‌شود.</p></div>
      <button type="button" onClick={()=>setPreview(v=>!v)} className="rounded-xl border border-white/10 px-3 py-2 text-[10px] text-slate-300 transition hover:border-[#D4AF37]/40">{preview?"مخفی‌کردن پیش‌نمایش":"نمایش پیش‌نمایش"}</button>
    </div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {types.map(t=><button type="button" key={t.value} onClick={()=>add(t.value)} className="group rounded-xl border border-white/[.08] bg-white/[.025] p-3 text-right transition-all duration-300 hover:border-[#D4AF37]/35 hover:bg-[#D4AF37]/[.06]"><span className="block text-xs font-bold text-slate-200 group-hover:text-[#E6C96D]">＋ {t.label}</span><span className="mt-1 block text-[9px] text-slate-500">{t.hint}</span></button>)}
    </div>
    <div className={preview?"grid gap-4 xl:grid-cols-[1fr_.85fr]":"block"}>
      <div className="space-y-3">
        {value.length===0 && <div className="rounded-xl border border-dashed border-white/15 py-8 text-center text-xs text-slate-500">هنوز بخشی اضافه نشده است؛ از گزینه‌های بالا شروع کنید.</div>}
        {value.map((section,index)=><article key={section.id} className="rounded-xl border border-white/[.08] bg-[#101f30] p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-2"><div className="flex items-center gap-2"><span className="text-[10px] text-[#D4AF37]">{String(index+1).padStart(2,"0")}</span><span className="text-xs font-bold text-white">{types.find(t=>t.value===section.type)?.label}</span></div><div className="flex gap-1"><button type="button" title="انتقال به بالا" onClick={()=>move(index,-1)} disabled={index===0} className="h-7 w-7 rounded-lg text-slate-400 hover:bg-white/10 disabled:opacity-25">↑</button><button type="button" title="انتقال به پایین" onClick={()=>move(index,1)} disabled={index===value.length-1} className="h-7 w-7 rounded-lg text-slate-400 hover:bg-white/10 disabled:opacity-25">↓</button><button type="button" title="حذف بخش" onClick={()=>onChange(value.filter((_,i)=>i!==index))} className="h-7 w-7 rounded-lg text-rose-300 hover:bg-rose-400/10">×</button></div></div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-[10px] text-slate-400">برچسب بالای تیتر<input value={section.eyebrow||""} onChange={e=>patch(index,{eyebrow:e.target.value})} className={input}/></label>
            <label className="text-[10px] text-slate-400">عنوان بخش<input value={section.title||""} onChange={e=>patch(index,{title:e.target.value})} className={input}/></label>
          </div>
          {section.type==="stats" && <div className="grid grid-cols-2 gap-3"><label className="text-[10px] text-slate-400">عدد یا مقدار<input value={section.value||""} onChange={e=>patch(index,{value:e.target.value})} className={input}/></label><label className="text-[10px] text-slate-400">عنوان شاخص<input value={section.label||""} onChange={e=>patch(index,{label:e.target.value})} className={input}/></label></div>}
          {section.type==="gallery" && <ItemChipEditor label="آدرس تصاویر گالری" dir="ltr" placeholder="آدرس کامل تصویر را وارد کنید" value={section.items||[]} onChange={items=>patch(index,{items})}/>}
          {section.type==="faq" && <div className="space-y-3 rounded-xl border border-white/10 bg-[#0b1827] p-3"><div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-200">پرسش و پاسخ‌ها</span><button type="button" onClick={()=>addFaq(index)} className="rounded-lg bg-cyan-200/10 px-3 py-2 text-[10px] font-bold text-cyan-200">＋ افزودن پرسش</button></div>{(section.faq_items||[]).map((item,j)=><div key={j} className="grid gap-2 rounded-lg border border-white/10 p-3"><div className="flex items-center justify-between"><span className="text-[10px] text-cyan-200">پرسش {j+1}</span><button type="button" onClick={()=>removeFaq(index,j)} className="text-sm text-rose-300">× حذف</button></div><input value={item.question} onChange={e=>patchFaq(index,j,"question",e.target.value)} placeholder="متن پرسش" className={input}/><textarea rows={3} value={item.answer} onChange={e=>patchFaq(index,j,"answer",e.target.value)} placeholder="پاسخ کامل" className={input}/></div>)}</div>}
          {section.type==="image" && <label className="block text-[10px] text-slate-400">آدرس تصویر (URL)<input dir="ltr" value={section.image||""} onChange={e=>patch(index,{image:e.target.value})} className={input} placeholder="https://..."/></label>}
          {["text","quote","image","cta"].includes(section.type) && <div className="block text-[10px] text-slate-300"><span className="mb-2 block font-semibold">متن و توضیحات</span><RichTextEditor value={section.body||""} onChange={body=>patch(index,{body})} minHeight={190} placeholder="متن این بخش را بنویسید…"/></div>}
          {["list","features","process","faq"].includes(section.type) && <ItemChipEditor label={section.type==="features"?"ویژگی‌ها و مزیت‌ها":section.type==="process"?"مراحل اجرا":section.type==="faq"?"پرسش‌ها":"موارد فهرست"} value={section.items||[]} onChange={items=>patch(index,{items})}/>}
          {section.type==="cta" && <div className="grid grid-cols-2 gap-3"><label className="text-[10px] text-slate-400">متن دکمه<input value={section.button_label||""} onChange={e=>patch(index,{button_label:e.target.value})} className={input}/></label><label className="text-[10px] text-slate-400">لینک دکمه<input dir="ltr" value={section.button_href||""} onChange={e=>patch(index,{button_href:e.target.value})} className={input}/></label></div>}
        </article>)}
      </div>
      {preview && <aside className="rounded-2xl border border-cyan-300/10 bg-[#071321] p-4"><div className="mb-4 flex items-center justify-between"><span dir="ltr" className="text-[9px] tracking-[.2em] text-cyan-300">LIVE CONTENT PREVIEW</span><span className="rounded-full bg-cyan-300/10 px-2 py-1 text-[9px] text-cyan-200">نمایش تقریبی</span></div><div className="space-y-3">{value.map((s,i)=><div key={s.id} className="rounded-xl border border-white/[.07] bg-white/[.025] p-4">{s.eyebrow&&<p className="text-[9px] text-[#D4AF37]">{s.eyebrow}</p>}<h4 className="mt-1 text-sm font-bold leading-7 text-white">{s.title||"عنوان بخش"}</h4>{s.type==="stats"?<><b className="mt-3 block text-3xl text-cyan-200">{s.value||"—"}</b><p className="text-[10px] text-slate-400">{s.label}</p></>:null}{s.type==="faq"&&s.faq_items?.length?<div className="mt-3 space-y-2">{s.faq_items.map((item,j)=><div key={j} className="rounded-lg border border-white/10 p-3"><p className="text-[10px] font-bold text-white">{item.question||"پرسش جدید"}</p><p className="mt-1 text-[9px] leading-6 text-slate-400">{item.answer||"پاسخ پرسش"}</p></div>)}</div>:null}{s.type==="gallery"&&<div className="mt-3 grid grid-cols-3 gap-2">{(s.items||[]).map((_,j)=><div key={j} className="h-14 rounded-lg bg-white/10"/>)}</div>}{s.type==="image"&&s.image?<div className="mt-3 grid h-24 place-items-center rounded-lg bg-white/5 text-[10px] text-slate-500">تصویر شاخص در صفحه عمومی</div>:null}{s.body&&<p className="mt-2 text-[10px] leading-7 text-slate-300">{s.body.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()}</p>}{s.items?.length?<ul className="mt-2 space-y-2">{s.items.map((x,j)=><li key={j} className="text-[10px] leading-6 text-slate-300">• {x}</li>)}</ul>:null}{s.type==="cta"&&<span className="mt-3 inline-block rounded-full bg-[#D4AF37] px-3 py-2 text-[9px] font-bold text-slate-950">{s.button_label||"دکمه"}</span>}</div>)}</div>{value.length===0&&<p className="py-12 text-center text-xs text-slate-600">پیش‌نمایش بخش‌های صفحه اینجا نمایش داده می‌شود.</p>}</aside>}
    </div>
  </section>;
}
