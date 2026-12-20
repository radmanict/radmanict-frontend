"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

type FooterLink = { label: string; label_en?: string; href: string };
type SocialLink = FooterLink & { icon?: string };
type FooterData = {
  enabled: boolean; brand_title: string; description: string;
  columns: { title: string; title_en?: string; links: FooterLink[] }[];
  contact: { email: string; phone: string; address: string; address_en?: string };
  socials: SocialLink[]; legal_links: FooterLink[]; copyright: string;
};

const fallback: Record<string, FooterData> = {
  main: { enabled:true, brand_title:"توسعه فناوری رادمان ایرانیان", description:"راهکارهای هوشمند فناوری اطلاعات، زیرساخت و توسعه دیجیتال برای سازمان‌ها و کسب‌وکارها.", columns:[{title:"دسترسی سریع",links:[{label:"صفحه اصلی",href:"/"},{label:"خدمات",href:"/services"},{label:"راهکارهای سازمانی",href:"/solutions"},{label:"درباره ما",href:"/about"}]},{title:"بخش‌های رادمان",links:[{label:"آکادمی",href:"/academy"},{label:"مجله",href:"/blog"}]}],contact:{email:"info@radmanict.ir",phone:"",address:""},socials:[{label:"Instagram",href:"https://instagram.com/radmanict.ir",icon:"instagram"}],legal_links:[],copyright:"© تمامی حقوق این وب‌سایت متعلق به شرکت توسعه فناوری رادمان ایرانیان است." },
  blog: { enabled:true, brand_title:"مجله رادمان", description:"ایده‌ها، تجربه‌ها و تازه‌ترین مطالب دنیای فناوری و برنامه‌نویسی.", columns:[{title:"مطالب مجله",links:[{label:"آخرین مقاله‌ها",href:"/blog"},{label:"دسته‌بندی‌ها",href:"/blog/category"},{label:"نویسندگان",href:"/blog/authors"}]},{title:"بیشتر",links:[{label:"آکادمی رادمان",href:"/academy"},{label:"وب‌سایت اصلی",href:"/"}]}],contact:{email:"info@radmanict.ir",phone:"",address:""},socials:[],legal_links:[],copyright:"© تمامی حقوق مطالب و محتوای مجله رادمان محفوظ است." },
  academy: { enabled:true, brand_title:"آکادمی رادمان", description:"یادگیری مهارت‌های کاربردی، آموزش پروژه‌محور و همراهی در مسیر رشد حرفه‌ای.", columns:[{title:"آموزش",links:[{label:"همه دوره‌ها",href:"/academy/courses"},{label:"مسیرهای یادگیری",href:"/academy/categories"},{label:"مدرس‌ها",href:"/academy/instructors"}]},{title:"همراهی",links:[{label:"همکاری به‌عنوان مدرس",href:"/academy/teach"},{label:"مجله رادمان",href:"/blog"},{label:"وب‌سایت اصلی",href:"/"}]}],contact:{email:"academy@radmanict.ir",phone:"",address:""},socials:[],legal_links:[],copyright:"© تمامی حقوق آکادمی رادمان محفوظ است." }
};

async function loadFooter(site: "main"|"blog"|"academy"): Promise<FooterData> {
  const base = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
  try {
    const response = await fetch(base + "/api/v1/site-content", { cache: "no-store" });
    if (!response.ok) return fallback[site];
    const payload = await response.json();
    const data = payload?.data?.footer?.[site];
    return data ? { ...fallback[site], ...data, contact:{...fallback[site].contact,...data.contact}, columns:Array.isArray(data.columns)?data.columns:fallback[site].columns, socials:Array.isArray(data.socials)?data.socials:[], legal_links:Array.isArray(data.legal_links)?data.legal_links:[] } : fallback[site];
  } catch { return fallback[site]; }
}

