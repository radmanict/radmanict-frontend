const sections: Record<string, { title: string; description: string; tag: string }> = {
  content: { title: "مدیریت محتوای وب‌سایت", description: "در این بخش تنظیمات هدر، منوی اصلی و محتوای بخش Hero صفحه نخست مدیریت خواهد شد.", tag: "CONTENT MANAGEMENT" },
  media: { title: "کتابخانه رسانه", description: "مدیریت تصاویر، فایل‌ها و رسانه‌های مورد استفاده در وب‌سایت رادمان.", tag: "MEDIA LIBRARY" },
  users: { title: "کاربران و دسترسی‌ها", description: "مدیریت حساب‌های مدیریتی، نقش‌ها و سطح دسترسی کاربران.", tag: "ACCESS CONTROL" },
  settings: { title: "تنظیمات سامانه", description: "تنظیمات عمومی و پیکربندی پنل مدیریت رادمان.", tag: "SYSTEM SETTINGS" },
};

export default async function AdminSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const item = sections[section] || { title: "بخش مدیریت", description: "این بخش در حال آماده‌سازی است.", tag: "WORKSPACE" };

  return (
    <section className="overflow-hidden rounded-[26px] border border-white/[.08] bg-[#101D2D]">
      <div className="border-b border-white/[.07] bg-gradient-to-l from-[#172B43] to-[#101D2D] px-6 py-8 sm:px-9 sm:py-10">
        <p className="text-[10px] tracking-[.24em] text-[#D4AF37]" dir="ltr">{item.tag}</p>
        <h1 className="mt-4 text-2xl font-black text-slate-100">{item.title}</h1>
        <p className="mt-3 max-w-2xl text-xs leading-8 text-slate-400 sm:text-sm">{item.description}</p>
      </div>
      <div className="p-6 sm:p-9">
        <div className="flex items-start gap-4 rounded-2xl border border-[#D4AF37]/15 bg-[#D4AF37]/[.045] p-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#D4AF37]/10 text-lg text-[#E6C96D]">✧</span>
          <div><h2 className="text-sm font-bold text-slate-200">زیرساخت پنل آماده است</h2><p className="mt-2 text-xs leading-7 text-slate-400">رابط و احراز هویت این بخش برقرار شده است. ابزارهای ویرایش و ذخیره‌سازی آن در مرحله توسعه بعدی اضافه می‌شوند.</p></div>
        </div>
      </div>
    </section>
  );
}
