"use client";

import { useState } from "react";

export default function ItemChipEditor({label,value,onChange,placeholder="مورد جدید را بنویسید و Enter بزنید",dir="rtl"}:{label:string;value:string[];onChange:(value:string[])=>void;placeholder?:string;dir?:"rtl"|"ltr"}) {
 const [draft,setDraft]=useState("");
 function add(){const item=draft.trim();if(!item)return;if(!value.includes(item))onChange([...value,item]);setDraft("");}
 return <section className="rounded-2xl border border-white/10 bg-[#0b1827] p-4">
  <div className="mb-3 flex items-center justify-between gap-3"><h4 className="text-xs font-bold text-slate-200">{label}</h4><span className="rounded-full bg-cyan-300/10 px-3 py-1 text-[10px] font-bold text-cyan-200">{value.length} مورد</span></div>
  <div className="flex min-h-8 flex-wrap gap-2">{value.map((item,index)=><span key={index} className="inline-flex max-w-full items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/[.07] py-1.5 pr-3 pl-1.5 text-[11px] leading-6 text-slate-200"><span className="break-words">{item}</span><button type="button" aria-label={`حذف ${item}`} title="حذف مورد" onClick={()=>onChange(value.filter((_,i)=>i!==index))} className="!m-0 !box-border inline-flex !h-6 !w-6 !min-h-6 !min-w-6 shrink-0 !aspect-square !items-center !justify-center !rounded-full !border-0 !p-0 !leading-none bg-rose-400/10 text-sm font-black text-rose-300 transition hover:bg-rose-400/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-300">×</button></span>)}</div>
  <div className="mt-3 flex gap-2"><input dir={dir} value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();add();}}} placeholder={placeholder} className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#091625] px-3.5 py-3 text-xs text-slate-100 outline-none placeholder:text-slate-600 focus:border-cyan-300/50"/><button type="button" onClick={add} disabled={!draft.trim()} className="rounded-xl border border-cyan-200/20 bg-cyan-200/10 px-4 py-2 text-xs font-extrabold text-cyan-200 transition hover:bg-cyan-200/15 disabled:opacity-40">افزودن</button></div>
  <p className="mt-2 text-[10px] text-slate-500">هر مورد جداگانه ثبت می‌شود و با ضربدر کنار آن قابل حذف است.</p>
 </section>;
}
