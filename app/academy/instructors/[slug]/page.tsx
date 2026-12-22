import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicLocale } from "@/lib/server-locale";
import { resolveAcademyMediaUrl } from "@/lib/academy-media";
import { AcademyHomeCourseCard, type AcademyHomeCourse } from "@/components/academy-latest-courses-carousel";

type Course = {
  id?: number; slug: string; title?: string; title_en?: string; excerpt?: string; excerpt_en?: string;
  cover_image?: string; cover_alt?: string; type?: string; level?: string; duration_minutes?: number;
  lesson_count?: number; access_type?: string; price?: number | string; currency?: string; production_status?: string;
  category?: { name?: string; name_en?: string } | null;
};

const fallbackInstructors: Record<string, {name:string;field:string;bio:string;tags:string[]}> = {
  "sara-ahmadi": {name:"سارا احمدی",field:"هوش مصنوعی و علم داده",bio:"مدرس حوزه هوش مصنوعی و تحلیل داده با تمرکز بر تبدیل مفاهیم تخصصی به مهارت‌های قابل استفاده در پروژه‌های واقعی.",tags:["یادگیری ماشین","تحلیل داده","Python","هوش مصنوعی"]},
  "mehrdad-karimi": {name:"مهرداد کریمی",field:"برنامه‌نویسی و توسعه نرم‌افزار",bio:"مدرس توسعه نرم‌افزار و طراحی سامانه‌های تحت وب با رویکرد پروژه‌محور و مهارت‌محور.",tags:["Laravel","PHP","طراحی API","توسعه وب"]},
  "ali-khakpour": {name:"علی خاکپور",field:"یادگیری ماشین و توسعه نرم‌افزار",bio:"مدرس و مشاور حوزه یادگیری ماشین، علم داده و توسعه نرم‌افزار؛ با تمرکز بر پیوند دانش فنی با حل مسئله و پروژه‌های کاربردی.",tags:["یادگیری ماشین","علم داده","توسعه وب","برنامه‌نویسی"]},
  "nima-rahimi": {name:"نیما رحیمی",field:"شبکه و زیرساخت سازمانی",bio:"مدرس حوزه شبکه و زیرساخت با تمرکز بر طراحی، پیاده‌سازی و نگهداری راهکارهای سازمانی.",tags:["مهندسی شبکه","امنیت","زیرساخت","سرور"]},
};
const englishFallback: Record<string, {name:string;field:string;bio:string;tags:string[]}> = {
  "sara-ahmadi": {name:"Sara Ahmadi",field:"Artificial Intelligence & Data Science",bio:"Instructor focused on turning specialist concepts into practical skills for real-world projects.",tags:["Machine Learning","Data Analytics","Python","Artificial Intelligence"]},
  "mehrdad-karimi": {name:"Mehrdad Karimi",field:"Software Development",bio:"Software development and web application instructor with a project-based, skills-focused approach.",tags:["Laravel","PHP","API Design","Web Development"]},
  "ali-khakpour": {name:"Ali Khakpour",field:"Machine Learning & Software Development",bio:"Instructor and consultant in machine learning, data science and software development, focused on applying technical knowledge to practical problems.",tags:["Machine Learning","Data Science","Web Development","Programming"]},
  "nima-rahimi": {name:"Nima Rahimi",field:"Enterprise Networking & Infrastructure",bio:"Networking and infrastructure instructor focused on designing, implementing and maintaining enterprise solutions.",tags:["Network Engineering","Security","Infrastructure","Servers"]},
};
function faText(value:unknown,fallback:string){return typeof value==="string"&&/[\u0600-\u06FF]/.test(value)?value:fallback;}
function duration(value:number|undefined,en:boolean){const m=Number(value||0);if(!m)return "";const h=Math.floor(m/60),r=m%60;return h?(en?`${h}h ${r? r+"m":""}`:`${h} ساعت ${r?r+" دقیقه":""}`):(en?`${m}m`:`${m} دقیقه`);}
function priceLabel(course:Course,en:boolean){if(course.access_type==="free"||Number(course.price||0)===0)return en?"Free":"رایگان";const n=Number(course.price||0);return n?new Intl.NumberFormat(en?"en-US":"fa-IR").format(n)+(en?" "+(course.currency||""):" تومان"):"";}

export function generateStaticParams(){return Object.keys(fallbackInstructors).map(slug=>({slug}));}

