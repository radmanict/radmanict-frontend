import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicLocale } from "@/lib/server-locale";

export const instant = false;

const pages: Record<string, { eyebrow: string; title: string; description: string; points: string[] }> = {
  courses: { eyebrow: "فهرست دوره‌ها", title: "دوره‌ای برای قدم بعدی مسیرت پیدا کن.", description: "دوره‌های تخصصی آکادمی در حوزه فناوری، برنامه‌نویسی، شبکه، داده و مدیریت؛ با جست‌وجو و فیلتر بر اساس سطح و شیوه یادگیری.", points: ["دوره‌های ویدیویی فصل‌بندی‌شده", "کلاس‌های آنلاین و تعاملی", "مسیرهای یادگیری تخصصی"] },
  online: { eyebrow: "یادگیری آنلاین", title: "یادگیری زنده، همراه با مدرس.", description: "در کلاس‌های آنلاین شرکت کن، سؤال بپرس و با همراهی مدرس و دیگر فراگیران مهارت‌های تازه بساز.", points: ["جلسات زنده و تعاملی", "تقویم و زمان‌بندی کلاس‌ها", "ظرفیت و وضعیت ثبت‌نام"] },
  video: { eyebrow: "یادگیری ویدیویی", title: "هر زمان، با سرعت خودت یاد بگیر.", description: "دوره‌های ویدیویی با فصل‌ها و جلسه‌های مرتب، امکان ادامه یادگیری از آخرین نقطه و دسترسی متناسب با ثبت‌نام.", points: ["ساختار فصل و جلسه", "ثبت میزان پیشرفت", "دسترسی پس از ثبت‌نام"] },
  categories: { eyebrow: "مسیرهای یادگیری", title: "مسیر یادگیری متناسب با هدفت.", description: "حوزه تخصصی، سطح فعلی و هدف حرفه‌ای خودت را مشخص کن و مسیر مناسب را انتخاب کن.", points: ["برنامه‌نویسی و توسعه", "شبکه و زیرساخت", "هوش مصنوعی و مدیریت"] },
  corporate: { eyebrow: "آموزش سازمانی", title: "برای رشد تیم، مسیر یادگیری اختصاصی بسازید.", description: "آکادمی رادمان برای سازمان‌ها مسیرهای آموزشی متناسب با اهداف کسب‌وکار، ارزیابی مهارت و توانمندسازی سرمایه انسانی طراحی می‌کند.", points: ["نیازسنجی آموزشی سازمان", "طراحی مسیر و محتوای اختصاصی", "ارزیابی و گزارش پیشرفت تیم"] },
  instructors: { eyebrow: "مدرسان آکادمی", title: "با تجربه مدرس‌ها، حرفه‌ای‌تر یاد بگیر.", description: "پروفایل مدرس‌ها، سوابق، تخصص‌ها و دوره‌های منتشرشده آن‌ها در این بخش معرفی می‌شود.", points: ["سوابق و تخصص", "دوره‌های ارائه‌شده", "امتیاز و بازخورد فراگیران"] },
  teach: { eyebrow: "همکاری با رادمان", title: "دانشت را با دیگران به اشتراک بگذار.", description: "برای همکاری آموزشی درخواست بده. پس از بررسی رزومه و نمونه تدریس و تأیید آکادمی، امکان طراحی و انتشار دوره در اختیارت قرار می‌گیرد.", points: ["ثبت درخواست مدرس", "بررسی و تأیید تخصص", "طراحی و انتشار دوره"] },
  login: { eyebrow: "خوش آمدید", title: "به مسیر یادگیری‌ات برگرد.", description: "ورود دانشجو و مدرس پس از تکمیل سامانه احراز هویت امن و اتصال به سرویس حساب کاربری فعال می‌شود.", points: ["حساب دانشجو و مدرس", "بازیابی رمز عبور", "مدیریت دوره‌ها و پیشرفت"] },
  register: { eyebrow: "عضویت در آکادمی رادمان", title: "شروع یک مسیر تازه.", description: "ثبت‌نام دانشجو و مدرس با فرایندهای مجزا، تأیید اطلاعات و اتصال به سامانه پرداخت در مرحله پیاده‌سازی قرار دارد.", points: ["ثبت‌نام دانشجو", "درخواست همکاری مدرس", "اتصال به پرداخت امن"] },
};

