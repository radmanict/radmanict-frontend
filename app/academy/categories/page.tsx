import Link from "next/link";
import {getPublicLocale} from "@/lib/server-locale";
export const instant=false;
const API=(process.env.NEXT_PUBLIC_API_URL||"http://localhost:8000").replace(/\/$/,"");
const fa=(v:unknown,f:string)=>typeof v==="string"&&/[\u0600-\u06FF]/.test(v)?v:f;
async function getCategories(locale:string){try{const r=await fetch(API+"/api/v1/academy/categories?locale="+locale,{cache:"no-store",headers:{Accept:"application/json"}});if(!r.ok)return [];const p=await r.json();return Array.isArray(p.data)?p.data:[]}catch{return []}}
export default async function AcademyCategoriesPage(){
 const locale=await getPublicLocale(),en=locale==="en",categories=await getCategories(locale);
 const totalCourses=categories.reduce((sum:number,item:any)=>sum+Number(item.courses_count||0),0);
 return <main className="academy-taxonomy-page" lang={locale} dir={en?"ltr":"rtl"}>
  <section className="academy-taxonomy-hero"><div className="academy-taxonomy-grid"/><div className="academy-taxonomy-hero-inner">
   <div className="academy-taxonomy-copy"><nav><Link href="/academy">{en?"Academy":"آکادمی رادمان"}</Link><span>/</span><b>{en?"Learning domains":"دسته‌بندی‌های آموزشی"}</b></nav>
    <p className="academy-taxonomy-kicker"><i/> RADMAN ACADEMY <span> / </span> KNOWLEDGE ARCHITECTURE</p>
    <h1>{en?<>Choose your field.<br/><em>Shape what comes next.</em></>:<>دانش را هدفمند دنبال کن؛<br/><em>مسیر تخصصت را بساز.</em></>}</h1>
    <p>{en?"Explore carefully structured learning domains, discover specialist courses and build a path that moves your professional goals forward.":"از میان حوزه‌های تخصصی آکادمی رادمان، مسیر متناسب با علاقه و هدف حرفه‌ای خود را انتخاب کنید؛ هر دسته‌بندی نقطه شروعی برای یادگیری عمیق‌تر و مهارت‌آموزی کاربردی است."}</p>
    <div className="academy-taxonomy-hero-actions"><a href="#academy-taxonomy-list">{en?"Explore learning domains":"کاوش دسته‌بندی‌ها"} <b>↘</b></a><Link href="/academy/courses">{en?"Browse all courses":"مشاهده همه دوره‌ها"} ↗</Link></div>
    <div className="academy-taxonomy-summary"><div><b>{categories.length.toLocaleString(en?"en-US":"fa-IR")}</b><span>{en?"LEARNING DOMAINS":"حوزه آموزشی"}</span></div><i/><div><b>{totalCourses.toLocaleString(en?"en-US":"fa-IR")}</b><span>{en?"PUBLISHED COURSES":"دوره منتشرشده"}</span></div><i/><div><b>R.</b><span>RADMAN ACADEMY</span></div></div>
   </div>
   <div className="academy-taxonomy-visual" aria-hidden="true"><div className="academy-taxonomy-orbit orbit-a"/><div className="academy-taxonomy-orbit orbit-b"/><div className="academy-taxonomy-core"><small>RADMAN</small><b>R.</b><span>LEARN / BUILD / GROW</span></div><span className="academy-taxonomy-coordinate">RADMAN<br/>ACADEMY</span><span className="academy-taxonomy-index">FIG. 01 — LEARNING MAP</span></div>
  </div></section>
  <section id="academy-taxonomy-list" className="academy-taxonomy-content"><div className="academy-taxonomy-heading"><div><p>THE KNOWLEDGE MAP / 2026</p><h2>{en?"Find your area of focus":"نقشه حوزه‌های تخصصی"}</h2><span>{en?"A curated overview of the subjects taught at Radman Academy.":"حوزه‌های آموزشی را مرور کنید و وارد صفحه اختصاصی هر مسیر شوید."}</span></div><span>{String(categories.length).padStart(2,"0")} <i>/ DOMAINS</i></span></div>
   {categories.length?<div className="academy-taxonomy-grid-cards">{categories.map((item:any,index:number)=>{const name=en?(item.name_en||"Learning domain"):fa(item.name,"حوزه آموزشی"),description=en?(item.description_en||"Develop practical knowledge and professional capabilities in this field."):fa(item.description,"مهارت‌های تخصصی این حوزه را به‌صورت هدفمند توسعه دهید.");return <Link key={item.slug||item.id} href={"/academy/categories/"+encodeURIComponent(item.slug)} className={"academy-taxonomy-card tone-"+(index%6)}><div className="academy-taxonomy-card-top"><span className="academy-taxonomy-card-icon">{item.icon||"◈"}</span><small>{String(index+1).padStart(2,"0")} / {String(categories.length).padStart(2,"0")}</small></div><div className="academy-taxonomy-card-body"><h3>{name}</h3><p>{description}</p></div><div className="academy-taxonomy-card-bottom"><span><b>{Number(item.courses_count||0).toLocaleString(en?"en-US":"fa-IR")}</b> {en?"courses":"دوره آموزشی"}</span><i>↗</i></div><span className="academy-taxonomy-card-watermark">{item.icon||"◈"}</span></Link>})}</div>:<div className="academy-taxonomy-empty"><span>◈</span><h3>{en?"Learning domains are being prepared":"حوزه‌های آموزشی در حال آماده‌سازی هستند"}</h3><p>{en?"Published categories will appear here.":"پس از انتشار دسته‌بندی‌ها، فهرست آن‌ها در این بخش نمایش داده می‌شود."}</p></div>}
  </section>
  <section className="academy-taxonomy-footer"><div><p>RADMAN ACADEMY / YOUR NEXT STEP</p><h2>{en?"Knowledge becomes valuable when you put it to work.":"دانش زمانی ارزشمند می‌شود که به مهارت تبدیل شود."}</h2><span>{en?"Choose a domain and explore its learning collection.":"حوزه مورد علاقه‌ات را انتخاب کن و اولین قدم را در مسیر یادگیری بردار."}</span></div><Link href="/academy/courses">{en?"Discover courses":"کشف دوره‌ها"} ↗</Link></section>
 </main>
}