export default async function InstructorProfilePage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params,locale=await getPublicLocale(),en=locale==="en";
  const fallback=(en?englishFallback:fallbackInstructors)[slug];
  const api=(process.env.NEXT_PUBLIC_API_URL||"http://localhost:8000").replace(/\/$/,"");
  let remote:any=null;
  try{const response=await fetch(api+"/api/v1/academy/instructors?locale="+locale,{cache:"no-store"});if(response.ok){const payload=await response.json();remote=(payload.data||[]).find((item:any)=>item.slug===slug)||null;}}catch{}
  if(!remote&&!fallback)notFound();

  const name=en?(remote?.name_en||fallback?.name||"Radman Instructor"):faText(remote?.name,fallback?.name||"مدرس آکادمی رادمان");
  const field=en?(remote?.title_en||fallback?.field||"Professional Instructor"):faText(remote?.title,fallback?.field||"مدرس آکادمی رادمان");
  const bio=en?(remote?.bio_en||fallback?.bio||"Instructor at Radman Academy."):faText(remote?.bio,fallback?.bio||"");
  const avatar=remote?.avatar?resolveAcademyMediaUrl(remote.avatar,api):"";
  const tags: string[]=(en?(remote?.expertise_en||fallback?.tags||[]):(remote?.expertise||fallback?.tags||[]).filter((x:string)=>/[\u0600-\u06FF]/.test(x)||["Laravel","PHP","Python","VLAN","Cisco","JavaScript","React","SQL"].includes(x))).slice(0,16);
  const courses:Course[]=Array.isArray(remote?.courses)?remote.courses:[];
  const courseCount=Number(remote?.courses_count??courses.length);
  const initials=name.trim().slice(0,1);
  const hasLinks=Boolean(remote?.website||remote?.linkedin);

  return <div lang={locale} dir={en?"ltr":"rtl"} className="radman-instructor-page">
    <section className="radman-instructor-hero">
      <div className="radman-instructor-hero-glow" aria-hidden="true"/>
      <div className="radman-instructor-wrap">
        <div className="radman-instructor-breadcrumb"><Link href="/academy">{en?"Academy":"آکادمی رادمان"}</Link><span>/</span><Link href="/academy/instructors">{en?"Instructors":"مدرس‌ها"}</Link><span>/</span><b>{name}</b></div>
        <div className="radman-instructor-hero-grid">
          <div className="radman-instructor-photo-frame">
            <div className="radman-instructor-photo">
              {avatar?<img src={avatar} alt={en?`Portrait of ${name}`:`تصویر ${name}`} />:<span>{initials}</span>}
            </div>
            <div className="radman-instructor-photo-caption"><span>RADMAN ACADEMY</span><b>{en?"FACULTY PROFILE":"پرونده مدرس"}</b></div>
            <i className="radman-instructor-photo-corner" aria-hidden="true"/>
          </div>
          <div className="radman-instructor-intro">
            <p className="radman-instructor-eyebrow"><i/> {en?"MEET YOUR INSTRUCTOR":"آشنایی با مدرس"} <span>—</span> RADMAN ACADEMY</p>
            <h1>{name}</h1>
            <h2>{field}</h2>
            <p className="radman-instructor-summary">{bio}</p>
            <div className="radman-instructor-hero-actions">
              <a href="#radman-instructor-courses" className="radman-instructor-cta">{en?"Explore courses":"مشاهده دوره‌های مدرس"} <b>↗</b></a>
              <Link href="/academy/instructors" className="radman-instructor-back">{en?"All instructors":"همه مدرس‌ها"}</Link>
            </div>
            {hasLinks&&<div className="radman-instructor-links">{remote.website&&<a href={remote.website} target="_blank" rel="noreferrer">Website ↗</a>}{remote.linkedin&&<a href={remote.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}</div>}
          </div>
          <div className="radman-instructor-stats">
            <div><b>{String(courseCount).padStart(2,"0")}</b><span>{en?"PUBLISHED COURSES":"دوره منتشرشده"}</span></div>
            <div><b>{String(tags.length).padStart(2,"0")}</b><span>{en?"EXPERTISE AREAS":"حوزه تخصصی"}</span></div>
            <div><b>R.</b><span>{en?"RADMAN FACULTY":"مدرس آکادمی"}</span></div>
          </div>
        </div>
        <a className="radman-instructor-scroll" href="#radman-instructor-about"><span/> {en?"SCROLL TO EXPLORE":"برای مشاهده جزئیات اسکرول کنید"}</a>
      </div>
    </section>

    <div className="radman-instructor-wrap radman-instructor-body">
      <section className="radman-instructor-about" id="radman-instructor-about">
        <div className="radman-instructor-section-title"><div><span>01 / ABOUT</span><h2>{en?"Biography":"درباره مدرس"}</h2></div><p>{en?"BACKGROUND & TEACHING APPROACH":"معرفی، زمینه تخصصی و رویکرد آموزشی"}</p></div>
        <div className="radman-instructor-bio-card"><div className="radman-instructor-bio-mark">“</div><div><p>{bio}</p><span>RADMAN ACADEMY <i/> {en?"INSTRUCTOR PROFILE":"پروفایل تخصصی مدرس"}</span></div></div>
      </section>

      <section className="radman-instructor-expertise" id="radman-instructor-expertise">
        <div className="radman-instructor-section-title"><div><span>02 / EXPERTISE</span><h2>{en?"Areas of expertise":"حوزه‌های تخصصی"}</h2></div><p>{en?"KNOWLEDGE & SKILLS":"دانش و مهارت‌های حرفه‌ای مدرس"}</p></div>
        {tags.length?<div className="radman-instructor-skill-grid">{tags.map((tag,index)=><div className="radman-instructor-skill" key={tag}><span>{String(index+1).padStart(2,"0")}</span><b>{tag}</b><i>↗</i></div>)}</div>:<div className="radman-instructor-empty">{en?"Expertise information has not been added yet.":"اطلاعات تخصصی این مدرس هنوز در سامانه تکمیل نشده است."}</div>}
      </section>

      <section className="radman-instructor-courses" id="radman-instructor-courses">
        <div className="radman-instructor-section-title"><div><span>03 / LEARNING</span><h2>{en?"Courses by this instructor":"دوره‌های آموزشی مدرس"}</h2></div><p>{String(courses.length).padStart(2,"0")} {en?"PUBLISHED COURSES":"دوره منتشرشده"}</p></div>
        {courses.length?<div className="academy-latest-grid radman-instructor-shared-course-grid">{courses.map((course,index)=>{
          const title=en?(course.title_en||course.title||"Radman Academy course"):faText(course.title,"دوره آموزشی آکادمی رادمان");
          const cat=en?(course.category?.name_en||course.category?.name||"Radman Academy"):faText(course.category?.name,"آکادمی رادمان");
          const teacher=name;
          const status=course.production_status==="recording"?(en?"In production":"در حال ضبط"):course.production_status==="preregistration"?(en?"Pre-registration":"پیش‌ثبت‌نام"):(en?"Production completed":"تکمیل ضبط");
          const accessKey=course.access_type==="free"?"free":course.access_type==="premium"?"premium":"purchase";
          const access=accessKey==="free"?(en?"FREE":"رایگان"):accessKey==="premium"?(en?"PREMIUM":"ویژه"):"";
          const amount=Number(course.price||0);
          const price=accessKey==="free"?(en?"Free":"رایگان"):amount.toLocaleString(en?"en-US":"fa-IR");
          const lessons=Number(course.lesson_count||0).toLocaleString(en?"en-US":"fa-IR")+(en?" lessons":" جلسه");
          const minutes=Number(course.duration_minutes||0),hours=Math.floor(minutes/60),remainder=minutes%60;
          const durationText=minutes?(hours?(en?`${hours}h ${remainder?remainder+"m":""}`:`${hours} ساعت ${remainder?remainder+" دقیقه":""}`):(en?`${minutes}m`:`${minutes} دقیقه`)):"";
          const card:AcademyHomeCourse={
            locale,slug:course.slug,title,category:cat,teacher,
            level:course.level||(en?"All levels":"همه سطوح"),lessons,duration:durationText,price,oldPrice:"",
            rating:"—",students:"0",badge:course.type==="online"?(en?"LIVE CLASS":"کلاس آنلاین"):(en?"COURSE":"دوره آموزشی"),
            production:status,productionKey:course.production_status||"completed",access,accessKey,
            image:"custom",imageUrl:course.cover_image?resolveAcademyMediaUrl(course.cover_image,api):undefined,
            initials:"RADMAN",avatar:teacher.slice(0,1)
          };
          return <AcademyHomeCourseCard key={course.id||course.slug} course={card} index={index}/>;
        })}</div>:<div className="radman-instructor-no-courses"><span>◎</span><div><b>{en?"Courses are coming soon":"دوره‌های این مدرس به‌زودی منتشر می‌شوند"}</b><p>{en?"Published courses will be listed here as soon as they become available.":"به‌محض انتشار دوره‌های این مدرس، اطلاعات و لینک ثبت‌نام آن‌ها در این بخش قرار می‌گیرد."}</p></div></div>}
      </section>
      <section className="radman-instructor-bottom"><div><span>RADMAN ACADEMY / KEEP LEARNING</span><h2>{en?"Build your next skill with the right guide.":"مسیر یادگیری بعدی‌ات را با راهنمایی درست شروع کن."}</h2></div><p>{en?"Explore the Academy library and find a course that matches your goals.":"در میان دوره‌های آکادمی رادمان، آموزش متناسب با هدف حرفه‌ای خود را پیدا کنید."}</p><Link href="/academy/courses">{en?"Explore all courses ↗":"مشاهده همه دوره‌ها ↗"}</Link></section>
    </div>
  </div>;
}
