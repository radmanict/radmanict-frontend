"use client";
import Link from "next/link";
export default function AcademyCourseEnrollment({slug,accessType,price,locale="fa"}:{slug:string;accessType:string;price:string|number;locale?:"fa"|"en"}){
 const en=locale==="en";
 const isFree=accessType==="free";
 const canBuy=accessType==="purchase"||accessType==="premium"||accessType==="premium_or_purchase";
 const href=isFree?"#course-curriculum":canBuy?"/academy/membership?course="+encodeURIComponent(slug):"/academy/membership";
 return <div className="space-y-3">
  {isFree?<Link href={href} className="block w-full rounded-xl bg-[#087f91] px-5 py-4 text-center text-xs font-extrabold text-white transition hover:bg-[#076f7e]">{en?"Start learning for free":"شروع یادگیری رایگان"} <span aria-hidden="true">←</span></Link>:<Link href={href} className="block w-full rounded-xl bg-[#087f91] px-5 py-4 text-center text-xs font-extrabold text-white transition hover:bg-[#076f7e]">{canBuy?(en?"Purchase course":"خرید مستقیم دوره"):(en?"Activate premium membership":"فعال‌سازی اشتراک ویژه")} <span aria-hidden="true">←</span></Link>}
  {canBuy&&<p className="text-center text-[10px] leading-6 text-slate-500">{en?"Course price: ":"قیمت خرید این دوره: "}{Number(price||0).toLocaleString(en?"en-US":"fa-IR")} {en?"Toman · Lifetime access after purchase.":"تومان · دسترسی پس از خرید دائمی است."}</p>}
  {(accessType==="premium"||accessType==="premium_or_purchase")&&<div className="rounded-xl border border-[#087f91]/15 bg-[#087f91]/[.045] px-4 py-3 text-center"><p className="text-[10px] leading-6 text-slate-600">{en?"Two ways to access this premium course:":"برای دسترسی به این دوره ویژه دو راه دارید:"}</p><Link href="/academy/membership" className="mt-1 inline-flex items-center gap-2 text-[11px] font-extrabold text-[#087f91]">{en?"Get Premium membership and access this course at no extra cost":"تهیه پنل ویژه و دریافت این دوره بدون پرداخت جداگانه"} <span aria-hidden="true">↗</span></Link></div>}
 </div>;
}