export default async function AcademySectionPlaceholder({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  if (slug.length !== 1 || !pages[slug[0]]) notFound();
  const page = pages[slug[0]];
  const locale = await getPublicLocale();
  const englishPages: Record<string, {eyebrow:string;title:string;description:string;points:string[]}> = {
    courses:{eyebrow:"COURSE CATALOG",title:"Find the right course for your next step.",description:"Explore Radman Academy courses in technology, software development, networking, data and management. Filter learning paths by level and format.",points:["Structured on-demand video courses","Live and interactive classes","Specialized learning paths"]},
    online:{eyebrow:"LIVE LEARNING",title:"Learn live, alongside expert instructors.",description:"Join online classes, ask questions and build practical skills with guidance from instructors and fellow learners.",points:["Live interactive sessions","Class calendar and schedules","Enrollment capacity and status"]},
    video:{eyebrow:"ON-DEMAND LEARNING",title:"Learn anytime, at your own pace.",description:"Follow structured video courses, continue where you left off and access lessons according to your enrollment.",points:["Organized chapters and lessons","Learning progress tracking","Enrollment-based access"]},
    categories:{eyebrow:"LEARNING PATHS",title:"A learning path built around your goals.",description:"Choose your field, current skill level and professional goals to find the right learning path.",points:["Software development","Networking and infrastructure","Artificial intelligence and management"]},
    corporate:{eyebrow:"CORPORATE LEARNING",title:"Build a dedicated learning path for your team.",description:"Radman Academy designs tailored learning programs around business goals, skills assessment and workforce development.",points:["Organizational training needs analysis","Custom learning paths and content","Team progress and evaluation reports"]},
    instructors:{eyebrow:"OUR INSTRUCTORS",title:"Learn from experienced professionals.",description:"Meet our instructors and explore their backgrounds, areas of expertise and published courses.",points:["Professional experience and expertise","Published courses","Learner ratings and feedback"]},
    teach:{eyebrow:"TEACH WITH RADMAN",title:"Share your knowledge with others.",description:"Apply to teach at Radman Academy. After your profile and teaching sample are reviewed and approved, you can design and publish courses.",points:["Instructor application","Expertise review and approval","Course design and publishing"]},
    login:{eyebrow:"WELCOME BACK",title:"Continue your learning journey.",description:"Student and instructor sign-in will be enabled after the secure identity and account services are connected.",points:["Student and instructor accounts","Password recovery","Course and progress management"]},
    register:{eyebrow:"JOIN RADMAN ACADEMY",title:"Start a new learning journey.",description:"Separate student and instructor registration, profile review and secure payment integration are being developed.",points:["Student registration","Instructor applications","Secure payment integration"]}
  };
  const content = locale === "en" ? englishPages[slug[0]] : page;
  return (
    <section lang={locale} dir={locale === "en" ? "ltr" : "rtl"} className="relative min-h-[68vh] overflow-hidden bg-[#F7F7F4] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
        <div>
          <p className="academy-overline">{content.eyebrow}</p>
          <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.5] text-[#171918] sm:text-5xl">{content.title}</h1>
          <p className="mt-6 max-w-2xl text-sm leading-9 text-[#68716F]">{content.description}</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/academy/courses" className="academy-button-primary inline-flex items-center gap-3 rounded-xl px-5 py-3.5 text-xs font-extrabold">{locale === "en" ? "Explore courses" : "کاوش دوره‌ها"} <span>↗</span></Link><Link href="/academy" className="inline-flex items-center gap-2 rounded-xl border border-[#171918]/15 px-5 py-3.5 text-xs font-bold text-[#454B4B]">{locale === "en" ? "Back to Academy" : "بازگشت به آکادمی"} <span>←</span></Link></div>
        </div>
        <div className="rounded-[24px] border border-[#171918]/[.08] bg-white p-7 shadow-[0_20px_60px_rgba(23,25,24,.06)]"><p className="text-[10px] font-black tracking-[.18em] text-[#9B6A2D]">{locale === "en" ? "WHAT YOU WILL FIND" : "در این بخش چه می‌یابید"}</p><ul className="mt-6 space-y-5">{content.points.map((point,i)=><li key={point} className="flex items-center gap-3 text-sm font-bold text-[#303835]"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#F0F1EE] text-xs font-black text-[#9B6A2D]">0{i+1}</span>{point}</li>)}</ul><div className="mt-7 border-t border-[#171918]/[.08] pt-5 text-[10px] leading-6 text-[#929A95]">{locale === "en" ? "This area is being developed. Live information and features will become available as Academy services are connected." : "این بخش در مرحله توسعه محصول قرار دارد؛ اطلاعات و امکانات واقعی پس از اتصال سرویس‌های آکادمی فعال می‌شوند."}</div></div>
      </div>
    </section>
  );
}
