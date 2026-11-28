"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AdminUser, adminLogout, getAdminUser } from "@/lib/admin-api";

const AdminUserContext = createContext<AdminUser | null>(null);
export const useAdminUser = () => useContext(AdminUserContext);

const navigation = [
  { href: "/admin", label: "نمای کلی", icon: "▦", exact: true },
  { href: "/admin/media", label: "کتابخانه رسانه", icon: "▧" },
  { href: "/admin/users", label: "کاربران و دسترسی", icon: "♙" },
  { href: "/admin/settings", label: "تنظیمات", icon: "⚙" },
];

const contentSections = [
  { href: "/admin/content#header", label: "هدر و منوی اصلی", english: "HEADER", number: "01", icon: "⌑", active: true },
  { href: "/admin/content#hero", label: "بخش اصلی صفحه", english: "HERO SECTION", number: "02", icon: "✧", active: true },
];
const comingSoon = ["خدمات و راهکارها", "درباره رادمان", "نمونه‌کارها و پروژه‌ها", "وبلاگ و مقالات", "تماس با ما"];

function BrandMark() {
  return <div className="relative grid h-12 w-12 place-items-center overflow-hidden rounded-[17px] border border-[#D4AF37]/35 bg-gradient-to-br from-[#29496A] via-[#142B43] to-[#081421] shadow-[0_8px_28px_rgba(0,0,0,.3)]"><span className="absolute inset-1 rounded-[12px] border border-white/[.07]" /><span className="relative text-[25px] font-black text-[#E8CD79]">R</span></div>;
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLogin = pathname === "/admin/login";
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(!isLogin);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [contentOpen, setContentOpen] = useState(pathname.startsWith("/admin/content"));
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (isLogin) return;
    let active = true;
    getAdminUser()
      .then((result) => { if (active) setUser(result.data.user); })
      .catch(() => { if (active) router.replace("/admin/login"); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [isLogin, router]);

  useEffect(() => {
    if (pathname.startsWith("/admin/content")) setContentOpen(true);
  }, [pathname]);

  async function logout() {
    setSigningOut(true);
    try { await adminLogout(); } catch { /* Session may already have expired. */ }
    router.replace("/admin/login");
    router.refresh();
  }

  if (isLogin) return <>{children}</>;
  if (loading || !user) {
    return <div dir="rtl" data-admin-ui className="grid min-h-screen place-items-center bg-[#080F1B] text-slate-200"><div className="text-center"><div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-[#D4AF37]/25 border-t-[#D4AF37]" /><p className="text-sm text-slate-400">در حال بررسی دسترسی شما...</p></div></div>;
  }

  return (
    <AdminUserContext.Provider value={user}>
      <div dir="rtl" data-admin-ui className="min-h-screen bg-[#080F1B] text-slate-200">
        {mobileOpen && <button aria-label="بستن منو" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden" />}
        <aside className={`fixed inset-y-0 right-0 z-50 flex w-[290px] flex-col border-l border-white/[.07] bg-[#0B1726] shadow-[18px_0_60px_rgba(0,0,0,.18)] transition-transform duration-300 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}`}>
          <div className="relative flex h-[98px] items-center gap-3 border-b border-white/[.07] px-6">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-[#D4AF37]/60 to-transparent" />
            <BrandMark />
            <div dir="ltr"><p className="text-[15px] font-black tracking-[.2em] text-white">RADMAN ICT</p><p className="mt-1.5 text-[9px] tracking-[.3em] text-[#D4AF37]">CONTROL CENTER</p></div>
          </div>

          <div className="px-4 pt-7">
            <p className="px-3 text-[9px] font-bold tracking-[.24em] text-slate-600">WORKSPACE</p>
            <nav className="mt-3 grid gap-1.5">
              {navigation.slice(0, 1).map((item) => {
                const active = pathname === item.href;
                return <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`group flex items-center gap-3 rounded-[14px] px-4 py-3.5 text-[12px] transition-all duration-200 ${active ? "border border-[#D4AF37]/20 bg-gradient-to-l from-[#D4AF37]/[.13] to-[#D4AF37]/[.035] font-bold text-[#E8CD79] shadow-[inset_0_1px_0_rgba(255,255,255,.035)]" : "text-slate-400 hover:bg-white/[.045] hover:text-white"}`}>
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/[.045] text-base">{item.icon}</span>{item.label}
                  {active && <span className="mr-auto h-1.5 w-1.5 rounded-full bg-[#E8CD79] shadow-[0_0_10px_#D4AF37]" />}
                </Link>;
              })}

              <div className={`overflow-hidden rounded-[16px] border transition-all duration-300 ${pathname.startsWith("/admin/content") ? "border-[#D4AF37]/20 bg-[#D4AF37]/[.035]" : "border-transparent"}`}>
                <button type="button" aria-expanded={contentOpen} onClick={() => setContentOpen((value) => !value)} className={`flex w-full items-center gap-3 rounded-[14px] px-4 py-3.5 text-right text-[12px] transition-all ${pathname.startsWith("/admin/content") ? "font-bold text-[#E8CD79]" : "text-slate-400 hover:bg-white/[.045] hover:text-white"}`}>
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/[.045] text-base">▤</span>
                  <span className="flex-1">محتوای وب‌سایت</span>
                  <span className={`text-[11px] transition-transform duration-300 ${contentOpen ? "rotate-180 text-[#D4AF37]" : "text-slate-500"}`}>⌄</span>
                </button>
                <div className={`grid transition-all duration-300 ${contentOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="min-h-0 overflow-hidden">
                    <div className="mr-[29px] mb-2 border-r border-white/[.09] pr-3">
                      {contentSections.map((section) => {
                        const active = typeof window !== "undefined" && pathname.startsWith("/admin/content") && (section.number === "01" ? window.location.hash === "#header" || !window.location.hash : window.location.hash === "#hero");
                        return <Link key={section.number} href={section.href} onClick={() => setMobileOpen(false)} className={`group mb-1 flex items-center gap-2.5 rounded-xl px-3 py-2.5 transition-all ${active ? "bg-[#D4AF37]/[.09] text-[#E8CD79]" : "text-slate-400 hover:bg-white/[.04] hover:text-slate-100"}`}>
                          <span className="grid h-6 w-6 place-items-center rounded-lg border border-white/[.07] bg-[#101F30] text-[13px]">{section.icon}</span>
                          <span className="min-w-0 flex-1"><span className="block text-[11px] font-semibold">{section.label}</span><span dir="ltr" className="mt-0.5 block text-[8px] tracking-[.16em] text-slate-600">{section.english}</span></span>
                          <span className="text-[9px] tabular-nums text-slate-600">{section.number}</span>
                        </Link>;
                      })}
                      <div className="mt-2 border-t border-white/[.06] pt-2">
                        <p className="px-3 pb-2 text-[8px] font-bold tracking-[.16em] text-slate-600">COMING SOON</p>
                        {comingSoon.map((label) => <div key={label} className="flex items-center gap-2.5 px-3 py-2 text-[10px] text-slate-600"><span className="grid h-6 w-6 place-items-center rounded-lg border border-white/[.04] text-[10px]">○</span><span className="flex-1">{label}</span><span className="text-[8px]">بعداً</span></div>)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {navigation.slice(1).map((item) => {
                const active = pathname.startsWith(item.href);
                return <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`group flex items-center gap-3 rounded-[14px] px-4 py-3.5 text-[12px] transition-all ${active ? "border border-[#D4AF37]/15 bg-[#D4AF37]/[.08] font-bold text-[#E8CD79]" : "text-slate-400 hover:bg-white/[.045] hover:text-white"}`}>
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/[.045] text-base">{item.icon}</span>{item.label}
                  {active && <span className="mr-auto h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />}
                </Link>;
              })}
            </nav>
          </div>

          <div className="mt-auto p-4">
            <div className="relative overflow-hidden rounded-[18px] border border-white/[.08] bg-gradient-to-br from-[#142A40] to-[#0A1522] p-4">
              <div className="pointer-events-none absolute -left-8 -top-10 h-24 w-24 rounded-full bg-[#D4AF37]/[.07] blur-2xl" />
              <div className="relative flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/10 text-sm font-bold text-[#E8CD79]">{user.name.slice(0, 1).toUpperCase()}</span><div className="min-w-0"><p className="truncate text-xs font-bold text-slate-100">{user.name}</p><p className="mt-1 truncate text-[10px] text-slate-500">{user.email}</p></div></div>
              <div className="relative mt-4 flex items-center justify-between border-t border-white/[.07] pt-3"><span className="text-[10px] text-slate-500">{user.role === "admin" ? "مدیر کل" : "ویراستار"}</span><button disabled={signingOut} onClick={logout} className="text-[11px] text-rose-300 transition hover:text-rose-200 disabled:opacity-50">{signingOut ? "..." : "خروج از حساب"}</button></div>
            </div>
            <p className="mt-4 text-center text-[8px] tracking-[.2em] text-slate-700" dir="ltr">RADMAN ICT · ADMIN 1.1</p>
          </div>
        </aside>

        <div className="min-h-screen lg:mr-[290px]">
          <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/[.07] bg-[#080F1B]/85 px-4 backdrop-blur-2xl sm:px-7 lg:px-9">
            <div className="flex items-center gap-3"><button onClick={() => setMobileOpen(true)} className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 lg:hidden" aria-label="باز کردن منو">☰</button><div><p className="text-[9px] tracking-[.22em] text-slate-600" dir="ltr">RADMAN / ADMIN</p><p className="mt-1 text-sm font-bold text-slate-100">{pathname === "/admin" ? "داشبورد مدیریت" : pathname.startsWith("/admin/content") ? "استودیوی محتوای وب‌سایت" : "مدیریت رادمان"}</p></div></div>
            <div className="flex items-center gap-2 sm:gap-4"><span className="hidden items-center gap-2 text-[10px] text-slate-500 sm:flex"><i className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.7)]" /> نشست امن فعال</span><Link href="/" target="_blank" className="rounded-xl border border-white/10 bg-white/[.025] px-3.5 py-2.5 text-[10px] text-slate-300 transition hover:border-[#D4AF37]/40 hover:text-[#E8CD79]">مشاهده سایت <span className="mr-1">↗</span></Link></div>
          </header>
          <main className="mx-auto max-w-[1580px] px-4 py-6 sm:px-7 sm:py-8 lg:px-9"><div className="mb-7 flex items-center justify-between"><div><p className="text-[9px] font-bold tracking-[.24em] text-[#D4AF37]" dir="ltr">MANAGEMENT CONSOLE</p><p className="mt-2 text-[11px] text-slate-500">فضای مدیریت و کنترل هوشمند وب‌سایت رادمان</p></div><div className="hidden items-center gap-2 rounded-full border border-white/[.08] bg-white/[.02] px-3.5 py-2 text-[9px] text-slate-500 sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> نسخه ۱.۱ · محیط توسعه</div></div>{children}</main>
        </div>
      </div>
    </AdminUserContext.Provider>
  );
}
