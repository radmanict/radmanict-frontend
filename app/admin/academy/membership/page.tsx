"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {getAcademyMembershipPlans,saveAcademyMembershipPlan,type AcademyMembershipPlan} from "@/lib/admin-api";

const labels:Record<number,string>={1:"ماهانه",3:"سه‌ماهه",6:"شش‌ماهه",12:"یک‌ساله"};
const input="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none focus:border-[#087f91] focus:ring-4 focus:ring-[#087f91]/10";
export default function AcademyMembershipAdmin(){
 const [plans,setPlans]=useState<AcademyMembershipPlan[]>([]),[loading,setLoading]=useState(true),[saving,setSaving]=useState<number|null>(null),[error,setError]=useState(""),[success,setSuccess]=useState("");
 const load=()=>getAcademyMembershipPlans().then(r=>setPlans(r.data)).catch(e=>setError(e instanceof Error?e.message:"دریافت پلن‌ها ناموفق بود.")).finally(()=>setLoading(false));
 useEffect(()=>{load();},[]);
 const patch=(id:number,key:keyof AcademyMembershipPlan,value:AcademyMembershipPlan[keyof AcademyMembershipPlan])=>setPlans(xs=>xs.map(p=>p.id===id?({...p,[key]:value} as AcademyMembershipPlan):p));
 const save=async(p:AcademyMembershipPlan)=>{setSaving(p.id);setError("");setSuccess("");try{await saveAcademyMembershipPlan({...p,benefits:typeof p.benefits==="string"?(p.benefits as unknown as string).split("\n").filter(Boolean):p.benefits},p.id);setSuccess("تنظیمات پلن "+p.name+" ذخیره شد.");await load();}catch(e){setError(e instanceof Error?e.message:"ذخیره پلن انجام نشد.");}finally{setSaving(null);}};
 if(loading)return <p className="p-10 text-center text-sm text-slate-500">در حال دریافت پلن‌های اشتراک...</p>;
 return <main dir="rtl" className="mx-auto max-w-6xl space-y-5">
  <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5"><div><Link href="/admin/academy" className="text-[10px] font-bold text-[#087f91]">← بازگشت به مدیریت آکادمی</Link><h1 className="mt-2 text-xl font-black text-[#1c2d40]">عضویت ویژه و پلن‌های اشتراک</h1><p className="mt-1 text-xs leading-6 text-slate-500">قیمت، مزایا و وضعیت فروش چهار دوره اشتراک را مدیریت کنید. قیمت‌ها به تومان ثبت می‌شوند.</p></div><span className="rounded-xl bg-[#edf7f7] px-4 py-3 text-xs font-extrabold text-[#087f91]">ZARINPAL · PAYMENT</span></header>
  {error&&<p role="alert" className="rounded-xl bg-rose-50 p-3 text-xs text-rose-700">{error}</p>}{success&&<p className="rounded-xl bg-emerald-50 p-3 text-xs text-emerald-700">{success}</p>}
  <section className="grid gap-4 md:grid-cols-2">
   {plans.sort((a,b)=>a.duration_months-b.duration_months).map(p=><article key={p.id} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-start justify-between gap-3"><div><span className="text-[10px] font-bold tracking-widest text-[#087f91]">RADMAN MEMBERSHIP · {String(p.duration_months).padStart(2,"0")} MONTHS</span><h2 className="mt-2 text-lg font-black text-[#1c2d40]">{labels[p.duration_months]}</h2></div><label className="flex items-center gap-2 text-xs font-bold text-slate-600"><input type="checkbox" checked={p.is_active} onChange={e=>patch(p.id,"is_active",e.target.checked)} className="h-4 w-4 accent-[#087f91]"/>فعال برای فروش</label></div>
    <label className="block space-y-2"><span className="text-xs font-bold text-slate-600">عنوان پلن</span><input className={input} value={p.name} onChange={e=>patch(p.id,"name",e.target.value)}/></label>
    <label className="block space-y-2"><span className="text-xs font-bold text-slate-600">قیمت اشتراک (تومان)</span><input type="number" min="1000" className={input} value={p.price} onChange={e=>patch(p.id,"price",Number(e.target.value))}/></label>
    <label className="block space-y-2"><span className="text-xs font-bold text-slate-600">توضیحات کوتاه</span><textarea rows={2} className={input} value={p.description||""} onChange={e=>patch(p.id,"description",e.target.value)}/></label>
    <label className="block space-y-2"><span className="text-xs font-bold text-slate-600">مزایای پلن (هر مورد در یک خط)</span><textarea rows={3} className={input} value={(p.benefits||[]).join("\n")} onChange={e=>patch(p.id,"benefits",e.target.value.split("\n"))}/></label>
    <div className="flex items-center justify-between gap-3"><label className="flex items-center gap-2 text-xs font-bold text-slate-600"><input type="checkbox" checked={p.is_featured} onChange={e=>patch(p.id,"is_featured",e.target.checked)} className="h-4 w-4 accent-[#087f91]"/>پیشنهاد ویژه</label><button disabled={saving===p.id} onClick={()=>save(p)} className="rounded-xl bg-[#087f91] px-5 py-3 text-xs font-extrabold text-white disabled:opacity-50">{saving===p.id?"در حال ذخیره...":"ذخیره پلن"}</button></div>
   </article>)}
  </section>
  <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-xs leading-7 text-amber-900"><strong>نکته راه‌اندازی درگاه:</strong> برای فعال شدن پرداخت واقعی، شناسه پذیرنده زرین‌پال باید فقط در فایل محیطی سرور بک‌اند ثبت شود. کلید را در کد فرانت‌اند یا GitHub قرار ندهید. تا پیش از ثبت شناسه و قیمت پلن، پرداخت انجام نمی‌شود.</aside>
 </main>;
}
