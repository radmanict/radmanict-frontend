import Link from "next/link";
import AcademyCourseActions from "@/components/academy-course-actions";
import AcademySearch from "@/components/academy-search";
import ParticleNetwork from "@/components/particle-network";
import AcademyInstructorsCarousel from "@/components/academy-instructors-carousel";
import AcademyLatestCoursesCarousel from "@/components/academy-latest-courses-carousel";

export const instant = false;

const fallbackCategories = [
  { icon: "⌘", name: "برنامه‌نویسی", detail: "توسعه وب، بک‌اند و نرم‌افزار", count: "۱۲ دوره", slug: "programming" },
  { icon: "⌁", name: "شبکه و زیرساخت", detail: "شبکه، سرور و رایانش ابری", count: "۸ دوره", slug: "network-infrastructure" },
  { icon: "✳", name: "هوش مصنوعی و داده", detail: "AI، تحلیل داده و یادگیری ماشین", count: "۶ دوره", slug: "ai-data" },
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
  const [pageResponse,categoryResponse,courseResponse,instructorResponse]=await Promise.all([
    academyFetch<{data:any}>("/api/v1/academy/page"),
    academyFetch<{data:any[]}>("/api/v1/academy/categories"),
    academyFetch<{data:any[]}>("/api/v1/academy"),
    academyFetch<{data:any[]}>("/api/v1/academy/instructors")
  ]);
  const page={...defaultPageContent,...(pageResponse?.data||{}),hero:{...defaultPageContent.hero,...(pageResponse?.data?.hero||{})},why_academy:{...defaultPageContent.why_academy,...(pageResponse?.data?.why_academy||{})},sections:{...defaultPageContent.sections,...(pageResponse?.data?.sections||{})}};
  const categories=categoryResponse?.data?.length?categoryResponse.data.map((c:any)=>({icon:c.icon||"◈",name:c.name,detail:c.description||"مسیر یادگیری تخصصی",count:`${c.courses_count||0} دوره`,slug:c.slug})):fallbackCategories;
  const courses=courseResponse?.data?.length?courseResponse.data.filter((c:any)=>c.show_on_academy_home!==false).map((c:any)=>({slug:c.slug,title:c.title,category:c.category?.name||"آکادمی رادمان",teacher:c.instructor?.name||"تیم آموزشی رادمان",level:c.level||"تخصصی",lessons:`${c.lesson_count||0} جلسه`,duration:`${Math.floor((c.duration_minutes||0)/60)} ساعت`,price:c.access_type==="free"?"رایگان":c.access_type==="premium"?"با اشتراک ویژه":Number(c.price||0).toLocaleString("fa-IR"),oldPrice:c.old_price?Number(c.old_price).toLocaleString("fa-IR"):"",rating:"—",students:"۰",badge:c.is_featured?"منتخب":"آموزشی",production:c.production_status==="recording"?"در حال ضبط":c.production_status==="preregistration"?"پیش‌ثبت‌نام":"تکمیل ضبط",productionKey:c.production_status,access:c.access_type==="free"?"رایگان":c.access_type==="premium"?"ویژه":c.access_type==="purchase"?"خرید مستقیم":"ویژه یا خرید",accessKey:c.access_type,image:"custom",imageUrl:c.cover_image||undefined,initials:"RADMAN",avatar:(c.instructor?.name||"ر").slice(0,1)})):fallbackCourses;
  const instructors=instructorResponse?instructorResponse.data.map((x:any)=>({slug:x.slug,name:x.name,role:(x.title||"RADMAN INSTRUCTOR").toLocaleUpperCase(),field:x.title||"مدرس آکادمی رادمان",tags:x.expertise||[],image:x.avatar||"/images/ali-author.jpg",alt:`تصویر ${x.name}`})):undefined;
  const whyItems=page.why_academy.items?.length?page.why_academy.items:defaultPageContent.why_academy.items;
  const whyIcons=["⌘","◇","◎","◷","↗","✳"];
  return (
    <>
      <section className="academy-hero">
        <ParticleNetwork />
        <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-14 sm:px-8 lg:min-h-[590px] lg:grid-cols-[1.02fr_.98fr] lg:py-16">
          <div className="relative z-10">
            <div className="academy-kicker"><span className="h-2 w-2 rounded-full bg-[#9B6A2D]" /> {page.hero.eyebrow} <span className="text-[#A7AEAA]">/</span> یادگیری برای آینده</div>
            <h1 className="academy-hero-title mt-7 max-w-[650px] font-black text-[#171918]">{page.hero.title}</h1>
            <p className="mt-5 max-w-xl text-sm leading-9 text-[#68716F] sm:text-base">{page.hero.description}</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link href={page.hero.primary_href} className="academy-button-primary inline-flex items-center gap-3 rounded-xl px-6 py-4 text-sm font-extrabold">{page.hero.primary_label} <span>↗</span></Link><Link href={page.hero.secondary_href} className="inline-flex items-center gap-2 rounded-xl border border-[#171918]/15 bg-white/70 px-6 py-4 text-sm font-bold text-[#333A38] transition hover:border-[#9B6A2D]/50">{page.hero.secondary_label} <span>←</span></Link></div>
            <div className="academy-hero-search"><AcademySearch /></div>

          </div>
          <div className="academy-hero-visual">
            <div className="academy-hero-photo"><img className="academy-hero-image" src={page.hero.image||"https://img.cuppa.ai/content-gen/AlipfjcYc6xpE9EADCDx7YfAgBEuKcEO.webp"} alt={page.hero.image_alt||"فضای آموزشی مدرن و یادگیری گروهی با لپ‌تاپ"} loading="lazy" decoding="async" fetchPriority="low" /><div className="academy-photo-shade"/></div>
            <div className="academy-floating-note"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#E9E0D3] text-lg text-[#9B6A2D]">✳</span><div><p className="text-[10px] text-[#858D89]">هر روز یک قدم جلوتر</p><p className="mt-1 text-xs font-extrabold text-[#252B29]">مسیر رشد تو از اینجا شروع می‌شود</p></div></div>
            <div className="academy-stamp"><span>RADMAN</span><strong>ACADEMY</strong><small>EST. 2026</small></div>
          </div>
        </div>
      </section>

      {page.sections.courses && <section className="academy-course-section">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="academy-section-heading"><div><p className="academy-overline">HANDPICKED FOR YOU</p><h2>آخرین <span>دوره‌های آموزشی</span></h2><p className="academy-section-subtitle">دوره‌هایی برای یادگیری عمیق، تمرین واقعی و پیشرفت حرفه‌ای.</p></div><Link href="/academy/courses" className="academy-more-link">مشاهده همه دوره‌ها <Arrow/></Link></div>
          <AcademyLatestCoursesCarousel courses={courses} />
        </div>
      </section>}

      {page.sections.categories && <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-24">
        <div className="academy-section-heading"><div><p className="academy-overline">EXPLORE TOPICS</p><h2>از کجا شروع <span>می‌کنی؟</span></h2><p className="academy-section-subtitle">دسته مورد علاقه‌ات را انتخاب کن و مسیر یادگیری را بساز.</p></div><Link href="/academy/categories" className="academy-more-link">همه دسته‌بندی‌ها <Arrow/></Link></div>
        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{categories.map((c:any,i:number)=><Link href={`/academy/courses?category=${c.slug}`} key={c.slug} className="academy-category-card group"><span className={`academy-category-icon category-${i}`}>{c.icon}</span><div className="min-w-0 flex-1"><h3 className="text-sm font-extrabold text-[#252B29]">{c.name}</h3><p className="mt-1.5 text-[10px] text-[#858E89]">{c.detail}</p></div><div className="text-left"><span className="text-[9px] font-bold text-[#9B6A2D]">{c.count}</span><p className="mt-2 text-[#9BA29E] transition group-hover:-translate-x-1 group-hover:text-[#9B6A2D]">←</p></div></Link>)}</div>
      </section>}

      {page.sections.why_academy && <section className="academy-why-section" aria-labelledby="academy-why-title">
        <div className="academy-why-shell">
          <div className="academy-why-intro">
            <div className="academy-why-orbit academy-why-orbit-one"/><div className="academy-why-orbit academy-why-orbit-two"/>
            <p className="academy-why-eyebrow"><span/> {page.why_academy.eyebrow||"THE RADMAN DIFFERENCE"}</p>
            <h2 id="academy-why-title">{page.why_academy.title}</h2>
            <p className="academy-why-lead">{page.why_academy.description}</p>
            <div className="academy-why-signature"><span className="academy-why-signature-mark">R</span><span><b>RADMAN ACADEMY</b><small>LEARN WITH PURPOSE. GROW WITH CONFIDENCE.</small></span></div>
            <span className="academy-why-vertical-note">BUILT FOR WHAT'S NEXT</span>
          </div>
          <div className="academy-why-content">
            <div className="academy-why-heading"><span>{page.why_academy.title}</span><p>{page.why_academy.description}</p></div>
            <div className="academy-why-grid">
              {whyItems.map((item:any,index:number)=><article key={index} className={`academy-why-card ${index===0?"academy-why-card-featured":""}`}><span className="academy-why-number">{String(index+1).padStart(2,"0")}</span><span className="academy-why-icon">{whyIcons[index%whyIcons.length]}</span><h3>{item.title}</h3><p>{item.description}</p><span className="academy-why-card-line"/></article>)}
            </div>
            <div className="academy-why-foot"><span><i/> KNOWLEDGE THAT MOVES YOU FORWARD</span><Link href="/academy/courses">مسیر یادگیری‌ات را پیدا کن <Arrow/></Link></div>
          </div>
        </div>
      </section>}

      {page.sections.learning_formats && <section className="academy-learning-section" aria-labelledby="academy-learning-title">
        <div className="academy-learning-shell">
          <div className="academy-learning-intro">
            <p className="academy-learning-eyebrow"><span/> LEARNING, DESIGNED AROUND YOU</p>
            <h2 id="academy-learning-title">با روش خودت<br/><em>یاد بگیر.</em></h2>
            <p>{page.learning_formats?.[0]?.description||"مسیر یادگیری باید با زندگی تو هماهنگ باشد؛ نه برعکس."}</p>
            <div className="academy-learning-note"><span>R</span><div><b>YOUR PACE. YOUR PATH.</b><small>دو شیوه، یک هدف: پیشرفت واقعی</small></div></div>
            <span className="academy-learning-index">02 / LEARNING FORMATS</span>
          </div>
          <div className="academy-learning-options">
            {(page.learning_formats||defaultPageContent.learning_formats).filter((x:any)=>x.enabled).map((format:any,index:number)=><Link key={format.key} href={format.href} className={`academy-learning-card ${format.key==="online"?"academy-learning-live":"academy-learning-video"} group`}>
              <span className="academy-learning-card-number">{String(index+1).padStart(2,"0")}</span>
              <span className="academy-learning-card-top"><span className="academy-learning-symbol">{format.key==="online"?"◉":"▷"}</span><span>{format.key==="online"?"LIVE EXPERIENCE":"ON-DEMAND LEARNING"} <i>↗</i></span></span>
              <span className="academy-learning-card-body"><b>{format.title}</b><small>{format.key==="online"?"کلاس‌های آنلاین و تعاملی":"دوره‌های ویدیویی و آفلاین"}</small><span>{format.description}</span></span>
              <span className="academy-learning-card-bottom"><b>مشاهده و انتخاب مسیر</b><i>←</i></span>
            </Link>)}
          </div>
        </div>
      </section>}


      {/* RADMAN ACADEMY — instructor directory inspired by 7Learn */}
      {page.sections.instructors && (instructors===undefined || instructors.length>0) && <section className="academy-instructors-section" aria-labelledby="academy-instructors-title">
        <div className="academy-instructors-shell">
          <div className="academy-instructors-heading">
            <div>
              <p className="academy-overline">MEET THE PEOPLE WHO BUILD KNOWLEDGE</p>
              <h2 id="academy-instructors-title">از کسانی یاد بگیر که <span>تجربه دارند.</span></h2>
              <p>مدرس‌هایی با دانش تخصصی و نگاه کاربردی به دنیای فناوری و کسب‌وکار.</p>
            </div>
            <Link href="/academy/instructors" className="academy-instructors-all">مشاهده همه اساتید <span>↗</span></Link>
          </div>
          <AcademyInstructorsCarousel teachers={instructors} />
          <div className="academy-instructors-foot"><span><i/> RADMAN ACADEMY · INSTRUCTORS</span><span>مدرس‌های تأییدشده آکادمی رادمان</span></div>
        </div>
      </section>}

      <section className="academy-instructor-section">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_auto] lg:py-20">
          <div><p className="academy-overline">BECOME AN INSTRUCTOR</p><h2 className="mt-4 text-3xl font-black leading-[1.6] text-[#F7F7F4] sm:text-4xl">تجربه‌ات را به <span className="text-[#D9B783]">دانش ماندگار</span> تبدیل کن.</h2><p className="mt-4 max-w-2xl text-sm leading-8 text-white/60">اگر در حوزه تخصصی خود تجربه و مهارت دارید، برای تدریس در آکادمی رادمان درخواست بدهید. پس از بررسی و تأیید، مسیر طراحی و انتشار دوره در اختیارتان قرار می‌گیرد.</p></div>
          <Link href="/academy/teach" className="inline-flex w-fit items-center gap-3 rounded-xl border border-[#D9B783]/50 px-6 py-4 text-xs font-extrabold text-[#E8D2B0] transition hover:bg-[#D9B783]/10">درخواست همکاری به‌عنوان مدرس <span>↗</span></Link>
        </div>
      </section>
      <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8"><div className="academy-final-cta flex flex-col justify-between gap-6 rounded-[24px] p-8 sm:p-11 lg:flex-row lg:items-center"><div><p className="academy-overline">YOUR NEXT STEP STARTS NOW</p><h2 className="mt-3 text-2xl font-black text-[#202624]">آماده‌ای مهارت بعدی‌ات را بسازی؟</h2><p className="mt-2 text-xs leading-7 text-[#707975]">دوره مناسب خودت را پیدا کن و همین امروز شروع کن.</p></div><Link href="/academy/courses" className="academy-button-primary inline-flex w-fit items-center gap-3 rounded-xl px-6 py-4 text-xs font-extrabold">شروع یادگیری <span>↗</span></Link></div></section>
    </>
  );
}
