import Link from "next/link";
import SiteHeader from "@/components/site-header";
import PublicFooter from "@/components/public-footer";
import PublicPageSections from "@/components/public-page-sections";
import { servicePageDefaults as details, servicePagePrinciples as servicePrinciples, type ServiceDetail } from "@/lib/service-page-content";
import { serviceKnowledge } from "@/lib/service-knowledge-content";

type ServiceProps = {
  slug: string;
  number: string;
  code: string;
  title: string;
  lead: string;
  description: string;
  items: readonly string[];
  outcome: string;
  page_sections?: import("@/lib/admin-api").PageSection[];
  detail_content?: Partial<ServiceDetail>;
};


function ServiceVisual({ detail, number }: { detail: ServiceDetail; number: string }) {
  return <div className="radman-service-visual relative mx-auto w-full max-w-[560px]">
    <div className="absolute -inset-8 rounded-[42px] bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,212,255,.15),transparent_65%)] blur-2xl"/>
    <div className="radman-service-visual-panel relative overflow-hidden rounded-[30px] border border-white/10 bg-[#0e1b2b]/90 p-5 shadow-[0_35px_100px_rgba(0,0,0,.4)] backdrop-blur-xl sm:p-7">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div><p dir="ltr" className="text-[9px] font-bold tracking-[.24em] text-cyan-300">RADMAN / SYSTEM VIEW</p><p className="mt-2 text-sm font-bold text-white">{detail.visualTitle}</p></div>
        <span dir="ltr" className="rounded-full border border-emerald-300/20 bg-emerald-300/[.08] px-3 py-1.5 text-[9px] font-bold tracking-wider text-emerald-200">● ACTIVE</span>
      </div>
      <p className="mt-5 text-[11px] text-slate-400">{detail.visualSubtitle}</p>
      <div className="relative mt-5 space-y-3">
        {detail.visualNodes.map((node, i) => <div key={node} className="radman-service-visual-node relative flex items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-200/15 bg-gradient-to-br from-cyan-300/15 to-blue-500/10 text-xs font-black text-cyan-200">{String(i + 1).padStart(2, "0")}</div>
          <div className="min-w-0 flex-1 rounded-xl border border-white/[.08] bg-white/[.035] px-4 py-3">
            <div className="flex items-center justify-between gap-3"><span dir="ltr" className="truncate text-[9px] font-bold tracking-[.13em] text-white/75">{node}</span><span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(0,212,255,.8)]"/></div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[.06]"><div className="h-full rounded-full bg-gradient-to-r from-[#4055df] via-[#00a99d] to-[#ffc857]" style={{ width: (92 - i * 13) + "%" }}/></div>
          </div>
          {i < detail.visualNodes.length - 1 && <span aria-hidden="true" className="absolute -bottom-3 right-[19px] z-10 h-3 w-px bg-gradient-to-b from-cyan-300/50 to-transparent"/>}
        </div>)}
      </div>
      <div className="mt-6 flex items-center justify-between rounded-2xl border border-cyan-200/10 bg-cyan-200/[.045] px-4 py-4">
        <div><p dir="ltr" className="text-[8px] font-bold tracking-[.2em] text-cyan-200/65">RADMAN FRAMEWORK</p><p dir="ltr" className="mt-1 text-[10px] font-extrabold tracking-wider text-white">{detail.visualMetric}</p></div>
        <span dir="ltr" className="text-4xl font-extralight tracking-[-.08em] text-white/15">{number}</span>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-12 h-32 w-32 rounded-full border border-cyan-200/[.07]"/>
    </div>
  </div>;
}

function mergeServiceContent<T>(defaults: T, overrides: unknown): T {
  if (Array.isArray(defaults)) {
    if (!Array.isArray(overrides) || overrides.length === 0) return defaults;
    return overrides.map((item, index) => mergeServiceContent(defaults[index] ?? item, item)) as T;
  }

  const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null && !Array.isArray(value);

  if (isRecord(defaults) || isRecord(overrides)) {
    const base: Record<string, unknown> = isRecord(defaults) ? defaults : {};
    const incoming: Record<string, unknown> = isRecord(overrides) ? overrides : {};
    const merged: Record<string, unknown> = { ...base };
    for (const key of Object.keys(incoming)) {
      merged[key] = key in base
        ? mergeServiceContent(base[key], incoming[key])
        : incoming[key];
    }
    return merged as T;
  }

  if (typeof defaults === "string") {
    return (typeof overrides === "string" && overrides.trim() ? overrides : defaults) as T;
  }

  return (overrides ?? defaults) as T;
}

