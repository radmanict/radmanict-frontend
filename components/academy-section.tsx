import Link from "next/link";
import { getPublicLocale } from "@/lib/server-locale";

const programs = [
  {
    number: "01",
    eyebrow: "EXPLORE COURSES",
    title: "دوره‌های تخصصی",
    description: "از برنامه‌نویسی و هوش مصنوعی تا شبکه و مدیریت؛ مهارت‌هایی که در پروژه‌های واقعی به کار می‌آیند.",
    href: "/academy/courses",
    action: "کشف دوره‌ها",
    type: "courses",
  },
  {
    number: "02",
    eyebrow: "LIVE LEARNING",
    title: "کلاس‌های آنلاین",
    description: "در کلاس زنده با مدرس تعامل داشته باش، سؤال بپرس و قدم‌به‌قدم پیشرفت کن.",
    href: "/academy/online",
    action: "برنامه کلاس‌ها",
    type: "live",
  },
  {
    number: "03",
    eyebrow: "TEACH WITH US",
    title: "همکاری با مدرس‌ها",
    description: "تجربه و تخصصت را به یک مسیر آموزشی ارزشمند تبدیل کن و به جمع مدرسان رادمان بپیوند.",
    href: "/academy/teach",
    action: "درخواست همکاری",
    type: "teach",
  },
  {
    number: "04",
    eyebrow: "FOR BUSINESS",
    title: "آموزش سازمانی",
    description: "برنامه‌های یادگیری متناسب با نیاز، اهداف و تیم‌های سازمان شما.",
    href: "/academy/corporate",
    action: "راهکارهای سازمانی",
    type: "business",
  },
];

