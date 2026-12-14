"use client";

import { useAdminUser } from "@/components/admin-shell";
import Link from "next/link";

const overview = [
  { label: "مدیریت هدر و منو", detail: "لوگو، لینک‌ها و دکمه‌های سربرگ", icon: "⌘", href: "/admin/content" },
  { label: "مدیریت بخش Hero", detail: "عنوان، توضیحات، تصاویر و کارت‌ها", icon: "✧", href: "/admin/content/hero" },
  { label: "سه بخش شاخص صفحه اصلی", detail: "ABOUT RADMAN، HOW WE WORK و بخش ارتباط", icon: "◉", href: "/admin/homepage-sections" },
  { label: "حوزه‌های تخصصی", detail: "ویرایش صفحه اختصاصی هر خدمت، محتوا و انتشار", icon: "◈", href: "/admin/services" },
  { label: "راهکارهای سازمانی", detail: "مدیریت صفحات سازمانی و بلوک‌های محتوایی", icon: "⌘", href: "/admin/solutions" },
  { label: "کتابخانه رسانه", detail: "تصاویر و فایل‌های مورد استفاده سایت", icon: "▧", href: "/admin/media" },
  { label: "مدیریت وبلاگ", detail: "مقاله‌ها، دسته‌بندی‌ها، تگ‌ها و مطالب منتخب", icon: "✎", href: "/admin/blog" },
  { label: "آکادمی رادمان", detail: "دوره‌ها، اساتید، دسته‌بندی‌ها و طراحی صفحه آموزشی", icon: "✧", href: "/admin/academy" },
];

export default function AdminPage() {
  const user = useAdminUser();
  const firstName = user?.name?.trim().split(/\s+/)[0] || "مدیر";
  const roleLabel = user?.role === "admin" ? "مدیر کل" : "ویراستار";

  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-[26px] border border-[#D4AF37]/20 bg-gradient-to-l from-[#172B43] via-[#122238] to-[#101B2B] p-6 sm:p-9">
        <div className="pointer-events-none absolute -left-12 -top-24 h-64 w-64 rounded-full bg-[#D4AF37]/[.08] blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-1/3 h-40 w-40 rounded-full bg-cyan-500/[.06] blur-3xl" />
        <div className="relative flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div><span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[.07] px-3 py-1.5 text-[10px] text-emerald-300"><i className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> نشست مدیریتی معتبر</span><h1 className="mt-5 text-2xl font-black leading-relaxed text-white sm:text-3xl">خوش آمدید، {firstName}</h1><p className="mt-2 max-w-xl text-xs leading-7 text-slate-400 sm:text-sm">از فضای مدیریت رادمان می‌توانید ساختار و محتوای وب‌سایت را کنترل و به‌روزرسانی کنید.</p></div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/[.08] bg-black/10 px-4 py-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#D4AF37]/10 text-lg text-[#E6C96D]">♙</span><div><p className="text-[10px] text-slate-500">سطح دسترسی</p><p className="mt-1 text-xs font-bold text-slate-200">{roleLabel}</p></div></div>
        </div>
      </section>
      <section>
        <div className="mb-4 flex items-end justify-between"><div><h2 className="text-base font-bold text-slate-100">دسترسی سریع</h2><p className="mt-1.5 text-[11px] text-slate-500">بخش‌هایی که برای مدیریت سایت در نظر گرفته شده‌اند</p></div><span className="text-[10px] text-slate-600" dir="ltr">QUICK ACCESS</span></div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {overview.map((item, index) => <Link key={item.label} href={item.href} className="group relative overflow-hidden rounded-2xl border border-white/[.08] bg-[#101D2D] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/35 hover:bg-[#14243A]">
            <div className="flex items-start justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl border border-[#D4AF37]/15 bg-[#D4AF37]/[.07] text-xl text-[#E6C96D]">{item.icon}</span><span className="text-[10px] tracking-[.16em] text-slate-600" dir="ltr">0{index + 1}</span></div>
            <h3 className="mt-6 text-sm font-bold text-slate-100">{item.label}</h3><p className="mt-2 text-[11px] leading-6 text-slate-500">{item.detail}</p><div className="mt-5 flex items-center gap-2 text-[11px] font-semibold text-[#D4AF37]">ورود به بخش <span className="transition-transform group-hover:-translate-x-1">←</span></div>
          </Link>)}
        </div>
      </section>
      <section className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
        <div className="rounded-2xl border border-white/[.08] bg-[#101D2D] p-5 sm:p-6"><div className="flex items-center justify-between"><h2 className="text-sm font-bold text-slate-100">وضعیت سامانه</h2><span className="text-[9px] tracking-[.18em] text-slate-600" dir="ltr">SYSTEM STATUS</span></div><div className="mt-5 grid gap-3 sm:grid-cols-2"><div className="flex items-center justify-between rounded-xl bg-white/[.025] px-4 py-3"><span className="text-xs text-slate-400">احراز هویت</span><span className="text-[10px] text-emerald-300">فعال</span></div><div className="flex items-center justify-between rounded-xl bg-white/[.025] px-4 py-3"><span className="text-xs text-slate-400">اتصال API</span><span className="text-[10px] text-emerald-300">متصل</span></div><div className="flex items-center justify-between rounded-xl bg-white/[.025] px-4 py-3"><span className="text-xs text-slate-400">نوع نشست</span><span className="text-[10px] text-slate-300">Cookie / Session</span></div><div className="flex items-center justify-between rounded-xl bg-white/[.025] px-4 py-3"><span className="text-xs text-slate-400">نقش حساب</span><span className="text-[10px] text-[#E6C96D]">{roleLabel}</span></div></div></div>
        <div className="rounded-2xl border border-[#D4AF37]/15 bg-gradient-to-br from-[#172B43] to-[#101D2D] p-5 sm:p-6"><p className="text-[10px] tracking-[.18em] text-[#D4AF37]" dir="ltr">NEXT MILESTONE</p><h2 className="mt-4 text-base font-bold text-slate-100">مدیریت محتوای صفحه اصلی</h2><p className="mt-2 text-[11px] leading-7 text-slate-400">در گام بعد، ویرایشگر هدر و بخش Hero را به پایگاه داده متصل می‌کنیم تا تغییرات بدون ویرایش کد در سایت منتشر شوند.</p><div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/[.07]"><div className="h-full w-1/4 rounded-full bg-gradient-to-l from-[#D4AF37] to-[#F0D47A]" /></div><p className="mt-2 text-left text-[9px] text-slate-600" dir="ltr">FOUNDATION 25%</p></div>
      </section>
      <footer className="border-t border-white/[.06] pt-5 text-center text-[10px] text-slate-600">این داشبورد بر اساس نشست کاربری معتبر نمایش داده می‌شود و آمار نمونه‌ای ندارد.</footer>
    </div>
  );
}
