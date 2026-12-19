import Link from "next/link";
import type { CmsPageBlock, CmsPageItem } from "@/lib/admin-api";

function safeVideoEmbed(value?: string) {
  if (!value) return "";
  try {
    const url = new URL(value);
    if (url.hostname === "youtu.be") return "https://www.youtube-nocookie.com/embed/" + url.pathname.slice(1);
    if (url.hostname.endsWith("youtube.com")) {
      const id = url.searchParams.get("v") || url.pathname.split("/").filter(Boolean).pop();
      return id ? "https://www.youtube-nocookie.com/embed/" + id : "";
    }
    if (url.hostname.endsWith("vimeo.com")) return "https://player.vimeo.com/video/" + url.pathname.split("/").filter(Boolean).pop();
  } catch { return ""; }
  return "";
}

function CmsBlock({ block, index, english }: { block: CmsPageBlock; index: number; english: boolean }) {
  if (!block.enabled) return null;
  const d = block.data;
  const title = String((english && d.title_en) || d.title || "");
  const body = String((english && d.body_en) || d.body || "");
  const eyebrow = String((english && d.eyebrow_en) || d.eyebrow || "");
  const button = String((english && d.button_label_en) || d.button_label || (english ? "Learn more" : "بیشتر بدانید"));
  const items = (d.items || []) as CmsPageItem[];
  const buttonHref = String(d.button_href || "/#contact");
  const sectionClass = "relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20";
  const heading = title ? <h2 className="mt-3 text-2xl font-black leading-[1.65] text-white sm:text-3xl">{title}</h2> : null;
  if (block.type === "spacer") return <div aria-hidden="true" style={{height:Math.min(240,Math.max(8,Number(d.height)||64))}}/>;
  if (block.type === "hero") return <section className="relative isolate overflow-hidden border-y border-white/10 bg-[#0b1725] text-white" style={d.image?{backgroundImage:"linear-gradient(90deg,rgba(5,15,27,.88),rgba(5,15,27,.55)),url("+String(d.image)+")",backgroundPosition:"center",backgroundSize:"cover"}:undefined}><div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32 lg:py-40"><div className="max-w-3xl">{eyebrow&&<p className="text-[10px] font-bold tracking-[.24em] text-cyan-300">{eyebrow}</p>}<h1 className="mt-4 text-4xl font-black leading-[1.45] sm:text-5xl lg:text-6xl">{title}</h1>{body&&<p className="mt-6 max-w-2xl whitespace-pre-line text-sm leading-9 text-slate-200 sm:text-base">{body}</p>}{d.button_label&&<Link href={buttonHref} className="mt-8 inline-flex rounded-full bg-gradient-to-l from-[#00a99d] to-[#4055df] px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-cyan-950/30 transition hover:-translate-y-1">{button} ↗</Link>}</div></div></section>;
  if (block.type === "image") return <section className={sectionClass}>{eyebrow&&<p className="text-[10px] font-bold tracking-[.2em] text-cyan-300">{eyebrow}</p>}{heading}{d.image&&<figure className="mt-6"><img src={String(d.image)} alt={String(d.image_alt||title)} loading="lazy" className="max-h-[680px] w-full rounded-[26px] object-cover"/>{d.caption&&<figcaption className="mt-3 text-center text-xs text-slate-400">{String(d.caption)}</figcaption>}</figure>}</section>;
  if (block.type === "gallery" || block.type === "logo_cloud") return <section className={sectionClass}>{eyebrow&&<p className="text-[10px] font-bold tracking-[.2em] text-cyan-300">{eyebrow}</p>}{heading}<div className={"mt-7 grid gap-4 "+(block.type==="logo_cloud"?"grid-cols-2 sm:grid-cols-3 lg:grid-cols-5":"grid-cols-2 lg:grid-cols-3")}>{items.map((item,i)=><div key={i} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[.04]">{item.image&&<img src={String(item.image)} alt={String(item.label||title||"")} loading="lazy" className={block.type==="logo_cloud"?"h-28 w-full object-contain p-5":"h-48 w-full object-cover"}/ >}{item.label&&<p className="px-4 py-3 text-center text-xs text-slate-300">{item.label}</p>}</div>)}</div></section>;
  if (block.type === "slider") return <section className={sectionClass}>{eyebrow&&<p className="text-[10px] font-bold tracking-[.2em] text-cyan-300">{eyebrow}</p>}{heading}<div className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">{items.map((item,i)=><article key={i} className="w-[82%] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-[#13283b] sm:w-[48%] lg:w-[32%]">{item.image&&<img src={String(item.image)} alt={String(item.title||"")} loading="lazy" className="h-48 w-full object-cover"/>}<div className="p-5"><h3 className="font-bold text-white">{item.title}</h3><p className="mt-2 text-xs leading-7 text-slate-400">{item.body}</p>{item.href&&<Link href={String(item.href)} className="mt-4 inline-flex text-xs font-bold text-cyan-300">{english?"Explore":"مشاهده"} ↗</Link>}</div></article>)}</div></section>;
  if (block.type === "feature_grid") return <section className={sectionClass}>{eyebrow&&<p className="text-[10px] font-bold tracking-[.2em] text-cyan-300">{eyebrow}</p>}{heading}{body&&<p className="mt-3 max-w-3xl whitespace-pre-line text-sm leading-8 text-slate-300">{body}</p>}<div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((item,i)=><article key={i} className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#142b3e] to-[#0c1a29] p-5"><span className="text-xs font-bold text-cyan-300">{String(i+1).padStart(2,"0")}</span><h3 className="mt-3 font-bold text-white">{item.title}</h3><p className="mt-2 text-xs leading-7 text-slate-400">{item.body}</p></article>)}</div></section>;
  if (block.type === "stats") return <section className={sectionClass}>{eyebrow&&<p className="text-[10px] font-bold tracking-[.2em] text-cyan-300">{eyebrow}</p>}{heading}<div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">{items.map((item,i)=><div key={i} className="rounded-2xl border border-cyan-200/10 bg-cyan-200/[.04] p-5 text-center"><strong className="text-3xl font-black text-cyan-200">{item.value}</strong><p className="mt-2 text-xs text-slate-300">{item.label}</p></div>)}</div></section>;
  if (block.type === "faq") return <section className={sectionClass}>{eyebrow&&<p className="text-[10px] font-bold tracking-[.2em] text-cyan-300">{eyebrow}</p>}{heading}<div className="mt-6 space-y-3">{items.map((item,i)=><details key={i} className="group rounded-xl border border-white/10 bg-white/[.035] p-5"><summary className="cursor-pointer list-none font-bold text-white marker:hidden">{item.question}<span className="float-left text-cyan-300 transition group-open:rotate-45">＋</span></summary><p className="mt-3 whitespace-pre-line text-sm leading-8 text-slate-300">{item.answer}</p></details>)}</div></section>;
  if (block.type === "testimonials") return <section className={sectionClass}>{eyebrow&&<p className="text-[10px] font-bold tracking-[.2em] text-cyan-300">{eyebrow}</p>}{heading}<div className="mt-7 grid gap-4 md:grid-cols-2">{items.map((item,i)=><blockquote key={i} className="rounded-2xl border border-white/10 bg-[#13283b] p-6"><p className="text-lg leading-9 text-slate-200">“{item.quote}”</p><footer className="mt-5 border-t border-white/10 pt-4"><strong className="block text-sm text-white">{item.name}</strong><span className="mt-1 block text-xs text-slate-400">{item.role}</span></footer></blockquote>)}</div></section>;
  if (block.type === "quote") return <section className={sectionClass}><blockquote className="rounded-[26px] border-r-4 border-cyan-300 bg-gradient-to-l from-cyan-300/[.1] to-white/[.025] px-7 py-9 sm:px-12"><p className="text-xl font-bold leading-[2] text-white sm:text-2xl">{body}</p>{d.caption&&<cite className="mt-4 block text-xs not-italic text-cyan-200">{String(d.caption)}</cite>}</blockquote></section>;
  if (block.type === "cta") return <section className={sectionClass}><div className="overflow-hidden rounded-[28px] border border-cyan-100/15 bg-gradient-to-l from-[#087f91] via-[#14506c] to-[#273d7b] px-7 py-10 text-white sm:px-12 sm:py-14">{eyebrow&&<p className="text-[10px] font-bold tracking-[.2em] text-cyan-100">{eyebrow}</p>}{heading}{body&&<p className="mt-3 max-w-2xl whitespace-pre-line text-sm leading-8 text-slate-100">{body}</p>}<Link href={buttonHref} className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-xs font-extrabold text-[#14344a] transition hover:-translate-y-1">{button} ↗</Link></div></section>;
  if (block.type === "video") {const src=safeVideoEmbed(String(d.video_url||""));return <section className={sectionClass}>{heading}{src&&<div className="mt-6 aspect-video overflow-hidden rounded-2xl border border-white/10"><iframe src={src} title={title||"Video"} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen/></div>}</section>;}
  return <section className={sectionClass}>{eyebrow&&<p className="text-[10px] font-bold tracking-[.2em] text-cyan-300">{eyebrow}</p>}{heading}<div className="mt-5 max-w-4xl whitespace-pre-line text-sm leading-9 text-slate-300">{body}</div></section>;
}

export default function PublicCmsPageContent({ title, excerpt, blocks, english }: { title: string; excerpt?: string|null; blocks: CmsPageBlock[]; english: boolean }) {
 return <main dir={english?"ltr":"rtl"} className="min-h-screen bg-[#0b1420] text-white">
  {blocks.some(b=>b.enabled&&b.type==="hero")?null:<header className="border-b border-white/10 bg-gradient-to-br from-[#13283b] to-[#0b1420] px-6 py-20 text-center"><p className="text-[10px] font-bold tracking-[.25em] text-cyan-300">RADMAN / {english?"INFORMATION":"اطلاع‌رسانی"}</p><h1 className="mt-4 text-3xl font-black sm:text-5xl">{title}</h1>{excerpt&&<p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-slate-300">{excerpt}</p>}</header>}
  {blocks.map((block,index)=><CmsBlock key={block.id} block={block} index={index} english={english}/>)}
 </main>;
}
