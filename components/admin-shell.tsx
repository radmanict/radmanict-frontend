"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AdminUser, adminLogout, getAdminUser } from "@/lib/admin-api";

const AdminUserContext = createContext<AdminUser | null>(null);
export const useAdminUser = () => useContext(AdminUserContext);

const navigation = [
  { href: "/admin", label: "نمای کلی", icon: "▦", exact: true },
  { href: "/admin/content", label: "محتوای وب‌سایت", icon: "▤" },
  { href: "/admin/media", label: "کتابخانه رسانه", icon: "▧" },
  { href: "/admin/users", label: "کاربران و دسترسی", icon: "♙" },
  { href: "/admin/settings", label: "تنظیمات", icon: "⚙" },
];

function BrandMark() {
  return <div className="grid h-11 w-11 place-items-center rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#203852] to-[#0B1727] shadow-lg shadow-black/20"><span className="text-xl font-black text-[#E4C66B]">R</span></div>;
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLogin = pathname === "/admin/login";
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(!isLogin);
  const [mobileOpen, setMobileOpen] = useState(false);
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
    return <div dir="rtl" data-admin-ui className="grid min-h-screen place-items-center bg-[#0B1220] text-slate-200"><div className="text-center"><div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-[#D4AF37]/25 border-t-[#D4AF37]" /><p className="text-sm text-slate-400">در حال بررسی دسترسی شما...</p></div></div>;
  }

  return (
    <AdminUserContext.Provider value={user}>
      <div dir="rtl" data-admin-ui className="min-h-screen bg-[#0B1220] text-slate-200">
        {mobileOpen && <button aria-label="بستن منو" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-40 bg-black/60 lg:hidden" />}
        <aside className={`fixed inset-y-0 right-0 z-50 flex w-[278px] flex-col border-l border-white/[.07] bg-[#0D1B2A] transition-transform duration-300 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}`}>
          <div className="flex h-[88px] items-center gap-3 border-b border-white/[.07] px-6">
            <BrandMark />
            <div dir="ltr"><p className="text-[15px] font-black tracking-[.2em] text-white">RADMAN ICT</p><p className="mt-1 text-[9px] tracking-[.28em] text-[#D4AF37]">CONTROL CENTER</p></div>
          </div>
          <div className="px-5 pt-8"><p className="px-3 text-[10px] font-bold tracking-[.22em] text-slate-500">WORKSPACE</p>
            <nav className="mt-4 grid gap-1.5">
              {navigation.map((item) => {
                const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
                return <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`group flex items-center gap-3 rounded-xl px-4 py-3.5 text-[13px] transition ${active ? "border border-[#D4AF37]/15 bg-[#D4AF37]/[.09] font-bold text-[#E6C96D]" : "text-slate-400 hover:bg-white/[.045] hover:text-slate-100"}`}>
                  <span className="grid h-6 w-6 place-items-center text-base opacity-80">{item.icon}</span>{item.label}
                  {active && <span className="mr-auto h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />}
                </Link>;
              })}
            </nav>
          </div>
          <div className="mt-auto p-5">
            <div className="rounded-2xl border border-white/[.07] bg-[#091522]/70 p-4">
              <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#D4AF37]/10 text-sm font-bold text-[#E6C96D]">{user.name.slice(0, 1).toUpperCase()}</span><div className="min-w-0"><p className="truncate text-xs font-bold text-slate-100">{user.name}</p><p className="mt-1 truncate text-[10px] text-slate-500">{user.email}</p></div></div>
              <div className="mt-4 flex items-center justify-between border-t border-white/[.07] pt-3"><span className="text-[10px] text-slate-500">{user.role === "admin" ? "مدیر کل" : "ویراستار"}</span><button disabled={signingOut} onClick={logout} className="text-[11px] text-rose-300 transition hover:text-rose-200 disabled:opacity-50">{signingOut ? "..." : "خروج از حساب"}</button></div>
            </div>
            <p className="mt-5 text-center text-[9px] tracking-[.16em] text-slate-600" dir="ltr">RADMAN ICT · ADMIN 1.0</p>
          </div>
        </aside>

        <div className="min-h-screen lg:mr-[278px]">
          <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between border-b border-white/[.07] bg-[#0B1220]/85 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
            <div className="flex items-center gap-3"><button onClick={() => setMobileOpen(true)} className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 lg:hidden" aria-label="باز کردن منو">☰</button><div><p className="text-[9px] tracking-[.2em] text-slate-500" dir="ltr">RADMAN / ADMIN</p><p className="mt-1 text-sm font-bold text-slate-100">{pathname === "/admin" ? "داشبورد مدیریت" : "مدیریت رادمان"}</p></div></div>
            <div className="flex items-center gap-2 sm:gap-4"><span className="hidden items-center gap-2 text-[11px] text-slate-500 sm:flex"><i className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> نشست امن فعال</span><Link href="/" target="_blank" className="rounded-xl border border-white/10 px-3 py-2.5 text-[11px] text-slate-300 transition hover:border-[#D4AF37]/40 hover:text-[#E6C96D]">مشاهده سایت <span className="mr-1">↗</span></Link></div>
          </header>
          <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 sm:py-9 lg:px-9"><div className="mb-7 flex items-center justify-between"><div><p className="text-[10px] tracking-[.2em] text-[#D4AF37]" dir="ltr">MANAGEMENT CONSOLE</p><p className="mt-2 text-xs text-slate-500">فضای مدیریت و کنترل وب‌سایت رادمان</p></div><div className="hidden rounded-full border border-white/[.08] px-3 py-2 text-[10px] text-slate-500 sm:block">نسخه ۱.۰ · محیط توسعه</div></div>{children}</main>
        </div>
      </div>
    </AdminUserContext.Provider>
  );
}