export default function ServiceDetailShowcase({ service }: { service: ServiceProps }) {
  const canonicalSlug = service.slug === "web-software" ? "software-web-development" : service.slug;
  const detail = details[canonicalSlug]
    ? mergeServiceContent(details[canonicalSlug], service.detail_content || {})
    : null;
  const webDefaults = details[canonicalSlug]?.webDesign;
  const webOverride = service.detail_content?.webDesign;
  const hasText = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;
  const usableTypes = Array.isArray(webOverride?.types) ? webOverride.types.filter((item) => hasText(item?.title) && hasText(item?.body)) : [];
  const usableStages = Array.isArray(webOverride?.stages) ? webOverride.stages.filter((item) => hasText(item?.title) && hasText(item?.body)) : [];
  const usableOutputs = Array.isArray(webOverride?.outputs) ? webOverride.outputs.filter(hasText) : [];
  const webDesign = webDefaults
    ? {
        ...webDefaults,
        ...(webOverride || {}),
        intro: hasText(webOverride?.intro) ? webOverride.intro : webDefaults.intro,
        types: usableTypes.length ? usableTypes : webDefaults.types,
        stages: usableStages.length ? usableStages : webDefaults.stages,
        outputs: usableOutputs.length ? usableOutputs : webDefaults.outputs,
      }
    : detail?.webDesign;
  if (!detail) return null;
  const next = Object.keys(details);
  const index = next.indexOf(service.slug);
  const related = [next[(index + 1) % next.length], next[(index + 2) % next.length]];
  const titleBySlug: Record<string, string> = {
    "network-infrastructure": "شبکه و زیرساخت",
    "security-surveillance": "امنیت و نظارت هوشمند",
    "software-web-development": "توسعه نرم‌افزار و وب",
    "artificial-intelligence-data": "هوش مصنوعی و داده",
    "servers-datacenter": "سرور و دیتاسنتر",
    "enterprise-it-consulting": "مشاوره و راهکار سازمانی",
    "it-support-maintenance": "پشتیبانی و نگهداری IT"
  };

  return <main dir="rtl" className="radman-service-page relative min-h-screen overflow-hidden bg-[#071522] text-[#edf4fa]">
    <div className="absolute inset-x-0 top-0 z-[60] h-0"><SiteHeader/></div>
    <section className="radman-service-hero relative isolate overflow-hidden border-b border-white/[.07] bg-[radial-gradient(ellipse_at_78%_22%,rgba(0,169,157,.10),transparent_36%),linear-gradient(135deg,#091725_0%,#0d2032_55%,#0a1928_100%)]">
      <div aria-hidden="true" className="site-grid pointer-events-none absolute inset-0 opacity-50"/>
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-cyan-400/[.09] blur-[140px]"/>
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-indigo-500/[.10] blur-[130px]"/>
      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-[270px] sm:px-8 sm:pb-28 sm:pt-[220px] lg:pb-32">
        <div className="mb-12 flex flex-wrap items-center gap-2 text-[11px] text-white/40">
          <Link href="/" className="transition hover:text-cyan-200">خانه</Link><span>/</span><Link href="/services" className="transition hover:text-cyan-200">خدمات رادمان</Link><span>/</span><span className="text-cyan-100/80">{service.title}</span>
        </div>
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-16">
          <div>
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-200/15 bg-cyan-200/[.055] px-4 py-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00c6b7] shadow-[0_0_12px_rgba(0,198,183,.8)]"/>
              <span dir="ltr" className="text-[9px] font-extrabold tracking-[.2em] text-cyan-100/80">{detail.eyebrow}</span>
              <span dir="ltr" className="text-[10px] text-white/30">/{service.number}</span>
            </div>
            <h1 className="max-w-3xl text-[1.8rem] font-black leading-[1.7] tracking-tight sm:text-4xl sm:leading-[1.5] lg:text-[3rem]">{detail.heroTitle}</h1>
            <p className="mt-7 max-w-2xl text-sm leading-9 text-slate-300 sm:text-base sm:leading-10">{detail.heroLead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#contact" className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-l from-[#00a99d] to-[#4055df] px-7 py-4 text-sm font-extrabold text-white shadow-[0_14px_38px_rgba(0,120,160,.25)] transition hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(0,169,157,.28)]">درخواست جلسه تخصصی <span className="transition group-hover:-translate-x-1">←</span></Link>
              <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.025] px-6 py-4 text-sm font-bold text-white/75 transition hover:border-cyan-200/30 hover:text-white">مشاهده همه خدمات</Link>
            </div>
            <div className="mt-10 grid gap-3 border-t border-white/10 pt-7 sm:grid-cols-3">
              {detail.proof.map((item, i) => <div key={item} className="flex items-start gap-2.5 text-xs leading-7 text-white/60"><span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-emerald-200/20 bg-emerald-200/[.07] text-[10px] text-emerald-200">✓</span>{item}</div>)}
            </div>
          </div>
          <ServiceVisual detail={detail} number={service.number}/>
        </div>
      </div>
      <div aria-hidden="true" className="absolute bottom-0 right-0 h-px w-2/3 bg-gradient-to-l from-[#00a99d]/70 via-[#4055df]/40 to-transparent"/>
    </section>

    <section className="border-b border-white/[.06] bg-[#0c1a29]">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-7 sm:grid-cols-3 sm:px-8">
        {detail.proof.map((item, i) => <div key={item} className="flex items-center gap-3"><span dir="ltr" className="text-xs font-black text-cyan-300">0{i+1}</span><p className="text-xs font-semibold text-white/65">{item}</p></div>)}
      </div>
    </section>

    <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-[#00c5b5]">THE REAL CHALLENGE</p>
        <h2 className="mt-5 text-2xl font-black leading-[1.8] sm:text-3xl">{detail.challengeTitle}</h2>
      </div>
      <div className="relative rounded-[28px] border border-white/[.08] bg-gradient-to-br from-white/[.055] to-white/[.015] p-7 sm:p-10">
        <span aria-hidden="true" className="absolute right-0 top-8 h-14 w-1 rounded-l-full bg-gradient-to-b from-[#00a99d] to-[#4055df]"/>
        <p className="text-sm leading-9 text-slate-300 sm:text-base sm:leading-10">{detail.challenge}</p>
        <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6"><span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-200/[.08] text-cyan-200">↗</span><p className="text-xs font-bold text-cyan-100/80">{detail.solutionTitle}</p></div>
        <p className="mt-4 text-sm leading-9 text-white/55">{detail.solution}</p>
      </div>
    </section>

    <section className="radman-service-principles relative overflow-hidden border-y border-white/[.06] bg-[radial-gradient(ellipse_at_12%_0%,rgba(64,85,223,.10),transparent_35%),linear-gradient(115deg,rgba(13,31,48,.98),rgba(7,22,36,.98))] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 max-w-3xl">
          <p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-[#00c5b5]">ENGINEERING PRINCIPLES / RADMAN METHOD</p>
          <h2 className="mt-4 text-2xl font-black leading-[1.8] sm:text-3xl">ملاحظات کلیدی در طراحی و اجرای این راهکار</h2>
          <p className="mt-4 text-sm leading-9 text-slate-400">کیفیت یک راهکار تخصصی در جزئیاتی مشخص می‌شود که از مرحله شناخت تا طراحی، اجرا و بهره‌برداری به‌صورت پیوسته مدیریت می‌شوند.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {((detail.principles?.length ? detail.principles : servicePrinciples[service.slug] || [])).map((item, i) => <article key={item.title} className="radman-service-card group relative isolate overflow-hidden rounded-[24px] border border-white/[.09] bg-[linear-gradient(145deg,rgba(255,255,255,.055),rgba(255,255,255,.015))] p-6 shadow-[0_16px_45px_rgba(0,0,0,.10)] transition-all duration-500 hover:-translate-y-1 hover:border-cyan-200/25 hover:shadow-[0_22px_50px_rgba(0,0,0,.20)]">
            <span dir="ltr" className="text-4xl font-extralight tracking-[-.08em] text-cyan-100/20 transition-colors group-hover:text-cyan-100/55">0{i+1}</span>
            <h3 className="mt-6 text-base font-extrabold text-white">{item.title}</h3>
            <p className="mt-3 text-xs leading-8 text-slate-400">{item.body}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="relative border-y border-white/[.06] bg-[#0c1928] py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-500/[.06] blur-[120px]"/>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-[#00c5b5]">CAPABILITIES / 0{detail.capabilities.length}</p><h2 className="mt-4 text-3xl font-black leading-[1.7] sm:text-4xl">دامنه تخصصی خدمات</h2></div>
          <p className="max-w-lg text-xs leading-8 text-white/45">هر قابلیت بر اساس نیاز واقعی، شرایط محیطی و اولویت‌های عملیاتی سازمان تعریف و در قالب یک راهکار منسجم ارائه می‌شود.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {detail.capabilities.map((item, i) => <article key={item.title} className="radman-service-card group relative isolate overflow-hidden rounded-[26px] border border-white/[.09] bg-[linear-gradient(145deg,#132b40,#0e2031)] p-7 shadow-[0_18px_48px_rgba(0,0,0,.13)] transition-all duration-500 hover:-translate-y-1.5 hover:border-cyan-200/25 hover:shadow-[0_24px_55px_rgba(0,0,0,.23)]">
            <div className="flex items-center justify-between"><span dir="ltr" className="text-3xl font-extralight tracking-[-.08em] text-white/15">0{i+1}</span><span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-200/15 bg-cyan-200/[.055] text-cyan-200 transition group-hover:rotate-[-8deg] group-hover:bg-cyan-200/[.12]">↗</span></div>
            <p dir="ltr" className="mt-7 text-[8px] font-extrabold tracking-[.2em] text-cyan-300/70">{item.tag}</p>
            <h3 className="mt-3 text-lg font-extrabold text-white">{item.title}</h3>
            <p className="mt-4 text-xs leading-8 text-slate-400">{item.body}</p>
            <div className="mt-7 h-px w-full bg-gradient-to-l from-cyan-300/35 via-white/10 to-transparent"/>
          </article>)}
        </div>
      </div>
    </section>

    {serviceKnowledge[canonicalSlug] && <section className="relative isolate overflow-hidden border-y border-white/[.06] bg-[#081725] py-14 sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(rgba(148,205,220,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(148,205,220,.035)_1px,transparent_1px)] [background-size:52px_52px]"/>
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#00a99d]/[.10] blur-[130px]"/>
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#4055df]/[.10] blur-[120px]"/>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-white/[.09] bg-[linear-gradient(112deg,rgba(0,169,157,.10),rgba(255,255,255,.025)_48%,rgba(64,85,223,.09))] px-6 py-7 sm:px-9 sm:py-9">
          <div aria-hidden="true" className="pointer-events-none absolute -left-10 -top-20 h-56 w-56 rounded-full border border-cyan-100/[.07]"/>
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-100/15 bg-cyan-100/[.06] px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00c5b5] shadow-[0_0_12px_rgba(0,197,181,.8)]"/>
                <p dir="ltr" className="text-[9px] font-extrabold tracking-[.24em] text-cyan-100/85">THE KNOWLEDGE / ENGINEERING GUIDE</p>
              </div>
              <h2 className="text-2xl font-black leading-[1.75] tracking-tight text-white sm:text-3xl lg:text-[2.15rem]">دانش مهندسی؛ پشتوانه تصمیم‌های مطمئن</h2>
              <p className="mt-3 max-w-2xl text-xs leading-7 text-slate-300/75 sm:text-sm sm:leading-8 line-clamp-2">{serviceKnowledge[canonicalSlug].intro}</p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <div className="rounded-2xl border border-white/[.09] bg-black/[.12] px-4 py-3 text-center">
                <p className="text-xl font-black tabular-nums text-white">{new Intl.NumberFormat("fa-IR").format(serviceKnowledge[canonicalSlug].sections.length)}</p>
                <p className="mt-1 text-[9px] font-medium text-slate-400">محور تخصصی</p>
              </div>
              <div className="rounded-2xl border border-white/[.09] bg-black/[.12] px-4 py-3 text-center">
                <p className="text-xl font-black tabular-nums text-white">{new Intl.NumberFormat("fa-IR").format(serviceKnowledge[canonicalSlug].sections.reduce((total,section)=>total+section.points.length,0))}</p>
                <p className="mt-1 text-[9px] font-medium text-slate-400">نکته مهندسی</p>
              </div>
            </div>
          </div>
          <div className="relative mt-6 flex items-center gap-2 border-t border-white/[.08] pt-4 text-[10px] font-medium text-cyan-100/70">
            <span className="h-px w-7 bg-gradient-to-r from-transparent to-[#00c5b5]"/>
            برای مشاهده جزئیات، هر محور را باز کنید
          </div>
        </div>

        <div className="radman-knowledge-grid mt-5 grid items-start gap-3 lg:grid-cols-2">
          {serviceKnowledge[canonicalSlug].sections.map((section,i)=><details key={section.title} className="group overflow-hidden rounded-[22px] border border-white/[.085] bg-[linear-gradient(120deg,rgba(255,255,255,.045),rgba(255,255,255,.015))] transition-all duration-300 hover:border-cyan-200/25 open:border-cyan-200/25 open:bg-[linear-gradient(120deg,rgba(0,169,157,.09),rgba(255,255,255,.025))]">
            <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 marker:hidden sm:px-6 [&::-webkit-details-marker]:hidden">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-cyan-100/15 bg-cyan-100/[.055] text-xs font-black text-cyan-100 transition duration-300 group-open:border-cyan-100/30 group-open:bg-cyan-100/[.12]">{new Intl.NumberFormat("fa-IR",{minimumIntegerDigits:2,useGrouping:false}).format(i+1)}</span>
              <span className="min-w-0 flex-1">
                <span dir="ltr" className="block text-[8px] font-extrabold tracking-[.2em] text-cyan-200/65">{section.eyebrow}</span>
                <span className="mt-1 block text-sm font-extrabold leading-7 text-white sm:text-base">{section.title}</span>
                <span className="mt-1 block text-[11px] leading-6 text-slate-400 line-clamp-2">{section.summary}</span>
              </span>
              <span className="flex shrink-0 flex-col items-center gap-1">
                <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[.035] text-lg leading-none text-cyan-100 transition duration-300 group-open:rotate-45 group-open:border-cyan-100/25">+</span>
                <span className="text-[8px] text-slate-500">{new Intl.NumberFormat("fa-IR").format(section.points.length)} نکته</span>
              </span>
            </summary>
            <div className="border-t border-white/[.07] px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
              <ul className="grid gap-2 sm:grid-cols-2">
                {section.points.map((point,j)=><li key={point} className="flex items-start gap-3 rounded-xl border border-white/[.055] bg-black/[.12] px-3.5 py-3 text-[11px] leading-7 text-slate-300/85 sm:text-xs">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-cyan-200/20 bg-cyan-200/[.06] text-[9px] font-bold text-cyan-200">{new Intl.NumberFormat("fa-IR").format(j+1)}</span>
                  <span>{point}</span>
                </li>)}
              </ul>
            </div>
          </details>)}
        </div>

        <details className="group mt-4 overflow-hidden rounded-[22px] border border-cyan-100/15 bg-[linear-gradient(110deg,rgba(0,169,157,.075),rgba(255,255,255,.018))]">
          <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 [&::-webkit-details-marker]:hidden sm:px-6">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-cyan-100/15 bg-cyan-100/[.06] text-lg text-cyan-100">⌁</span>
            <span className="min-w-0 flex-1">
              <span dir="ltr" className="block text-[8px] font-extrabold tracking-[.2em] text-cyan-200/65">DECISION & PERFORMANCE FRAMEWORK</span>
              <span className="mt-1 block text-sm font-extrabold text-white sm:text-base">معیارهای انتخاب، ارزیابی و منابع فنی</span>
              <span className="mt-1 block text-[11px] leading-6 text-slate-400">عوامل تصمیم‌گیری، شاخص‌های سنجش موفقیت و استانداردهای مرتبط</span>
            </span>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[.035] text-lg text-cyan-100 transition duration-300 group-open:rotate-45">+</span>
          </summary>
          <div className="grid gap-5 border-t border-white/[.07] px-5 py-5 sm:px-6 sm:py-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/[.07] bg-black/[.10] p-5">
              <p dir="ltr" className="text-[8px] font-extrabold tracking-[.2em] text-cyan-200/75">KEY DECISION FACTORS</p>
              <h3 className="mt-2 text-sm font-extrabold text-white">پیش از انتخاب راهکار، چه مواردی باید بررسی شوند؟</h3>
              <ul className="mt-4 grid gap-2">{serviceKnowledge[canonicalSlug].decisionFactors.map(item=><li key={item} className="flex items-start gap-2.5 text-[11px] leading-7 text-slate-300/80"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00c5b5]"/>{item}</li>)}</ul>
            </div>
            <div className="rounded-2xl border border-white/[.07] bg-black/[.10] p-5">
              <p dir="ltr" className="text-[8px] font-extrabold tracking-[.2em] text-cyan-200/75">MEASURING SUCCESS</p>
              <h3 className="mt-2 text-sm font-extrabold text-white">موفقیت پروژه چگونه سنجیده می‌شود؟</h3>
              <p className="mt-2 text-[10px] leading-6 text-slate-400">نمونه‌هایی برای تعریف خط مبنا و هدف پروژه؛ معیار نهایی متناسب با وضعیت سازمان تعیین می‌شود.</p>
              <ul className="mt-4 grid gap-2">{serviceKnowledge[canonicalSlug].successMetrics.map(item=><li key={item} className="flex items-start gap-2.5 text-[11px] leading-7 text-slate-300/80"><span className="mt-1 text-cyan-300">↗</span>{item}</li>)}</ul>
            </div>
            <div className="lg:col-span-2 rounded-2xl border border-white/[.07] bg-black/[.08] p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div><p className="text-xs font-extrabold text-white">چارچوب‌ها و منابع فنی</p><p className="mt-1 text-[10px] leading-6 text-slate-400">منابع پژوهش و تدوین راهنما؛ بدون ادعای اخذ گواهی یا انطباق رسمی رادمان.</p></div>
                <div className="flex flex-wrap gap-2">{serviceKnowledge[canonicalSlug].standards.map(source=><a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="rounded-full border border-cyan-200/15 bg-cyan-200/[.045] px-3 py-2 text-[10px] font-semibold text-cyan-100/80 transition hover:border-cyan-200/35 hover:bg-cyan-200/[.09]">{source.label} ↗</a>)}</div>
              </div>
            </div>
          </div>
        </details>
      </div>
    </section>}
    {webDesign && <section className="relative isolate overflow-hidden border-y border-white/[.07] bg-[linear-gradient(135deg,#0b1c2b_0%,#102b3d_48%,#0b2132_100%)] py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(rgba(148,205,220,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(148,205,220,.045)_1px,transparent_1px)] [background-size:46px_46px]"/>
      <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#4055df]/[.13] blur-[130px]"/>
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#00a99d]/[.13] blur-[130px]"/>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="border-b border-white/10 pb-10 lg:pb-12">
          <div className="max-w-5xl">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-cyan-100/15 bg-cyan-100/[.055] px-4 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00c5b5] shadow-[0_0_12px_rgba(0,197,181,.8)]"/>
              <p dir="ltr" className="text-[9px] font-extrabold tracking-[.25em] text-cyan-100/85">{canonicalSlug === "network-infrastructure" ? "NETWORK INFRASTRUCTURE / DIGITAL CONNECTIVITY" : "WEB DESIGN / DIGITAL PRESENCE"}</p>
            </div>
            <h2 className="max-w-4xl text-3xl font-black leading-[1.65] tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">{canonicalSlug === "network-infrastructure" ? "زیرساخت ارتباطی؛ از اتصال تجهیزات تا تداوم خدمات دیجیتال" : "طراحی وب‌سایت؛ از هویت برند تا تجربه‌ای که نتیجه می‌سازد"}</h2>
          </div>
          <div className="radman-service-intro relative mt-8 max-w-5xl overflow-hidden rounded-2xl border border-cyan-100/10 bg-[linear-gradient(110deg,rgba(0,169,157,.075),rgba(255,255,255,.025)_48%,rgba(64,85,223,.055))] px-6 py-5 sm:mt-9 sm:px-8 sm:py-6">
            <span aria-hidden="true" className="absolute inset-y-5 right-0 w-1 rounded-l-full bg-gradient-to-b from-[#00c5b5] via-[#4055df] to-[#ffc857]"/>
            <p className="text-sm leading-9 text-slate-200/80 sm:text-[15px] sm:leading-10">{webDesign.intro}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
          <div><p dir="ltr" className="text-[9px] font-extrabold tracking-[.25em] text-[#00c5b5]">SOLUTION AREAS</p><h3 className="mt-3 text-xl font-black text-white sm:text-2xl">{canonicalSlug === "network-infrastructure" ? "لایه‌های اصلی یک زیرساخت استاندارد" : "راهکارهای طراحی و توسعه وب"}</h3></div>
          <span className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-[10px] font-bold text-white/55">{new Intl.NumberFormat("fa-IR").format(webDesign.types.length)} حوزه تخصصی</span>
        </div>
        <div className="mt-6 grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {webDesign.types.map((item, i) => <article key={item.title} className="group relative flex h-full min-h-[245px] flex-col overflow-hidden rounded-[24px] border border-white/[.09] bg-[linear-gradient(145deg,rgba(255,255,255,.065),rgba(255,255,255,.018))] p-6 shadow-[0_16px_45px_rgba(0,0,0,.12)] transition-all duration-500 hover:-translate-y-1.5 hover:border-cyan-200/30 hover:bg-[linear-gradient(145deg,rgba(0,197,181,.10),rgba(255,255,255,.025))] hover:shadow-[0_24px_55px_rgba(0,0,0,.22)]">
            <div className="flex items-center justify-between">
              <span dir="ltr" className="text-[2.5rem] font-extralight leading-none tracking-[-.08em] text-cyan-100/25 transition-colors group-hover:text-cyan-100/70">{String(i+1).padStart(2,"0")}</span>
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-100/15 bg-cyan-100/[.06] text-lg text-cyan-100/80 transition duration-500 group-hover:rotate-6 group-hover:border-cyan-100/30 group-hover:bg-cyan-100/[.12]">✳</span>
            </div>
            <h4 className="mt-7 text-base font-extrabold leading-8 text-white">{item.title}</h4>
            <p className="mt-3 flex-1 text-xs leading-8 text-slate-300/70 transition-colors group-hover:text-slate-200">{item.body}</p>
            <div className="mt-6 h-px w-full origin-right scale-x-50 bg-gradient-to-l from-[#00c5b5]/70 via-[#4055df]/40 to-transparent transition-transform duration-500 group-hover:scale-x-100"/>
          </article>)}
        </div>

        <div className="radman-web-method mt-20 border-t border-white/10 pt-12 lg:pt-14">
          <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-14">
            <div className="radman-web-method-intro lg:sticky lg:top-28 lg:self-start">
              <p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-[#00c5b5]">{canonicalSlug === "network-infrastructure" ? "OUR NETWORK DESIGN METHOD" : "OUR WEB DESIGN METHOD"}</p>
              <h3 className="mt-4 text-2xl font-black leading-[1.8] text-white">{canonicalSlug === "network-infrastructure" ? `${new Intl.NumberFormat("fa-IR").format(webDesign.stages.length)} گام مهندسی برای زیرساختی پایدار` : `${new Intl.NumberFormat("fa-IR").format(webDesign.stages.length)} گام تا خلق تجربه‌ای دیجیتال و متمایز`}</h3>
              <p className="mt-4 text-sm leading-9 text-slate-300/65">{canonicalSlug === "network-infrastructure" ? "از شناخت وضع موجود تا طراحی، استقرار و تحویل؛ هر تصمیم بر پایه داده، نیاز عملیاتی و معیار روشن کیفیت گرفته می‌شود." : "هر وب‌سایت موفق با شناخت درست آغاز می‌شود؛ سپس استراتژی، تجربه کاربری، طراحی بصری و توسعه فنی در یک مسیر منسجم به هم می‌رسند."}</p>
              <div className="radman-method-stamp mt-8 inline-flex items-center gap-3 rounded-full border border-cyan-200/15 bg-cyan-200/[.045] px-4 py-2.5">
                <span className="h-2 w-2 rounded-full bg-[#00c5b5] shadow-[0_0_12px_rgba(0,197,181,.8)]"/>
                <span dir="ltr" className="text-[9px] font-bold tracking-[.18em] text-cyan-100/75">A CLEAR, MEASURABLE PROCESS</span>
              </div>
            </div>
            <div className="radman-method-steps">
              {webDesign.stages.map((item, i) => <article key={item.title} className="radman-method-step group">
                <div className="radman-method-step-index"><span dir="ltr">{String(i+1).padStart(2,"0")}</span><i aria-hidden="true"/></div>
                <div className="radman-method-step-card">
                  <div className="flex items-start justify-between gap-4">
                    <div><p dir="ltr" className="text-[8px] font-bold tracking-[.22em] text-cyan-200/55">PHASE / {String(i+1).padStart(2,"0")}</p><h4 className="mt-3 text-base font-extrabold leading-8 text-white">{item.title}</h4></div>
                    <span className="radman-method-step-arrow" aria-hidden="true">↗</span>
                  </div>
                  <p className="mt-3 text-xs leading-8 text-slate-300/65">{item.body}</p>
                  <div className="radman-method-step-rule"/>
                </div>
              </article>)}
            </div>
          </div>
        </div>

        <div className="relative mt-14 overflow-hidden rounded-[28px] border border-cyan-100/15 bg-[linear-gradient(110deg,rgba(0,169,157,.10),rgba(255,255,255,.035)_45%,rgba(64,85,223,.10))] p-7 sm:p-9">
          <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full border border-cyan-100/[.08]"/>
          <div className="relative grid gap-7 lg:grid-cols-[.65fr_1.35fr] lg:gap-12">
            <div>
              <p dir="ltr" className="text-[9px] font-extrabold tracking-[.25em] text-cyan-200">{canonicalSlug === "network-infrastructure" ? "NETWORK PROJECT DELIVERABLES" : "WEBSITE PROJECT DELIVERABLES"}</p>
              <h3 className="mt-4 text-xl font-black leading-[1.8] text-white">در پایان پروژه چه چیزی تحویل می‌گیرید؟</h3>
              <p className="mt-3 text-xs leading-8 text-slate-300/60">خروجی‌های شفاف و مستند، مبنای بهره‌برداری، ارزیابی کیفیت و توسعه آینده خواهند بود.</p>
              <span className="mt-6 inline-flex rounded-full border border-white/10 bg-black/10 px-4 py-2 text-[10px] font-bold text-cyan-100/75">{new Intl.NumberFormat("fa-IR").format(webDesign.outputs.length)} خروجی قابل تحویل</span>
            </div>
            <div className="grid content-start gap-x-7 gap-y-4 sm:grid-cols-2">
              {webDesign.outputs.map((item, i) => <div key={item} className="flex items-start gap-3 border-b border-white/[.07] pb-3 text-xs leading-7 text-white/75"><span dir="ltr" className="mt-0.5 text-[10px] font-black text-cyan-200/80">{String(i+1).padStart(2,"0")}</span><span>{item}</span></div>)}
            </div>
          </div>
        </div>
      </div>
    </section>}
    <section className="radman-service-process-section">
      <div className="radman-service-section-inner radman-process-layout">
        <div className="radman-process-heading">
          <p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-[#00c5b5]">HOW WE WORK</p>
          <h2 className="mt-5 text-3xl font-black leading-[1.7] text-white">همکاری با رادمان،<span className="block text-cyan-200">شفاف و مرحله‌به‌مرحله</span></h2>
          <p className="mt-5 text-sm leading-9 text-slate-300/60">از نخستین گفت‌وگو تا تحویل و پشتیبانی؛ در هر گام می‌دانید چه کاری انجام می‌شود، چه کسی مسئول است و چه نتیجه‌ای دریافت می‌کنید.</p>
          <div className="radman-process-note mt-8"><span dir="ltr">RADMAN DELIVERY FRAMEWORK</span><strong>{String(detail.process.length).padStart(2,"0")} <small>STEPS</small></strong></div>
        </div>
        <div className="radman-process-list">
          {detail.process.map((item, i) => <article key={item.title} className="radman-process-card group">
            <div className="radman-process-card-number" dir="ltr">{String(i+1).padStart(2,"0")}</div>
            <div className="min-w-0 flex-1"><p dir="ltr" className="text-[8px] font-bold tracking-[.2em] text-cyan-200/50">STEP {String(i+1).padStart(2,"0")}</p><h3 className="mt-2 text-base font-extrabold text-white">{item.title}</h3><p className="mt-3 text-xs leading-8 text-slate-300/60">{item.body}</p></div>
            <span className="radman-process-card-mark" aria-hidden="true">↗</span>
          </article>)}
        </div>
      </div>
    </section>

    <section className="radman-service-deliverables-section">
      <div className="radman-service-section-inner grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
        <div><p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-[#00c5b5]">PROJECT OUTPUTS</p><h2 className="mt-5 text-3xl font-black leading-[1.7]">خروجی‌های قابل تحویل</h2><p className="mt-5 text-sm leading-9 text-white/45">خروجی‌ها با دامنه پروژه و توافق طرفین نهایی می‌شوند؛ هدف، تحویل نتیجه‌ای روشن، قابل ارزیابی و قابل بهره‌برداری است.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">
          {detail.deliverables.map((item, i) => <div key={item} className="radman-service-output flex items-start gap-3 rounded-2xl border border-white/[.08] bg-[linear-gradient(135deg,rgba(255,255,255,.045),rgba(255,255,255,.012))] p-5 transition-all duration-300 hover:border-cyan-200/20 hover:bg-cyan-200/[.025]"><span dir="ltr" className="mt-0.5 text-[10px] font-black text-[#00c5b5]">0{i+1}</span><p className="text-xs leading-7 text-white/70">{item}</p></div>)}
        </div>
      </div>
    </section>

    <section className="radman-service-industries-section">
      <div className="radman-service-section-inner radman-industries-layout">
        <div className="radman-industries-heading">
          <p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-cyan-200">INDUSTRIES & ORGANIZATIONS</p>
          <h2 className="mt-5 text-3xl font-black leading-[1.7] text-white">فناوری متناسب با <span className="text-cyan-200">دنیای واقعی سازمان‌ها</span></h2>
          <p className="mt-5 max-w-xl text-sm leading-9 text-slate-300/60">هر صنعت، اولویت‌ها و پیچیدگی‌های خودش را دارد. راهکارهای رادمان با درک محیط عملیاتی، مقیاس و الزامات هر مجموعه شکل می‌گیرند.</p>
          <div className="radman-industries-signature mt-8"><span className="radman-industries-signature-line"/><span dir="ltr">BUILT AROUND YOUR ORGANIZATION</span></div>
        </div>
        <div className="radman-industries-grid">
          {detail.sectors.map((item, i) => <article key={item} className="radman-industry-card group">
            <div className="radman-industry-card-top">
              <span className="radman-industry-icon" aria-hidden="true"><span>✳</span></span>
              <span className="radman-industry-index" dir="ltr">{String(i+1).padStart(2,"0")}</span>
            </div>
            <div className="radman-industry-card-bottom">
              <h3>{item}</h3>
              <span className="radman-industry-arrow" aria-hidden="true">↗</span>
            </div>
          </article>)}
          <div className="radman-industries-callout">
            <span dir="ltr">YOUR CONTEXT. OUR EXPERTISE.</span>
            <p>ابعاد پروژه، محدودیت‌ها و اولویت‌های شما در جلسه شناخت بررسی می‌شوند تا راهکار، دقیقاً متناسب با نیاز سازمان طراحی شود.</p>
            <Link href="/#contact" className="inline-flex items-center gap-2 text-xs font-bold text-cyan-100 transition hover:text-white">گفت‌وگو درباره نیاز سازمان <span aria-hidden="true">←</span></Link>
          </div>
        </div>
      </div>
    </section>

    <section className="radman-service-faq-section">
      <div className="mb-10 text-center"><p dir="ltr" className="text-[9px] font-extrabold tracking-[.28em] text-[#00c5b5]">FREQUENTLY ASKED QUESTIONS</p><h2 className="mt-4 text-3xl font-black">پرسش‌های متداول</h2></div>
      <div className="space-y-3">{detail.faqs.map((faq, i) => <details key={faq.q} className="group rounded-2xl border border-white/[.08] bg-white/[.025] open:border-cyan-200/20 open:bg-cyan-200/[.025]"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 text-sm font-bold text-white/85 marker:hidden sm:px-7"><span>{faq.q}</span><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-lg font-light text-cyan-200 transition group-open:rotate-45">+</span></summary><div className="px-5 pb-6 text-xs leading-8 text-slate-400 sm:px-7">{faq.a}</div></details>)}</div>
    </section>

    <section className="radman-service-cta-section">
      <div className="radman-service-section-inner">
        <div className="radman-service-cta-card relative isolate overflow-hidden rounded-[30px] border border-cyan-100/15 bg-[#0d2638] shadow-[0_30px_100px_rgba(0,0,0,.22)]">
          <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-36 -z-10 h-[26rem] w-[26rem] rounded-full border border-cyan-200/[.08]"/>
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 -z-10 h-[20rem] w-[20rem] rounded-full border border-cyan-200/[.10]"/>
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-[28%] -z-10 h-[28rem] w-[28rem] rounded-full bg-indigo-500/[.10] blur-[100px]"/>
          <div className="grid lg:grid-cols-[1.15fr_.85fr]">
            <div className="relative px-7 py-11 sm:px-12 sm:py-14 lg:px-14 lg:py-16">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-9 bg-gradient-to-l from-[#00c5b5] to-[#4055df]"/>
                <p dir="ltr" className="text-[10px] font-extrabold tracking-[.28em] text-cyan-200">LET'S BUILD WHAT'S NEXT</p>
              </div>
              <h2 className="max-w-2xl text-[2rem] font-black leading-[1.65] text-white sm:text-[2.7rem] sm:leading-[1.55]">قدم بعدی سازمان شما،<span className="block bg-gradient-to-l from-[#55e0d0] via-[#8db8ff] to-[#ffc857] bg-clip-text text-transparent">با یک تصمیم هوشمندانه</span>آغاز می‌شود.</h2>
              <p className="mt-6 max-w-xl text-sm leading-8 text-slate-300/75 sm:text-[15px]">چالش‌ها و اهداف خود را با ما مطرح کنید؛ با نگاهی تخصصی، مسیر اجرایی متناسب با نیاز و ظرفیت سازمانتان را طراحی می‌کنیم.</p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link href="/#contact" className="radman-service-cta-button group relative z-10 inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full px-5 py-2.5 text-[13px] font-black text-white transition duration-300 hover:-translate-y-1">شروع گفت‌وگو <span className="text-lg transition-transform group-hover:-translate-x-1">←</span></Link>
                <span className="text-[11px] font-medium text-slate-400">از شناخت مسئله تا طراحی راهکار</span>
              </div>
            </div>
            <div className="relative flex min-h-[300px] items-center border-t border-white/[.08] bg-gradient-to-br from-white/[.035] to-transparent px-7 py-10 sm:px-12 lg:border-r lg:border-t-0 lg:px-10">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60" style={{backgroundImage:"radial-gradient(rgba(139,220,224,.22) .8px, transparent .8px)",backgroundSize:"19px 19px",maskImage:"linear-gradient(135deg,black,transparent 78%)"}}/>
              <div className="relative w-full">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[.18em] text-cyan-100/70">THE RADMAN APPROACH</span>
                  <span className="rounded-full border border-emerald-200/20 bg-emerald-200/[.07] px-3 py-1.5 text-[9px] font-bold text-emerald-200">همراهی تخصصی</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#102f43]/80 p-4 backdrop-blur-sm">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan-300/10 text-xs font-black text-cyan-200">01</span>
                    <div><p className="text-sm font-extrabold text-white">شناخت دقیق نیاز</p><p className="mt-1 text-[10px] leading-6 text-slate-400">بررسی مسئله، اهداف و شرایط موجود</p></div>
                    <span className="mr-auto text-cyan-200/70">↙</span>
                  </div>
                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#102f43]/80 p-4 backdrop-blur-sm">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-300/10 text-xs font-black text-indigo-200">02</span>
                    <div><p className="text-sm font-extrabold text-white">طراحی مسیر اجرا</p><p className="mt-1 text-[10px] leading-6 text-slate-400">تدوین راهکار متناسب با اولویت‌ها</p></div>
                    <span className="mr-auto text-indigo-200/70">↙</span>
                  </div>
                  <div className="flex items-center gap-4 rounded-2xl border border-cyan-200/20 bg-gradient-to-l from-cyan-300/[.10] to-indigo-400/[.08] p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#00a99d]/25 to-[#4055df]/25 text-xs font-black text-cyan-100">03</span>
                    <div><p className="text-sm font-extrabold text-white">حرکت به‌سوی نتیجه</p><p className="mt-1 text-[10px] leading-6 text-slate-300/65">همراهی در تبدیل ایده به اقدام</p></div>
                    <span className="mr-auto text-cyan-100">✦</span>
                  </div>
                </div>
                <p className="mt-6 text-left text-[9px] font-semibold tracking-[.2em] text-white/25" dir="ltr">STRATEGY · TECHNOLOGY · IMPACT</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {related.length > 0 && <section className="radman-service-related-section"><div className="radman-service-section-inner"><div className="mb-7 flex items-end justify-between"><div><p dir="ltr" className="text-[9px] font-extrabold tracking-[.25em] text-[#00c5b5]">RELATED EXPERTISE</p><h2 className="mt-3 text-xl font-black">حوزه‌های مکمل رادمان</h2></div><Link href="/services" className="text-xs text-cyan-200">همه خدمات ←</Link></div><div className="grid gap-3 sm:grid-cols-2">{related.map(slug => <Link key={slug} href={"/services/" + slug} className="group flex items-center justify-between rounded-2xl border border-white/[.08] bg-white/[.025] p-5 transition hover:border-cyan-200/25 hover:bg-cyan-200/[.035]"><span className="text-sm font-bold text-white/75 transition group-hover:text-white">{titleBySlug[slug]}</span><span className="text-cyan-200 transition group-hover:-translate-x-1">←</span></Link>)}</div></div></section>}
    <PublicPageSections sections={service.page_sections}/>
    <PublicFooter site="main" />
  </main>;
}