function ProgramIcon({ type }: { type: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (type === "courses") return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h7"/></svg>;
  if (type === "live") return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><rect x="3" y="4" width="18" height="13" rx="2"/><path d="m10 8 5 2.5-5 2.5zM8 21h8M12 17v4"/></svg>;
  if (type === "teach") return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="m3 8 9-5 9 5-9 5zM6 10v5c3.5 3 8.5 3 12 0v-5M21 8v7"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5M8 13h3M8 16h8M15 13h1"/></svg>;
}

export default async function AcademySection() {
  const english = (await getPublicLocale()) === "en";
  const persianEyebrows = ["کشف دوره‌ها","یادگیری آنلاین","همکاری با مدرس‌ها","آموزش سازمانی"];
  const englishPrograms = [
    {title:"Professional Courses",description:"From programming and AI to networking and management — practical skills you can apply to real projects.",action:"Explore courses"},
    {title:"Live Online Classes",description:"Learn with instructors in real time, ask questions and make progress step by step.",action:"View class schedule"},
    {title:"Teach with Radman",description:"Turn your expertise into valuable learning experiences and join the Radman instructor community.",action:"Apply to teach"},
    {title:"Corporate Learning",description:"Learning programs tailored to your organization’s needs, goals and teams.",action:"Explore corporate learning"}
  ];
  return (
    <section id="academy" dir={english ? "ltr" : "rtl"} className="academy-home relative isolate overflow-hidden border-y py-24 text-white sm:py-28 lg:py-36">
      <div aria-hidden="true" className="academy-home-atmosphere pointer-events-none absolute inset-0"/>
      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-4xl">
            <div className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[.28em] text-[#D4AF37]"><span className="h-px w-10 bg-current"/><span dir="ltr">RADMAN ACADEMY / LEARN & GROW</span></div>
            <h2 className="text-4xl font-black leading-[1.55] tracking-tight text-white sm:text-5xl lg:text-[3.8rem]">{english ? <>Knowledge becomes <span className="text-cyan-300">capability.</span></> : <>دانش، وقتی ارزشمند است که به <span className="text-cyan-300">توانمندی تبدیل شود.</span></>}</h2>
            <p className="academy-home-intro mt-6 max-w-2xl text-sm leading-[2.2] text-white/60 sm:text-base">{english ? "A practical learning environment for people and teams who want to build, teach and move forward." : "محیطی برای یادگیری کاربردی، انتقال تجربه و رشد افرادی که می‌خواهند مهارت را به نتیجه واقعی تبدیل کنند."}</p>
          </div>
          <Link href={english ? "/en/academy" : "/academy"} className="academy-home-enter group inline-flex w-fit items-center gap-4 border-b px-1 pb-3 text-xs font-bold">{english ? "Enter the Academy" : "ورود به آکادمی"} <span className="text-lg transition-transform group-hover:-translate-x-1">←</span></Link>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-20">
          <div className="academy-home-feature relative flex min-h-[420px] flex-col justify-between overflow-hidden border-e p-7 sm:p-10 lg:min-h-[510px] lg:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-[30rem] w-[30rem] rounded-full border border-cyan-100/15 shadow-[0_0_0_36px_rgba(0,212,255,.025),0_0_0_90px_rgba(64,85,223,.025)]"/>
            <div className="relative flex items-center justify-between gap-4"><span dir="ltr" className="text-[9px] font-bold tracking-[.25em] text-cyan-200/70">01 / LEARNING PATHS</span><span className="grid h-12 w-12 place-items-center rounded-full border border-cyan-100/25 text-cyan-100"><ProgramIcon type="courses"/></span></div>
            <div className="relative mt-24">
              <p className="text-[9px] font-bold tracking-[.24em] text-[#D4AF37]">{english ? "BUILD SKILLS THAT MATTER" : "مهارت‌هایی برای دنیای واقعی"}</p>
              <h3 className="mt-4 max-w-xl text-3xl font-black leading-[1.65] text-white sm:text-4xl">{english ? "Learn deeply. Build confidently." : "عمیق یاد بگیر؛ با اطمینان بساز."}</h3>
              <p className="academy-home-feature-copy mt-5 max-w-xl text-sm leading-[2.2] text-white/60">{english ? "Explore specialist courses in software, AI, networking and management — designed around practical projects and professional growth." : "دوره‌های تخصصی برنامه‌نویسی، هوش مصنوعی، شبکه و مدیریت را با تمرکز بر پروژه‌های عملی و رشد حرفه‌ای دنبال کن."}</p>
              <Link href={english ? "/en/academy/courses" : "/academy/courses"} className="academy-home-feature-link mt-8 inline-flex items-center gap-4 border-b border-cyan-200/45 pb-3 text-xs font-bold text-cyan-100 transition hover:gap-6 hover:border-[#D4AF37] hover:text-[#D4AF37]">{english ? "Explore specialist courses" : "مشاهده دوره‌های تخصصی"} <span className="text-lg">←</span></Link>
            </div>
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 text-[11rem] font-black leading-none tracking-[-.12em] text-white/[.025]" dir="ltr">R/A</span>
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-5 text-[9px] font-bold tracking-[.24em] text-white/35" dir="ltr">{english ? "MORE WAYS TO GROW" : "مسیرهای دیگر یادگیری و همکاری"}</div>
            {programs.slice(1).map((item,index)=>(
              <Link key={item.number} href={english ? "/en"+item.href : item.href} className="group grid grid-cols-[3.5rem_minmax(0,1fr)_2.5rem] items-start gap-4 border-t border-white/15 py-7 transition-colors hover:border-cyan-200/40 sm:grid-cols-[4.5rem_minmax(0,1fr)_2.75rem] sm:py-8">
                <span dir="ltr" className="academy-home-row-number pt-1 text-2xl font-extralight text-white/25 transition-colors group-hover:text-[#D4AF37]">{item.number}</span>
                <span className="min-w-0">
                  <span dir="ltr" className="block text-[9px] font-semibold tracking-[.2em] text-cyan-200/50">{item.eyebrow}</span>
                  <span className="academy-home-row-title mt-2 block text-lg font-bold text-white transition-colors group-hover:text-cyan-100">{english ? englishPrograms[index+1].title : item.title}</span>
                  <span className="academy-home-row-copy mt-2 block text-xs leading-7 text-white/50">{english ? englishPrograms[index+1].description : item.description}</span>
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/45 transition group-hover:-translate-x-1 group-hover:border-cyan-100/35 group-hover:text-cyan-100">↗</span>
              </Link>
            ))}
            <div className="academy-home-footnote border-t border-white/15 pt-6 text-[10px] leading-7 text-white/35">{english ? "Video learning / Live sessions / Instructor network / Corporate programs" : "آموزش ویدیویی / کلاس زنده / شبکه مدرسان / برنامه‌های سازمانی"}</div>
          </div>
        </div>
      </div>
      <style>{`
        .academy-home { --academy-line:rgba(193,211,228,.16);background:radial-gradient(ellipse at 82% 10%,rgba(48,151,170,.13),transparent 35%),radial-gradient(ellipse at 8% 90%,rgba(215,189,120,.075),transparent 32%),linear-gradient(135deg,#101d2b 0%,#142436 52%,#101b29 100%);border-color:var(--academy-line); }
        .academy-home-atmosphere { z-index:-1;opacity:.16;background-image:linear-gradient(rgba(185,210,226,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(185,210,226,.13) 1px,transparent 1px);background-size:56px 56px;mask-image:linear-gradient(to bottom,transparent,#000 20%,#000 80%,transparent); }
        .academy-home-feature { border-inline-end:1px solid rgba(193,211,228,.17);background:radial-gradient(ellipse at 8% 0%,rgba(0,212,255,.11),transparent 55%),linear-gradient(145deg,rgba(31,51,70,.72),rgba(24,42,59,.18)); }
        .academy-home-enter { color:#b9eaf0;border-color:rgba(120,213,223,.38);transition:color .45s,border-color .45s,gap .45s; }
        .academy-home-enter:hover { color:#D4AF37;border-color:#D4AF37; }
        html[data-theme="light"] .academy-home { color:#172b3e;background:radial-gradient(ellipse at 88% 8%,rgba(8,127,145,.08),transparent 35%),linear-gradient(135deg,#f8fafb 0%,#edf3f6 55%,#f8f7f1 100%); }
        html[data-theme="light"] .academy-home-atmosphere { opacity:.2;background-image:linear-gradient(rgba(30,55,78,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(30,55,78,.08) 1px,transparent 1px); }
        html[data-theme="light"] .academy-home h2,html[data-theme="light"] .academy-home h3 { color:#172b3e; }
        html[data-theme="light"] .academy-home h2 span,html[data-theme="light"] .academy-home-feature h3 { color:#087f91; }
        html[data-theme="light"] .academy-home p,html[data-theme="light"] .academy-home a span { }
        html[data-theme="light"] .academy-home-feature { border-color:rgba(30,55,78,.15);background:radial-gradient(ellipse at 8% 0%,rgba(8,127,145,.08),transparent 55%),linear-gradient(145deg,rgba(255,255,255,.92),rgba(240,246,248,.4)); }
        html[data-theme="light"] .academy-home-feature p,html[data-theme="light"] .academy-home a:not(.academy-home-enter) { color:#536579; }
        html[data-theme="light"] .academy-home a:hover { color:#087f91; }
        html[data-theme="light"] .academy-home-enter { color:#087f91;border-color:rgba(8,127,145,.35); }
        html[data-theme="light"] .academy-home .academy-home-intro,html[data-theme="light"] .academy-home .academy-home-feature-copy,html[data-theme="light"] .academy-home .academy-home-row-copy { color:#536579 !important; }
        html[data-theme="light"] .academy-home .academy-home-row-title { color:#172b3e !important; }
        html[data-theme="light"] .academy-home .academy-home-row-title:hover { color:#087f91 !important; }
        html[data-theme="light"] .academy-home .academy-home-row-number { color:rgba(23,43,62,.42) !important; }
        html[data-theme="light"] .academy-home .academy-home-footnote { color:#607286 !important; border-color:rgba(30,55,78,.14); }
        html[data-theme="light"] .academy-home .academy-home-feature-link { color:#087f91 !important; border-color:rgba(8,127,145,.35); }
        html[data-theme="light"] .academy-home .academy-home-feature-link:hover { color:#987321 !important; border-color:#987321; }
        @media(prefers-reduced-motion:reduce){.academy-home *,.academy-home *::before,.academy-home *::after{transition-duration:.01ms!important;}}
      `}</style>
    </section>
  );
}
