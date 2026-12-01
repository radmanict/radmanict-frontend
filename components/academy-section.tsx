import Link from "next/link";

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

export default function AcademySection() {
  return (
    <section id="academy" dir="rtl" className="academy-home relative isolate overflow-hidden py-20 text-white sm:py-24 lg:py-28">
      <div aria-hidden="true" className="academy-home-atmosphere pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="academy-home-heading grid gap-8 border-b pb-9 sm:pb-11 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-[760px]">
            <div className="mb-5 flex items-center gap-3 text-[10px] font-bold tracking-[.22em] text-[#D4B77B]" dir="ltr">
              <span className="h-px w-8 bg-current" /> RADMAN ACADEMY <span className="text-white/30">—</span> LEARN & GROW
            </div>
            <h2 className="keep-heading-layout max-w-[720px] text-3xl font-semibold leading-[1.55] tracking-[-.04em] text-white sm:text-4xl lg:text-[3.15rem]">
              یادگیری هدفمند، <span className="text-[#D4B77B]">پیشرفت واقعی.</span>
            </h2>
            <p className="mt-4 max-w-[640px] text-[13px] leading-8 text-white/60 sm:text-sm">
              آکادمی رادمان؛ نقطه اتصال دانش تخصصی، تجربه عملی و فرصت‌های تازه برای رشد فردی و سازمانی.
            </p>
          </div>
          <Link href="/academy" className="academy-home-enter group inline-flex w-fit items-center gap-4 rounded-full border px-5 py-3 text-xs font-bold transition duration-300">
            ورود به آکادمی <span aria-hidden="true" className="text-base transition-transform duration-300 group-hover:-translate-x-1">←</span>
          </Link>
        </div>

        <div className="academy-home-grid mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {programs.map((item, index) => (
            <Link key={item.number} href={item.href} className={`academy-home-tile group relative flex min-h-[260px] flex-col overflow-hidden rounded-[5px] border p-6 transition duration-500 sm:min-h-[285px] sm:p-7 ${index === 0 ? "academy-home-tile-featured" : ""}`}>
              <div className="flex items-start justify-between">
                <span className="academy-home-icon grid h-12 w-12 place-items-center rounded-2xl border transition duration-500 group-hover:-translate-y-1">
                  <ProgramIcon type={item.type} />
                </span>
                <span className="academy-home-number text-[10px] font-semibold tracking-[.16em]" dir="ltr">{item.number}</span>
              </div>
              <div className="mt-auto pt-12">
                <p className="academy-home-eyebrow text-[9px] font-bold tracking-[.17em]" dir="ltr">{item.eyebrow}</p>
                <h3 className="keep-heading-layout mt-2 text-lg font-bold leading-[1.7] text-white sm:text-xl">{item.title}</h3>
                <p className="academy-home-description mt-2 min-h-[3.75rem] text-[11px] leading-7 sm:text-xs">{item.description}</p>
                <div className="academy-home-tile-footer mt-5 flex items-center justify-between border-t pt-4 text-[11px] font-bold">
                  <span>{item.action}</span>
                  <span aria-hidden="true" className="text-base transition-transform duration-300 group-hover:-translate-x-1">←</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="academy-home-bottom mt-7 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
          <p className="text-[10px] leading-6">ویدیویی و آفلاین <span>/</span> کلاس زنده <span>/</span> مسیرهای تخصصی <span>/</span> توسعه سازمانی</p>
          <Link href="/academy/courses" className="text-[10px] font-bold tracking-[.12em] transition hover:text-white" dir="ltr">START LEARNING <span className="mr-2">↗</span></Link>
        </div>
      </div>
      <style>{`
        .academy-home {
          --academy-text:#f5f3ee;
          --academy-muted:rgba(232,235,236,.58);
          --academy-line:rgba(223,231,236,.13);
          --academy-tile:linear-gradient(145deg,rgba(255,255,255,.055),rgba(255,255,255,.018));
          background:#101a24;
        }
        .academy-home-atmosphere {
          z-index:-1;
          background:
            radial-gradient(ellipse at 86% 0%,rgba(82,137,151,.17),transparent 34%),
            radial-gradient(ellipse at 4% 100%,rgba(193,157,99,.09),transparent 32%),
            linear-gradient(115deg,transparent 0 68%,rgba(255,255,255,.018) 68.1%,transparent 68.3%);
        }
        .academy-home-heading { border-color:var(--academy-line); }
        .academy-home-enter { color:#e4cfaa;border-color:rgba(212,183,123,.38);background:rgba(212,183,123,.055); }
        .academy-home-enter:hover { color:#101a24;background:#d4b77b;border-color:#d4b77b; }
        .academy-home-tile { border-color:var(--academy-line);background:var(--academy-tile);box-shadow:inset 0 1px 0 rgba(255,255,255,.025); }
        .academy-home-tile:hover { transform:translateY(-5px);border-color:rgba(212,183,123,.48);background:linear-gradient(145deg,rgba(212,183,123,.105),rgba(255,255,255,.025));box-shadow:0 22px 48px rgba(0,0,0,.18); }
        .academy-home-tile-featured { border-color:rgba(212,183,123,.32);background:linear-gradient(145deg,rgba(212,183,123,.12),rgba(255,255,255,.025) 72%); }
        .academy-home-icon { color:#d4b77b;border-color:rgba(212,183,123,.24);background:rgba(212,183,123,.07); }
        .academy-home-icon svg { width:21px;height:21px; }
        .academy-home-number { color:rgba(255,255,255,.34); }
        .academy-home-eyebrow { color:#d4b77b; }
        .academy-home-description { color:var(--academy-muted); }
        .academy-home-tile-footer { color:#e5c994;border-color:var(--academy-line); }
        .academy-home-bottom { border-color:var(--academy-line);color:rgba(232,235,236,.46); }
        .academy-home-bottom p span { color:#d4b77b;margin:0 7px; }
        .academy-home-bottom a { color:#d4b77b; }
        @media (min-width:1280px) {
          .academy-home-tile { min-height:310px; }
          .academy-home-tile-featured { transform:translateY(-8px); }
          .academy-home-tile-featured:hover { transform:translateY(-13px); }
        }
        @media (prefers-reduced-motion:reduce) {
          .academy-home-tile,.academy-home-tile * { transition-duration:.01ms !important; }
        }
        html[data-theme="light"] .academy-home {
          color:#1b2932;background:#f1f0eb;
          --academy-muted:#657078;--academy-line:rgba(30,48,59,.14);
          --academy-tile:linear-gradient(145deg,rgba(255,255,255,.94),rgba(255,255,255,.66));
        }
        html[data-theme="light"] .academy-home-atmosphere {
          background:radial-gradient(ellipse at 86% 0%,rgba(86,146,157,.12),transparent 34%),radial-gradient(ellipse at 4% 100%,rgba(193,157,99,.12),transparent 32%);
        }
        html[data-theme="light"] .academy-home-heading h2 { color:#1b2932; }
        html[data-theme="light"] .academy-home-heading p { color:#657078; }
        html[data-theme="light"] .academy-home-enter { color:#80602d;border-color:rgba(128,96,45,.28);background:rgba(128,96,45,.045); }
        html[data-theme="light"] .academy-home-enter:hover { color:#fff;background:#80602d; }
        html[data-theme="light"] .academy-home-tile { border-color:var(--academy-line);box-shadow:0 10px 28px rgba(28,44,54,.035); }
        html[data-theme="light"] .academy-home-tile:hover { background:#fff;border-color:rgba(128,96,45,.42);box-shadow:0 20px 42px rgba(28,44,54,.09); }
        html[data-theme="light"] .academy-home-tile-featured { background:linear-gradient(145deg,#f5eddf,#fff 78%);border-color:rgba(128,96,45,.28); }
        html[data-theme="light"] .academy-home-number { color:#8c969a; }
        html[data-theme="light"] .academy-home-description { color:#657078; }
        html[data-theme="light"] .academy-home-tile h3 { color:#1b2932; }
        html[data-theme="light"] .academy-home-tile-footer { color:#80602d;border-color:var(--academy-line); }
        html[data-theme="light"] .academy-home-bottom { color:#657078; }
        html[data-theme="light"] .academy-home-bottom a { color:#80602d; }
      `}</style>
    </section>
  );
}
