import Link from "next/link";
import { getPublicLocale } from "@/lib/server-locale";
import AcademyCourseCatalog from "@/components/academy-course-catalog";
import { resolveAcademyMediaUrl } from "@/lib/academy-media";
import type { AcademyCatalogCourse } from "@/lib/academy-catalog";

type Mode = "courses" | "online" | "paths" | "faculty";
type AcademyDirectoryRecord = AcademyCatalogCourse & {
  id?: number | string;
  slug: string;
  type?: string;
  name?: string;
  name_en?: string;
  title?: string | null;
  title_en?: string | null;
  bio?: string | null;
  bio_en?: string | null;
  avatar?: string | null;
  expertise?: string[] | null;
  expertise_en?: string[] | null;
  icon?: string | null;
  description?: string | null;
  description_en?: string | null;
  courses_count?: number;
  category?: { slug?: string; name?: string; name_en?: string } | null;
};
const API=(process.env.NEXT_PUBLIC_API_URL||"http://localhost:8000").replace(/\/$/,"");
function fa(value:unknown,fallback:string){return typeof value==="string"&&/[\u0600-\u06FF]/.test(value)?value:fallback;}
async function getData(path:string,locale:"fa"|"en"):Promise<AcademyDirectoryRecord[]>{try{const r=await fetch(API+path+"?locale="+locale,{cache:"no-store"});if(!r.ok)return [];const p=await r.json();return Array.isArray(p.data)?p.data:[];}catch{return [];}}
const palette=[["#087f7b","#e4f1eb","◈"],["#536d9d","#e8edf7","⌘"],["#b07a3c","#f5ecdf","✳"],["#687f71","#e9efe9","⌁"],["#94717d","#f2e9ed","◇"],["#4b8490","#e5f0f1","◎"]];
export default async function AcademyDirectory({mode,category}:{mode:Mode;category?:string}){
 const locale=await getPublicLocale(),en=locale==="en";
 const data=mode==="paths"?await getData("/api/v1/academy/categories",locale):mode==="faculty"?await getData("/api/v1/academy/instructors",locale):await getData("/api/v1/academy",locale);
 const scoped=category?data.filter((x:AcademyDirectoryRecord)=>x.category?.slug===category):data;
 const courses=mode==="online"?scoped.filter((x:AcademyDirectoryRecord)=>x.type==="online"):mode==="courses"?scoped:[];
 const isPaths=mode==="paths",isFaculty=mode==="faculty",isOnline=mode==="online";
 const title=isPaths?(en?"A path for every ambition.":"مسیر یادگیری‌ات را آگاهانه طراحی کن."):isFaculty?(en?"Learn from people who do the work.":"از تجربه کسانی یاد بگیر که این مسیر را ساخته‌اند."):isOnline?(en?"Live classes. Real interaction.":"کلاس آنلاین؛ یادگیری زنده و تعاملی"):(en?"Courses built for real progress":"دوره‌هایی برای پیشرفت واقعی");
 const intro=isPaths?(en?"Move beyond scattered tutorials. Follow a focused learning direction and turn knowledge into professional confidence.":"از یادگیری پراکنده عبور کن؛ حوزه مورد علاقه‌ات را انتخاب کن و مهارت‌ها را مرحله‌به‌مرحله به توانمندی حرفه‌ای تبدیل کن."):isFaculty?(en?"Meet the practitioners and specialists who bring real-world insight into every learning experience.":"با متخصصانی آشنا شوید که دانش تخصصی و تجربه دنیای واقعی را به فضای آموزش می‌آورند."):isOnline?(en?"Join focused live sessions, ask questions directly and learn alongside a community of practitioners.":"در کلاس‌های زنده شرکت کن، مستقیم از مدرس سؤال بپرس و در کنار دیگر علاقه‌مندان، مهارت‌های تخصصی را توسعه بده."):(en?"Specialist, practical and structured learning experiences designed around the skills that matter.":"دانش تخصصی را به مهارت قابل استفاده تبدیل کنید؛ با دوره‌هایی ساختارمند، پروژه‌محور و متناسب با نیاز بازار.");
 return <main lang={locale} dir={en?"ltr":"rtl"} className="academy-directory-page">
  <section className={"academy-directory-hero "+(isPaths?"is-paths":isFaculty?"is-faculty":"")}>
   <div className="academy-directory-grid"/>
   <div className="academy-directory-hero-inner"><div className="academy-directory-copy">
    <p className="academy-directory-eyebrow"><i/> RADMAN ACADEMY <span>/</span> {isPaths?"LEARNING ARCHITECTURE":isFaculty?"FACULTY & EXPERTISE":isOnline?"LIVE LEARNING":"KNOWLEDGE LIBRARY"}</p>
    <h1>{title}</h1><p className="academy-directory-lead">{intro}</p>
    <div className="academy-directory-actions"><Link href={isPaths?"/academy/courses":"/academy/categories"} className="academy-directory-primary">{isPaths?(en?"Explore courses":"مشاهده دوره‌ها"):(en?"Explore learning paths":"کشف مسیرهای یادگیری")} <span>↗</span></Link><Link href="/academy" className="academy-directory-secondary">{en?"Academy home":"صفحه اصلی آکادمی"}</Link></div>
    <div className="academy-directory-metrics"><span><b>{data.length.toLocaleString(en?"en-US":"fa-IR")}</b>{isPaths?(en?" learning areas":" حوزه آموزشی"):isFaculty?(en?" approved instructors":" مدرس تأییدشده"):(en?" learning items":" محتوای آموزشی")}</span><span><b>{isFaculty?"EXPERTISE":isPaths?"STRUCTURED":isOnline?"LIVE / INTERACTIVE":"PRACTICAL"}</b>{en?" learning experience":" تجربه یادگیری هدفمند"}</span></div>
   </div><div className="academy-directory-art" aria-hidden="true"><div className="academy-art-orbit orbit-a"/><div className="academy-art-orbit orbit-b"/><div className="academy-art-core"><b>R</b><small>RADMAN<br/>ACADEMY</small></div><span className="academy-art-chip">{isFaculty?"KNOWLEDGE IS HUMAN":isPaths?"LEARN WITH DIRECTION":isOnline?"LIVE / LEARN / CONNECT":"LEARN / BUILD / GROW"}</span><span className="academy-art-index">01 — 04</span></div></div>
  </section>
  <section className="academy-directory-content">
   <div className="academy-directory-heading"><div><p className="academy-directory-overline">{isPaths?(en?"CHOOSE YOUR DIRECTION":"نقشه حوزه‌های آموزشی"):isFaculty?(en?"THE PEOPLE BEHIND THE KNOWLEDGE":"سرمایه انسانی آکادمی"):isOnline?(en?"LIVE LEARNING EXPERIENCES":"تجربه‌های یادگیری زنده"):(en?"THE COURSE COLLECTION":"کتابخانه دوره‌ها")}</p><h2>{isPaths?(en?"Find the field that moves you forward.":"از کدام حوزه می‌خواهی شروع کنی؟"):isFaculty?(en?"Meet your instructors.":"با مدرس‌های آکادمی آشنا شوید."):isOnline?(en?"Learn together, in real time.":"یادگیری زنده، همراه با تعامل واقعی"): (en?"Explore all courses":"دوره مناسب خودت را پیدا کن")}</h2><p>{isPaths?(en?"Explore the available fields and discover courses that match your goals.":"هر حوزه، نقطه شروعی برای ساختن مهارت‌های عمیق‌تر و رسیدن به هدف‌های حرفه‌ای است."):isFaculty?(en?"Professional backgrounds, specialist knowledge and a commitment to practical learning.":"پیشینه حرفه‌ای، تخصص عمیق و تعهد به آموزش کاربردی؛ ویژگی مشترک مدرسان آکادمی رادمان."):isOnline?(en?"Instructor-led sessions with room for questions, practice and feedback.":"کلاس‌هایی برای پرسش‌وپاسخ، تمرین هدایت‌شده و دریافت بازخورد مستقیم از مدرس."): (en?"Choose a course and take your next professional step.":"یک دوره متناسب با هدف خود انتخاب کن و قدم بعدی مسیر حرفه‌ای‌ات را بردار.")}</p></div><Link href={isFaculty?"/academy/teach":"/academy/courses"}>{isFaculty?(en?"Become an instructor ↗":"درخواست همکاری ↗"):(en?"Browse courses ↗":"همه دوره‌ها ↗")}</Link></div>
   {data.length===0&&(isPaths||isFaculty)?<div className="academy-directory-empty"><span>{isFaculty?"◎":isPaths?"◈":"◌"}</span><h3>{isFaculty?(en?"Our faculty directory is growing":"فهرست مدرسان در حال تکمیل است"):isPaths?(en?"Learning paths are being prepared":"مسیرهای یادگیری در حال آماده‌سازی‌اند"):(en?"New learning experiences are on the way":"تجربه‌های آموزشی تازه در راه‌اند")}</h3><p>{isFaculty?(en?"Approved instructor profiles will appear here.":"پروفایل مدرس‌ها پس از بررسی و تأیید در این بخش نمایش داده می‌شود."):isPaths?(en?"Published learning areas will appear here.":"حوزه‌های آموزشی پس از انتشار در این بخش نمایش داده می‌شوند."):(en?"There are no published items in this section yet.":"در حال حاضر محتوای منتشرشده‌ای برای این بخش ثبت نشده است.")}</p>{isFaculty&&<Link href="/academy/teach">{en?"Apply to teach ↗":"درخواست همکاری به‌عنوان مدرس ↗"}</Link>}</div>:
   isPaths?<div className="academy-path-grid">{data.map((item:AcademyDirectoryRecord,index:number)=>{const p=palette[index%palette.length],name=en?(item.name_en||"Learning area"):fa(item.name,"حوزه آموزشی");return <Link key={item.id||item.slug} href={"/academy/courses?category="+encodeURIComponent(item.slug)} className="academy-path-card" style={{"--path-accent":p[0],"--path-soft":p[1]} as React.CSSProperties}><div className="academy-path-card-top"><span className="academy-path-icon">{item.icon||p[2]}</span><b>{String(index+1).padStart(2,"0")}</b></div><h3>{name}</h3><p>{en?(item.description_en||"Build practical capabilities in this learning area."):fa(item.description,"مهارت‌های تخصصی این حوزه را به‌صورت هدفمند توسعه دهید.")}</p><div className="academy-path-card-foot"><span>{Number(item.courses_count||0).toLocaleString(en?"en-US":"fa-IR")} {en?"courses":"دوره آموزشی"}</span><b>↗</b></div></Link>})}</div>:
   isFaculty?<div className="radman-faculty-grid">{data.map((teacher:AcademyDirectoryRecord,index:number)=>{
    const name=en?(teacher.name_en||"Radman Instructor"):fa(teacher.name,"مدرس رادمان");
    const role=en?(teacher.title_en||"RADMAN ACADEMY INSTRUCTOR"):fa(teacher.title,"مدرس آکادمی رادمان");
    const bio=en?(teacher.bio_en||"Professional instructor at Radman Academy."):fa(teacher.bio,"مدرس آکادمی رادمان با تمرکز بر آموزش تخصصی و کاربردی.");
    const tags=(en?(teacher.expertise_en||[]):(teacher.expertise||[]).filter((x:string)=>/[\\u0600-\\u06FF]/.test(x)||["Laravel","PHP","Python","VLAN","Cisco","JavaScript","React","SQL"].includes(x))).slice(0,3);
    const photo=teacher.avatar?resolveAcademyMediaUrl(teacher.avatar,API):"";
    return <article className="radman-faculty-card" key={teacher.slug}>
      <Link href={"/academy/instructors/"+teacher.slug} className="radman-faculty-photo" aria-label={en?"View "+name+"'s profile":"مشاهده پروفایل "+name}>
        {photo?<img src={photo} alt={name} loading="lazy"/>:<span className="radman-faculty-initial">{name.slice(0,1)}</span>}
        <span className="radman-faculty-photo-label">RADMAN <b>FACULTY</b></span><i>↗</i>
      </Link>
      <div className="radman-faculty-info">
        <span className="radman-faculty-role">{role}</span><h3>{name}</h3><p>{bio}</p>
        <div className="radman-faculty-tags">{tags.map((tag:string)=><span key={tag}>{tag}</span>)}</div>
        <Link href={"/academy/instructors/"+teacher.slug} className="radman-faculty-link">{en?"View instructor profile":"مشاهده پروفایل مدرس"} <b>↗</b></Link>
      </div>
    </article>;
   })}</div>:
   <AcademyCourseCatalog courses={courses} locale={locale}/>
   }
  </section>
  {(isFaculty||isPaths||isOnline)&&<section className="academy-directory-cta"><div><p>{isFaculty?"SHARE WHAT YOU KNOW":isPaths?"YOUR NEXT CHAPTER STARTS HERE":"LIVE / LEARN / CONNECT"}</p><h2>{isFaculty?(en?"Your experience can shape someone’s future.":"تجربه تو می‌تواند مسیر رشد دیگران را تغییر دهد."):isPaths?(en?"A clear direction changes everything.":"وقتی مسیر روشن باشد، هر قدم ارزشمندتر است."): (en?"Learning is better when it’s shared.":"یادگیری، وقتی تعاملی باشد عمیق‌تر می‌شود.")}</h2><span>{isFaculty?(en?"Join the Radman Academy faculty and turn your expertise into meaningful learning.":"به جمع مدرسان آکادمی رادمان بپیوند و تخصصت را به تجربه‌ای ارزشمند برای یادگیری تبدیل کن."):isPaths?(en?"Choose a field, find your first course and keep moving forward.":"حوزه مورد علاقه‌ات را انتخاب کن، اولین دوره را پیدا کن و قدم بعدی را بردار."): (en?"Ask questions, practise and get feedback from experienced instructors.":"در کلاس‌های زنده سؤال بپرس، تمرین کن و از تجربه مدرس‌ها بازخورد بگیر.")}</span></div><Link href={isFaculty?"/academy/teach":isPaths?"/academy/courses":"/academy/instructors"}>{isFaculty?(en?"Become an instructor":"درخواست همکاری به‌عنوان مدرس"):isPaths?(en?"Explore courses":"مشاهده دوره‌ها"):(en?"Meet the instructors":"آشنایی با مدرس‌ها")} <b>↗</b></Link></section>}
 </main>;
}
