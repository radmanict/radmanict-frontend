import Link from "next/link";
import type { PageSection } from "@/lib/admin-api";

export default function PublicPageSections({ sections }: { sections?: PageSection[] }) {
  if (!sections?.length) return null;
  return <div className="mx-auto max-w-7xl space-y-5 px-5 pb-20 sm:px-8 lg:pb-28">
    {sections.map((section,index)=><section key={section.id} className="overflow-hidden rounded-[28px] border border-white/[.08] bg-gradient-to-br from-[#13283b] to-[#0d1928] p-7 sm:p-10">
      {section.eyebrow&&<p dir="ltr" className="text-[9px] font-bold tracking-[.28em] text-cyan-300">{section.eyebrow}</p>}
      <div className="mt-2 grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
        <div><span className="text-xs text-[#D4AF37]">{String(index+1).padStart(2,"0")} / RADMAN CONTENT</span><h2 className="mt-4 text-2xl font-black leading-[1.7] text-white sm:text-3xl">{section.title}</h2></div>
        <div>
          {section.type==="faq"&&section.faq_items?.length?<div className="mt-4 space-y-3">{section.faq_items.map((item,i)=><details key={i} className="group rounded-xl border border-white/[.08] bg-white/[.025] p-4"><summary className="cursor-pointer list-none text-sm font-bold text-slate-100">{item.question}<span className="float-left text-cyan-300 transition group-open:rotate-45">＋</span></summary><p className="mt-3 border-t border-white/[.08] pt-3 text-sm leading-8 text-slate-300">{item.answer}</p></details>)}</div>:null}
      {section.type==="stats"&&<div className="mb-4"><strong className="text-5xl font-black text-cyan-200">{section.value}</strong><p className="mt-2 text-sm text-slate-400">{section.label}</p></div>}
          {section.type==="gallery"&&section.items?.length?<div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{section.items.map((src,i)=><img key={i} src={src} alt={section.title+" "+(i+1)} loading="lazy" className="h-48 w-full rounded-2xl object-cover"/> )}</div>:null}
          {section.type==="image"&&section.image&&<img src={section.image} alt={section.title} loading="lazy" className="mb-5 max-h-[440px] w-full rounded-2xl object-cover"/>}
          {section.body&&<p className={"text-sm leading-9 text-slate-300 "+(section.type==="quote"?"border-r-2 border-[#D4AF37] pr-5 text-lg font-semibold text-white":"")}>{section.body}</p>}
          {section.items?.length ? section.type==="process" ? <ol className="mt-4 grid gap-3 sm:grid-cols-2">{section.items.map((item,i)=><li key={i} className="flex items-start gap-3 rounded-xl border border-cyan-200/10 bg-cyan-200/[.035] p-4 text-sm leading-7 text-slate-200"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-cyan-200/10 text-xs font-black text-cyan-200">{String(i+1).padStart(2,"0")}</span>{item}</li>)}</ol> : section.type==="features" ? <ul className="mt-4 grid gap-3 sm:grid-cols-2">{section.items.map((item,i)=><li key={i} className="rounded-xl border border-white/[.07] bg-white/[.025] p-4 text-sm leading-7 text-slate-200"><span className="mb-2 block text-[#D4AF37]">✦</span>{item}</li>)}</ul> : <ul className="mt-4 grid gap-3 sm:grid-cols-2">{section.items.map((item,i)=><li key={i} className="flex items-start gap-3 rounded-xl border border-white/[.07] bg-white/[.025] p-4 text-sm leading-7 text-slate-200"><span className="text-[#D4AF37]">✦</span>{item}</li>)}</ul>:null}
          {section.type==="cta"&&<Link href={section.button_href||"/#contact"} className="mt-5 inline-flex rounded-full bg-[#D4AF37] px-6 py-3 text-xs font-bold text-[#101820] transition-all duration-500 hover:-translate-y-0.5 hover:bg-[#efd477]">{section.button_label||"درخواست مشاوره"} ↗</Link>}
        </div>
      </div>
    </section>)}
  </div>;
}
