"use client";
import Link from "next/link";
export default function AcademyCourseEnrollment({slug,accessType,price}:{slug:string;accessType:string;price:string|number}){
 const isFree=accessType==="free";
 const canBuy=accessType==="purchase"||accessType==="premium_or_purchase";
 const href=isFree?"#course-curriculum":canBuy?"/academy/membership?course="+encodeURIComponent(slug):"/academy/membership";
 return <div className="space-y-3">
  {isFree?<Link href={"/academy/membership?course="+encodeURIComponent(slug)} className="block w-full rounded-xl bg-[#087f91] px-5 py-4 text-center text-xs font-extrabold text-white transition hover:bg-[#076f7e]">شروع یادگیری رایگان <span aria-hidden="true">←</span></Link>:<Link href={href} className="block w-full rounded-xl bg-[#087f91] px-5 py-4 text-center text-xs font-extrabold text-white transition hover:bg-[#076f7e]">{canBuy?"خرید مستقیم دوره":"فعال‌سازی اشتراک ویژه"} <span aria-hidden="true">←</span></Link>}
  {canBuy&&<p className="text-center text-[10px] leading-6 text-slate-500">قیمت خرید این دوره: {Number(price||0).toLocaleString("fa-IR")} تومان · دسترسی پس از خرید دائمی است.</p>}
  {accessType==="premium_or_purchase"&&<Link href="/academy/membership" className="block text-center text-[11px] font-bold text-[#087f91]">یا با عضویت ویژه به این دوره و سایر دوره‌های ویژه دسترسی بگیر</Link>}
  {accessType==="premium"&&<p className="text-center text-[10px] leading-6 text-slate-500">این دوره برای اعضای دارای اشتراک ویژه فعال رایگان است.</p>}
 </div>;
}
