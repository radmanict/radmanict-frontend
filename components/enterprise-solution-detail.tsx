import Link from "next/link";
import SiteHeader from "@/components/site-header";
import PublicFooter from "@/components/public-footer";
import PublicPageSections from "@/components/public-page-sections";
import type { EnterpriseSolutionContent } from "@/lib/enterprise-solution-content";
import type { PageSection } from "@/lib/admin-api";

type Props = { content: EnterpriseSolutionContent; locale: "fa" | "en"; customSections?: PageSection[] };

export default function EnterpriseSolutionDetail({ content, locale, customSections = [] }: Props) {
  const en = locale === "en";
  const direction = en ? "ltr" : "rtl";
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
  const labels = {
    ...text,
    challengeEyebrow: content.challengeEyebrow || text.challengeEyebrow,
    architectureEyebrow: content.architectureEyebrow || text.architectureEyebrow,
    capabilitiesEyebrow: content.capabilitiesEyebrow || text.capabilitiesEyebrow,
    scenariosEyebrow: content.scenariosEyebrow || text.scenariosEyebrow,
    processEyebrow: content.processEyebrow || text.processEyebrow,
    deliverablesEyebrow: content.deliverablesEyebrow || text.deliverablesEyebrow,
    measuresEyebrow: content.measuresEyebrow || text.measuresEyebrow,
    faqEyebrow: content.faqEyebrow || text.faqEyebrow,
    architectureTitle: content.architectureTitle || text.architectureTitle,
    capabilitiesTitle: content.capabilitiesTitle || text.capabilitiesTitle,
    scenariosTitle: content.scenariosTitle || text.scenariosTitle,
    processTitle: content.processTitle || text.processTitle,
    deliverablesTitle: content.deliverablesTitle || text.deliverablesTitle,
    measuresTitle: content.measuresTitle || text.measuresTitle,
    faqTitle: content.faqTitle || text.faqTitle,
    relatedTitle: content.relatedTitle || text.relatedTitle,
    relatedBody: content.relatedBody || text.relatedBody,
    ctaButton: content.ctaButtonLabel || text.ctaButton,
    footerNote: content.footerNote || text.footerNote,
  };

  return (
    <main dir={direction} className="radman-enterprise-solutions min-h-screen overflow-hidden bg-[#071321] text-[#eaf2f8]">
      <div className="absolute inset-x-0 top-0 z-[60] h-0"><SiteHeader /></div>
      <div className="relative isolate">
        <section className="radman-solution-hero relative isolate overflow-hidden border-b border-white/[.08]">
          <div aria-hidden="true" className="site-grid pointer-events-none absolute inset-0 z-0 opacity-50" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 z-0 h-[520px] w-[520px] rounded-full bg-cyan-400/[.09] blur-[140px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 z-0 h-[420px] w-[420px] rounded-full bg-indigo-500/[.10] blur-[130px]" />
          <div className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-[270px] sm:px-8 sm:pb-28 sm:pt-[220px] lg:pb-32">
            <div className="mb-12 flex flex-wrap items-center gap-2 text-[11px] text-white/40">
              <Link href={en ? "/en/" : "/"} className="transition hover:text-cyan-200">{en ? "Home" : "خانه"}</Link><span>/</span><Link href={en ? "/en/solutions" : "/solutions"} className="transition hover:text-cyan-200">{en ? "Radman Solutions" : "راهکارهای رادمان"}</Link><span>/</span><span className="text-[#c8f7f1]">{content.title}</span>
            </div>

            <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-16">
              <div className="relative z-10 max-w-[690px]">
                <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-200/15 bg-cyan-200/[.055] px-4 py-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00c6b7] shadow-[0_0_12px_rgba(0,198,183,.8)]" />
                  <span dir="ltr" className="text-[9px] font-extrabold tracking-[.2em] text-[#c8f7f1]">{content.code}</span>
                  <span dir="ltr" className="text-[10px] text-white/30">/{content.number}</span>
                </div>
                <h1 className="max-w-[680px] text-[2.25rem] font-black leading-[1.48] tracking-tight text-white sm:text-[2.8rem] lg:text-[3.55rem] lg:leading-[1.38]">
                  {content.title}
                </h1>
                <p className="mt-6 max-w-[620px] text-lg font-extrabold leading-[2] text-[#d8eff0] sm:text-xl">
                  {content.lead}
                </p>
                <p className="mt-4 max-w-[610px] text-sm leading-9 text-[#a8bdca]">
                  {content.intro}
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Link href={en ? "/en/#contact" : "/#contact"} className="radman-solution-action radman-solution-action-primary group inline-flex items-center gap-3 rounded-full bg-gradient-to-l from-[#00a99d] to-[#4055df] px-7 py-4 text-sm font-extrabold text-white shadow-[0_14px_34px_rgba(0,169,157,.22)] transition duration-300">
                    {text.consult}<span className="transition-transform group-hover:-translate-x-1" aria-hidden="true">↖</span>
                  </Link>
                  <a href="#challenge" className="radman-solution-action radman-solution-action-secondary inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.04] px-6 py-4 text-xs font-bold text-[#d0e0e9] transition">
                    {text.explore}<span aria-hidden="true">↓</span>
                  </a>
                </div>
                <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/[.10] pt-6 text-[11px] font-semibold text-[#a3bac7]">
                  <span className="inline-flex items-center gap-2"><span className="text-[#63d9d1]">✓</span>{en ? "Built around real needs" : "متناسب با نیاز واقعی"}</span>
                  <span className="inline-flex items-center gap-2"><span className="text-[#63d9d1]">✓</span>{en ? "Clear implementation path" : "مسیر اجرای شفاف"}</span>
                  <span className="inline-flex items-center gap-2"><span className="text-[#63d9d1]">✓</span>{en ? "Documented handover" : "تحویل مستند و قابل پشتیبانی"}</span>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[540px] lg:justify-self-start">
                <div aria-hidden="true" className="pointer-events-none absolute -inset-8 rounded-[36px] bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,169,157,.19),transparent_68%)] blur-2xl" />
                <div className="radman-solution-hero-visual relative overflow-hidden rounded-[28px] border border-[#75d9d5]/20 bg-[linear-gradient(145deg,rgba(15,43,60,.96),rgba(7,24,40,.98)_72%,rgba(18,34,57,.98))] p-5 shadow-[0_30px_80px_rgba(0,0,0,.28)] sm:rounded-[32px] sm:p-7">
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.12]" style={{backgroundImage:"linear-gradient(rgba(133,194,214,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(133,194,214,.18) 1px,transparent 1px)",backgroundSize:"28px 28px"}} />
                  <div className="relative">
                    <div className="flex items-center justify-between gap-4 border-b border-white/[.10] pb-5">
                      <div>
                        <p className="text-[9px] font-black tracking-[.2em] text-[#72ddd6]" dir="ltr">{en ? "THE RADMAN APPROACH" : "رویکرد اجرایی رادمان"}</p>
                        <h2 className="mt-2 text-lg font-black leading-8 text-white sm:text-xl">{en ? "One connected solution" : "یک راهکار منسجم و قابل اجرا"}</h2>
                      </div>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-[#65d9d2]/25 bg-[#00a99d]/10 text-xl text-[#8de8df]">✳</span>
                    </div>
                    <div className="mt-5 space-y-2.5">
                      {content.architecture.map((item,index)=>(
                        <article key={item.title} className="radman-solution-hero-layer group flex items-start gap-4 rounded-[18px] border border-white/[.09] bg-white/[.035] p-4 transition duration-300 hover:translate-x-[-3px] hover:border-[#65d9d2]/35 hover:bg-[#00a99d]/[.07] sm:p-4">
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#65d9d2]/25 bg-[#00a99d]/10 text-[11px] font-black text-[#8de8df]">{String(index+1).padStart(2,"0")}</span>
                          <div className="min-w-0 flex-1">
                            <h3 className="text-[12px] font-extrabold leading-6 text-[#eff9fa] sm:text-[13px]">{item.title}</h3>
                            <p className="mt-1 text-[10px] leading-[1.9] text-[#a5bdca] sm:text-[11px]">{item.body}</p>
                          </div>
                          <span className="mt-1 text-sm text-[#68d8d1]/60 transition group-hover:text-[#68d8d1]" aria-hidden="true">↗</span>
                        </article>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[.10] pt-4">
                      <span className="text-[10px] font-bold text-[#c5dce4]">{en ? "Designed for your organization" : "متناسب با ساختار سازمان شما"}</span>
                      <span className="text-[9px] font-black tracking-[.14em] text-[#77ddd6]" dir="ltr">DISCOVER · DESIGN · DELIVER</span>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-center text-[10px] font-semibold text-[#8daaba]">{en ? "From understanding the need to measurable outcomes" : "از شناخت دقیق نیاز تا دستیابی به نتیجه‌ای قابل سنجش"}</p>
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="absolute bottom-0 right-0 h-px w-2/3 bg-gradient-to-l from-[#00a99d]/70 via-[#4055df]/40 to-transparent" />
        </section>

        <section className="radman-solution-proof-strip relative isolate overflow-hidden border-y border-white/[.08] bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,169,157,.16),transparent_58%),linear-gradient(180deg,#102b3d_0%,#0a1d30_100%)] py-12 sm:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-60" style={{backgroundImage:"linear-gradient(rgba(133,194,214,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(133,194,214,.055) 1px,transparent 1px)",backgroundSize:"32px 32px"}} />
          <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {content.principles.map((item,index)=> <article key={item.title} className="radman-solution-proof-item group relative min-h-[150px] overflow-hidden rounded-[20px] border border-white/[.09] bg-[linear-gradient(145deg,rgba(18,47,65,.82),rgba(9,27,43,.9))] px-5 py-5 transition duration-300 hover:-translate-y-1 hover:border-[#60d5cf]/35 sm:px-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[9px] font-extrabold tracking-[.13em] text-[#81a4b5]">{en ? "DESIGN PRINCIPLE" : "اصل راهکار"}</p>
                  <span className="text-[11px] font-black text-[#5bd2cb]/70" dir="ltr">{String(index+1).padStart(2,"0")}</span>
                </div>
                <p className="mt-4 text-sm font-black leading-7 text-[#e5f1f5] sm:text-[15px]">{item.title}</p>
                <p className="mt-2 text-[11px] leading-7 text-[#9ab0c0]">{item.body}</p>
                <span aria-hidden="true" className="absolute bottom-0 right-5 left-5 h-px origin-right scale-x-0 bg-gradient-to-l from-[#00a99d] via-[#4e9fce] to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              </article>)}
            </div>
          </div>
        </section>

        <section id="challenge" className="radman-solution-industries-section scroll-mt-24">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{labels.challengeEyebrow}</p>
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
                  
                </article>)}
              </div>
            </div>
          </div>
        </section>

        <section id="architecture" className="scroll-mt-24 border-y border-white/[.07] bg-[radial-gradient(ellipse_at_85%_20%,rgba(0,169,157,.10),transparent_35%),linear-gradient(120deg,#0b1c2b,#0d2234_52%,#0a1a2a)] py-20 sm:py-28">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl"><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{labels.architectureEyebrow}</p><h2 className="mt-4 text-3xl font-black leading-[1.5] text-white sm:text-4xl">{labels.architectureTitle}</h2></div>
            <div className="mt-12 grid gap-3 lg:grid-cols-4">
              {content.architecture.map((item,index)=><article key={item.title} className="relative overflow-hidden rounded-[22px] border border-[#76d8d5]/15 bg-[#0b1b2b]/75 p-6 shadow-[0_14px_38px_rgba(0,0,0,.12)]">
                <div className="flex items-center justify-between"><span className="h-px w-12 bg-gradient-to-l from-[#00a99d] to-[#4055df]" /></div>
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
              <div className="max-w-3xl"><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{labels.capabilitiesEyebrow}</p><h2 className="mt-4 text-3xl font-black leading-[1.5] text-white sm:text-4xl">{labels.capabilitiesTitle}</h2></div>
              <p className="max-w-sm text-xs leading-8 text-[#8fa8ba]">{content.capabilitiesIntro || (en ? "The final scope is tailored to your environment, existing systems and delivery priorities." : "دامنه نهایی بر اساس محیط، سامانه‌های موجود و اولویت‌های اجرایی سازمان شما تعیین می‌شود.")}</p>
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
            <div className="max-w-3xl"><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{labels.scenariosEyebrow}</p><h2 className="mt-4 text-3xl font-black leading-[1.5] text-white sm:text-4xl">{labels.scenariosTitle}</h2></div>
            <div className="mt-12 grid gap-4 lg:grid-cols-2">
              {content.scenarios.map((item,index)=><article key={item.title} className="grid gap-5 rounded-[24px] border border-white/[.09] bg-[linear-gradient(110deg,rgba(19,47,65,.8),rgba(12,31,48,.9))] p-6 sm:grid-cols-[76px_1fr] sm:items-start sm:p-8">
                <span className="grid h-16 w-16 place-items-center rounded-[20px] border border-[#67d7d1]/20 bg-[#00a99d]/[.08] text-lg font-black text-[#73dcd6]">{String(index+1).padStart(2,"0")}</span>
                <div><h3 className="text-base font-extrabold leading-8 text-white">{item.title}</h3><p className="mt-3 text-xs leading-8 text-[#94adbd]">{item.body}</p></div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="process" className="radman-solution-process-section scroll-mt-24">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl"><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{labels.processEyebrow}</p><h2 className="mt-4 text-3xl font-black leading-[1.5] text-white sm:text-4xl">{labels.processTitle}</h2></div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
              {content.process.map((item,index)=><article key={item.title} className="radman-solution-process-card group relative flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-white/[.10] bg-[linear-gradient(145deg,rgba(19,48,68,.88),rgba(9,27,44,.96))] p-6 transition duration-500">
                <div className="flex items-center justify-between gap-3">
                  <span className="radman-solution-step-number grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#66d9d2]/25 bg-[#00a99d]/[.10] text-sm font-black text-[#9aeee6] transition duration-500">{String(index+1).padStart(2,"0")}</span>
                  <span className="h-px flex-1 bg-gradient-to-l from-[#00a99d]/60 via-[#4055df]/35 to-transparent" />
                  <span className="text-[8px] font-black tracking-[.18em] text-[#73d8d2]/65" dir="ltr">STEP {String(index+1).padStart(2,"0")}</span>
                </div>
                <h3 className="mt-7 min-h-[3.5rem] text-sm font-extrabold leading-7 text-white">{item.title}</h3>
                <p className="mt-3 text-xs leading-8 text-[#9ab0c0]">{item.body}</p>
                
              </article>)}
            </div>
          </div>
        </section>

        <section id="deliverables" className="radman-deliverables-section relative scroll-mt-24 overflow-hidden py-20 sm:py-24 lg:py-28">
          <div aria-hidden="true" className="radman-deliverables-atmosphere pointer-events-none absolute inset-0" />
          <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="radman-deliverables-heading grid gap-8 border-b pb-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
              <div className="max-w-[850px]">
                <p className="radman-deliverables-eyebrow inline-flex items-center gap-3 text-[11px] font-black tracking-[.2em]" dir={en ? "ltr" : "rtl"}>
                  <span className="h-[2px] w-9 rounded-full bg-[#00a99d]" />
                  {labels.deliverablesEyebrow}
                  <span className="radman-deliverables-eyebrow-en" dir="ltr"> / DELIVERY DOSSIER</span>
                </p>
                <h2 className="radman-deliverables-title mt-5 max-w-[850px] text-[2rem] font-black leading-[1.65] tracking-tight sm:text-[2.5rem] lg:text-[2.85rem]">
                  {labels.deliverablesTitle}
                </h2>
                <p className="radman-deliverables-intro mt-4 max-w-[760px] text-[14px] leading-[2.2] sm:text-[15px]">
                  {en
                    ? "A structured handover is more than a list of files. It connects the decisions made during discovery and design to implementation evidence, operational ownership and the next stage of improvement."
                    : "تحویل حرفه‌ای صرفاً ارائه چند فایل و نقشه نیست؛ زنجیره‌ای منسجم از شناخت و تصمیم‌سازی تا مستندات اجرا، شواهد کنترل کیفیت، انتقال دانش و آمادگی بهره‌برداری است. اقلام زیر متناسب با محدوده نهایی پروژه نهایی‌سازی می‌شوند."}
                </p>
              </div>
              <div className="radman-deliverables-total flex items-center gap-4 lg:min-w-[220px] lg:justify-end">
                <span className="radman-deliverables-total-number" dir="ltr">{String(content.deliverables.length).padStart(2,"0")}</span>
                <span className="flex flex-col gap-1">
                  <strong>{en ? "Defined project outputs" : "قلم خروجی و مستند تحویلی"}</strong>
                  <small>{en ? "A traceable handover framework" : "چارچوب تحویل قابل ردیابی"}</small>
                </span>
              </div>
            </div>

            <div className="radman-deliverables-stage-grid mt-9 grid gap-4 lg:grid-cols-2">
              {(en ? [
                {name:"Discovery & assessment",tag:"01 / UNDERSTAND",note:"Establish a shared, evidence-based view of the organization, current environment, stakeholders and constraints."},
                {name:"Architecture & planning",tag:"02 / DESIGN",note:"Turn findings into an agreed target state, technical decisions, priorities, specifications and an executable roadmap."},
                {name:"Implementation & assurance",tag:"03 / DELIVER",note:"Make delivery measurable through controlled execution, documented decisions, quality checks, testing and acceptance evidence."},
                {name:"Handover & operations",tag:"04 / SUSTAIN",note:"Equip the owner team to operate, maintain, review and improve the solution after project completion."}
              ] : [
                {name:"شناخت و ارزیابی",tag:"01 / DISCOVERY",note:"ایجاد تصویری مشترک و مستند از سازمان، وضع موجود، ذی‌نفعان، دارایی‌ها، محدودیت‌ها و اولویت‌های واقعی پروژه."},
                {name:"معماری و برنامه‌ریزی",tag:"02 / DESIGN",note:"تبدیل یافته‌ها به معماری هدف، تصمیم‌های فنی، الزامات، اولویت‌ها و نقشه راهی که مبنای اجرا و ارزیابی باشد."},
                {name:"اجرا و تضمین کیفیت",tag:"03 / DELIVERY",note:"قابل‌اندازه‌گیری‌کردن پیشرفت از طریق کنترل محدوده، مستندات تصمیم، بازرسی، آزمون و شواهد پذیرش."},
                {name:"تحویل و بهره‌برداری",tag:"04 / OPERATIONS",note:"آماده‌سازی تیم کارفرما برای بهره‌برداری، نگهداری، پایش و توسعه راهکار پس از پایان پروژه."}
              ]).map((stage,stageIndex) => {
                const chunkSize = Math.ceil(content.deliverables.length / 4);
                const items = content.deliverables.slice(stageIndex * chunkSize, stageIndex === 3 ? content.deliverables.length : (stageIndex + 1) * chunkSize);
                if (!items.length) return null;
                return (
                  <article key={stage.tag} className="radman-deliverables-stage">
                    <header className="radman-deliverables-stage-head">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="radman-deliverables-stage-index" dir="ltr">{String(stageIndex + 1).padStart(2,"0")}</span>
                        <div className="min-w-0">
                          <span className="radman-deliverables-stage-tag" dir="ltr">{stage.tag}</span>
                          <h3>{stage.name}</h3>
                        </div>
                      </div>
                      <span className="radman-deliverables-stage-count" dir="ltr">{String(items.length).padStart(2,"0")}</span>
                    </header>
                    <p className="radman-deliverables-stage-note">{stage.note}</p>
                    <ol className="radman-deliverables-items">
                      {items.map((item,itemIndex) => {
                        const number = stageIndex * chunkSize + itemIndex + 1;
                        return (
                          <li key={item}>
                            <span className="radman-deliverables-item-number" dir="ltr">{String(number).padStart(2,"0")}</span>
                            <span className="radman-deliverables-item-text">{item}</span>
                            <span aria-hidden="true" className="radman-deliverables-item-mark">↗</span>
                          </li>
                        );
                      })}
                    </ol>
                  </article>
                );
              })}
            </div>
            <div className="radman-deliverables-footnote mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span>{en ? "Each output is aligned with the approved scope, acceptance criteria and accountable owner." : "هر قلم تحویلی بر اساس محدوده مصوب، معیار پذیرش و مسئول مشخص آن پروژه نهایی می‌شود."}</span>
              <span className="radman-deliverables-footnote-mark" dir="ltr">RADMAN / PROJECT HANDOVER</span>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl"><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{labels.measuresEyebrow}</p><h2 className="mt-4 text-3xl font-black leading-[1.5] text-white sm:text-4xl">{labels.measuresTitle}</h2><p className="mt-4 text-xs leading-8 text-[#8fa8ba]">{content.measuresIntro || (en ? "Measures are selected with the client and baselined before delivery. They are not generic performance promises." : "شاخص‌ها با کارفرما انتخاب و پیش از اجرا مبناگذاری می‌شوند؛ این موارد وعده عددی عمومی نیستند و باید با شرایط واقعی پروژه سنجیده شوند.")}</p></div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {content.measures.map((item,index)=><article key={item.title} className="rounded-[20px] border border-[#6bd6d6]/15 bg-[#0d2536] p-5">
                <span className="text-[9px] font-black tracking-[.18em] text-[#67d8d1]" dir="ltr">MEASURE / 0{index+1}</span>
                <h3 className="mt-5 text-sm font-extrabold text-white">{item.title}</h3>
                <p className="mt-3 text-[11px] leading-7 text-[#91aabc]">{item.body}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section id="faq" className="radman-solution-faq-section scroll-mt-24">
          <div className="mx-auto grid max-w-[1380px] gap-10 px-5 sm:px-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-16 lg:px-12">
            <div><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">{labels.faqEyebrow}</p><h2 className="mt-4 text-3xl font-black leading-[1.5] text-white sm:text-4xl">{labels.faqTitle}</h2><p className="mt-5 text-xs leading-8 text-[#8fa8ba]">{content.faqIntro || (en ? "Every engagement begins with a clear understanding of context, constraints and responsibilities." : "هر همکاری با شناخت دقیق زمینه، محدودیت‌ها و مسئولیت‌ها آغاز می‌شود؛ پاسخ نهایی نیز بر اساس شرایط همان پروژه تنظیم خواهد شد.")}</p></div>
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

        <section className="radman-solution-related-section">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div><p className="text-[10px] font-black tracking-[.24em] text-[#66d8d1]" dir="ltr">CONNECTED CAPABILITIES</p><h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">{labels.relatedTitle}</h2><p className="mt-3 text-xs leading-8 text-[#91a9b9]">{labels.relatedBody}</p></div>
              <Link href="/services" className="radman-solution-text-action text-xs font-bold text-[#78ddd6] transition">{en ? "All specialist services ↖" : "مشاهده همه خدمات تخصصی ↖"}</Link>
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

        <section className="radman-solution-cta-section">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-[30px] border border-[#65d7d2]/25 bg-[radial-gradient(ellipse_at_12%_0%,rgba(64,85,223,.35),transparent_42%),radial-gradient(ellipse_at_92%_100%,rgba(0,169,157,.30),transparent_40%),linear-gradient(115deg,#112b40,#0c2638_58%,#10253b)] p-8 shadow-[0_25px_70px_rgba(0,0,0,.24)] sm:p-12 lg:p-16">
            <div className="absolute -left-16 -top-24 h-64 w-64 rounded-full border border-white/[.07]" /><div className="absolute -left-4 -top-12 h-40 w-40 rounded-full border border-white/[.06]" />
            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-3xl"><p className="text-[9px] font-black tracking-[.25em] text-[#81e1dc]" dir="ltr">LET'S BUILD THE RIGHT SOLUTION</p><h2 className="mt-5 text-2xl font-black leading-[1.55] text-white sm:text-3xl">{content.ctaTitle}</h2><p className="mt-4 text-xs leading-8 text-[#b2c8d5] sm:text-sm">{content.ctaBody}</p></div>
              <Link href={en ? "/en/#contact" : "/#contact"} className="radman-solution-action radman-solution-action-primary inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-gradient-to-l from-[#00a99d] to-[#4055df] px-8 py-4 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(0,169,157,.2)] transition">{labels.ctaButton}<span aria-hidden="true">↖</span></Link>
            </div>
          </div>
          <p className="mt-6 text-center text-[10px] text-[#637f93]">{labels.footerNote}</p>
          </div>
        </section>
      </div>
      <PublicFooter site="main" />
    </main>
  );
}
