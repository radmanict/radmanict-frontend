import Link from "next/link";
import { notFound } from "next/navigation";

export const instant = false;
import AcademyCourseActions from "@/components/academy-course-actions";

const courses = {
  "laravel-from-zero-to-product": {
    title: "آموزش جامع Laravel؛ از پایه تا ساخت محصول واقعی",
    category: "برنامه‌نویسی وب", teacher: "تیم آموزشی رادمان", level: "متوسط", lessons: "۴۸ جلسه", duration: "۱۸ ساعت", price: "۱٬۴۹۰٬۰۰۰", oldPrice: "۱٬۹۹۰٬۰۰۰", rating: "۴.۹", students: "۲۴۸", badge: "پرفروش", production: "در حال ضبط", productionKey: "recording", access: "ویژه", accessKey: "premium", cover: "cover-laravel", intro: "از مفاهیم پایه تا طراحی و پیاده‌سازی یک محصول واقعی با Laravel؛ همراه با تمرین‌های مرحله‌ای، معماری تمیز و تجربه نزدیک به پروژه‌های سازمانی.", outcomes: ["ساخت API امن و استاندارد", "طراحی ساختار حرفه‌ای پروژه", "کار با احراز هویت، دیتابیس و صف‌ها", "استقرار و آماده‌سازی محصول"], chapters: ["شروع مسیر و آماده‌سازی محیط", "مبانی Laravel و معماری پروژه", "پایگاه داده، مدل‌ها و روابط", "احراز هویت و طراحی API", "ساخت یک محصول واقعی", "تست، امنیت و استقرار"]
  },
  "enterprise-network-engineering": {
    title: "مهندسی شبکه و پیاده‌سازی زیرساخت سازمانی",
    category: "شبکه و زیرساخت", teacher: "دپارتمان شبکه رادمان", level: "پیشرفته", lessons: "۳۲ جلسه", duration: "۱۲ ساعت", price: "۱٬۸۹۰٬۰۰۰", oldPrice: "", rating: "۴.۸", students: "۱۶۲", badge: "پروژه‌محور", production: "پیش‌ثبت‌نام", productionKey: "preregistration", access: "ویژه", accessKey: "premium", cover: "cover-network", intro: "طراحی و پیاده‌سازی زیرساخت شبکه سازمانی را با نگاه عملیاتی، مستندسازی و سناریوهای واقعی یاد بگیرید.", outcomes: ["طراحی توپولوژی شبکه سازمانی", "تقسیم‌بندی و مدیریت VLAN", "پایش، عیب‌یابی و مستندسازی", "اصول امنیت و پایداری زیرساخت"], chapters: ["مبانی طراحی شبکه سازمانی", "سوئیچینگ و مسیریابی", "VLAN و سرویس‌های شبکه", "امنیت و کنترل دسترسی", "مانیتورینگ و عیب‌یابی"]
  },
  "ai-data-for-managers": {
    title: "هوش مصنوعی و تحلیل داده برای مدیران",
    category: "هوش مصنوعی", teacher: "آکادمی رادمان", level: "مقدماتی", lessons: "۲۴ جلسه", duration: "۹ ساعت", price: "۹۹۰٬۰۰۰", oldPrice: "", rating: "۴.۹", students: "۳۱۹", badge: "جدید", production: "تکمیل ضبط", productionKey: "completed", access: "رایگان", accessKey: "free", cover: "cover-ai", intro: "با مفاهیم هوش مصنوعی، تحلیل داده و کاربردهای مدیریتی آن آشنا شوید و تصمیم‌گیری داده‌محور را وارد کسب‌وکار کنید.", outcomes: ["شناخت کاربردهای AI در سازمان", "تحلیل داده برای تصمیم‌گیری", "طراحی شاخص‌ها و داشبورد مدیریتی", "ارزیابی فرصت‌های تحول دیجیتال"], chapters: ["نگاه مدیریتی به هوش مصنوعی", "مبانی داده و تحلیل", "کاربردهای هوش مصنوعی", "داشبورد و تصمیم‌گیری داده‌محور"]
  }
} as const;

type CourseSlug = keyof typeof courses;