const iconPaths: Record<string, ReactNode> = {
  instagram:<><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.7" cy="6.6" r="1" fill="currentColor" stroke="none"/></>,
  telegram:<path d="m3 11.4 17.1-7-3.1 16.2-5.2-4.1-2.8 2.7.4-5.2 8.2-7.3-10.1 6.2L3 11.4Z"/>,
  whatsapp:<><path d="M20.1 11.7a8.1 8.1 0 0 1-12 7.1L3 20l1.3-4.8a8.1 8.1 0 1 1 15.8-3.5Z"/><path d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 2 .3.2.5.2.7 0l.8-.9c.2-.2.4-.2.7-.1l1.7.8"/></>,
  linkedin:<path d="M5 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.5 10h3v10h-3zM10 10h2.9v1.4h.1c.4-.8 1.4-1.7 3-1.7 3.2 0 3.8 2.1 3.8 4.8V20h-3v-4.9c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V20h-3z"/>,
  youtube:<><path d="M21 7.2a2.5 2.5 0 0 0-1.8-1.8C17.6 5 12 5 12 5s-5.6 0-7.2.4A2.5 2.5 0 0 0 3 7.2 26 26 0 0 0 2.6 12 26 26 0 0 0 3 16.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.2.4 7.2.4s5.6 0 7.2-.4a2.5 2.5 0 0 0 1.8-1.8 26 26 0 0 0 .4-4.8 26 26 0 0 0-.4-4.8Z"/><path d="m10 15.5 5-3.5-5-3.5z" fill="currentColor" stroke="none"/></>,
  aparat:<path d="M4 17.5 8.3 6h2.1l4.3 11.5h-2.5l-.9-2.6H7.4l-.9 2.6H4Zm4.1-4.6h2.5L9.4 9.3l-1.3 3.6ZM15.5 17.5V6h2.2v4.3c.6-.8 1.4-1.2 2.4-1.2 2 0 3.4 1.7 3.4 4.3s-1.4 4.3-3.5 4.3c-1 0-1.8-.4-2.4-1.2v1h-2.1Z"/>,
  facebook:<path d="M14 8h3V4h-3c-3 0-5 2-5 5v2H6v4h3v5h4v-5h3l1-4h-4V9c0-.7.3-1 1-1Z"/>,
  x:<path d="M4 4h4.5l11.5 16h-4.5L4 4Zm0 16 6.5-7.2m3-3.3L20 4"/>,
  github:<><path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.6 1.3 15 3a13.2 13.2 0 0 0-7 0C5.4 1.3 4.2 1.6 4.2 1.6a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7A3.4 3.4 0 0 0 8 18.1V22"/></>,
  globe:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>
};

