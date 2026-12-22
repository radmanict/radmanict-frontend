import Link from "next/link";
import AcademyCourseActions from "@/components/academy-course-actions";
import AcademySearch from "@/components/academy-search";
import ParticleNetwork from "@/components/particle-network";
import AcademyInstructorsCarousel from "@/components/academy-instructors-carousel";
import AcademyLatestCoursesCarousel from "@/components/academy-latest-courses-carousel";
import { getPublicLocale } from "@/lib/server-locale";
import { resolveAcademyMediaUrl } from "@/lib/academy-media";

export const instant = false;

const fallbackCategories = [
  { icon: "⌘", name: "برنامه‌نویسی", detail: "توسعه وب، بک‌اند و نرم‌افزار", count: "۱۲ دوره", slug: "programming" },
  { icon: "⌁", name: "شبکه و زیرساخت", detail: "شبکه، سرور و رایانش ابری", count: "۸ دوره", slug: "network-infrastructure" },
  { icon: "✳", name: "هوش مصنوعی و داده", detail: "هوش مصنوعی، تحلیل داده و یادگیری ماشین", count: "۶ دوره", slug: "ai-data" },
  { icon: "◈", name: "امنیت اطلاعات", detail: "امنیت شبکه و زیرساخت", count: "۵ دوره", slug: "information-security" },
  { icon: "▤", name: "مدیریت و کسب‌وکار", detail: "مدیریت پروژه و تحول دیجیتال", count: "۷ دوره", slug: "management-business" },
  { icon: "◫", name: "مهارت‌های حرفه‌ای", detail: "ابزارها و مهارت‌های کاربردی", count: "۹ دوره", slug: "professional-skills" },
];

const fallbackCourses = [
  { slug: "laravel-from-zero-to-product", title: "آموزش جامع Laravel؛ از پایه تا ساخت محصول واقعی", category: "برنامه‌نویسی وب", teacher: "تیم آموزشی رادمان", level: "متوسط", lessons: "۴۸ جلسه", duration: "۱۸ ساعت", price: "۱٬۴۹۰٬۰۰۰", oldPrice: "۱٬۹۹۰٬۰۰۰", rating: "۴.۹", students: "۲۴۸", badge: "پرفروش", production: "در حال ضبط", productionKey: "recording", access: "ویژه", accessKey: "premium", image: "laravel", initials: "LARAVEL", avatar: "ر" },
  { slug: "enterprise-network-engineering", title: "مهندسی شبکه و پیاده‌سازی زیرساخت سازمانی", category: "شبکه و زیرساخت", teacher: "دپارتمان شبکه رادمان", level: "پیشرفته", lessons: "۳۲ جلسه", duration: "۱۲ ساعت", price: "۱٬۸۹۰٬۰۰۰", oldPrice: "", rating: "۴.۸", students: "۱۶۲", badge: "پروژه‌محور", production: "پیش‌ثبت‌نام", productionKey: "preregistration", access: "ویژه", accessKey: "premium", image: "network", initials: "NETWORK", avatar: "م" },
  { slug: "ai-data-for-managers", title: "هوش مصنوعی و تحلیل داده برای مدیران", category: "هوش مصنوعی", teacher: "آکادمی رادمان", level: "مقدماتی", lessons: "۲۴ جلسه", duration: "۹ ساعت", price: "رایگان", oldPrice: "", rating: "۴.۹", students: "۳۱۹", badge: "جدید", production: "تکمیل ضبط", productionKey: "completed", access: "رایگان", accessKey: "free", image: "ai", initials: "AI / DATA", avatar: "آ" },
  { slug: "cybersecurity-foundations", title: "مبانی امنیت سایبری و حفاظت از اطلاعات", category: "امنیت اطلاعات", teacher: "دپارتمان امنیت رادمان", level: "متوسط", lessons: "۲۸ جلسه", duration: "۱۱ ساعت", price: "۱٬۲۹۰٬۰۰۰", oldPrice: "۱٬۶۵۰٬۰۰۰", rating: "۴.۸", students: "۱۸۶", badge: "پیشنهاد ویژه", production: "تکمیل ضبط", productionKey: "completed", access: "ویژه", accessKey: "premium", image: "security", initials: "CYBER", avatar: "س" },
];

