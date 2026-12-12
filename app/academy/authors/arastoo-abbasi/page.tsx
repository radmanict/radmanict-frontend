import Link from "next/link";
import SiteHeader from "@/components/site-header";

export default function BlogAuthorProfile() {
  return (
    <main className="min-h-screen bg-[#f3f6f7] text-[#172f43]" dir="rtl">
      <SiteHeader />
      <section className="mx-auto max-w-5xl px-5 pb-24 pt-16 sm:px-8">
        <Link href="/" className="text-sm font-semibold text-[#087f91] hover:underline">بازگشت به صفحه اصلی</Link>
        <div className="mt-8 overflow-hidden rounded-3xl border border-[#dce6ea] bg-white shadow-[0_18px_55px_rgba(24,53,74,.08)]">
          <div className="h-2 bg-gradient-to-l from-[#087f91] via-[#1b50b2] to-[#d4af37]" />
          <div className="flex flex-col gap-6 p-7 sm:flex-row sm:items-center sm:p-10">
            <img src="https://static.roocket.ir/images/avatar/2024/6/3/qNljtY1edz70ebJRCsvRisMfMHmib1PXtmRQJ7.png" alt="ارسطو عباسی" className="h-24 w-24 rounded-full border-4 border-[#e7f2f4] object-cover shadow-md" />
            <div>
              <p className="mb-2 text-xs font-bold tracking-wider text-[#087f91]">نویسنده وبلاگ رادمان</p>
              <h1 className="text-2xl font-black leading-relaxed">ارسطو عباسی</h1>
              <p className="mt-2 max-w-2xl text-sm leading-8 text-[#647587]">نویسنده مطالب منتخب حوزه برنامه‌نویسی، فناوری و تجربه‌های توسعه نرم‌افزار.</p>
            </div>
          </div>
          <div className="border-t border-[#e8eef1] px-7 py-6 sm:px-10">
            <h2 className="text-lg font-extrabold">درباره نویسنده</h2>
            <p className="mt-3 text-sm leading-8 text-[#647587]">در این صفحه، پروفایل نویسنده و مطالب منتشرشده او در وبلاگ رادمان نمایش داده می‌شود. این بخش برای تکمیل با اطلاعات تأییدشده نویسنده آماده شده است.</p>
            <Link href="/academy/blog" className="mt-5 inline-flex rounded-lg bg-[#087f91] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#076b7a]">مشاهده مطالب وبلاگ</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
