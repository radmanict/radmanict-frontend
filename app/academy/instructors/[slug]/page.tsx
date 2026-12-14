import Link from "next/link";
import { notFound } from "next/navigation";

export const instant = false;

const instructors = {
  "sara-ahmadi": { name: "سارا احمدی", field: "هوش مصنوعی و علم داده", image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=90", bio: "مدرس حوزه هوش مصنوعی و تحلیل داده با تمرکز بر تبدیل مفاهیم تخصصی به مهارت‌های قابل استفاده در پروژه‌های واقعی.", tags: ["یادگیری ماشین", "تحلیل داده", "Python", "هوش مصنوعی"] },
  "mehrdad-karimi": { name: "مهرداد کریمی", field: "برنامه‌نویسی و توسعه نرم‌افزار", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=90", bio: "مدرس توسعه نرم‌افزار و طراحی سامانه‌های تحت وب با رویکرد پروژه‌محور و مهارت‌محور.", tags: ["Laravel", "PHP", "طراحی API", "توسعه وب"] },
  "ali-khakpour": { name: "علی خاکپور", field: "یادگیری ماشین و توسعه نرم‌افزار", image: "/images/ali-author.jpg?v=5da4f10", bio: "مدرس و مشاور حوزه یادگیری ماشین، علم داده و توسعه نرم‌افزار؛ با تمرکز بر پیوند دانش فنی با حل مسئله و پروژه‌های کاربردی.", tags: ["یادگیری ماشین", "علم داده", "توسعه وب", "برنامه‌نویسی"] },
  "nima-rahimi": { name: "نیما رحیمی", field: "شبکه و زیرساخت سازمانی", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=90", bio: "مدرس حوزه شبکه و زیرساخت با تمرکز بر طراحی، پیاده‌سازی و نگهداری راهکارهای سازمانی.", tags: ["مهندسی شبکه", "امنیت", "زیرساخت", "سرور"] },
};

export function generateStaticParams() { return Object.keys(instructors).map(slug => ({ slug })); }

export default async function InstructorProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const fallbackTeacher = instructors[slug as keyof typeof instructors];
  const api=(process.env.NEXT_PUBLIC_API_URL||"http://localhost:8000").replace(/\/$/,"");
  let remote:any=null;
  try{const response=await fetch(api+"/api/v1/academy/instructors",{cache:"no-store"});if(response.ok){const payload=await response.json();remote=(payload.data||[]).find((x:any)=>x.slug===slug)||null;}}catch{}
  const teacher=remote?{name:remote.name,field:remote.title||"مدرس آکادمی رادمان",image:remote.avatar||"/images/ali-author.jpg",bio:remote.bio||"مدرس آکادمی رادمان با تمرکز بر آموزش تخصصی و کاربردی.",tags:remote.expertise||[],website:remote.website,linkedin:remote.linkedin}:fallbackTeacher;
  if (!teacher) notFound();
  return <section className="academy-instructors-section min-h-[70vh]"><div className="academy-instructors-shell"><Link href="/academy/instructors" className="academy-instructors-all mb-8">← بازگشت به فهرست مدرس‌ها</Link><div className="grid items-center gap-9 overflow-hidden rounded-[28px] border border-white/10 bg-white/80 p-5 shadow-2xl dark:bg-slate-900/70 md:grid-cols-[.8fr_1.2fr] md:p-9"><div className="overflow-hidden rounded-[22px]"><img src={teacher.image} alt={`تصویر ${teacher.name}`} className="aspect-[4/5] w-full object-cover" /></div><div className="py-4"><p className="academy-overline">RADMAN ACADEMY / INSTRUCTOR PROFILE</p><h1 className="mt-5 text-3xl font-black text-slate-900 dark:text-white md:text-5xl">{teacher.name}</h1><p className="mt-3 text-base font-bold text-teal-700 dark:text-teal-300">{teacher.field}</p><p className="mt-7 max-w-2xl text-sm leading-9 text-slate-600 dark:text-slate-300">{teacher.bio}</p><div className="academy-instructor-tags mt-7">{teacher.tags.map((tag: string)=><span key={tag}>{tag}</span>)}</div><div className="mt-9 border-t border-slate-200 pt-6 dark:border-white/10"><span className="text-[10px] font-bold text-slate-400">RADMAN ACADEMY · FACULTY</span><p className="mt-2 text-[10px] text-slate-400">این پروفایل توسط مدیریت آکادمی رادمان به‌روزرسانی می‌شود.</p></div></div></div></div></section>;
}
