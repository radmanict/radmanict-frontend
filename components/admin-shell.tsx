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
  { href: "/admin/content/header", label: "هویت و هدر", english: "BRAND & HEADER", number: "01", icon: "⌑" },
  { href: "/admin/content/menu", label: "منوی اصلی", english: "NAVIGATION MENU", number: "02", icon: "☷" },
  { href: "/admin/content/hero", label: "بخش Hero", english: "HOMEPAGE HERO", number: "03", icon: "✧" },
  { href: "/admin/content/trash", label: "سطل زباله", english: "RECYCLE BIN", number: "04", icon: "▣" },
];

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
  const [pagesOpen, setPagesOpen] = useState(pathname.startsWith("/admin/services") || pathname.startsWith("/admin/solutions"));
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
        <aside className={`radman-admin-sidebar fixed inset-y-0 right-0 z-50 flex w-[278px] flex-col overflow-hidden transition-transform duration-300 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}`}>
          <div className="radman-admin-brand flex h-[76px] shrink-0 items-center gap-3 px-5">
            <BrandMark />
            <div className="min-w-0" dir="ltr">
              <p className="text-[14px] font-black tracking-[.19em] text-white">RADMAN ICT</p>
              <p className="mt-1 text-[9px] font-semibold tracking-[.22em] text-slate-400">ADMIN CONTROL PANEL</p>
            </div>
            <button type="button" onClick={() => setMobileOpen(false)} aria-label="بستن منو" className="mr-auto grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white lg:hidden">×</button>
          </div>

          <div className="radman-admin-user mx-3 mt-4 flex shrink-0 items-center gap-3 rounded-xl px-3 py-3">
            <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 bg-slate-700/70 text-sm font-bold text-white">
              {user.name.slice(0, 1).toUpperCase()}
              <i className="absolute bottom-0 left-0 h-2.5 w-2.5 rounded-full border-2 border-[#17212D] bg-emerald-400" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-bold text-white">{user.name}</p>
              <p className="mt-1 truncate text-[10px] text-slate-400">{user.role === "admin" ? "مدیر سیستم" : "ویراستار محتوا"}</p>
            </div>
            <span className="text-[10px] text-slate-500">⌄</span>
          </div>

          <nav aria-label="منوی مدیریت" className="radman-admin-nav mt-5 min-h-0 flex-1 overflow-y-auto px-3 pb-4">
            <p className="radman-admin-nav-heading">منوی اصلی</p>
            {navigation.slice(0, 1).map((item) => {
              const active = pathname === item.href;
              return <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`radman-admin-nav-link ${active ? "is-active" : ""}`}>
                <span className="radman-admin-nav-icon">▦</span><span className="flex-1">{item.label}</span>
                {active && <span className="radman-admin-active-dot" />}
              </Link>;
            })}

            <p className="radman-admin-nav-heading mt-6">مدیریت وب‌سایت</p>
            <div className="radman-admin-nav-group">
              <button type="button" aria-expanded={contentOpen} onClick={() => setContentOpen((value) => !value)} className={`radman-admin-nav-link w-full ${pathname.startsWith("/admin/content") ? "is-active" : ""}`}>
                <span className="radman-admin-nav-icon">▤</span><span className="flex-1 text-right">محتوای وب‌سایت</span>
                <svg viewBox="0 0 20 20" className={`h-3.5 w-3.5 transition-transform duration-300 ${contentOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.7"><path d="m5 7.5 5 5 5-5" /></svg>
              </button>
              <div className={`grid transition-all duration-300 ${contentOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="min-h-0 overflow-hidden">
                  <div className="radman-admin-subnav">
                    {contentSections.map((section) => <Link key={section.number} href={section.href} onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname === section.href ? "is-active" : ""}`}>
                      <span className="radman-admin-subnav-marker" />
                      <span className="min-w-0 flex-1"><span className="block text-[11px] font-semibold">{section.label}</span><span dir="ltr" className="mt-1 block text-[8px] tracking-[.13em] text-slate-500">{section.english}</span></span>
                      <span className="text-[9px] tabular-nums text-slate-500">{section.number}</span>
                    </Link>)}

                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <button type="button" aria-expanded={pagesOpen} onClick={() => setPagesOpen(v => !v)} className={`radman-admin-nav-link w-full ${pathname.startsWith("/admin/services") || pathname.startsWith("/admin/solutions") ? "is-active" : ""}`}>
                <span className="radman-admin-nav-icon">▣</span><span className="flex-1 text-right">مدیریت صفحات سایت</span>
                <svg viewBox="0 0 20 20" className={`h-3.5 w-3.5 transition-transform duration-300 ${pagesOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.7"><path d="m5 7.5 5 5 5-5" /></svg>
              </button>
              <div className={`grid transition-all duration-300 ${pagesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="min-h-0 overflow-hidden"><div className="radman-admin-subnav">
                  <Link href="/admin/services" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.startsWith("/admin/services") ? "is-active" : ""}`}><span className="radman-admin-subnav-marker"/><span className="min-w-0 flex-1"><span className="block text-[11px] font-semibold">حوزه‌های تخصصی</span><span dir="ltr" className="mt-1 block text-[8px] tracking-[.13em] text-slate-500">SERVICES & DOMAINS</span></span><span className="text-[9px] text-slate-500">05</span></Link>
                  <Link href="/admin/solutions" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.startsWith("/admin/solutions") ? "is-active" : ""}`}><span className="radman-admin-subnav-marker"/><span className="min-w-0 flex-1"><span className="block text-[11px] font-semibold">راهکارهای سازمانی</span><span dir="ltr" className="mt-1 block text-[8px] tracking-[.13em] text-slate-500">ENTERPRISE SOLUTIONS</span></span><span className="text-[9px] text-slate-500">06</span></Link>
                </div></div>
              </div>
            </div>

            <div className="mt-4">
              <Link href="/admin/blog" onClick={() => setMobileOpen(false)} className={`radman-admin-nav-link ${pathname.startsWith("/admin/blog") ? "is-active" : ""}`}>
                <span className="radman-admin-nav-icon">✎</span><span className="flex-1">مدیریت وبلاگ</span>
                {pathname.startsWith("/admin/blog") && <span className="radman-admin-active-dot" />}
              </Link>
              {pathname.startsWith("/admin/blog") && <div className="radman-admin-subnav">
                <Link href="/admin/blog" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname === "/admin/blog" ? "is-active" : ""}`}><span className="radman-admin-subnav-marker"/><span className="text-[11px] font-semibold">فهرست مقاله‌ها</span></Link>
                <Link href="/admin/blog/new" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.endsWith("/new") ? "is-active" : ""}`}><span className="radman-admin-subnav-marker"/><span className="text-[11px] font-semibold">ایجاد مقاله</span></Link>
                <Link href="/admin/blog/taxonomy" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.endsWith("/taxonomy") ? "is-active" : ""}`}><span className="radman-admin-subnav-marker"/><span className="text-[11px] font-semibold">دسته‌بندی و تگ‌ها</span></Link>\n                <Link href="/admin/blog/trash" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.endsWith("/trash") ? "is-active" : ""}`}><span className="radman-admin-subnav-marker"/><span className="text-[11px] font-semibold">زباله‌دان</span></Link>
              </div>}
            </div>

            {navigation.slice(1).map((item) => {
              const active = pathname.startsWith(item.href);
              return <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`radman-admin-nav-link ${active ? "is-active" : ""}`}>
                <span className="radman-admin-nav-icon">{item.icon}</span><span className="flex-1">{item.label}</span>{active && <span className="radman-admin-active-dot" />}
              </Link>;
            })}
          </nav>

          <div className="radman-admin-sidebar-footer shrink-0 p-3">
            <div className="flex items-center justify-between rounded-xl border border-white/[.07] bg-white/[.035] px-3 py-3">
              <div className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.65)]" /><span className="!text-[#F8FAFC] text-[10px] font-bold" style={{ color: "#F8FAFC", opacity: 1 }}>اتصال امن برقرار است</span></div>
              <button disabled={signingOut} onClick={logout} className="text-[10px] font-semibold text-slate-300 transition hover:text-white disabled:opacity-50">{signingOut ? "..." : "خروج"}</button>
            </div>
            <p className="mt-3 text-center text-[8px] tracking-[.18em] text-slate-600" dir="ltr">RADMAN ICT · ADMIN 1.2</p>
          </div>
        </aside>

        <div className="min-h-screen lg:mr-[290px]">
          <header className="radman-admin-topbar sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/[.07] bg-[#080F1B]/85 px-4 backdrop-blur-2xl sm:px-7 lg:px-9">
            <div className="flex items-center gap-3"><button onClick={() => setMobileOpen(true)} className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 lg:hidden" aria-label="باز کردن منو">☰</button><div><p className="text-[9px] tracking-[.22em] text-slate-600" dir="ltr">RADMAN / ADMIN</p><p className="mt-1 text-sm font-bold text-slate-100">{pathname === "/admin" ? "داشبورد مدیریت" : pathname.startsWith("/admin/content") ? "استودیوی محتوای وب‌سایت" : pathname.startsWith("/admin/services") ? "مدیریت حوزه‌های تخصصی" : pathname.startsWith("/admin/solutions") ? "مدیریت راهکارهای سازمانی" : "مدیریت رادمان"}</p></div></div>
            <div className="flex items-center gap-2 sm:gap-4"><span className="hidden items-center gap-2 text-[10px] text-slate-500 sm:flex"><i className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.7)]" /> نشست امن فعال</span><Link href="/" target="_blank" className="rounded-xl border border-white/10 bg-white/[.025] px-3.5 py-2.5 text-[10px] text-slate-300 transition hover:border-[#D4AF37]/40 hover:text-[#E8CD79]">مشاهده سایت <span className="mr-1">↗</span></Link></div>
          </header>
          <main className="radman-admin-content mx-auto max-w-[1580px] px-4 py-6 sm:px-7 sm:py-8 lg:px-9"><div className="radman-admin-page-intro mb-6 flex items-center justify-between"><div><p className="text-[9px] font-bold tracking-[.24em] text-[#D4AF37]" dir="ltr">MANAGEMENT CONSOLE</p><p className="mt-2 text-[11px] text-slate-500">فضای مدیریت و کنترل هوشمند وب‌سایت رادمان</p></div><div className="hidden items-center gap-2 rounded-full border border-white/[.08] bg-white/[.02] px-3.5 py-2 text-[9px] text-slate-500 sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> نسخه ۱.۱ · محیط توسعه</div></div>{children}</main>
        </div>
      </div>
    </AdminUserContext.Provider>
  );
}