function faText(value: unknown, fallback: string) { return typeof value === "string" && /[\u0600-\u06FF]/.test(value) ? value : fallback; }

function Arrow() { return <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">←</span>; }

const ACADEMY_API = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
async function academyFetch<T>(path:string):Promise<T|null>{
  try{const response=await fetch(ACADEMY_API+path,{cache:"no-store",headers:{Accept:"application/json"}});if(!response.ok)return null;return await response.json() as T;}catch{return null;}
}
const defaultPageContent={
 hero:{eyebrow:"RADMAN ACADEMY",title:"مهارت‌های تازه، فرصت‌های بزرگ‌تر.",description:"با دوره‌های تخصصی، مدرس‌های باتجربه و مسیرهای یادگیری هدفمند، قدم بعدی مسیر حرفه‌ای خودتان را آگاهانه انتخاب کنید.",image:"",image_alt:"فضای آموزشی مدرن و یادگیری گروهی با لپ‌تاپ",primary_label:"مشاهده دوره‌ها",primary_href:"/academy/courses",secondary_label:"مسیرهای یادگیری",secondary_href:"/academy/categories"},
 why_academy:{eyebrow:"THE RADMAN DIFFERENCE",title:"فقط یاد نگیر؛ توانمند شو.",description:"در آکادمی رادمان، یادگیری قرار نیست در تماشای چند ویدئو خلاصه شود؛ قرار است نگاهت را عمیق‌تر و مهارتت را کاربردی‌تر کند.",items:[]},
 learning_formats:[{key:"online",title:"کلاس‌های آنلاین تعاملی",description:"یادگیری زنده و ارتباط مستقیم با مدرس.",href:"/academy/online",enabled:true},{key:"video",title:"دوره‌های ویدیویی",description:"یادگیری منعطف، فصل‌به‌فصل و در هر زمان.",href:"/academy/video",enabled:true}],
 sections:{categories:true,courses:true,instructors:true,why_academy:true,learning_formats:true}
};
export default async function AcademyHomePage() {
  const english = (await getPublicLocale()) === "en";
  const localePrefix = english ? "/en" : "/fa";
  const localeHref = (href: string) => localePrefix + (href === "/" ? "" : href);
  const [pageResponse,categoryResponse,courseResponse,instructorResponse]=await Promise.all([
    academyFetch<{data:any}>("/api/v1/academy/page"),
    academyFetch<{data:any[]}>("/api/v1/academy/categories"),
    academyFetch<{data:any[]}>("/api/v1/academy"),
    academyFetch<{data:any[]}>("/api/v1/academy/instructors")
  ]);
  const page={...defaultPageContent,...(pageResponse?.data||{}),hero:{...defaultPageContent.hero,...(pageResponse?.data?.hero||{})},why_academy:{...defaultPageContent.why_academy,...(pageResponse?.data?.why_academy||{})},sections:{...defaultPageContent.sections,...(pageResponse?.data?.sections||{})}};
  const categoryTranslations: Record<string,{name:string;detail:string}> = {programming:{name:"Programming",detail:"Web, backend and software development"},"network-infrastructure":{name:"Networking & Infrastructure",detail:"Networks, servers and cloud computing"},"ai-data":{name:"Artificial Intelligence & Data",detail:"AI, analytics and machine learning"},"information-security":{name:"Information Security",detail:"Network and infrastructure security"},"management-business":{name:"Management & Business",detail:"Project management and digital transformation"},"professional-skills":{name:"Professional Skills",detail:"Practical tools and workplace skills"}};
  const categories=categoryResponse?.data?.length?categoryResponse.data.map((c:any)=>({icon:c.icon||"◈",name:english?(c.name_en||categoryTranslations[c.slug]?.name||"Learning category"):faText(c.name,"دسته آموزشی"),detail:english?(c.description_en||categoryTranslations[c.slug]?.detail||"Specialist learning path"):faText(c.description,"مسیر یادگیری تخصصی"),count:english?String(c.courses_count||0)+" courses":String(c.courses_count||0)+" دوره",slug:c.slug})):fallbackCategories.map((c:any)=>english?({...c,...(categoryTranslations[c.slug]||{}),count:c.count.replace(" دوره"," courses")}):c);
  const courses=courseResponse?.data?.length?courseResponse.data.filter((c:any)=>c.show_on_academy_home!==false).map((c:any)=>({slug:c.slug,title:english?(c.title_en||"Professional learning course"):faText(c.title,"دوره تخصصی آکادمی رادمان"),category:english?(c.category?.name_en||"Radman Academy"):faText(c.category?.name,"آکادمی رادمان"),categorySlug:c.category?.slug,categoryIcon:c.category?.icon,teacher:english?(c.instructor?.name_en||"Radman Academy Team"):faText(c.instructor?.name,"تیم آموزشی رادمان"),instructorSlug:c.instructor?.slug,instructorAvatar:c.instructor?.avatar?resolveAcademyMediaUrl(c.instructor.avatar,ACADEMY_API):undefined,level:english?(c.level_en||"Professional"):faText(c.level,"تخصصی"),lessons:`${Number(c.lesson_count||0).toLocaleString(english?"en-US":"fa-IR")} ${english?"lessons":"جلسه"}`,duration:`${Math.floor((c.duration_minutes||0)/60).toLocaleString(english?"en-US":"fa-IR")} ${english?"hours":"ساعت"}`,price:c.access_type==="free"?(english?"Free":"رایگان"):Number(c.price||0).toLocaleString(english?"en-US":"fa-IR"),oldPrice:c.old_price?Number(c.old_price).toLocaleString(english?"en-US":"fa-IR"):"",rating:"—",students:"0",badge:c.is_featured?(english?"Featured":"منتخب"):(english?"Course":"آموزشی"),production:c.production_status==="recording"?(english?"Recording":"در حال ضبط"):c.production_status==="preregistration"?(english?"Pre-registration":"پیش‌ثبت‌نام"):(english?"Completed":"تکمیل ضبط"),productionKey:c.production_status,access:c.access_type==="free"?(english?"Free":"رایگان"):c.access_type==="premium"?(english?"Premium":"ویژه"):c.access_type==="purchase"?(english?"Purchase":"خرید مستقیم"):(english?"Premium or purchase":"ویژه یا خرید"),accessKey:c.access_type,image:"custom",imageUrl:c.cover_image?resolveAcademyMediaUrl(c.cover_image,ACADEMY_API):undefined,initials:"RADMAN",avatar:(english?(c.instructor?.name_en||"R"):faText(c.instructor?.name,"ر")).slice(0,1)})):fallbackCourses;
  const instructors=instructorResponse?instructorResponse.data.map((x:any)=>({slug:x.slug,name:english?(x.name_en||"Radman Instructor"):faText(x.name,"مدرس رادمان"),role:english?(x.title_en||"RADMAN INSTRUCTOR"):faText(x.title,"مدرس آکادمی رادمان"),field:english?(x.bio_en||"Professional instructor at Radman Academy."):faText(x.title,"مدرس آکادمی رادمان"),tags:english?(x.expertise_en||[]):(x.expertise||[]),image:x.avatar?resolveAcademyMediaUrl(x.avatar,ACADEMY_API):"/images/ali-author.jpg",alt:english?`Portrait of ${x.name_en||"instructor"}`:`تصویر ${x.name||"مدرس"}`})):undefined;
  const whyItems=english?[{title:"Learn by doing",description:"Build practical skills through structured exercises and project-based learning."},{title:"Learn from practitioners",description:"Gain insight from instructors who understand real professional environments."},{title:"A clear learning path",description:"Move from foundational knowledge to confident, applied expertise."}]:(page.why_academy.items?.length?page.why_academy.items.map((item:any)=>({title:faText(item.title,"یادگیری کاربردی"),description:faText(item.description,"مهارت‌های تخصصی را در مسیرهای عملی به کار بگیرید.")})):defaultPageContent.why_academy.items);
  const englishCourseCopy: Record<string,any> = {"laravel-from-zero-to-product":{title:"Laravel: From Fundamentals to a Real-World Product",category:"Web Development",teacher:"Radman Education Team",level:"Intermediate",lessons:"48 lessons",duration:"18 hours",badge:"Bestseller",production:"In production",access:"Premium"},"enterprise-network-engineering":{title:"Enterprise Network Engineering & Infrastructure Implementation",category:"Networking & Infrastructure",teacher:"Radman Network Department",level:"Advanced",lessons:"32 lessons",duration:"12 hours",badge:"Project-based",production:"Pre-registration",access:"Premium"},"ai-data-for-managers":{title:"Artificial Intelligence & Data Analytics for Managers",category:"Artificial Intelligence",teacher:"Radman Academy",level:"Beginner",lessons:"24 lessons",duration:"9 hours",price:"Free",badge:"New",production:"Recording complete",access:"Free"},"cybersecurity-foundations":{title:"Cybersecurity Foundations & Information Protection",category:"Information Security",teacher:"Radman Security Department",level:"Intermediate",lessons:"28 lessons",duration:"11 hours",badge:"Featured",production:"Recording complete",access:"Premium"}};
  const localizedCourses=courses.map((course:any)=>({...course,...(english?(englishCourseCopy[course.slug]||{}):{}),initials:english?course.initials:(({ "laravel-from-zero-to-product":"لاراول", "enterprise-network-engineering":"شبکه", "ai-data-for-managers":"هوش مصنوعی", "cybersecurity-foundations":"امنیت" } as Record<string,string>)[course.slug]||"رادمان"),locale:english?"en":"fa"}));
  const whyIcons=["⌘","◇","◎","◷","↗","✳"];
  return (
    <>
      <section className="academy-hero academy-home-hero">
        <ParticleNetwork />
        <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-12 px-5 pt-20 pb-14 sm:px-8 lg:min-h-[590px] lg:grid-cols-[1.02fr_.98fr] lg:pt-24 lg:pb-16">
          <div className="relative z-10">
            <div className="academy-kicker"><span className="h-2 w-2 rounded-full bg-[#9B6A2D]" /> {english ? "RADMAN ACADEMY" : page.hero.eyebrow} <span className="text-[#A7AEAA]">/</span> {english ? "Learning for what’s next" : "یادگیری برای آینده"}</div>
            <h1 className="academy-hero-title mt-7 max-w-[650px] font-black text-[#171918]">{english ? "New skills. Greater opportunities." : faText(page.hero.title,defaultPageContent.hero.title)}</h1>
            <p className="mt-5 max-w-xl text-sm leading-9 text-[#68716F] sm:text-base">{english ? "Choose your next professional step with specialist courses, experienced instructors and purposeful learning paths." : faText(page.hero.description,defaultPageContent.hero.description)}</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link href={page.hero.primary_href} className="academy-button-primary inline-flex items-center gap-3 rounded-xl px-6 py-4 text-sm font-extrabold">{english ? "Explore courses" : page.hero.primary_label} <span>↗</span></Link><Link href={page.hero.secondary_href} className="inline-flex items-center gap-2 rounded-xl border border-[#171918]/15 bg-white/70 px-6 py-4 text-sm font-bold text-[#333A38] transition hover:border-[#9B6A2D]/50">{english ? "Learning paths" : page.hero.secondary_label} <span>←</span></Link></div>
            <div className="academy-hero-search"><AcademySearch locale={english ? "en" : "fa"} /></div>

          </div>
          <div className="academy-hero-visual">
            <div className="academy-hero-photo"><img className="academy-hero-image" src={page.hero.image||"https://img.cuppa.ai/content-gen/AlipfjcYc6xpE9EADCDx7YfAgBEuKcEO.webp"} alt={page.hero.image_alt||"فضای آموزشی مدرن و یادگیری گروهی با لپ‌تاپ"} loading="lazy" decoding="async" fetchPriority="low" /><div className="academy-photo-shade"/></div>
            <div className="academy-floating-note"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#E9E0D3] text-lg text-[#9B6A2D]">✳</span><div><p className="text-[10px] text-[#858D89]">{english ? "One step forward, every day" : "هر روز یک قدم جلوتر"}</p><p className="mt-1 text-xs font-extrabold text-[#252B29]">{english ? "Your growth journey starts here" : "مسیر رشد تو از اینجا شروع می‌شود"}</p></div></div>
            <div className="academy-stamp"><span>RADMAN</span><strong>ACADEMY</strong><small>EST. 2026</small></div>
          </div>
        </div>
      </section>

      {page.sections.courses && <section className="academy-course-section academy-home-courses-section">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="academy-section-heading"><div><p className="academy-overline">{english ? "HANDPICKED FOR YOU" : "منتخب برای شما"}</p><h2>{english ? "Latest " : "آخرین "}<span>{english ? "courses" : "دوره‌های آموزشی"}</span></h2><p className="academy-section-subtitle">{english ? "Courses for deep learning, practical experience and professional growth." : "دوره‌هایی برای یادگیری عمیق، تمرین واقعی و پیشرفت حرفه‌ای."}</p></div><Link href={localeHref("/academy/courses")} className="academy-more-link">{english ? "View all courses" : "مشاهده همه دوره‌ها"} <Arrow/></Link></div>
          <AcademyLatestCoursesCarousel courses={localizedCourses} />
        </div>
      </section>}

      {page.sections.categories && <section className="academy-home-categories-section">
        <div className="academy-home-categories-inner mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-24">
        <div className="academy-section-heading"><div><p className="academy-overline">{english ? "EXPLORE TOPICS" : "حوزه‌های آموزشی"}</p><h2>{english ? "Where will you " : "از کجا شروع "}<span>{english ? "begin?" : "می‌کنی؟"}</span></h2><p className="academy-section-subtitle">{english ? "Choose a topic that interests you and build your own learning path." : "دسته مورد علاقه‌ات را انتخاب کن و مسیر یادگیری را بساز."}</p></div><Link href={localeHref("/academy/categories")} className="academy-more-link">{english ? "All categories" : "همه دسته‌بندی‌ها"} <Arrow/></Link></div>
        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{categories.map((c:any,i:number)=><Link href={`/academy/categories/${c.slug}`} key={c.slug} className="academy-category-card group"><span className={`academy-category-icon category-${i}`}>{c.icon}</span><div className="min-w-0 flex-1"><h3 className="text-sm font-extrabold text-[#252B29]">{c.name}</h3><p className="mt-1.5 text-[10px] text-[#858E89]">{c.detail}</p></div><div className="text-left"><span className="text-[9px] font-bold text-[#9B6A2D]">{c.count}</span><p className="mt-2 text-[#9BA29E] transition group-hover:-translate-x-1 group-hover:text-[#9B6A2D]">←</p></div></Link>)}</div>
        </div>
      </section>}

      {page.sections.why_academy && <section className="academy-why-section" aria-labelledby="academy-why-title">
        <div className="academy-why-shell">
          <div className="academy-why-intro">
            <div className="academy-why-orbit academy-why-orbit-one"/><div className="academy-why-orbit academy-why-orbit-two"/>
            <p className="academy-why-eyebrow"><span/> {english ? "THE RADMAN DIFFERENCE" : faText(page.why_academy.eyebrow,"تفاوت تجربه یادگیری رادمان")}</p>
            <h2 id="academy-why-title">{english ? "Don’t just learn. Become capable." : faText(page.why_academy.title,defaultPageContent.why_academy.title)}</h2>
            <p className="academy-why-lead">{english ? "At Radman Academy, learning goes beyond watching videos. It deepens your thinking and turns knowledge into practical capability." : faText(page.why_academy.description,defaultPageContent.why_academy.description)}</p>
            <div className="academy-why-signature"><span className="academy-why-signature-mark">R</span><span><b>RADMAN ACADEMY</b><small>{english ? "LEARN WITH PURPOSE. GROW WITH CONFIDENCE." : "هدفمند یاد بگیر؛ با اطمینان رشد کن."}</small></span></div>
            <span className="academy-why-vertical-note">{english ? "BUILT FOR WHAT’S NEXT" : "آماده برای گام بعدی"}</span>
          </div>
          <div className="academy-why-content">
            <div className="academy-why-heading"><span>{english ? "The Radman learning experience" : page.why_academy.title}</span><p>{english ? "A practical, structured approach to professional learning." : page.why_academy.description}</p></div>
            <div className="academy-why-grid">
              {whyItems.map((item:any,index:number)=><article key={index} className={`academy-why-card ${index===0?"academy-why-card-featured":""}`}><span className="academy-why-number">{String(index+1).padStart(2,"0")}</span><span className="academy-why-icon">{whyIcons[index%whyIcons.length]}</span><h3>{item.title}</h3><p>{item.description}</p><span className="academy-why-card-line"/></article>)}
            </div>
            <div className="academy-why-foot"><span><i/> {english ? "KNOWLEDGE THAT MOVES YOU FORWARD" : "دانشی برای حرکت رو به جلو"}</span><Link href={localeHref("/academy/courses")}>{english ? "Find your learning path" : "مسیر یادگیری‌ات را پیدا کن"} <Arrow/></Link></div>
          </div>
        </div>
      </section>}

      {page.sections.learning_formats && <section className="academy-learning-section" aria-labelledby="academy-learning-title">
        <div className="academy-learning-shell">
          <div className="academy-learning-intro">
            <p className="academy-learning-eyebrow"><span/> {english ? "LEARNING, DESIGNED AROUND YOU" : "یادگیری متناسب با نیاز شما"}</p>
            <h2 id="academy-learning-title">{english ? "Learn in your own " : "با روش خودت"}<br/><em>{english ? "way." : "یاد بگیر."}</em></h2>
            <p>{english ? "Choose a format that fits your schedule, learning style and goals." : faText(page.learning_formats?.[0]?.description,"مسیر یادگیری باید با زندگی تو هماهنگ باشد؛ نه برعکس.")}</p>
            <div className="academy-learning-note"><span>R</span><div><b>{english ? "YOUR PACE. YOUR PATH." : "با سرعت تو؛ در مسیر تو."}</b><small>{english ? "Two formats. One goal: real progress." : "دو شیوه، یک هدف: پیشرفت واقعی"}</small></div></div>
            <span className="academy-learning-index">{english ? "02 / LEARNING FORMATS" : "۰۲ / شیوه‌های یادگیری"}</span>
          </div>
          <div className="academy-learning-options">
            {(page.learning_formats||defaultPageContent.learning_formats).filter((x:any)=>x.enabled).map((format:any,index:number)=><Link key={format.key} href={format.href} className={`academy-learning-card ${format.key==="online"?"academy-learning-live":"academy-learning-video"} group`}>
              <span className="academy-learning-card-number">{String(index+1).padStart(2,"0")}</span>
              <span className="academy-learning-card-top"><span className="academy-learning-symbol">{format.key==="online"?"◉":"▷"}</span><span>{english?(format.key==="online"?"LIVE EXPERIENCE":"ON-DEMAND LEARNING"):(format.key==="online"?"کلاس زنده و تعاملی":"یادگیری ویدیویی")} <i>↗</i></span></span>
              <span className="academy-learning-card-body"><b>{english?format.title:faText(format.title,"شیوه یادگیری")}</b><small>{english?(format.key==="online"?"Live and interactive classes":"On-demand video courses"):(format.key==="online"?"کلاس‌های آنلاین و تعاملی":"دوره‌های ویدیویی و آفلاین")}</small><span>{english?(format.key==="online"?"Learn in real time with direct instructor interaction.":"Study flexibly, chapter by chapter, whenever it suits you."):faText(format.description,"مسیر یادگیری متناسب با نیاز شما")}</span></span>
              <span className="academy-learning-card-bottom"><b>{english?"Explore this format":"مشاهده و انتخاب مسیر"}</b><i>←</i></span>
            </Link>)}
          </div>
        </div>
      </section>}


      {/* RADMAN ACADEMY — instructor directory inspired by 7Learn */}
      {page.sections.instructors && (instructors===undefined || instructors.length>0) && <section className="academy-instructors-section" aria-labelledby="academy-instructors-title">
        <div className="academy-instructors-shell">
          <div className="academy-instructors-heading">
            <div>
              <p className="academy-overline">{english ? "MEET THE PEOPLE WHO BUILD KNOWLEDGE" : "با سازندگان دانش آشنا شوید"}</p>
              <h2 id="academy-instructors-title">{english ? "Learn from people with " : "از کسانی یاد بگیر که "}<span>{english ? "real experience." : "تجربه دارند."}</span></h2>
              <p>{english ? "Instructors with specialist knowledge and a practical perspective on technology and business." : "مدرس‌هایی با دانش تخصصی و نگاه کاربردی به دنیای فناوری و کسب‌وکار."}</p>
            </div>
            <Link href={localeHref("/academy/instructors")} className="academy-instructors-all">{english ? "Meet all instructors" : "مشاهده همه اساتید"} <span>↗</span></Link>
          </div>
          <AcademyInstructorsCarousel teachers={instructors} locale={english?"en":"fa"} />
          <div className="academy-instructors-foot"><span><i/> {english ? "RADMAN ACADEMY · INSTRUCTORS" : "آکادمی رادمان · مدرسان"}</span><span>{english?"Verified Radman Academy instructors":"مدرس‌های تأییدشده آکادمی رادمان"}</span></div>
        </div>
      </section>}

      <section className="academy-instructor-section" aria-labelledby="academy-instructor-join-title">
        <div className="academy-instructor-join-shell">
          <div className="academy-instructor-join-copy">
            <p className="academy-instructor-join-eyebrow"><i/> {english ? "TEACH · INSPIRE · MAKE AN IMPACT" : "تدریس · الهام‌بخشی · اثرگذاری"}</p>
            <p className="academy-instructor-join-kicker">{english ? "RADMAN ACADEMY / FACULTY PROGRAM" : "آکادمی رادمان / فراخوان همکاری با مدرسان"}</p>
            <h2 id="academy-instructor-join-title">{english ? <>Turn your experience into <em>lasting knowledge.</em></> : <>دانشت را به <em>اثری ماندگار</em> تبدیل کن.</>}</h2>
            <p className="academy-instructor-join-description">{english ? "Join a professional learning community. Share what you know, shape practical learning experiences and help the next generation grow." : "اگر در حوزه تخصصی خود تجربه و مهارت دارید، در کنار آکادمی رادمان مسیر یادگیری دیگران را متحول کنید؛ دانش خود را به آموزش کاربردی و تجربه‌ای ارزشمند تبدیل کنید."}</p>
            <div className="academy-instructor-join-points"><span><b>01</b>{english ? "Professional profile" : "ساخت پروفایل تخصصی"}</span><span><b>02</b>{english ? "Course design support" : "همراهی در طراحی دوره"}</span><span><b>03</b>{english ? "Quality review" : "ارزیابی و انتشار حرفه‌ای"}</span></div>
            <Link href={localeHref("/academy/teach")} className="academy-instructor-join-button">{english ? "Apply to teach at Radman" : "درخواست همکاری و عضویت مدرسین"} <span>↗</span></Link>
          </div>
          <div className="academy-instructor-join-art" aria-hidden="true">
            <div className="academy-instructor-join-orbit orbit-a"/><div className="academy-instructor-join-orbit orbit-b"/>
            <div className="academy-instructor-join-monogram"><small>RADMAN ACADEMY</small><b>R<span>.</span></b><i>SHARE YOUR KNOWLEDGE</i></div>
            <span className="academy-instructor-join-float float-a">FACULTY / 2026</span><span className="academy-instructor-join-float float-b">KNOWLEDGE IN MOTION</span>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8"><div className="academy-final-cta flex flex-col justify-between gap-6 rounded-[24px] p-8 sm:p-11 lg:flex-row lg:items-center"><div><p className="academy-overline">{english ? "YOUR NEXT STEP STARTS NOW" : "گام بعدی از همین‌جا آغاز می‌شود"}</p><h2 className="mt-3 text-2xl font-black text-[#202624]">{english ? "Ready to build your next skill?" : "آماده‌ای مهارت بعدی‌ات را بسازی؟"}</h2><p className="mt-2 text-xs leading-7 text-[#707975]">{english ? "Find the right course and get started today." : "دوره مناسب خودت را پیدا کن و همین امروز شروع کن."}</p></div><Link href={localeHref("/academy/courses")} className="academy-button-primary inline-flex w-fit items-center gap-3 rounded-xl px-6 py-4 text-xs font-extrabold">{english ? "Start learning" : "شروع یادگیری"} <span>↗</span></Link></div></section>
    </>
  );
}
