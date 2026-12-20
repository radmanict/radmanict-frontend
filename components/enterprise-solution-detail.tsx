import Link from "next/link";
import SiteHeader from "@/components/site-header";
import PublicFooter from "@/components/public-footer";
import PublicPageSections from "@/components/public-page-sections";
import type { EnterpriseSolutionContent } from "@/lib/enterprise-solution-content";
import type { PageSection } from "@/lib/admin-api";

type Props = { content: EnterpriseSolutionContent; locale: "fa" | "en"; customSections?: PageSection[] };

const navLabels = {
  fa: [
    ["challenge", "چالش‌ها"], ["architecture", "معماری راهکار"], ["capabilities", "توانمندی‌ها"],
    ["scenarios", "کاربردها"], ["process", "روش اجرا"], ["deliverables", "خروجی‌ها"], ["faq", "پرسش‌ها"]
  ],
  en: [
    ["challenge", "Challenges"], ["architecture", "Architecture"], ["capabilities", "Capabilities"],
    ["scenarios", "Use cases"], ["process", "Delivery"], ["deliverables", "Deliverables"], ["faq", "FAQs"]
  ]
} as const;

export default function EnterpriseSolutionDetail({ content, locale, customSections = [] }: Props) {
  const en = locale === "en";
  const direction = en ? "ltr" : "rtl";
  const labels = navLabels[locale];
  const text = en ? {
    all: "Enterprise solutions", consult: "Discuss your project", explore: "Explore the approach",
    challengeEyebrow: "THE CONTEXT", architectureEyebrow: "SOLUTION ARCHITECTURE",
    capabilitiesEyebrow: "WHAT WE DELIVER", scenariosEyebrow: "IN PRACTICE",
    processEyebrow: "OUR DELIVERY MODEL", deliverablesEyebrow: "PROJECT OUTPUTS",
    measuresEyebrow: "MEASURING WHAT MATTERS", faqEyebrow: "GOOD QUESTIONS",
    architectureTitle: "A connected solution, designed around your operating reality",
    capabilitiesTitle: "The capabilities to move from fragmented tools to a dependable system",
    scenariosTitle: "Where the solution creates practical value",
    processTitle: "A transparent path from discovery to continuous improvement",
    deliverablesTitle: "Clear outputs. Traceable decisions. A usable handover.",
    measuresTitle: "Define success before implementation begins",
    faqTitle: "Answers to the questions that matter before you start",
    relatedTitle: "Connected capabilities across Radman",
    relatedBody: "Explore the specialist services that can support this solution.",
    ctaButton: "Request a consultation",
    footerNote: "A practical conversation is the first step toward a solution that fits."
  } : {
    all: "همه راهکارهای سازمانی", consult: "درباره پروژه گفت‌وگو کنیم", explore: "آشنایی با رویکرد اجرا",
    challengeEyebrow: "شناخت مسئله", architectureEyebrow: "معماری راهکار",
    capabilitiesEyebrow: "دامنه توانمندی‌ها", scenariosEyebrow: "در میدان عمل",
    processEyebrow: "مدل اجرا و تحویل", deliverablesEyebrow: "خروجی‌های پروژه",
    measuresEyebrow: "سنجش آنچه اهمیت دارد", faqEyebrow: "پرسش‌های مهم",
    architectureTitle: "راهکاری یکپارچه، متناسب با واقعیت عملیاتی سازمان",
    capabilitiesTitle: "توانمندی‌هایی برای عبور از ابزارهای پراکنده به یک سیستم قابل اتکا",
    scenariosTitle: "راهکار در عمل چه ارزشی ایجاد می‌کند؟",
    processTitle: "مسیر شفاف از شناخت تا بهبود مستمر",
    deliverablesTitle: "خروجی روشن، تصمیم قابل پیگیری و تحویل قابل بهره‌برداری",
    measuresTitle: "معیار موفقیت را پیش از شروع اجرا تعریف می‌کنیم",
    faqTitle: "پاسخ به پرسش‌هایی که پیش از شروع اهمیت دارند",
    relatedTitle: "توانمندی‌های مکمل در رادمان",
    relatedBody: "خدمات تخصصی مرتبط با این راهکار را بررسی کنید.",
    ctaButton: "درخواست جلسه مشاوره",
    footerNote: "یک گفت‌وگوی دقیق، نخستین گام برای طراحی راهکاری متناسب است."
  };

  return (
    <main dir={direction} className="radman-enterprise-solutions min-h-screen overflow-hidden bg-[#071321] text-[#eaf2f8]">
      <div className="absolute inset-x-0 top-0 z-[60] h-0"><SiteHeader /></div>
      <div className="relative isolate">
        <section className="radman-solution-hero relative isolate overflow-hidden border-b border-white/[.08]">
          <div aria-hidden="true" className="site-grid pointer-events-none absolute inset-0 z-0 opacity-50" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 z-0 h-[520px] w-[520px] rounded-full bg-cyan-400/[.09] blur-[140px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 z-0 h-[420px] w-[420px] rounded-full bg-indigo-500/[.10] blur-[130px]" />
          <div className="relative z-10 mx-auto max-w-[1380px] px-5 pb-14 pt-[270px] sm:px-8 sm:pb-20 sm:pt-[220px] lg:px-12 lg:pb-24">
          <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
            <Link href="/solutions" className="inline-flex items-center gap-2 text-xs font-semibold text-[#8edee2] transition hover:text-white">
              <span aria-hidden="true">{en ? "←" : "→"}</span>{text.all}
            </Link>
            <div className="flex items-center gap-2 text-[9px] font-bold tracking-[.22em] text-[#7893a8]" dir="ltr">
              <span>RADMAN</span><span className="h-px w-7 bg-[#00a99d]" /><span>{content.code}</span>
            </div>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-3 rounded-full border border-[#62d4d1]/20 bg-[#0e2939]/75 px-4 py-2 text-[10px] font-bold text-[#9be6e1] shadow-[0_8px_35px_rgba(0,0,0,.18)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5ce0d3] shadow-[0_0_12px_#5ce0d3]" />
                {en ? "ENTERPRISE SOLUTION / " : "راهکار تخصصی سازمانی / "} {content.number}
              </div>
              <h1 className="mt-7 max-w-4xl text-[2.25rem] font-black leading-[1.55] tracking-tight text-white sm:text-4xl lg:text-[3.55rem] lg:leading-[1.48]">
                {content.title}
              </h1>
              <p className="mt-6 max-w-3xl text-base font-bold leading-9 text-[#c7e9ed] sm:text-lg sm:leading-10">{content.lead}</p>
              <p className="mt-5 max-w-3xl text-sm leading-9 text-[#9aafc1] sm:text-[15px]">{content.intro}</p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href={en ? "/en/#contact" : "/#contact"} className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-l from-[#00a99d] via-[#249bb3] to-[#4055df] px-7 py-4 text-sm font-extrabold text-white shadow-[0_12px_35px_rgba(0,169,157,.20)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(0,169,157,.3)]">
                  {text.consult}<span className="transition-transform group-hover:-translate-x-1" aria-hidden="true">↖</span>
                </Link>
                <a href="#architecture" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.035] px-6 py-4 text-xs font-bold text-[#c5d6e3] transition hover:border-[#5bd4d0]/35 hover:bg-white/[.07] hover:text-white">
                  {text.explore}<span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[570px] lg:mt-3">
              <div className="relative overflow-hidden rounded-[30px] border border-[#6bd6d6]/25 bg-[linear-gradient(145deg,rgba(18,53,70,.96),rgba(8,24,39,.98)_62%,rgba(15,35,57,.98))] p-5 shadow-[0_35px_90px_rgba(0,0,0,.35)] sm:rounded-[34px] sm:p-7">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.22]" style={{backgroundImage:"radial-gradient(circle at 1px 1px,rgba(143,213,218,.32) 1px,transparent 0)",backgroundSize:"20px 20px"}} />
                <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#64d5d4]/15" />
                <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full border border-dashed border-[#64d5d4]/15" />
                <div className="relative flex flex-col gap-7">
                  <div className="flex items-center justify-between gap-4 border-b border-white/[.10] pb-5">
                    <div className="min-w-0">
                      <p className="text-[10px] font-black tracking-[.22em] text-[#75dcd8]" dir="ltr">RADMAN / SYSTEM VIEW</p>
                      <p className="mt-2 text-xs leading-6 text-[#a4bdca]">{en ? "A connected operating model" : "نمای یکپارچه از راهکار"}</p>
                    </div>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#7be0dc]/30 bg-gradient-to-br from-[#3ab8b2]/20 to-[#4055df]/15 text-sm font-black text-[#a2f1e9] shadow-[0_8px_24px_rgba(0,169,157,.12)]">{content.number}</span>
                  </div>
                  <div className="relative grid w-full gap-3">
                    <div aria-hidden="true" className="pointer-events-none absolute bottom-7 right-[19px] top-7 w-px bg-gradient-to-b from-[#00a99d]/0 via-[#55d5d1]/55 to-[#4055df]/0" />
                    {content.architecture.map((item,index)=>(
                      <article key={item.title} className="group relative flex min-w-0 items-start gap-3.5 rounded-2xl border border-white/[.10] bg-[linear-gradient(110deg,rgba(14,42,59,.96),rgba(10,30,47,.96))] px-3.5 py-4 shadow-[0_10px_24px_rgba(0,0,0,.14)] transition duration-300 hover:-translate-y-0.5 hover:border-[#5bd4d0]/35 hover:shadow-[0_14px_30px_rgba(0,0,0,.22)] sm:gap-4 sm:px-4">
                        <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#55cfc9]/30 bg-gradient-to-br from-[#1a8e91]/25 to-[#4055df]/15 text-[11px] font-black text-[#8ce9e2] shadow-[0_5px_16px_rgba(0,169,157,.10)]">{String(index+1).padStart(2,"0")}</span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-extrabold leading-6 text-[#edf8fa] sm:text-sm">{item.title}</p>
                          <p className="mt-1.5 whitespace-normal break-words text-[11px] leading-[1.9] text-[#9ab2c2] sm:text-xs sm:leading-7">{item.body}</p>
                        </div>
                        <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#5ed7d0] shadow-[0_0_10px_#5ed7d0] transition group-hover:scale-125" />
                      </article>
                    ))}
                  </div>
                  <div className="flex flex-col gap-3 border-t border-white/[.12] pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-[9px] font-bold tracking-[.16em] text-[#91a9ba]" dir="ltr">DISCOVER → DESIGN → DELIVER</span>
                    <span className="inline-flex max-w-full items-center gap-2 self-start rounded-full border border-[#5bd4d0]/20 bg-[#00a99d]/[.08] px-3.5 py-2 text-[10px] font-bold leading-6 text-[#91e4dd] sm:self-auto sm:text-[11px]">
                      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#5ed7d0]" />
                      {en ? "Built around your context" : "متناسب با زمینه و نیاز شما"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-px w-2/3 bg-gradient-to-l from-[#00a99d]/70 via-[#4055df]/40 to-transparent" />
        </section>

        <section className="radman-solution-proof-strip relative isolate overflow-hidden border-y border-white/[.08] py-12 sm:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,169,157,.12),transparent_58%),linear-gradient(180deg,rgba(13,35,52,.78),rgba(7,22,36,.94))]" />
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
              <div>
                <p className="text-[9px] font-black tracking-[.24em] text-[#6bd9d2]" dir="ltr">{en ? "THE RADMAN DELIVERY STANDARD" : "RADMAN / DELIVERY STANDARD"}</p>
                <h2 className="mt-2 text-lg font-black leading-8 text-white sm:text-xl">{en ? "Built for dependable outcomes, from day one" : "استانداردی روشن برای راهکاری قابل اتکا؛ از نخستین گام"}</h2>
              </div>
              <span className="hidden items-center gap-2 text-[9px] font-bold tracking-[.16em] text-[#7898aa] sm:inline-flex" dir="ltr">
                <span className="h-px w-8 bg-gradient-to-l from-[#00a99d] to-[#4055df]" /> DISCOVER / DESIGN / DELIVER
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                [en ? "DESIGN PRINCIPLE" : "مبنای طراحی", en ? "Business context" : "واقعیت عملیاتی سازمان", en ? "01" : "۰۱"],
                [en ? "SECURITY MODEL" : "مدل امنیت", en ? "Built into architecture" : "از مرحله معماری", en ? "02" : "۰۲"],
                [en ? "DELIVERY METHOD" : "روش اجرا", en ? "Phased & accountable" : "مرحله‌ای و پاسخ‌گو", en ? "03" : "۰۳"],
                [en ? "AFTER DELIVERY" : "پس از تحویل", en ? "Documented & supported" : "مستند و پشتیبانی‌شده", en ? "04" : "۰۴"]
              ].map(([label,value,number])=> <article key={label} className="radman-solution-proof-item group relative min-h-[132px] overflow-hidden rounded-[20px] border border-white/[.09] bg-[linear-gradient(145deg,rgba(18,47,65,.82),rgba(9,27,43,.9))] px-5 py-5 transition duration-300 hover:-translate-y-1 hover:border-[#60d5cf]/35 sm:px-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[9px] font-extrabold tracking-[.13em] text-[#81a4b5]">{label}</p>
                  <span className="text-[11px] font-black text-[#5bd2cb]/70" dir="ltr">{number}</span>
                </div>
                <p className="mt-5 text-sm font-black leading-7 text-[#e5f1f5] sm:text-[15px]">{value}</p>
                <span aria-hidden="true" className="absolute bottom-0 right-5 left-5 h-px origin-right scale-x-0 bg-gradient-to-l from-[#00a99d] via-[#4e9fce] to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              </article>)}
            </div>
          </div>
        </section>

        <nav aria-label={en ? "Page sections" : "بخش‌های صفحه"} className="radman-solution-section-nav sticky top-0 z-30 border-y border-white/[.08] bg-[#081725]/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1380px] items-center gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] sm:px-8 lg:px-12">
            {labels.map(([id,label])=><a key={id} href={"#"+id} className="shrink-0 rounded-full border border-white/[.08] px-4 py-2 text-[10px] font-bold text-[#9fb5c5] transition hover:border-[#5bd4d0]/35 hover:bg-[#00a99d]/10 hover:text-white">{label}</a>)}
          </div>
        </nav>

        <section id="challenge" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{text.challengeEyebrow}</p>
                <h2 className="mt-4 text-3xl font-black leading-[1.55] text-white sm:text-4xl">{content.challengeTitle}</h2>
                <p className="mt-5 text-sm leading-9 text-[#93aabd]">{content.challengeIntro}</p>
                <div className="mt-8 rounded-2xl border border-[#6bd6d6]/15 bg-[#0c2638] p-5">
                  <p className="text-[9px] font-bold tracking-[.18em] text-[#77d9d4]" dir="ltr">{en ? "DESIGNED FOR" : "مخاطبان راهکار"}</p>
                  <p className="mt-3 text-xs leading-8 text-[#c2d5e0]">{content.audience}</p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {content.challenges.map((item,index)=><article key={item.title} className="radman-solution-challenge-card group relative isolate min-h-[220px] overflow-hidden rounded-[24px] border border-white/[.10] bg-[linear-gradient(145deg,rgba(20,43,61,.88),rgba(11,28,44,.94))] p-7 transition duration-500">
                  <span className="text-[10px] font-black tracking-[.2em] text-[#55cfc9]" dir="ltr">ISSUE / 0{index+1}</span>
                  <h3 className="mt-6 text-base font-extrabold leading-8 text-white">{item.title}</h3>
                  <p className="mt-3 text-xs leading-8 text-[#92a9ba]">{item.body}</p>
                  <span aria-hidden="true" className="radman-solution-watermark pointer-events-none absolute bottom-1 left-5 text-[7.5rem] font-black leading-none tracking-[-.09em] text-cyan-100/[.16] transition duration-500">{String(index+1).padStart(2,"0")}</span>
                </article>)}
              </div>
            </div>
          </div>
        </section>

        <section id="architecture" className="scroll-mt-24 border-y border-white/[.07] bg-[radial-gradient(ellipse_at_85%_20%,rgba(0,169,157,.10),transparent_35%),linear-gradient(120deg,#0b1c2b,#0d2234_52%,#0a1a2a)] py-20 sm:py-28">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl"><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{text.architectureEyebrow}</p><h2 className="mt-4 text-3xl font-black leading-[1.5] text-white sm:text-4xl">{text.architectureTitle}</h2></div>
            <div className="mt-12 grid gap-3 lg:grid-cols-4">
              {content.architecture.map((item,index)=><article key={item.title} className="relative overflow-hidden rounded-[22px] border border-[#76d8d5]/15 bg-[#0b1b2b]/75 p-6 shadow-[0_14px_38px_rgba(0,0,0,.12)]">
                <div className="flex items-center justify-between"><span className="text-3xl font-black text-[#6ad8d1]/25">{String(index+1).padStart(2,"0")}</span><span className="h-px w-12 bg-gradient-to-l from-[#00a99d] to-[#4055df]" /></div>
                <h3 className="mt-8 text-base font-extrabold text-white">{item.title}</h3>
                <p className="mt-3 text-xs leading-8 text-[#9ab0c0]">{item.body}</p>
              </article>)}
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/[.08] bg-white/[.025] px-5 py-4 text-[9px] font-bold tracking-[.16em] text-[#85a6b8]" dir="ltr">
              <span>DISCOVERY</span><span className="text-[#42c9c1]">→</span><span>ARCHITECTURE</span><span className="text-[#42c9c1]">→</span><span>INTEGRATION</span><span className="text-[#42c9c1]">→</span><span>OPERATIONS</span>
            </div>
          </div>
        </section>

        <section id="capabilities" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div className="max-w-3xl"><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{text.capabilitiesEyebrow}</p><h2 className="mt-4 text-3xl font-black leading-[1.5] text-white sm:text-4xl">{text.capabilitiesTitle}</h2></div>
              <p className="max-w-sm text-xs leading-8 text-[#8fa8ba]">{en ? "The final scope is tailored to your environment, existing systems and delivery priorities." : "دامنه نهایی بر اساس محیط، سامانه‌های موجود و اولویت‌های اجرایی سازمان شما تعیین می‌شود."}</p>
            </div>
            <div className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {content.capabilities.map((item,index)=><article key={item.title} className="group rounded-[22px] border border-white/[.09] bg-[#0d2031] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#55cfc9]/30 hover:bg-[#10283a]">
                <div className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl border border-[#4cc9c4]/20 bg-[#00a99d]/10 text-xs font-black text-[#75ded7]">{String(index+1).padStart(2,"0")}</span><span className="text-xl text-[#5bd0ca]/35 transition group-hover:text-[#5bd0ca]">↗</span></div>
                <h3 className="mt-6 text-base font-extrabold text-white">{item.title}</h3>
                <p className="mt-3 text-xs leading-8 text-[#91a9bb]">{item.body}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section id="scenarios" className="scroll-mt-24 border-y border-white/[.07] bg-[#0a1a29] py-20 sm:py-28">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl"><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{text.scenariosEyebrow}</p><h2 className="mt-4 text-3xl font-black leading-[1.5] text-white sm:text-4xl">{text.scenariosTitle}</h2></div>
            <div className="mt-12 grid gap-4 lg:grid-cols-2">
              {content.scenarios.map((item,index)=><article key={item.title} className="grid gap-5 rounded-[24px] border border-white/[.09] bg-[linear-gradient(110deg,rgba(19,47,65,.8),rgba(12,31,48,.9))] p-6 sm:grid-cols-[76px_1fr] sm:items-start sm:p-8">
                <span className="grid h-16 w-16 place-items-center rounded-[20px] border border-[#67d7d1]/20 bg-[#00a99d]/[.08] text-lg font-black text-[#73dcd6]">{String(index+1).padStart(2,"0")}</span>
                <div><h3 className="text-base font-extrabold leading-8 text-white">{item.title}</h3><p className="mt-3 text-xs leading-8 text-[#94adbd]">{item.body}</p></div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="process" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl"><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{text.processEyebrow}</p><h2 className="mt-4 text-3xl font-black leading-[1.5] text-white sm:text-4xl">{text.processTitle}</h2></div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
              {content.process.map((item,index)=><article key={item.title} className="radman-solution-process-card group relative flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-white/[.10] bg-[linear-gradient(145deg,rgba(19,48,68,.88),rgba(9,27,44,.96))] p-6 transition duration-500">
                <div className="flex items-center justify-between gap-3">
                  <span className="radman-solution-step-number grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#66d9d2]/25 bg-[#00a99d]/[.10] text-sm font-black text-[#9aeee6] transition duration-500">{String(index+1).padStart(2,"0")}</span>
                  <span className="h-px flex-1 bg-gradient-to-l from-[#00a99d]/60 via-[#4055df]/35 to-transparent" />
                  <span className="text-[8px] font-black tracking-[.18em] text-[#73d8d2]/65" dir="ltr">STEP {String(index+1).padStart(2,"0")}</span>
                </div>
                <h3 className="mt-7 min-h-[3.5rem] text-sm font-extrabold leading-7 text-white">{item.title}</h3>
                <p className="mt-3 text-xs leading-8 text-[#9ab0c0]">{item.body}</p>
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-7 -left-3 text-[6rem] font-black leading-none tracking-[-.09em] text-white/[.035] transition duration-500 group-hover:text-[#6ce1d7]/[.12]">{String(index+1).padStart(2,"0")}</span>
              </article>)}
            </div>
          </div>
        </section>

        <section id="deliverables" className="scroll-mt-24 border-y border-white/[.07] bg-[linear-gradient(130deg,#0b1d2c,#0c2635)] py-20 sm:py-28">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl"><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{text.deliverablesEyebrow}</p><h2 className="mt-4 text-3xl font-black leading-[1.5] text-white sm:text-4xl">{text.deliverablesTitle}</h2></div>
            <div className="mt-11 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {content.deliverables.map((item,index)=><article key={item} className="radman-solution-deliverable-card group relative flex min-h-[104px] min-w-0 items-start gap-4 overflow-hidden rounded-[20px] border border-white/[.09] bg-[linear-gradient(135deg,rgba(17,45,64,.88),rgba(8,26,42,.94))] p-5 transition duration-500">
                <span className="radman-solution-deliverable-index relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#62d7d0]/25 bg-[#00a99d]/[.10] text-[10px] font-black text-[#91e9e2] transition duration-500" dir="ltr">{String(index+1).padStart(2,"0")}</span>
                <p className="relative z-10 min-w-0 flex-1 text-xs leading-8 text-[#d0dee7]">{item}</p>
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-8 -left-4 text-[5.5rem] font-black leading-none text-white/[.025] transition duration-500 group-hover:text-[#6ce1d7]/[.09]">{String(index+1).padStart(2,"0")}</span>
              </article>)}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl"><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{text.measuresEyebrow}</p><h2 className="mt-4 text-3xl font-black leading-[1.5] text-white sm:text-4xl">{text.measuresTitle}</h2><p className="mt-4 text-xs leading-8 text-[#8fa8ba]">{en ? "Measures are selected with the client and baselined before delivery. They are not generic performance promises." : "شاخص‌ها با کارفرما انتخاب و پیش از اجرا مبناگذاری می‌شوند؛ این موارد وعده عددی عمومی نیستند و باید با شرایط واقعی پروژه سنجیده شوند."}</p></div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {content.measures.map((item,index)=><article key={item.title} className="rounded-[20px] border border-[#6bd6d6]/15 bg-[#0d2536] p-5">
                <span className="text-[9px] font-black tracking-[.18em] text-[#67d8d1]" dir="ltr">MEASURE / 0{index+1}</span>
                <h3 className="mt-5 text-sm font-extrabold text-white">{item.title}</h3>
                <p className="mt-3 text-[11px] leading-7 text-[#91aabc]">{item.body}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-24 border-y border-white/[.07] bg-[#091a29] py-20 sm:py-28">
          <div className="mx-auto grid max-w-[1380px] gap-10 px-5 sm:px-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-16 lg:px-12">
            <div><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{text.faqEyebrow}</p><h2 className="mt-4 text-3xl font-black leading-[1.5] text-white sm:text-4xl">{text.faqTitle}</h2><p className="mt-5 text-xs leading-8 text-[#8fa8ba]">{en ? "Every engagement begins with a clear understanding of context, constraints and responsibilities." : "هر همکاری با شناخت دقیق زمینه، محدودیت‌ها و مسئولیت‌ها آغاز می‌شود؛ پاسخ نهایی نیز بر اساس شرایط همان پروژه تنظیم خواهد شد."}</p></div>
            <div className="space-y-3">
              {content.faqs.map((faq,index)=><details key={faq.question} className="group rounded-2xl border border-white/[.09] bg-[#0e2233] open:border-[#54cfc9]/25 open:bg-[#10283a]">
                <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 text-sm font-bold leading-7 text-[#e7f0f5] marker:hidden">
                  <span className="text-[9px] font-black text-[#62d5cf]" dir="ltr">0{index+1}</span><span className="min-w-0 flex-1">{faq.question}</span>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 text-[#70dcd5] transition group-open:rotate-45 group-open:border-[#58d5ce]/35">+</span>
                </summary>
                <div className="px-5 pb-5"><p className="border-t border-white/[.07] pt-4 text-xs leading-8 text-[#9ab0bf]">{faq.answer}</p></div>
              </details>)}
            </div>
          </div>
        </section>

        {customSections.length > 0 && <div className="radman-solution-custom-sections"><PublicPageSections sections={customSections} /></div>}

        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">CONNECTED CAPABILITIES</p><h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">{text.relatedTitle}</h2><p className="mt-3 text-xs leading-8 text-[#91a9b9]">{text.relatedBody}</p></div>
              <Link href="/services" className="text-xs font-bold text-[#78ddd6] transition hover:text-white">{en ? "All specialist services ↖" : "مشاهده همه خدمات تخصصی ↖"}</Link>
            </div>
            <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {content.related.map((item,index)=><Link key={item.href} href={item.href} className="group rounded-2xl border border-white/[.09] bg-[#0d2031] p-5 transition hover:-translate-y-1 hover:border-[#55cfc9]/30 hover:bg-[#10283a]">
                <span className="text-[9px] font-black tracking-[.18em] text-[#64d6d0]" dir="ltr">SERVICE / 0{index+1}</span>
                <h3 className="mt-5 text-sm font-extrabold text-white">{item.title}</h3>
                <p className="mt-2 text-[10px] leading-6 text-[#8fa8b9]">{item.description}</p>
                <span className="mt-5 inline-flex text-xs text-[#69d8d1] transition-transform group-hover:-translate-x-1">↖</span>
              </Link>)}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1380px] px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
          <div className="relative overflow-hidden rounded-[30px] border border-[#65d7d2]/25 bg-[radial-gradient(ellipse_at_12%_0%,rgba(64,85,223,.35),transparent_42%),radial-gradient(ellipse_at_92%_100%,rgba(0,169,157,.30),transparent_40%),linear-gradient(115deg,#112b40,#0c2638_58%,#10253b)] p-8 shadow-[0_25px_70px_rgba(0,0,0,.24)] sm:p-12 lg:p-16">
            <div className="absolute -left-16 -top-24 h-64 w-64 rounded-full border border-white/[.07]" /><div className="absolute -left-4 -top-12 h-40 w-40 rounded-full border border-white/[.06]" />
            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-3xl"><p className="text-[9px] font-black tracking-[.25em] text-[#81e1dc]" dir="ltr">LET'S BUILD THE RIGHT SOLUTION</p><h2 className="mt-5 text-2xl font-black leading-[1.55] text-white sm:text-3xl">{content.ctaTitle}</h2><p className="mt-4 text-xs leading-8 text-[#b2c8d5] sm:text-sm">{content.ctaBody}</p></div>
              <Link href={en ? "/en/#contact" : "/#contact"} className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-gradient-to-l from-[#00a99d] to-[#4055df] px-8 py-4 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(0,169,157,.2)] transition hover:-translate-y-1">{text.ctaButton}<span aria-hidden="true">↖</span></Link>
            </div>
          </div>
          <p className="mt-6 text-center text-[10px] text-[#637f93]">{text.footerNote}</p>
        </section>
      </div>
      <PublicFooter site="main" />
    </main>
  );
}
