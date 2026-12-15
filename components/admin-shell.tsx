"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AdminUser, adminLogout, getAdminUser } from "@/lib/admin-api";

const AdminUserContext = createContext<AdminUser | null>(null);
export const useAdminUser = () => useContext(AdminUserContext);

const contentSections = [
  { href: "/admin/content/header", label: "هویت و هدر", number: "01" },
  { href: "/admin/content/menu", label: "منوی اصلی", number: "02" },
  { href: "/admin/content/hero", label: "بخش اصلی سایت", number: "03" },
  { href: "/admin/homepage-sections", label: "بخش‌های شاخص صفحه اصلی", number: "04" },
  { href: "/admin/content/footer", label: "فوتر وب‌سایت اصلی", number: "05" },
  { href: "/admin/content/trash", label: "سطل زباله", number: "06" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  // The app may prefix routes with a locale (for example /fa/admin/login).
  // Treat localized login routes as public so the shell does not request an authenticated session.
  const isLogin = pathname === "/admin/login" || /^\/[a-z]{2}(?:-[A-Z]{2})?\/admin\/login\/?$/.test(pathname);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(!isLogin);
  const [authError, setAuthError] = useState("");
  const [authAttempt, setAuthAttempt] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [contentOpen, setContentOpen] = useState(pathname.startsWith("/admin/content") || pathname.startsWith("/admin/homepage-sections"));
  const [pagesOpen, setPagesOpen] = useState(pathname.startsWith("/admin/services") || pathname.startsWith("/admin/solutions"));
  const [academyOpen, setAcademyOpen] = useState(pathname.startsWith("/admin/academy"));
  const [blogOpen, setBlogOpen] = useState(pathname.startsWith("/admin/blog"));
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (pathname.startsWith("/admin/academy")) setAcademyOpen(true);
    if (pathname.startsWith("/admin/blog")) setBlogOpen(true);
  }, [pathname]);

  useEffect(() => {
    if (isLogin) return;
    let active = true;
    setLoading(true);
    setAuthError("");
    getAdminUser()
      .then((result) => { if (active) setUser(result.data.user); })
      .catch((error: unknown) => {
        if (active) setAuthError(error instanceof Error ? error.message : "بررسی نشست مدیریتی انجام نشد.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [isLogin, router, authAttempt]);

  async function logout() {
    setSigningOut(true);
    try { await adminLogout(); } catch { /* Session may already have expired. */ }
    router.replace("/admin/login");
    router.refresh();
  }

  if (isLogin) return <>{children}</>;
  if (loading) {
    return <div dir="rtl" data-admin-ui className="radman-admin-loading"><div className="radman-admin-spinner" /><p>در حال بررسی دسترسی شما...</p></div>;
  }
  if (!user) {
    return (
      <div dir="rtl" data-admin-ui className="radman-admin-loading">
        <div className="max-w-md rounded-2xl border border-white/10 bg-slate-900 p-7 text-center shadow-2xl">
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-amber-400/10 text-2xl text-amber-300">!</div>
          <h1 className="text-base font-bold text-white">اتصال به پنل مدیریت برقرار نشد</h1>
          <p className="mt-3 text-sm leading-7 text-slate-300">{authError || "نشست مدیریتی معتبر نیست یا سرور پاسخ نمی‌دهد."}</p>
          <p className="mt-2 text-xs leading-6 text-slate-500">وضعیت سرویس بک‌اند و مقدار NEXT_PUBLIC_API_URL را بررسی کنید.</p>
          <div className="mt-6 flex justify-center gap-3">
            <button type="button" onClick={() => setAuthAttempt((value) => value + 1)} className="rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-slate-950">تلاش مجدد</button>
            <button type="button" onClick={() => router.replace("/admin/login")} className="rounded-lg border border-white/15 px-5 py-2.5 text-sm text-slate-200">رفتن به ورود</button>
          </div>
        </div>
      </div>
    );
  }

  const pageTitle = pathname === "/admin" ? "نمای کلی" :
    pathname.startsWith("/admin/academy") ? "مدیریت آکادمی" :
    pathname.startsWith("/admin/blog") ? "مدیریت وبلاگ" :
    pathname.startsWith("/admin/content") || pathname.startsWith("/admin/homepage-sections") ? "محتوای وب‌سایت" :
    pathname.startsWith("/admin/services") ? "حوزه‌های تخصصی" :
    pathname.startsWith("/admin/solutions") ? "راهکارهای سازمانی" :
    pathname.startsWith("/admin/media") ? "کتابخانه رسانه" :
    pathname.startsWith("/admin/users") ? "کاربران و دسترسی" : "تنظیمات سامانه";

  return (
    <AdminUserContext.Provider value={user}>
      <div dir="rtl" data-admin-ui className="radman-admin-app">
        {mobileOpen && <button aria-label="بستن منو" onClick={() => setMobileOpen(false)} className="radman-admin-overlay" />}
        <aside className={`radman-admin-sidebar ${mobileOpen ? "is-open" : ""}`}>
          <Link href="/admin" className="radman-admin-brand">
            <span className="radman-admin-brand-mark">R</span>
            <span className="radman-admin-brand-copy"><strong>RADMAN <i>ICT</i></strong><small>CONTENT MANAGEMENT</small></span>
            <span className="radman-admin-brand-version">2026</span>
          </Link>

          <div className="radman-admin-profile">
            <span className="radman-admin-avatar">{user.name.slice(0, 1).toUpperCase()}</span>
            <span className="radman-admin-profile-copy"><strong>{user.name}</strong><small>{user.role === "admin" ? "مدیر سیستم" : "ویراستار محتوا"}</small></span>
            <span className="radman-admin-online" title="نشست فعال" />
          </div>

          <nav aria-label="منوی مدیریت" className="radman-admin-nav">
            <p className="radman-admin-nav-label">فضای کاری</p>
            <Link href="/admin" onClick={() => setMobileOpen(false)} className={`radman-admin-nav-link ${pathname === "/admin" ? "is-active" : ""}`}>
              <span className="radman-admin-nav-icon">⌂</span><span>داشبورد</span>
            </Link>

            <p className="radman-admin-nav-label">مدیریت وب‌سایت</p>
            <button type="button" aria-expanded={contentOpen} onClick={() => setContentOpen(v => !v)} className={`radman-admin-nav-link ${pathname.startsWith("/admin/content") || pathname.startsWith("/admin/homepage-sections") ? "is-active" : ""}`}>
              <span className="radman-admin-nav-icon">▤</span><span>محتوای وب‌سایت</span><span className={`radman-admin-chevron ${contentOpen ? "is-open" : ""}`}>⌄</span>
            </button>
            {contentOpen && <div className="radman-admin-subnav">{contentSections.map(item =>
              <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname === item.href ? "is-active" : ""}`}><span className="radman-admin-subnav-number">{item.number}</span><span>{item.label}</span></Link>
            )}</div>}

            <button type="button" aria-expanded={pagesOpen} onClick={() => setPagesOpen(v => !v)} className={`radman-admin-nav-link ${pathname.startsWith("/admin/services") || pathname.startsWith("/admin/solutions") ? "is-active" : ""}`}>
              <span className="radman-admin-nav-icon">▣</span><span>صفحات و خدمات</span><span className={`radman-admin-chevron ${pagesOpen ? "is-open" : ""}`}>⌄</span>
            </button>
            {pagesOpen && <div className="radman-admin-subnav">
              <Link href="/admin/services" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.startsWith("/admin/services") ? "is-active" : ""}`}><span className="radman-admin-subnav-number">05</span><span>حوزه‌های تخصصی</span></Link>
              <Link href="/admin/solutions" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.startsWith("/admin/solutions") ? "is-active" : ""}`}><span className="radman-admin-subnav-number">06</span><span>راهکارهای سازمانی</span></Link>
            </div>}

            <button type="button" aria-expanded={academyOpen} onClick={() => setAcademyOpen(v => !v)} className={`radman-admin-nav-link ${pathname.startsWith("/admin/academy") ? "is-active" : ""}`}>
              <span className="radman-admin-nav-icon">✧</span><span>آکادمی رادمان</span><span className={`radman-admin-chevron ${academyOpen ? "is-open" : ""}`}>⌄</span>
            </button>
            {academyOpen && <div className="radman-admin-subnav">
              <Link href="/admin/academy" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname === "/admin/academy" ? "is-active" : ""}`}><span className="radman-admin-subnav-number">01</span><span>نمای کلی آکادمی</span></Link>
              <Link href="/admin/academy/page" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.endsWith("/page") ? "is-active" : ""}`}><span className="radman-admin-subnav-number">02</span><span>محتوای صفحه آکادمی</span></Link>
              <Link href="/admin/academy/courses" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.startsWith("/admin/academy/courses") ? "is-active" : ""}`}><span className="radman-admin-subnav-number">03</span><span>مدیریت دوره‌ها</span></Link>
              <Link href="/admin/academy/taxonomy" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.endsWith("/taxonomy") ? "is-active" : ""}`}><span className="radman-admin-subnav-number">04</span><span>دسته‌بندی و اساتید</span></Link>
              <Link href="/admin/academy/footer" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.startsWith("/admin/academy/footer") ? "is-active" : ""}`}><span className="radman-admin-subnav-number">05</span><span>فوتر آکادمی</span></Link>
            </div>}
            <button type="button" aria-expanded={blogOpen} onClick={() => setBlogOpen(v => !v)} className={`radman-admin-nav-link ${pathname.startsWith("/admin/blog") ? "is-active" : ""}`}>
              <span className="radman-admin-nav-icon">✎</span><span>وبلاگ و مقالات</span><span className={`radman-admin-chevron ${blogOpen ? "is-open" : ""}`}>⌄</span>
            </button>
            {blogOpen && <div className="radman-admin-subnav">
              <Link href="/admin/blog" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname === "/admin/blog" ? "is-active" : ""}`}><span className="radman-admin-subnav-number">01</span><span>فهرست مقاله‌ها</span></Link>
              <Link href="/admin/blog/new" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.endsWith("/new") ? "is-active" : ""}`}><span className="radman-admin-subnav-number">02</span><span>ایجاد مقاله</span></Link>
              <Link href="/admin/blog/taxonomy" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.endsWith("/taxonomy") ? "is-active" : ""}`}><span className="radman-admin-subnav-number">03</span><span>دسته‌بندی و تگ‌ها</span></Link>
              <Link href="/admin/blog/trash" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.endsWith("/trash") ? "is-active" : ""}`}><span className="radman-admin-subnav-number">04</span><span>زباله‌دان</span></Link>
              <Link href="/admin/blog/footer" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.startsWith("/admin/blog/footer") ? "is-active" : ""}`}><span className="radman-admin-subnav-number">05</span><span>فوتر مجله</span></Link>
            </div>}

            <p className="radman-admin-nav-label">ابزارها و سامانه</p>
            <Link href="/admin/media" onClick={() => setMobileOpen(false)} className={`radman-admin-nav-link ${pathname.startsWith("/admin/media") ? "is-active" : ""}`}><span className="radman-admin-nav-icon">▧</span><span>کتابخانه رسانه</span></Link>
            <Link href="/admin/users" onClick={() => setMobileOpen(false)} className={`radman-admin-nav-link ${pathname.startsWith("/admin/users") ? "is-active" : ""}`}><span className="radman-admin-nav-icon">♙</span><span>کاربران و دسترسی</span></Link>
            <Link href="/admin/settings" onClick={() => setMobileOpen(false)} className={`radman-admin-nav-link ${pathname.startsWith("/admin/settings") ? "is-active" : ""}`}><span className="radman-admin-nav-icon">⚙</span><span>تنظیمات</span></Link>
          </nav>

          <div className="radman-admin-sidebar-bottom">
            <div className="radman-admin-secure"><span className="radman-admin-secure-dot" /><span>اتصال امن برقرار است</span></div>
            <button type="button" disabled={signingOut} onClick={logout} className="radman-admin-logout">{signingOut ? "در حال خروج..." : "خروج از حساب"} <span>↗</span></button>
            <small>RADMAN ICT · ADMIN CONSOLE</small>
          </div>
        </aside>

        <div className="radman-admin-main">
          <header className="radman-admin-topbar">
            <div className="radman-admin-topbar-start">
              <button type="button" onClick={() => setMobileOpen(true)} className="radman-admin-menu-toggle" aria-label="باز کردن منو">☰</button>
              <div><span className="radman-admin-breadcrumb">رادمان <b>/</b> مدیریت</span><h1>{pageTitle}</h1></div>
            </div>
            <div className="radman-admin-topbar-end">
              <span className="radman-admin-session"><i /> نشست مدیریتی فعال</span>
              <Link href="/" target="_blank" className="radman-admin-view-site">مشاهده وب‌سایت <span>↗</span></Link>
              <span className="radman-admin-top-avatar">{user.name.slice(0, 1).toUpperCase()}</span>
            </div>
          </header>
          <main className="radman-admin-content">
            <div className="radman-admin-page-heading"><div><span>RADMAN WORKSPACE</span><p>مدیریت و به‌روزرسانی تجربه دیجیتال رادمان</p></div><div className="radman-admin-date"><i /> محیط مدیریت</div></div>
            {children}
          </main>
        </div>
      </div>
    </AdminUserContext.Provider>
  );
}
