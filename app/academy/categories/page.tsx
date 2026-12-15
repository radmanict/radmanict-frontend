import Link from "next/link";
import { getPublicLocale } from "@/lib/server-locale";

export const instant = false;
const API=(process.env.NEXT_PUBLIC_API_URL||"http://localhost:8000").replace(/\\/$/,"");\nfunction faText(value:unknown,fallback:string){return typeof value==="string"&&[...value].some(char=>{const code=char.charCodeAt(0);return code>=0x0600&&code<=0x06ff;})?value:fallback;}
async function getCategories(locale:"fa"|"en"){try{const r=await fetch(API+"/api/v1/academy/categories?locale="+locale,{cache:"no-store"});if(!r.ok)return [];const p=await r.json();return p.data||[];}catch{return [];}}
export default async function AcademyCategoriesPage(){
 const locale=await getPublicLocale(),en=locale==="en",categories=await getCategories(locale);
 return <main lang={locale} dir={en?"ltr":"rtl"} className="min-h-[65vh] bg-[#F7F7F4]"><div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
  <Link href="/academy" className="text-xs font-bold text-[#087f91]">{en?"← Radman Academy":"← آکادمی رادمان"}</Link>
  <h1 className="mt-4 text-3xl font-black text-[#1c2d40]">{en?"Learning categories":"دسته‌بندی‌های آموزشی"}</h1>
  <p className="mt-3 text-sm text-slate-500">{en?"Choose a topic that interests you and explore related courses.":"موضوع مورد علاقه خود را انتخاب کنید و دوره‌های مرتبط را ببینید."}</p>
  {categories.length===0?<p className="mt-8 rounded-2xl bg-white p-10 text-center text-xs text-slate-500">{en?"No active categories are available yet.":"دسته‌بندی فعالی ثبت نشده است."}</p>:<div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{categories.map((c:any)=><Link key={c.id} href={`/academy/courses?category=${c.slug}`} className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#9ac7c9]"><span className="text-2xl text-[#087f91]">{c.icon||"◈"}</span><h2 className="mt-4 text-sm font-extrabold text-[#1c2d40]">{en?(c.name_en||"Learning category"):faText(c.name,"دسته آموزشی")}</h2><p className="mt-2 text-xs leading-7 text-slate-500">{en?(c.description_en||"Explore courses in this learning area."):faText(c.description,"دوره‌های این حوزه را مشاهده کنید.")}</p><p className="mt-4 text-[10px] font-bold text-[#087f91]">{Number(c.courses_count||0).toLocaleString(en?"en-US":"fa-IR")} {en?"courses →":"دوره آموزشی ←"}</p></Link>)}</div>}
 </div></main>;
}