"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
export default function AcademyPaymentResult(){
 const [status,setStatus]=useState("checking"),[ref,setRef]=useState("");
 useEffect(()=>{const q=new URLSearchParams(window.location.search);setStatus(q.get("status")||"unknown");setRef(q.get("ref_id")||"");},[]);
 const ok=status==="success";
 const title=ok?"پرداخت با موفقیت تأیید شد":status==="cancelled"?"پرداخت لغو شد":status==="verification_failed"?"تأیید پرداخت ناموفق بود":"وضعیت پرداخت مشخص نیست";
 return <main dir="rtl" className="grid min-h-screen place-items-center bg-[#f2f6f6] p-5"><section className="w-full max-w-xl rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-xl sm:p-12"><div className={"mx-auto grid h-16 w-16 place-items-center rounded-full text-2xl font-black "+(ok?"bg-emerald-50 text-emerald-600":"bg-amber-50 text-amber-600")}>{ok?"✓":"!"}</div><p dir="ltr" className="mt-7 text-[10px] font-bold tracking-[.25em] text-[#087f91]">RADMAN ACADEMY · PAYMENT</p><h1 className="mt-3 text-2xl font-black text-[#1b3042]">{title}</h1><p className="mt-4 text-sm leading-8 text-slate-500">{ok?"دسترسی اشتراک یا دوره پس از تأیید بانکی در حساب شما ثبت شده است.":"اگر مبلغی از حساب شما کسر شده و وضعیت پرداخت نامشخص است، پیش از پرداخت مجدد با پشتیبانی تماس بگیرید."}</p>{ref&&<p className="mt-5 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">کد پیگیری زرین‌پال: <b dir="ltr">{ref}</b></p>}<div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/academy/membership" className="rounded-xl bg-[#087f91] px-5 py-3 text-xs font-extrabold text-white">مشاهده حساب و اشتراک</Link><Link href="/academy" className="rounded-xl border border-slate-200 px-5 py-3 text-xs font-bold text-slate-600">بازگشت به آکادمی</Link></div></section></main>;
}
