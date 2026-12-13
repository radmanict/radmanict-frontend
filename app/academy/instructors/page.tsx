import Link from "next/link";

const instructors = [
  { slug: "sara-ahmadi", name: "سارا احمدی", field: "هوش مصنوعی و علم داده", image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=88", tags: ["یادگیری ماشین", "تحلیل داده"] },
  { slug: "mehrdad-karimi", name: "مهرداد کریمی", field: "برنامه‌نویسی و توسعه نرم‌افزار", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=88", tags: ["Laravel", "طراحی API"] },
  { slug: "nima-rahimi", name: "نیما رحیمی", field: "شبکه و زیرساخت سازمانی", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=88", tags: ["مهندسی شبکه", "امنیت"] },
];

export default function InstructorsPage() {
  return <section className="academy-instructors-section min-h-[65vh]"><div className="academy-instructors-shell"><div className="academy-instructors-heading"><div><p className="academy-overline">RADMAN ACADEMY FACULTY</p><h2>مدرس‌های <span>آکادمی رادمان</span></h2><p>با متخصصانی آشنا شوید که تجربه را به یادگیری کاربردی تبدیل می‌کنند.</p></div></div><div className="academy-instructors-grid">{instructors.map((teacher,index)=><article className="academy-instructor-card" key={teacher.slug}><Link className="academy-instructor-photo" href={`/academy/instructors/${teacher.slug}`}><img src={teacher.image} alt={`تصویر نمونه ${teacher.name}`} loading="lazy"/><span className="academy-instructor-photo-index">0{index+1} / INSTRUCTOR</span><span className="academy-instructor-photo-arrow">↗</span></Link><div className="academy-instructor-info"><span className="academy-instructor-role">RADMAN ACADEMY</span><h3>{teacher.name}</h3><p>{teacher.field}</p><div className="academy-instructor-tags">{teacher.tags.map(tag=><span key={tag}>{tag}</span>)}</div><Link className="academy-instructor-profile" href={`/academy/instructors/${teacher.slug}`}>مشاهده صفحه شخصی مدرس <span>←</span></Link></div></article>)}</div><p className="mt-5 text-[10px] text-slate-400">اطلاعات و تصاویر این صفحه نمونه و نمایشی هستند.</p></div></section>;
}
