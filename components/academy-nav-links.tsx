"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";

type Item={href:string;label:string};

export default function AcademyNavLinks({items,localePrefix,mobile=false}:{items:Item[];localePrefix:string;mobile?:boolean}){
 const pathname=usePathname()||"";
 const current=pathname.replace(/^\/(fa|en)(?=\/)/,"")||"/";
 const activeHref=items.reduce((best,item)=>{
  const path=item.href;
  return (current===path||path!=="/academy"&&current.startsWith(path+"/"))&&path.length>best.length?path:best;
 },"");
 if(mobile)return <nav aria-label="Mobile Academy navigation" className="flex gap-2 overflow-x-auto border-t border-[#171918]/[.06] px-5 py-2.5 lg:hidden">
  {items.map(item=><Link key={item.href} href={localePrefix+item.href} aria-current={activeHref===item.href?"page":undefined} className={`academy-mobile-nav-link shrink-0 rounded-full px-4 py-1.5 text-[10px] font-bold ${activeHref===item.href?"academy-nav-active":"bg-white/70 text-[#58615F]"}`}>{item.label}</Link>)}
 </nav>;
 return <nav aria-label="Academy navigation" className="hidden items-center gap-8 lg:flex">
  {items.map(item=><Link key={item.href} href={localePrefix+item.href} aria-current={activeHref===item.href?"page":undefined} className={`academy-nav-link ${activeHref===item.href?"academy-nav-active":""}`}>{item.label}</Link>)}
 </nav>;
}