function Socials({items, className, english = false}:{items:SocialLink[];className:string;english?:boolean}) {
  if (!items.length) return null;
  return <div className={className} aria-label={english ? "Social media" : "شبکه‌های اجتماعی"}>{items.map((item,index)=><a key={index} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label} title={item.label}><svg className="footer-social-icon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[item.icon || "globe"] || iconPaths.globe}</svg></a>)}</div>;
}

function FooterLinkItem({item}: {item:FooterLink}) {
  return item.href.startsWith("http") || item.href.startsWith("mailto:") || item.href.startsWith("tel:") ? <a href={item.href}>{item.label}</a> : <Link href={item.href}>{item.label}</Link>;
}

export default function PublicFooter({site}:{site:"main"|"blog"|"academy"}) {
  const [english, setEnglish] = useState(false);
  const [rawData, setRawData] = useState<FooterData>(fallback[site]);
  useEffect(() => {
    setEnglish(document.documentElement.lang === "en");
    let active = true;
    loadFooter(site).then((value) => { if (active) setRawData(value); });
    return () => { active = false; };
  }, [site]);
  const academyEnglish = { brand_title: "Radman Academy", description: "Practical skills, project-based education and guidance for your professional growth.", columns: [{title:"Learning",links:[{label:"All courses",href:"/academy/courses"},{label:"Learning paths",href:"/academy/categories"},{label:"Instructors",href:"/academy/instructors"}]},{title:"Connect",links:[{label:"Teach with Radman",href:"/academy/teach"},{label:"Radman Journal",href:"/blog"},{label:"Main website",href:"/"}]}], copyright:"© All rights reserved by Radman Academy." };
  const data: FooterData = english && site === "academy" ? { ...rawData, brand_title: (rawData as any).brand_title_en || academyEnglish.brand_title, description: (rawData as any).description_en || academyEnglish.description, columns: academyEnglish.columns.map((fallbackColumn,index)=>({ title:(rawData.columns[index] as any)?.title_en || fallbackColumn.title, links:fallbackColumn.links.map((fallbackLink,linkIndex)=>({ ...fallbackLink, label:(rawData.columns[index]?.links[linkIndex] as any)?.label_en || fallbackLink.label })) })), copyright:(rawData as any).copyright_en || academyEnglish.copyright, contact:{...rawData.contact,address:(rawData.contact as any).address_en || ""}, legal_links:rawData.legal_links.map((item:any)=>({...item,label:item.label_en||"Legal information"})) } : rawData;
  if (!data.enabled) return null;
  const isMain=site==="main", isBlog=site==="blog";
  const footerClass=isMain?"radman-footer relative isolate overflow-hidden border-t":isBlog?"journal-footer journal-footer-premium":"academy-footer academy-footer-premium";
  const identityClass=isMain?"radman-footer-brand":isBlog?"journal-footer-editorial":"academy-footer-identity";
  const logoClass=isMain?"radman-footer-wordmark":isBlog?"journal-footer-brand":"academy-footer-logo";
  const socialClass=isMain?"radman-footer-socials":isBlog?"journal-footer-socials":"academy-footer-socials";
  const columnsClass=isMain?"radman-footer-nav":isBlog?"journal-footer-column":"academy-footer-column";
  return <footer className={footerClass}>
    {isMain && <><div aria-hidden="true" className="radman-footer-glow radman-footer-glow-one"/><div aria-hidden="true" className="radman-footer-glow radman-footer-glow-two"/></>}
    {!isMain && !isBlog && <><div className="academy-footer-orbit academy-footer-orbit-one" aria-hidden="true"/><div className="academy-footer-orbit academy-footer-orbit-two" aria-hidden="true"/></>}
    {isBlog && <div className="journal-container journal-footer-topline"><span className="journal-footer-kicker">RADMAN JOURNAL / IDEAS INTO INSIGHT</span><span>Technology · Engineering · Perspective</span></div>}
    <div className={isMain?"relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10":isBlog?"journal-container":"academy-footer-shell mx-auto max-w-[1320px] px-5 sm:px-8"}>
      {isMain && <div className="radman-footer-valuebar grid grid-cols-2 gap-4 border-b py-7 sm:grid-cols-4 sm:gap-6 sm:py-8">{[["۰۱","نگاه سازمان‌محور","راهکار بر پایه نیاز واقعی و شرایط عملیاتی."],["۰۲","طراحی هدفمند","معماری روشن و متناسب با اهداف شما."],["۰۳","اجرای مهندسی","پیاده‌سازی دقیق، یکپارچه و مستند."],["۰۴","همراهی بلندمدت","پشتیبانی و توسعه فراتر از زمان تحویل."]].map(([n,t,d])=><div key={n} className="radman-footer-value"><span className="radman-footer-value-number">{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div>}
      {!isMain && !isBlog && <div className="academy-footer-promise"><div><span>{english ? "RADMAN ACADEMY / LEARN WITH PURPOSE" : "آکادمی رادمان / یادگیری هدفمند"}</span><h2>{data.brand_title}</h2></div><Link href="/academy/courses">{english ? "Explore courses" : "مشاهده دوره‌ها"} <b>↗</b></Link></div>}
      <div className={isMain?"grid gap-12 py-12 sm:py-14 lg:grid-cols-[1.35fr_.8fr_.8fr_.95fr] lg:gap-10 lg:py-16":isBlog?"journal-footer-main":"academy-footer-grid"}>
        <div className={identityClass}>
          <Link href={isMain?"/":isBlog?"/blog":"/academy"} className={logoClass} dir="ltr">{isMain?<><span className="radman-footer-monogram">R</span><span>RADMAN<span className="radman-footer-wordmark-accent"> ICT.</span></span></>:isBlog?<>RADMAN<span>.</span> JOURNAL</>:<>RADMAN<span>.</span> ACADEMY</>}</Link>
          <p className={isMain?"radman-footer-company":undefined}>{data.brand_title}</p>
          <p className={isMain?"radman-footer-description":undefined}>{data.description}</p>
          {data.contact.email && <a className={isMain?"radman-footer-email":undefined} href={"mailto:"+data.contact.email} dir="ltr">{data.contact.email}</a>}
          <Socials items={data.socials} className={socialClass} english={english}/>
        </div>
        {data.columns.map((column,index)=><nav key={index} className={columnsClass}><h3>{column.title}</h3>{column.links.map((item,i)=><FooterLinkItem key={i} item={item}/>)}</nav>)}
        <div className={isMain?"radman-footer-contact":isBlog?"journal-footer-contact":"academy-footer-help"}>
          <h3>{isMain?(english?"Contact us":"با ما در ارتباط باشید"):isBlog?(english?"HAVE A STORY OR IDEA?":"ایده یا پیشنهادی دارید؟"):(english?"Need help?":"به راهنمایی نیاز دارید؟")}</h3>
          <p>{data.contact.phone}{data.contact.phone&&data.contact.address?" · ":""}{data.contact.address}</p>
          {data.contact.email&&<a href={"mailto:"+data.contact.email} dir="ltr">{data.contact.email} <b>↗</b></a>}
        </div>
      </div>
      <section className={`footer-trust-placeholders footer-trust-${site}`} aria-label={english?"Official seals and certifications":"محل درج نمادها و مجوزهای رسمی"}>
        <div className="footer-trust-heading">
          <span>{english?"Trust & credibility":"اعتماد و اعتبار"}</span>
          <p>{english?"Official seals and certifications":"نمادها و مجوزهای رسمی"}</p>
        </div>
        <div className="footer-trust-slots">
          <div className="footer-trust-slot" aria-label={english?"Electronic trust seal placeholder":"محل درج نماد اعتماد الکترونیکی"}>
            <span className="footer-trust-slot-mark" aria-hidden="true">{english?"EN":"ا"}</span>
            <span>{english?"Electronic trust seal":"نماد اعتماد الکترونیکی"}</span>
          </div>
          <div className="footer-trust-slot" aria-label={english?"Digital media seal placeholder":"محل درج نشان رسانه‌های دیجیتال"}>
            <span className="footer-trust-slot-mark" aria-hidden="true">{english?"DM":"ر"}</span>
            <span>{english?"Digital media seal":"رسانه‌های دیجیتال"}</span>
          </div>
          <div className="footer-trust-slot" aria-label={english?"Official license or certificate placeholder":"محل درج مجوز یا گواهی رسمی"}>
            <span className="footer-trust-slot-mark" aria-hidden="true">+</span>
            <span>{english?"Official license / certificate":"مجوز / گواهی رسمی"}</span>
          </div>
        </div>
      </section>
      <div className={isMain?"radman-footer-bottom flex flex-col gap-4 border-t py-5 sm:flex-row sm:items-center sm:justify-between":isBlog?"journal-footer-bottom":"academy-footer-bottom"}>
        <p>{data.copyright}</p>
        <div className="flex flex-wrap items-center gap-3">{data.legal_links.map((item,i)=><FooterLinkItem key={i} item={item}/>)}</div>
        <span>{data.brand_title}</span>
      </div>
    </div>
  </footer>;
}
