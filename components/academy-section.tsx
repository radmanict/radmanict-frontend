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
    <section id="academy" dir={english ? "ltr" : "rtl"} className="academy-home relative isolate overflow-hidden border-y py-16 text-white sm:py-20 lg:py-24">
      <div aria-hidden="true" className="academy-home-atmosphere pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="academy-home-heading mb-10 flex flex-col justify-between gap-6 border-b pb-8 sm:mb-12 sm:pb-10 lg:flex-row lg:items-end">
          <div className="max-w-4xl">
            <div className="mb-5 flex items-center gap-3 text-[10px] font-bold tracking-[.22em] text-[#D4AF37]" dir={english ? "ltr" : "rtl"}>
              <span className="h-px w-8 bg-current" /> RADMAN ACADEMY <span className="text-white/30">—</span> {english ? "LEARN & GROW" : "یادگیری و رشد"}
            </div>
            <h2 className="academy-home-title whitespace-nowrap text-[clamp(1.15rem,3.15vw,2.65rem)] font-bold leading-[1.45] tracking-tight text-white">
              {english ? "Purposeful learning," : "یادگیری هدفمند،"} <span className="text-[#00D4FF]">{english ? "real progress." : "پیشرفت واقعی."}</span>
            </h2>
            <p className="mt-4 max-w-[640px] text-sm leading-8 text-white/60 sm:text-[15px]">
              {english ? "Radman Academy connects specialist knowledge, hands-on experience and new opportunities for individual and organizational growth." : "آکادمی رادمان؛ نقطه اتصال دانش تخصصی، تجربه عملی و فرصت‌های تازه برای رشد فردی و سازمانی."}
            </p>
          </div>
          <Link href={english ? "/en/academy" : "/academy"} className="academy-home-enter group inline-flex w-fit shrink-0 items-center gap-4 rounded-full border px-5 py-3.5 text-xs font-semibold transition">
            {english ? "Explore the Academy" : "ورود به آکادمی"} <span aria-hidden="true" className="text-base transition-transform duration-300 group-hover:-translate-x-1">←</span>
          </Link>
        </div>

        <div className="academy-home-grid grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {programs.map((item, index) => (
            <Link key={item.number} href={item.href} className={`academy-home-tile group relative flex min-h-[260px] flex-col overflow-hidden rounded-[22px] border p-5 transition sm:min-h-[300px] sm:p-6 ${index === 0 ? "academy-home-tile-featured" : ""}`}>
              <span aria-hidden="true" className="pointer-events-none absolute -left-10 -top-12 h-44 w-44 rounded-full border border-white/[.035] transition duration-700 group-hover:scale-125 group-hover:border-[#D4AF37]/10" />
              <span aria-hidden="true" className="pointer-events-none absolute -left-5 -top-5 h-28 w-28 rounded-full border border-white/[.035] transition duration-700 group-hover:scale-125" />
              <div className="flex items-start justify-between">
                <span className="academy-home-icon grid h-11 w-11 place-items-center rounded-xl border text-lg transition">
                  <ProgramIcon type={item.type} />
                </span>
              </div>
              <div className="mt-auto pt-12">
                <p className="academy-home-eyebrow text-[9px] font-semibold tracking-[.17em]" dir={english ? "ltr" : "rtl"}>{english ? item.eyebrow : persianEyebrows[index]}</p>
                <h3 className="academy-home-card-title mt-2 text-base font-bold leading-7 text-white">{english ? englishPrograms[index].title : item.title}</h3>
                <p className="academy-home-description mt-3 min-h-[5.25rem] text-xs leading-7">{english ? englishPrograms[index].description : item.description}</p>
                <div className="academy-home-tile-footer mt-5 flex items-center justify-between border-t pt-4 text-[10px] font-semibold">
                  <span>{english ? englishPrograms[index].action : item.action}</span>
                  <span aria-hidden="true" className="text-base transition-transform duration-300 group-hover:-translate-x-1">←</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="academy-home-bottom mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
          <p className="text-[10px] leading-6">{english ? "On-demand video" : "ویدیویی و آفلاین"} <span>/</span> {english ? "Live classes" : "کلاس زنده"} <span>/</span> {english ? "Specialist learning paths" : "مسیرهای تخصصی"} <span>/</span> {english ? "Corporate development" : "توسعه سازمانی"}</p>
          <Link href={english ? "/en/academy/courses" : "/academy/courses"} className="text-[10px] font-bold tracking-[.12em] transition hover:text-white" dir="ltr">{english ? "START LEARNING" : "شروع یادگیری"} <span className="mr-2">↗</span></Link>
        </div>
      </div>
      <style>{`
        .academy-home {
          --academy-bg:#101d2b;
          --academy-panel:#142436;
          --academy-panel-raised:#1c3043;
          --academy-text:#f2f6fa;
          --academy-muted:#b1bfce;
          --academy-soft:#8fa2b5;
          --academy-line:rgba(193,211,228,.16);
          --academy-cyan:#00d4ff;
          --academy-gold:#D4AF37;
          background:
            radial-gradient(ellipse at 82% 10%,rgba(48,151,170,.13),transparent 35%),
            radial-gradient(ellipse at 8% 90%,rgba(215,189,120,.075),transparent 32%),
            linear-gradient(135deg,#101d2b 0%,#142436 52%,#101b29 100%);
          border-color:var(--academy-line);
        }
        .academy-home-atmosphere {
          z-index:-1;opacity:.16;
          background-image:linear-gradient(rgba(185,210,226,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(185,210,226,.13) 1px,transparent 1px);
          background-size:56px 56px;
          mask-image:linear-gradient(to bottom,transparent,#000 20%,#000 80%,transparent);
        }
        .academy-home-heading { border-color:var(--academy-line); }
        .academy-home-enter {
          color:var(--academy-text);border-color:var(--academy-line);
          background:rgba(255,255,255,.045);
          transition-property:transform,color,border-color,background,box-shadow;
          transition-duration:850ms;
          transition-timing-function:cubic-bezier(.16,1,.3,1);
        }
        .academy-home-enter:hover {
          transform:translateY(-3px);color:#101d2b;border-color:var(--academy-cyan);
          background:var(--academy-cyan);box-shadow:0 12px 30px rgba(0,212,255,.15);
        }
        .academy-home-tile {
          min-width:0;border-color:var(--academy-line);
          background:linear-gradient(135deg,rgba(31,51,70,.94),rgba(24,42,59,.96));
          box-shadow:0 10px 28px rgba(0,0,0,.10),inset 0 1px 0 rgba(255,255,255,.035);
          transition-property:transform,border-color,background,box-shadow;
          transition-duration:850ms;
          transition-timing-function:cubic-bezier(.16,1,.3,1);
          will-change:transform;
        }
        .academy-home-tile::before {
          content:"";position:absolute;inset:0;pointer-events:none;opacity:0;
          background:radial-gradient(ellipse at 8% 0%,rgba(120,213,223,.16),transparent 54%);
          transition:opacity 850ms cubic-bezier(.16,1,.3,1);
        }
        .academy-home-tile:hover {
          transform:translate3d(0,-6px,0);border-color:rgba(120,213,223,.48);
          background:linear-gradient(135deg,#1b3045 0%,#172b40 60%,#17283a 100%);
          box-shadow:0 24px 55px rgba(0,0,0,.24),inset 0 1px 0 rgba(255,255,255,.07);
        }
        .academy-home-tile:hover::before { opacity:1; }
        .academy-home-tile-featured {
          border-color:rgba(120,213,223,.3);
          background:radial-gradient(ellipse at 5% 0%,rgba(120,213,223,.13),transparent 52%),linear-gradient(145deg,#20394c,#17283a 75%);
        }
        .academy-home-icon {
          position:relative;color:var(--academy-cyan);border-color:rgba(120,213,223,.25);
          background:rgba(120,213,223,.09);
          transition:transform 850ms cubic-bezier(.16,1,.3,1),background 850ms cubic-bezier(.16,1,.3,1),color 850ms cubic-bezier(.16,1,.3,1),box-shadow 850ms cubic-bezier(.16,1,.3,1);
        }
        .academy-home-icon svg { width:21px;height:21px; }
        .academy-home-tile:hover .academy-home-icon {
          transform:translateY(-3px) rotate(-5deg);color:#101d2b;background:var(--academy-cyan);
          box-shadow:0 8px 22px rgba(120,213,223,.22);
        }
        .academy-home-number { color:var(--academy-soft); }
        .academy-home-eyebrow { color:var(--academy-cyan); }
        .academy-home-description { color:var(--academy-muted); }
        .academy-home-tile-footer { color:var(--academy-cyan);border-color:var(--academy-line); }
        .academy-home-tile-footer span:last-child { transition:transform 850ms cubic-bezier(.16,1,.3,1),color 850ms cubic-bezier(.16,1,.3,1); }
        .academy-home-tile:hover .academy-home-tile-footer span:last-child { transform:translateX(-5px);color:var(--academy-gold); }
        .academy-home-bottom { border-color:var(--academy-line);color:var(--academy-muted); }
        .academy-home-bottom p span { color:var(--academy-gold);margin:0 7px; }
        .academy-home-bottom a { color:var(--academy-gold);transition:color 850ms cubic-bezier(.16,1,.3,1); }
        .academy-home-bottom a:hover { color:var(--academy-cyan); }
        @media (max-width:640px) {
          .academy-home-title { font-size:clamp(1.08rem,4.2vw,1.55rem); }
        }
        html[data-theme="light"] .academy-home {
          --academy-text:#172b3e;--academy-muted:#536579;--academy-soft:#8493a3;
          --academy-line:rgba(30,55,78,.13);--academy-cyan:#087f91;--academy-gold:#987321;
          color:var(--academy-text);
          background:radial-gradient(ellipse at 88% 8%,rgba(8,127,145,.085),transparent 35%),radial-gradient(ellipse at 8% 90%,rgba(152,115,33,.065),transparent 32%),linear-gradient(135deg,#f8fafb 0%,#edf3f6 55%,#f8f7f1 100%);
        }
        html[data-theme="light"] .academy-home-atmosphere {
          opacity:.2;background-image:linear-gradient(rgba(30,55,78,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(30,55,78,.09) 1px,transparent 1px);
        }
        html[data-theme="light"] .academy-home-title { color:#172b3e; }
        html[data-theme="light"] .academy-home-title span { color:#087f91; }
        html[data-theme="light"] .academy-home-enter { color:#243b50;border-color:var(--academy-line);background:rgba(255,255,255,.72); }
        html[data-theme="light"] .academy-home-enter:hover { color:#fff;background:#087f91;border-color:#087f91; }
        html[data-theme="light"] .academy-home-tile {
          border-color:var(--academy-line);background:linear-gradient(120deg,rgba(255,255,255,.98),rgba(247,250,252,.96));
          box-shadow:0 10px 28px rgba(30,55,78,.055),inset 0 1px 0 #fff;
        }
        html[data-theme="light"] .academy-home-tile:hover {
          border-color:rgba(8,127,145,.36);background:linear-gradient(120deg,#fff,#f0f8f9);
          box-shadow:0 20px 42px rgba(30,55,78,.12),inset 0 1px 0 #fff;
        }
        html[data-theme="light"] .academy-home-tile-featured { background:linear-gradient(145deg,#e4f1f3,#f7fafb 72%); }
        html[data-theme="light"] .academy-home-icon { color:#087f91;border-color:rgba(8,127,145,.22);background:rgba(8,127,145,.075); }
        html[data-theme="light"] .academy-home-tile:hover .academy-home-icon { color:#fff;background:#087f91; }
        html[data-theme="light"] .academy-home-tile h3 { color:#172b3e; }
        html[data-theme="light"] .academy-home-description { color:#536579; }
        html[data-theme="light"] .academy-home-tile-footer { color:#087f91;border-color:var(--academy-line); }
        html[data-theme="light"] .academy-home-bottom { color:#536579; }
        html[data-theme="light"] .academy-home-bottom a { color:#987321; }
        @media (prefers-reduced-motion:reduce) {
          .academy-home *, .academy-home *::before, .academy-home *::after { transition-duration:.01ms !important; }
        }
      `}</style>
    </section>
  );
}