export default async function AcademyCoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(slug in courses)) notFound();
  const course = courses[slug as CourseSlug];

  return (
    <div className="academy-course-detail-page bg-[#F7F7F4]">
      <div className="mx-auto max-w-[1320px] px-5 pb-16 pt-8 sm:px-8 lg:pb-24">
        <nav aria-label="مسیر صفحه" className="mb-8 flex flex-wrap items-center gap-2 text-[10px] font-semibold text-[#8A928E]">
          <Link href="/academy" className="hover:text-[#9B6A2D]">آکادمی</Link><span>/</span><Link href="/academy/courses" className="hover:text-[#9B6A2D]">دوره‌ها</Link><span>/</span><span className="text-[#9B6A2D]">{course.category}</span>
        </nav>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div className="min-w-0">
            <div className={`course-hero relative flex min-h-[340px] items-end overflow-hidden rounded-[26px] p-7 sm:min-h-[430px] sm:p-10 ${course.cover}`}>
              <div className="course-hero-shade absolute inset-0"/>
              <div className="course-hero-art" aria-hidden="true">
                <div className="course-hero-orbit course-hero-orbit-one"/>
                <div className="course-hero-orbit course-hero-orbit-two"/>
                <div className="course-hero-emblem"><span>L</span><i/><b/></div>
                <div className="course-hero-art-label" dir="ltr"><span>RADMAN</span><strong>01</strong><small>BACKEND / ENGINEERING</small></div>
              </div>
              <div className="course-hero-copy relative z-10 max-w-3xl text-white">
                <div className="course-hero-kicker"><span className="course-hero-kicker-dot"/><span>RADMAN ACADEMY</span><i/> PROFESSIONAL LEARNING PATH</div>
                <div className="mt-5 flex flex-wrap gap-2"><span className="academy-detail-pill">{course.production}</span><span className="academy-detail-pill">{course.access}</span><span className="academy-detail-pill">{course.category}</span></div>
                <h1 className="mt-5 text-2xl font-black leading-[1.8] sm:text-4xl">{course.title}</h1>
                <p className="mt-3 max-w-2xl text-xs leading-8 text-white/75 sm:text-sm">{course.intro}</p>
                <div className="course-hero-facts mt-6 flex flex-wrap items-center gap-x-6 gap-y-2"><span><b>{course.lessons}</b> <i>جلسه آموزشی</i></span><span><b>{course.duration}</b> <i>محتوای تخصصی</i></span><span><b>★ {course.rating}</b> <i>امتیاز فراگیران</i></span></div>
              </div>
              <span className="course-hero-brand absolute left-6 top-6" dir="ltr">RADMAN <b>ACADEMY</b></span>
            </div>

            <div className="course-meta-strip mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#171918]/[.07] bg-white p-4 sm:px-6">
              <div className="course-instructor flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#EAE5DC] font-black text-[#9B6A2D]">ر</span><div><p className="text-[9px] text-[#929A95]">مدرس دوره</p><p className="mt-1 text-xs font-extrabold text-[#303835]">{course.teacher}</p></div></div>
              <div className="course-meta-stats flex items-center gap-4 text-[10px] text-[#737D78]"><span>★ <b className="text-[#9B6A2D]">{course.rating}</b></span><span>{course.students} دانشجو</span><span>{course.level}</span></div>
            </div>

            <nav className="academy-detail-tabs mt-7" aria-label="بخش‌های دوره"><a href="#course-description">توضیحات دوره</a><a href="#course-guarantee">ضمانت و پشتیبانی</a><a href="#course-curriculum">جلسات دوره</a><a href="#course-reviews">دیدگاه و پرسش</a></nav>
            <section id="course-description" className="academy-detail-panel mt-6">
              <p className="academy-overline">ABOUT THIS COURSE</p><h2 className="mt-3 text-xl font-black text-[#202624]">در این دوره چه چیزی یاد می‌گیرید؟</h2>
              <p className="mt-4 text-sm leading-9 text-[#68716F]">{course.intro}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">{course.outcomes.map((item) => <div key={item} className="course-outcome flex items-center gap-3 rounded-xl bg-[#F7F7F4] p-3 text-xs font-semibold text-[#414A46]"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#E9E0D3] text-[10px] font-black text-[#9B6A2D]">✓</span>{item}</div>)}</div>
            </section>

            <section id="course-curriculum" className="academy-detail-panel mt-6">
              <p className="academy-overline">COURSE CURRICULUM</p><h2 className="mt-3 text-xl font-black text-[#202624]">سرفصل‌ها و محتوای دوره</h2>
              <p className="mt-2 text-xs leading-7 text-[#8A928E]">ساختار دوره به‌صورت فصل‌بندی‌شده طراحی شده تا مسیر یادگیری روشن و قابل پیگیری باشد.</p>
              <div className="mt-6 divide-y divide-[#171918]/[.07]">{course.chapters.map((chapter, index) => <div key={chapter} className="course-chapter-row flex items-center gap-4 py-4"><span className="text-[10px] font-black text-[#B18A5A]">۰{index + 1}</span><span className="flex-1 text-xs font-bold text-[#3A433F]">{chapter}</span><span className="text-[10px] text-[#A0A7A3]">فصل {index + 1}</span></div>)}</div>
            </section>

            <section id="course-guarantee" className="academy-detail-panel mt-5"><p className="academy-overline">LEARNING SUPPORT</p><h2 className="mt-3 text-xl font-black text-[#202624]">پشتیبانی و ضمانت یادگیری</h2><p className="mt-4 text-sm leading-8 text-[#68716F]">مسیر یادگیری شفاف، فصل‌بندی منظم و پشتیبانی آموزشی برای همراهی شما در طول دوره پیش‌بینی شده است. شرایط دقیق ضمانت هر دوره پس از تعیین سیاست‌های آموزشی رادمان در همین بخش درج می‌شود.</p></section>
            <section id="course-reviews" className="academy-detail-panel mt-5"><p className="academy-overline">STUDENT FEEDBACK</p><h2 className="mt-3 text-xl font-black text-[#202624]">دیدگاه و پرسش فراگیران</h2><p className="course-review-note mt-4 rounded-xl bg-[#F7F7F4] p-5 text-xs leading-8 text-[#77817B]">ثبت دیدگاه و امتیازدهی پس از راه‌اندازی حساب کاربری آکادمی فعال می‌شود.</p></section>
            <section className="course-action-panel mt-6 rounded-2xl border border-[#171918]/[.07] bg-white p-6 sm:p-8">
              <p className="academy-overline">YOUR LEARNING LIST</p><h2 className="mt-3 text-xl font-black text-[#202624]">این دوره را به علاقه‌مندی‌هایت اضافه کن</h2><p className="mt-2 text-xs leading-7 text-[#818B85]">برای دسترسی سریع‌تر، دوره را نشان‌گذاری کن یا اگر برایت مفید است آن را لایک کن.</p>
              <div className="mt-5"><AcademyCourseActions courseId={slug} initialLikes={Number(course.students) + 38}/></div>
            </section>
          </div>

          <aside className="course-sidebar lg:sticky lg:top-28">
            <div className="academy-enroll-card course-enroll-card rounded-[22px] border border-[#171918]/[.07] bg-white p-6 shadow-[0_18px_55px_rgba(23,25,24,.06)]">
              <div className="flex items-center justify-between"><span className={`academy-aside-state ${course.productionKey}`}>{course.production}</span><span className="text-[10px] text-[#9B6A2D]">★ {course.rating} / ۵</span></div>
              <div className="mt-6">{course.oldPrice && <del className="text-xs text-[#A6ACA8]">{course.oldPrice} تومان</del>}<p className="mt-1 text-2xl font-black text-[#202624]">{course.accessKey === "free" ? "رایگان" : <>{course.price}<span className="mr-2 text-[10px] font-semibold text-[#89918D]">تومان</span></>}</p></div>
              <button type="button" disabled className="mt-6 w-full cursor-not-allowed rounded-xl bg-[#171918] px-5 py-4 text-xs font-extrabold text-white opacity-80">ثبت‌نام و خرید دوره · به‌زودی</button>
              <p className="mt-3 text-center text-[9px] leading-6 text-[#9AA19D]">درگاه پرداخت و ثبت‌نام پس از اتصال بک‌اند فعال خواهد شد.</p>
              <div className="my-6 h-px bg-[#171918]/[.08]"/>
              <h2 className="text-xs font-black text-[#303835]">جزئیات دوره</h2>
              <div className="mt-4 space-y-4 text-[11px] text-[#707975]"><div className="flex justify-between"><span>تعداد جلسات</span><b className="text-[#303835]">{course.lessons}</b></div><div className="flex justify-between"><span>مدت آموزش</span><b className="text-[#303835]">{course.duration}</b></div><div className="flex justify-between"><span>سطح دوره</span><b className="text-[#303835]">{course.level}</b></div><div className="flex justify-between"><span>تعداد دانشجو</span><b className="text-[#303835]">{course.students}</b></div><div className="flex justify-between"><span>نوع دسترسی</span><b className="text-[#303835]">{course.access}</b></div></div>
              <div className="mt-6 rounded-xl bg-[#F7F7F4] p-4 text-[10px] leading-7 text-[#77817B]">پس از خرید، دسترسی به فصل‌ها و جلسه‌های دوره در پنل کاربری شما قرار می‌گیرد.</div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
