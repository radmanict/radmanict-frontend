"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { adminLogin } from "@/lib/admin-api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await adminLogin(email.trim(), password);
      router.replace("/admin");
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "ورود انجام نشد. دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main dir="rtl" data-admin-ui className="relative grid min-h-screen overflow-hidden bg-[#091321] text-slate-100 lg:grid-cols-[1.05fr_.95fr]">
      <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(212,175,55,.045) 1px, transparent 1px),linear-gradient(90deg,rgba(212,175,55,.045) 1px,transparent 1px)", backgroundSize: "54px 54px" }} />
      <div className="pointer-events-none absolute -right-32 -top-32 h-[440px] w-[440px] rounded-full bg-cyan-500/[.08] blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-40 left-0 h-[500px] w-[500px] rounded-full bg-[#D4AF37]/[.07] blur-[120px]" />

      <section className="relative z-10 hidden flex-col justify-between border-l border-white/[.07] bg-[#0D1B2A]/65 p-12 lg:flex xl:p-16">
        <Link href="/" className="flex w-fit items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-[#D4AF37]/30 bg-[#172B43] text-2xl font-black text-[#E6C96D]">R</span><span dir="ltr"><b className="block text-lg tracking-[.2em]">RADMAN ICT</b><small className="mt-1 block text-[9px] tracking-[.3em] text-[#D4AF37]">DIGITAL SOLUTIONS</small></span></Link>
        <div className="max-w-xl">
          <p className="text-[10px] tracking-[.32em] text-[#D4AF37]" dir="ltr">THE CONTROL CENTER</p>
          <h1 className="mt-6 text-4xl font-black leading-[1.8] xl:text-5xl">مدیریت هوشمند،<br /><span className="text-[#D4AF37]">تجربه‌ای یکپارچه.</span></h1>
          <p className="mt-6 max-w-md text-sm leading-9 text-slate-400">به فضای اختصاصی مدیریت رادمان خوش آمدید. از اینجا محتوای وب‌سایت، رسانه‌ها و تنظیمات سامانه را مدیریت خواهید کرد.</p>
          <div className="mt-12 grid max-w-md grid-cols-3 gap-3">
            {[["01","امنیت"],["02","یکپارچگی"],["03","کنترل"]].map(([n,label])=><div key={n} className="rounded-2xl border border-white/[.07] bg-white/[.025] p-4"><p className="text-[10px] text-[#D4AF37]" dir="ltr">{n}</p><p className="mt-3 text-xs text-slate-300">{label}</p></div>)}
          </div>
        </div>
        <p className="text-[10px] tracking-[.18em] text-slate-600" dir="ltr">© RADMAN ICT · SECURE ADMINISTRATION</p>
      </section>

      <section className="relative z-10 flex min-h-screen items-center justify-center px-5 py-12">
        <div className="w-full max-w-[430px]">
          <Link href="/" className="mb-12 flex w-fit items-center gap-3 lg:hidden"><span className="grid h-11 w-11 place-items-center rounded-xl border border-[#D4AF37]/30 bg-[#172B43] text-xl font-black text-[#E6C96D]">R</span><b className="text-sm tracking-[.18em]" dir="ltr">RADMAN ICT</b></Link>
          <div className="mb-9"><div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl border border-[#D4AF37]/25 bg-[#D4AF37]/[.08] text-2xl text-[#E6C96D]">⌑</div><p className="text-[10px] font-bold tracking-[.28em] text-[#D4AF37]" dir="ltr">WELCOME BACK</p><h2 className="mt-3 text-3xl font-black text-white">ورود به پنل مدیریت</h2><p className="mt-3 text-sm leading-7 text-slate-400">برای ادامه، اطلاعات حساب مدیریتی خود را وارد کنید.</p></div>

          <form onSubmit={submit} className="rounded-[26px] border border-white/[.09] bg-[#101E30]/85 p-6 shadow-[0_30px_90px_rgba(0,0,0,.32)] backdrop-blur-xl sm:p-8">
            <label className="mb-2 block text-xs font-semibold text-slate-300" htmlFor="admin-email">آدرس ایمیل</label>
            <input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" className="mb-5 h-12 w-full rounded-xl border border-white/10 bg-[#091522] px-4 text-left text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#D4AF37]/60 focus:ring-4 focus:ring-[#D4AF37]/[.07]" dir="ltr" />
            <div className="mb-2 flex items-center justify-between"><label className="text-xs font-semibold text-slate-300" htmlFor="admin-password">رمز عبور</label><span className="text-[10px] text-slate-600">حداقل ۱۲ کاراکتر</span></div>
            <div className="relative"><input id="admin-password" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="رمز عبور حساب" className="h-12 w-full rounded-xl border border-white/10 bg-[#091522] px-4 pl-16 text-left text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#D4AF37]/60 focus:ring-4 focus:ring-[#D4AF37]/[.07]" dir="ltr" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute left-3 top-1/2 -translate-y-1/2 px-2 py-1 text-[10px] text-slate-500 hover:text-[#E6C96D]">{showPassword ? "پنهان" : "نمایش"}</button></div>
            {error && <div role="alert" className="mt-5 rounded-xl border border-rose-400/20 bg-rose-400/[.07] px-4 py-3 text-xs leading-6 text-rose-200">{error}</div>}
            <button type="submit" disabled={busy || !email || !password} className="mt-7 flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-l from-[#D4AF37] to-[#F0D47A] text-sm font-black text-[#101827] shadow-lg shadow-[#D4AF37]/10 transition hover:-translate-y-0.5 hover:shadow-[#D4AF37]/20 disabled:cursor-not-allowed disabled:opacity-50">{busy ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-[#101827]/25 border-t-[#101827]" /> در حال ورود...</> : <>ورود امن به سامانه <span className="text-lg">←</span></>}</button>
            <div className="mt-5 flex items-center justify-center gap-2 text-[10px] text-slate-600"><span>♢</span> ارتباط امن با سامانه احراز هویت رادمان</div>
          </form>
          <p className="mt-7 text-center text-[11px] text-slate-600"><Link href="/" className="transition hover:text-[#E6C96D]">بازگشت به وب‌سایت</Link></p>
        </div>
      </section>
    </main>
  );
}
