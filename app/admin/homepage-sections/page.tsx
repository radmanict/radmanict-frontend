"use client";

import { useEffect, useState } from "react";
import { getSiteContent, updateSiteContent, type SiteContent } from "@/lib/admin-api";

type Sections = NonNullable<SiteContent["homepage_sections"]>;
const defaults: Sections = {
  about: { title_fa:"فناوری با هدف،", highlight_fa:"اثری ماندگار.", description_fa:"", title_en:"Technology with", highlight_en:"purpose. Impact that lasts.", description_en:"" },
  process: { title_fa:"از ایده تا نتیجه؛", highlight_fa:"با مسیری روشن و مهندسی‌شده.", description_fa:"", title_en:"A clear path.", highlight_en:"A meaningful outcome.", description_en:"" },
  contact: { title_fa:"برای ساختن گام بعدی", highlight_fa:"آماده‌اید؟", description_fa:"", title_en:"Ready to turn your next", highlight_en:"big idea into real impact?", description_en:"", button_fa:"ارتباط با رادمان", button_en:"Start a conversation", email:"info@radmanict.ir" }
};
const sectionMeta = [
  { key:"about", title:"ABOUT RADMAN", subtitle:"معرفی شرکت و پیام اصلی بخش درباره رادمان" },
  { key:"process", title:"HOW WE WORK", subtitle:"عنوان و توضیح فرآیند همکاری و مراحل کار" },
  { key:"contact", title:"LET’S BUILD WHAT’S NEXT", subtitle:"پیام پایانی، متن دکمه و راه ارتباطی" }
] as const;
type SectionKey = keyof Sections;
type FieldKey = keyof Sections["about"] | keyof Sections["contact"];
const fields: {key:FieldKey; label:string; english?:boolean; multiline?:boolean}[] = [
  {key:"title_fa",label:"عنوان فارسی"},
  {key:"highlight_fa",label:"عبارت برجسته فارسی"},
  {key:"description_fa",label:"توضیحات فارسی",multiline:true},
  {key:"title_en",label:"English title",english:true},
  {key:"highlight_en",label:"English highlighted text",english:true},
  {key:"description_en",label:"English description",english:true,multiline:true}
];
export default function HomepageSectionsAdminPage(){
  const [sections,setSections]=useState<Sections>(defaults);
  const [loading,setLoading]=useState(true),[saving,setSaving]=useState(false);
  const [error,setError]=useState(""),[success,setSuccess]=useState("");
  useEffect(()=>{let active=true;getSiteContent().then(r=>{if(active)setSections({...defaults,...(r.data.homepage_sections||{}),about:{...defaults.about,...r.data.homepage_sections?.about},process:{...defaults.process,...r.data.homepage_sections?.process},contact:{...defaults.contact,...r.data.homepage_sections?.contact}})}).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[]);
  function change<K extends SectionKey>(section:K,key:keyof Sections[K],value:string){setSections(current=>({...current,[section]:{...current[section],[key]:value}}))}
  async function save(){setSaving(true);setError("");setSuccess("");try{const current=await getSiteContent();const result=await updateSiteContent({...current.data,homepage_sections:sections});setSections({...defaults,...result.data.homepage_sections,about:{...defaults.about,...result.data.homepage_sections?.about},process:{...defaults.process,...result.data.homepage_sections?.process},contact:{...defaults.contact,...result.data.homepage_sections?.contact}});setSuccess(result.message||"تغییرات سه بخش صفحه اصلی ذخیره شد.")}catch(e){setError(e instanceof Error?e.message:"ذخیره تغییرات انجام نشد.")}finally{setSaving(false)}}
  if(loading)return <div className="rounded-2xl border border-white/10 bg-[#101D2D] p-10 text-center text-sm text-slate-400">در حال دریافت محتوای صفحه اصلی…</div>;
  return <div dir="rtl" className="space-y-6">
    <section className="rounded-[24px] border border-[#D4AF37]/20 bg-gradient-to-l from-[#172B43] to-[#101D2D] p-6 sm:p-8"><p className="text-[9px] font-bold tracking-[.25em] text-[#D4AF37]" dir="ltr">HOMEPAGE SIGNATURE SECTIONS</p><h2 className="mt-3 text-xl font-black text-white">مدیریت سه بخش شاخص صفحه اصلی</h2><p className="mt-2 max-w-3xl text-xs leading-7 text-slate-400">متن فارسی و انگلیسی هر سه بخش را از این قسمت ویرایش کنید. تغییرات پس از ذخیره در صفحه اصلی قابل مشاهده خواهند بود.</p></section>
    {sectionMeta.map(meta=><section key={meta.key} className="overflow-hidden rounded-2xl border border-white/10 bg-[#101D2D]">
      <div className="border-b border-white/10 bg-white/[.025] px-5 py-4"><p className="text-[9px] font-bold tracking-[.2em] text-[#D4AF37]" dir="ltr">{meta.title}</p><h3 className="mt-1 text-sm font-bold text-white">{meta.subtitle}</h3></div>
      <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">{fields.map(field=><label key={field.key} className={field.multiline?"sm:col-span-2":""}><span className="text-[11px] font-semibold text-slate-300">{field.label}</span>{field.multiline?<textarea value={String(sections[meta.key][field.key as keyof typeof sections[typeof meta.key]]??"")} onChange={e=>change(meta.key,field.key as keyof Sections[typeof meta.key],e.target.value)} rows={4} className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B1725] px-4 py-3 text-sm leading-7 text-slate-100 outline-none focus:border-cyan-400/50"/>:<input dir={field.english?"ltr":"rtl"} value={String(sections[meta.key][field.key as keyof typeof sections[typeof meta.key]]??"")} onChange={e=>change(meta.key,field.key as keyof Sections[typeof meta.key],e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B1725] px-4 py-3 text-sm text-slate-100 outline-none focus:border-cyan-400/50"/>}</label>)}
      {meta.key==="contact"&&<><label><span className="text-[11px] font-semibold text-slate-300">متن دکمه فارسی</span><input value={sections.contact.button_fa} onChange={e=>change("contact","button_fa",e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B1725] px-4 py-3 text-sm text-white"/></label><label><span className="text-[11px] font-semibold text-slate-300">Button label</span><input dir="ltr" value={sections.contact.button_en} onChange={e=>change("contact","button_en",e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B1725] px-4 py-3 text-sm text-white"/></label><label><span className="text-[11px] font-semibold text-slate-300">ایمیل ارتباطی</span><input dir="ltr" value={sections.contact.email} onChange={e=>change("contact","email",e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B1725] px-4 py-3 text-sm text-white"/></label></>}
      </div>
    </section>)}
    {error&&<p className="rounded-xl border border-rose-400/20 bg-rose-400/5 p-3 text-xs text-rose-300">{error}</p>}{success&&<p className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-3 text-xs text-emerald-300">{success}</p>}
    <div className="flex items-center justify-between rounded-2xl border border-[#D4AF37]/15 bg-[#D4AF37]/[.04] p-4"><span className="text-[10px] text-slate-400">ذخیره در پایگاه داده سایت</span><button onClick={save} disabled={saving} className="rounded-xl bg-[#D4AF37] px-6 py-3 text-xs font-black text-[#101820] disabled:opacity-60">{saving?"در حال ذخیره…":"ذخیره هر سه بخش"}</button></div>
  </div>;
}
