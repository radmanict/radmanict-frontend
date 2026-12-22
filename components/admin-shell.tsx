"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AdminUser, adminLogout, getAdminUser } from "@/lib/admin-api";

type AdminIconName = "home" | "grid" | "layout" | "briefcase" | "graduation" | "book" | "image" | "users" | "settings" | "file" | "plus" | "layers" | "trash" | "tag" | "user" | "shield";

function AdminMenuIcon({ name }: { name: AdminIconName }) {
  const paths: Record<AdminIconName, string> = {
    home: "m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
    grid: "M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z",
    layout: "M4 5h16v14H4z M4 10h16 M10 10v9",
    briefcase: "M3 8h18v12H3z M8 8V5h8v3 M3 12h18 M10 12v2h4v-2",
    graduation: "m2 9 10-5 10 5-10 5z M6 11v5c3 2 9 2 12 0v-5 M22 9v6",
    book: "M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z M4 17a3 3 0 0 1 3-3h13 M8 8h8",
    image: "M4 4h16v16H4z M4 16l5-5 4 4 3-3 4 4 M9 9h.01",
    users: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M20 8a3 3 0 0 1-2 2.8 M18 15a4 4 0 0 1 3 4v2",
    settings: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 3.1-.2-.1a1.7 1.7 0 0 0-1.8.2l-.2.1h-3.6l-.1-.2a1.7 1.7 0 0 0-1.6-1l-.2.1-3.1-1.8.1-.2a1.7 1.7 0 0 0-.2-1.8l-.1-.2v-3.6l.2-.1a1.7 1.7 0 0 0 1-1.6l-.1-.2 1.8-3.1.2.1a1.7 1.7 0 0 0 1.8-.2l.2-.1h3.6l.1.2a1.7 1.7 0 0 0 1.6 1l.2-.1 3.1 1.8-.1.2a1.7 1.7 0 0 0 .2 1.8l.1.2v3.6z",
    file: "M6 3h8l4 4v14H6z M14 3v5h5 M9 13h6 M9 17h6",
    plus: "M12 5v14 M5 12h14",
    layers: "m12 3 9 5-9 5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5",
    trash: "M4 7h16 M10 11v6 M14 11v6 M5 7l1 14h12l1-14 M9 7V4h6v3",
    tag: "M3 12V4h8l10 10-7 7z M7.5 8.5h.01",
    user: "M20 21a8 8 0 0 0-16 0 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8",
    shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M9 12l2 2 4-4",
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={paths[name]} /></svg>;
}

function normalizeAdminPath(path: string) {
  const withoutLocale = path.replace(/^\/[a-z]{2}(?:-[A-Z]{2})?(?=\/)/, "");
  return withoutLocale.replace(/\/+$/, "") || "/";
}

function isAdminPathActive(pathname: string, href: string) {
  const current = normalizeAdminPath(pathname);
  const target = normalizeAdminPath(href);
  return current === target || current.startsWith(`${target}/`);
}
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
  const adminPath = normalizeAdminPath(pathname);
  const router = useRouter();
  // The app may prefix routes with a locale (for example /fa/admin/login).
  // Treat localized login routes as public so the shell does not request an authenticated session.
  const isLogin = pathname === "/admin/login" || /^\/[a-z]{2}(?:-[A-Z]{2})?\/admin\/login\/?$/.test(pathname);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(!isLogin);
  const [authError, setAuthError] = useState("");
  const [authAttempt, setAuthAttempt] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [editorSidebarOpen, setEditorSidebarOpen] = useState(false);
  const isFocusedEditor = /^\/admin\/(?:pages|services|solutions)\/.+/.test(adminPath);
  const [contentOpen, setContentOpen] = useState(adminPath.startsWith("/admin/content") || adminPath.startsWith("/admin/homepage-sections"));
  const [pagesOpen, setPagesOpen] = useState(adminPath.startsWith("/admin/services") || adminPath.startsWith("/admin/solutions"));
  const [academyOpen, setAcademyOpen] = useState(adminPath.startsWith("/admin/academy"));
  const [blogOpen, setBlogOpen] = useState(adminPath.startsWith("/admin/blog"));
  const [collapsedMenu, setCollapsedMenu] = useState<"content" | "pages" | "academy" | "blog" | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    setCollapsedMenu(null);
    if (adminPath.startsWith("/admin/content") || adminPath.startsWith("/admin/homepage-sections")) setContentOpen(true);
    if (adminPath.startsWith("/admin/services") || adminPath.startsWith("/admin/solutions")) setPagesOpen(true);
    if (adminPath.startsWith("/admin/academy")) setAcademyOpen(true);
    if (adminPath.startsWith("/admin/blog")) setBlogOpen(true);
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

  const pageTitle = adminPath === "/admin" ? "نمای کلی" :
    adminPath.startsWith("/admin/academy") ? "مدیریت آکادمی" :
    adminPath.startsWith("/admin/blog") ? "مدیریت وبلاگ" :
    adminPath.startsWith("/admin/pages") ? "مدیریت صفحات" :
    adminPath.startsWith("/admin/content") || adminPath.startsWith("/admin/homepage-sections") ? "محتوای وب‌سایت" :
    adminPath.startsWith("/admin/services") ? "حوزه‌های تخصصی" :
    adminPath.startsWith("/admin/solutions") ? "راهکارهای سازمانی" :
    pathname.startsWith("/admin/media") ? "کتابخانه رسانه" :
    pathname.startsWith("/admin/users") ? "کاربران و دسترسی" : "تنظیمات سامانه";

  return (
    <AdminUserContext.Provider value={user}>
      <div dir="rtl" data-admin-ui className={`radman-admin-app ${isFocusedEditor ? "is-focused-editor" : ""} ${isFocusedEditor && !editorSidebarOpen ? "is-sidebar-collapsed" : ""}`}>
        {(mobileOpen || (isFocusedEditor && editorSidebarOpen)) && <button aria-label="بستن منو" onClick={() => { setMobileOpen(false); setEditorSidebarOpen(false); }} className="radman-admin-overlay" />}
        <aside className={`radman-admin-sidebar ${mobileOpen || (isFocusedEditor && editorSidebarOpen) ? "is-open" : ""}`}>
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
            <Link href="/admin" onClick={() => setMobileOpen(false)} className={`radman-admin-nav-link ${adminPath === "/admin" ? "is-active" : ""}`}>
              <span className="radman-admin-nav-icon"><AdminMenuIcon name="home" /></span><span>داشبورد</span>
            </Link>

            <p className="radman-admin-nav-label">مدیریت وب‌سایت</p>
            <Link href="/admin/pages" onClick={() => setMobileOpen(false)} aria-current={adminPath.startsWith("/admin/pages") ? "page" : undefined} className={`radman-admin-nav-link ${adminPath.startsWith("/admin/pages") ? "is-active" : ""}`}><span className="radman-admin-nav-icon"><AdminMenuIcon name="file" /></span><span>صفحات اختصاصی و صفحه‌ساز</span></Link>
            <button type="button" aria-expanded={contentOpen} onClick={() => { if (!editorSidebarOpen && isFocusedEditor) setCollapsedMenu(v => v === "content" ? null : "content"); else { setContentOpen(v => !v); setCollapsedMenu(null); } }} className={`radman-admin-nav-link ${adminPath.startsWith("/admin/content") || adminPath.startsWith("/admin/homepage-sections") ? "is-active" : ""}`}>
              <span className="radman-admin-nav-icon"><AdminMenuIcon name="grid" /></span><span>محتوای وب‌سایت</span><span className={`radman-admin-chevron ${contentOpen ? "is-open" : ""}`}>⌄</span>
            </button>
            {(contentOpen || collapsedMenu === "content") && <div className={`radman-admin-subnav ${collapsedMenu === "content" ? "is-collapsed-popover" : ""}`}>{contentSections.map(item => {
              const active = isAdminPathActive(adminPath, item.href);
              return <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} aria-current={active ? "page" : undefined} className={`radman-admin-subnav-link ${active ? "is-active" : ""}`} style={active ? { color:"#ffffff", background:"linear-gradient(100deg,rgba(17,169,177,.72) 0%,rgba(12,126,151,.62) 100%)", border:"1px solid rgba(145,245,238,.62)", boxShadow:"inset 0 1px 0 rgba(255,255,255,.18), inset -4px 0 0 #8af3ec, 0 6px 18px rgba(0,12,25,.28)", fontWeight:850 } : undefined}><span className="radman-admin-subnav-icon"><AdminMenuIcon name={item.href.includes("trash") ? "trash" : item.href.includes("homepage") ? "layers" : item.href.includes("menu") ? "grid" : item.href.includes("footer") ? "layout" : "file"} /></span><span>{item.label}</span></Link>;
            })}</div>}
            <button type="button" aria-expanded={pagesOpen} onClick={() => { if (!editorSidebarOpen && isFocusedEditor) setCollapsedMenu(v => v === "pages" ? null : "pages"); else { setPagesOpen(v => !v); setCollapsedMenu(null); } }} className={`radman-admin-nav-link ${adminPath.startsWith("/admin/services") || adminPath.startsWith("/admin/solutions") ? "is-active" : ""}`}>
              <span className="radman-admin-nav-icon"><AdminMenuIcon name="layout" /></span><span>صفحات و خدمات</span><span className={`radman-admin-chevron ${pagesOpen ? "is-open" : ""}`}>⌄</span>
            </button>
            {(pagesOpen || collapsedMenu === "pages") && <div className={`radman-admin-subnav ${collapsedMenu === "pages" ? "is-collapsed-popover" : ""}`}>
              <Link href="/admin/services" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath.startsWith("/admin/services") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="briefcase" /></span><span>حوزه‌های تخصصی</span></Link>
              <Link href="/admin/solutions" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath.startsWith("/admin/solutions") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="layers" /></span><span>راهکارهای سازمانی</span></Link>
            </div>}

            <button type="button" aria-expanded={academyOpen} onClick={() => { if (!editorSidebarOpen && isFocusedEditor) setCollapsedMenu(v => v === "academy" ? null : "academy"); else { setAcademyOpen(v => !v); setCollapsedMenu(null); } }} className={`radman-admin-nav-link ${adminPath.startsWith("/admin/academy") ? "is-active" : ""}`}>
              <span className="radman-admin-nav-icon"><AdminMenuIcon name="graduation" /></span><span>آکادمی رادمان</span><span className={`radman-admin-chevron ${academyOpen ? "is-open" : ""}`}>⌄</span>
            </button>
            {(academyOpen || collapsedMenu === "academy") && <div className={`radman-admin-subnav ${collapsedMenu === "academy" ? "is-collapsed-popover" : ""}`}>
              <Link href="/admin/academy" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath === "/admin/academy" ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="grid" /></span><span>نمای کلی آکادمی</span></Link>
              <Link href="/admin/academy/page" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath.endsWith("/page") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="file" /></span><span>محتوای صفحه آکادمی</span></Link>
              <Link href="/admin/academy/courses" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath.startsWith("/admin/academy/courses") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="book" /></span><span>مدیریت دوره‌ها</span></Link>
              <Link href="/admin/academy/online" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath.startsWith("/admin/academy/online") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="users" /></span><span>کلاس‌های آنلاین</span></Link>
              <Link href="/admin/academy/learning-paths" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath.startsWith("/admin/academy/learning-paths") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="layers" /></span><span>مسیرهای یادگیری</span></Link>
              <Link href="/admin/academy/applications" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath.startsWith("/admin/academy/applications") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="file" /></span><span>درخواست‌های تدریس</span></Link>
              <Link href="/admin/academy/categories" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath.startsWith("/admin/academy/categories") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="tag" /></span><span>دسته‌بندی‌ها</span></Link>
              <Link href="/admin/academy/subcategories" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath.startsWith("/admin/academy/subcategories") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="layers" /></span><span>زیرمجموعه دسته‌بندی‌ها</span></Link>
              <Link href="/admin/academy/taxonomy" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath.endsWith("/taxonomy") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="users" /></span><span>مدرسین</span></Link>
              <Link href="/admin/academy/footer" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath.startsWith("/admin/academy/footer") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="layout" /></span><span>فوتر آکادمی</span></Link>
            </div>}
            <button type="button" aria-expanded={blogOpen} onClick={() => { if (!editorSidebarOpen && isFocusedEditor) setCollapsedMenu(v => v === "blog" ? null : "blog"); else { setBlogOpen(v => !v); setCollapsedMenu(null); } }} className={`radman-admin-nav-link ${adminPath.startsWith("/admin/blog") ? "is-active" : ""}`}>
              <span className="radman-admin-nav-icon"><AdminMenuIcon name="book" /></span><span>وبلاگ و مقالات</span><span className={`radman-admin-chevron ${blogOpen ? "is-open" : ""}`}>⌄</span>
            </button>
            {(blogOpen || collapsedMenu === "blog") && <div className={`radman-admin-subnav ${collapsedMenu === "blog" ? "is-collapsed-popover" : ""}`}>
              <Link href="/admin/blog" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname === "/admin/blog" ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="book" /></span><span>فهرست مقاله‌ها</span></Link>
              <Link href="/admin/blog/new" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath.endsWith("/new") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="plus" /></span><span>ایجاد مقاله</span></Link>
              <Link href="/admin/blog/taxonomy" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath.endsWith("/taxonomy") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="tag" /></span><span>دسته‌بندی و تگ‌ها</span></Link>
              <Link href="/admin/blog/trash" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${adminPath.endsWith("/trash") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="trash" /></span><span>زباله‌دان</span></Link>
              <Link href="/admin/blog/footer" onClick={() => setMobileOpen(false)} className={`radman-admin-subnav-link ${pathname.startsWith("/admin/blog/footer") ? "is-active" : ""}`}><span className="radman-admin-subnav-icon"><AdminMenuIcon name="layout" /></span><span>فوتر مجله</span></Link>
            </div>}

            <p className="radman-admin-nav-label">ابزارها و سامانه</p>
            <Link href="/admin/media" onClick={() => setMobileOpen(false)} className={`radman-admin-nav-link ${pathname.startsWith("/admin/media") ? "is-active" : ""}`}><span className="radman-admin-nav-icon"><AdminMenuIcon name="image" /></span><span>کتابخانه رسانه</span></Link>
            <Link href="/admin/users" onClick={() => setMobileOpen(false)} className={`radman-admin-nav-link ${pathname.startsWith("/admin/users") ? "is-active" : ""}`}><span className="radman-admin-nav-icon"><AdminMenuIcon name="users" /></span><span>کاربران و دسترسی</span></Link>
            <Link href="/admin/settings" onClick={() => setMobileOpen(false)} className={`radman-admin-nav-link ${pathname.startsWith("/admin/settings") ? "is-active" : ""}`}><span className="radman-admin-nav-icon"><AdminMenuIcon name="settings" /></span><span>تنظیمات</span></Link>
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
              <button type="button" onClick={() => { if (isFocusedEditor) { setEditorSidebarOpen(v => !v); setCollapsedMenu(null); } else setMobileOpen(true); }} className="radman-admin-menu-toggle" aria-label={isFocusedEditor ? (editorSidebarOpen ? "بستن منوی کناری" : "باز کردن منوی کناری") : "باز کردن منو"} aria-expanded={isFocusedEditor ? editorSidebarOpen : mobileOpen}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg></button>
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
