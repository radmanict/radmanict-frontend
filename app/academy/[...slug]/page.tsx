import Link from "next/link";
import { notFound } from "next/navigation";

const pages: Record<string, { eyebrow: string; title: string; description: string }> = {
  courses: { eyebrow: "COURSE CATALOG", title: "کتابخانه دوره‌های آکادمی", description: "فهرست دوره‌ها، جست‌وجو و فیلترهای تخصصی در گام بعدی به محتوای واقعی متصل می‌شوند." },
  online: { eyebrow: "LIVE LEARNING", title: "کلاس‌های آنلاین", description: "برنامه کلاس‌های زنده، ظرفیت، زمان‌بندی و فرایند ثبت‌نام آنلاین در حال طراحی است." },
  video: { eyebrow: "ON-DEMAND LEARNING", title: "آموزش‌های ویدیویی", description: "دوره‌های ضبط‌شده با ساختار فصل و جلسه، پیشرفت یادگیری و پخش امن ویدیو در این بخش ارائه خواهند شد." },
  categories: { eyebrow: "LEARNING PATHS", title: "دسته‌بندی‌های آموزشی", description: "مسیرهای یادگیری بر اساس حوزه تخصصی، سطح و هدف آموزشی در این بخش گردآوری می‌شوند." },
  instructors: { eyebrow: "OUR INSTRUCTORS", title: "مدرس‌های آکادمی", description: "پروفایل حرفه‌ای مدرس‌ها، سوابق، تخصص‌ها و دوره‌های منتشرشده آن‌ها در این بخش نمایش داده خواهد شد." },
  teach: { eyebrow: "TEACH WITH RADMAN", title: "همکاری به‌عنوان مدرس", description: "سامانه درخواست همکاری، بارگذاری رزومه و نمونه تدریس، بررسی و تأیید صلاحیت مدرس‌ها در مرحله بعد پیاده‌سازی می‌شود." },
  login: { eyebrow: "STUDENT & INSTRUCTOR ACCESS", title: "ورود به حساب کاربری", description: "سامانه احراز هویت امن دانشجو و مدرس در مرحله مستقل خود، همراه با بازیابی رمز عبور و مدیریت نشست‌ها توسعه خواهد یافت." },
  register: { eyebrow: "JOIN RADMAN ACADEMY", title: "ساخت حساب کاربری", description: "ثبت‌نام دانشجو و مدرس با فرایندهای مجزا و کنترل‌شده در مرحله بعد فعال می‌شود." },
};

export default async function AcademySectionPlaceholder({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  if (slug.length !== 1 || !pages[slug[0]]) notFound();
  const page = pages[slug[0]];
  return (
    <section className="relative min-h-[68vh] overflow-hidden px-5 py-24 sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full border border-[#D7BD78]/10" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-start justify-center">
        <p className="academy-section-kicker">{page.eyebrow}</p>
        <h1 className="mt-7 max-w-3xl text-4xl font-black leading-[1.5] text-white sm:text-5xl">{page.title}</h1>
        <p className="mt-6 max-w-2xl text-sm leading-9 text-[#9AABBD]">{page.description}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <span className="rounded-full border border-[#D7BD78]/25 bg-[#D7BD78]/[.07] px-4 py-2 text-[11px] font-bold text-[#E4D19A]">در حال توسعه</span>
          <Link href="/academy" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-xs font-bold text-white transition hover:border-[#D7BD78]/50 hover:text-[#E4D19A]">بازگشت به صفحه آکادمی <span>←</span></Link>
        </div>
      </div>
    </section>
  );
}
