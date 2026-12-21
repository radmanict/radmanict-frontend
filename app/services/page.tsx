"use client";

import { useEffect, useState } from "react";
import SiteHeader from "@/components/site-header";
import PublicFooter from "@/components/public-footer";

type Service = { id: string; slug: string; title: string; english_title: string; title_en?: string; description: string; description_en?: string; icon: string; enabled: boolean; sort_order: number };
const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
const fallback: Service[] = [
  { id: "network-infrastructure", slug: "network-infrastructure", title: "شبکه و زیرساخت", english_title: "NETWORK & INFRASTRUCTURE", description: "طراحی و اجرای شبکه‌های LAN، WAN و Wi-Fi سازمانی، کابل‌کشی ساخت‌یافته، تفکیک شبکه، تجهیزات و مستندسازی زیرساخت.", icon: "⌘", enabled: true, sort_order: 1 },
  { id: "security-surveillance", slug: "security-surveillance", title: "امنیت و نظارت هوشمند", english_title: "SECURITY & SMART SURVEILLANCE", description: "طراحی سامانه‌های نظارت تصویری، کنترل تردد، مدیریت دسترسی، ذخیره‌سازی تصاویر و پایش امنیت فیزیکی.", icon: "◉", enabled: true, sort_order: 2 },
  { id: "software-web-development", slug: "software-web-development", title: "توسعه نرم‌افزار و وب", english_title: "SOFTWARE & WEB DEVELOPMENT", description: "طراحی تجربه کاربری، توسعه وب‌سایت، پرتال و سامانه‌های اختصاصی، API و یکپارچه‌سازی سرویس‌ها.", icon: "⌘", enabled: true, sort_order: 3 },
  { id: "artificial-intelligence-data", slug: "artificial-intelligence-data", title: "هوش مصنوعی و داده", english_title: "ARTIFICIAL INTELLIGENCE & DATA", description: "تحلیل داده، هوش تجاری، داشبوردهای مدیریتی، مدل‌سازی، کاربردهای عملی هوش مصنوعی و اتوماسیون هوشمند.", icon: "✧", enabled: true, sort_order: 4 },
  { id: "servers-datacenter", slug: "servers-datacenter", title: "سرور و دیتاسنتر", english_title: "SERVERS & DATA CENTER", description: "راه‌اندازی سرور، مجازی‌سازی، ذخیره‌سازی، پشتیبان‌گیری، بازیابی و پایش زیرساخت‌های پردازشی.", icon: "▦", enabled: true, sort_order: 5 },
  { id: "enterprise-it-consulting", slug: "enterprise-it-consulting", title: "مشاوره و راهکار سازمانی", english_title: "ENTERPRISE IT CONSULTING", description: "ارزیابی بلوغ فناوری، تدوین نقشه راه، معماری راهکار، مشاوره انتخاب فناوری و راهبری پروژه.", icon: "◇", enabled: true, sort_order: 6 },
  { id: "it-support-maintenance", slug: "it-support-maintenance", title: "پشتیبانی و نگهداری IT", english_title: "IT SUPPORT & MAINTENANCE", description: "میز خدمت، پشتیبانی کاربران، نگهداری پیشگیرانه، پایش سرویس‌ها و مدیریت رخدادهای فناوری اطلاعات.", icon: "↗", enabled: true, sort_order: 7 },
];

export default function ServicesPage() {
  const [items, setItems] = useState<Service[]>(fallback);
  const [english, setEnglish] = useState(false);
  useEffect(() => { setEnglish(document.documentElement.lang === "en"); }, []);
  useEffect(() => {
    const controller = new AbortController();
    fetch(API_URL + "/api/v1/services?locale=" + (document.documentElement.lang === "en" ? "en" : "fa"), { signal: controller.signal, headers: { Accept: "application/json" }, cache: "no-store" })
      .then(async response => { if (!response.ok) throw new Error("Services API unavailable"); return response.json(); })
      .then(payload => { if (Array.isArray(payload.data)) setItems(payload.data); })
      .catch(error => { if (!(error instanceof DOMException && error.name === "AbortError")) { /* Keep the bundled fallback content available. */ } });
    return () => controller.abort();
  }, []);

  return <main dir={english ? "ltr" : "rtl"} className="min-h-screen bg-[#0B1220] text-[#E5E7EB]">
    <SiteHeader />
    <section className="services-index-hero relative isolate overflow-hidden border-b border-white/10">
      <div aria-hidden="true" className="services-index-orbit" />
      <div aria-hidden="true" className="services-index-grid" />
      <div className="relative mx-auto grid max-w-[1380px] gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:grid-cols-[1.12fr_.88fr] lg:items-end lg:gap-16 lg:px-12">
        <div>
          <div className="services-index-kicker mb-7 inline-flex items-center gap-3 text-[10px] font-bold tracking-[.28em]" dir="ltr"><span className="h-px w-10 bg-current" /> RADMAN / TECHNOLOGY SERVICES</div>
          <h1 className="services-index-title max-w-4xl text-[2.5rem] font-black leading-[1.45] tracking-tight sm:text-5xl lg:text-[4.25rem]">
            {english ? "Technology services" : "مهندسی فناوری،"}
            <span className="services-index-accent block">{english ? "engineered for what matters." : "برای آنچه واقعاً اهمیت دارد."}</span>
          </h1>
          <p className="services-index-intro mt-7 max-w-2xl text-sm leading-9 sm:text-base sm:leading-10">
            {english ? "From resilient infrastructure and intelligent security to custom digital products, we design and deliver technology around the way your organization works." : "از زیرساخت پایدار و امنیت هوشمند تا محصولات دیجیتال اختصاصی؛ راهکارها را بر اساس شیوه کار، اولویت‌ها و مسیر رشد سازمان شما طراحی و اجرا می‌کنیم."}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="/#contact" className="services-index-primary inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-bold transition hover:-translate-y-1">{english ? "Plan a consultation" : "درخواست جلسه تخصصی"} <span aria-hidden="true">↖</span></a>
            <span className="services-index-secondary text-xs">{english ? "DISCOVER · ENGINEER · SUPPORT" : "شناخت دقیق · مهندسی · پشتیبانی"}</span>
          </div>
        </div>
        <div className="services-index-manifesto relative">
          <div className="services-index-manifesto-top flex items-center justify-between border-b pb-5">
            <span className="text-[9px] font-bold tracking-[.22em]" dir="ltr">THE RADMAN SERVICE MODEL</span>
            <span className="text-[9px]" dir="ltr">2026 / 01—07</span>
          </div>
          <div className="flex items-end justify-between gap-5 py-7">
            <div><strong className="services-index-count block text-7xl font-extralight tracking-[-.08em] sm:text-8xl">{String(items.length).padStart(2,"0")}</strong><span className="services-index-count-label mt-2 block text-[10px] font-bold tracking-[.18em]">{english ? "SPECIALIST DOMAINS" : "حوزه تخصصی مهندسی"}</span></div>
            <p className="services-index-manifesto-copy max-w-[210px] text-xs leading-8">{english ? "One accountable technology partner, connected across the full service lifecycle." : "یک شریک فنی پاسخ‌گو؛ از شناخت و طراحی تا اجرا، بهره‌برداری و پشتیبانی."}</p>
          </div>
          <div className="services-index-manifesto-foot flex items-center justify-between border-t pt-4 text-[9px] font-semibold tracking-[.14em]" dir="ltr"><span>INFRASTRUCTURE</span><span>SOFTWARE</span><span>INTELLIGENCE</span></div>
        </div>
      </div>
    </section>
    <section id="service-catalogue" className="services-index-catalogue relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="services-index-kicker text-[10px] font-bold tracking-[.26em]" dir="ltr">{english ? "OUR EXPERTISE / 01—07" : "دامنه تخصص / ۰۱—۰۷"}</p><h2 className="services-index-section-title mt-4 text-3xl font-black leading-[1.5] sm:text-4xl">{english ? "A connected portfolio of" : "هفت حوزه تخصصی،"} <span className="services-index-accent">{english ? "specialist capabilities." : "یک نگاه یکپارچه."}</span></h2></div>
          <p className="services-index-intro max-w-lg text-sm leading-8">{english ? "Each service is scoped to your environment, risk profile and operating priorities — not delivered as a one-size-fits-all package." : "هر خدمت بر اساس محیط عملیاتی، سطح ریسک و اولویت‌های سازمان تعریف می‌شود؛ نه بر مبنای یک نسخه یکسان برای همه."}</p>
        </div>
        {items.length > 0 && <div className="services-index-featured mb-5">
          {(() => { const item = items[0]; return <a href={"/services/"+item.slug} className="services-index-feature group grid gap-7 p-7 transition sm:p-9 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-12">
            <div className="services-index-feature-mark relative flex min-h-[190px] items-center justify-center overflow-hidden rounded-[22px]">
              <span className="services-index-feature-halo" aria-hidden="true" />
              <span className="relative text-[7rem] font-extralight leading-none tracking-[-.1em]">{String(1).padStart(2,"0")}</span>
              <span className="services-index-feature-code absolute bottom-5 left-5 text-[9px] font-bold tracking-[.18em]" dir="ltr">{item.english_title || "CORE INFRASTRUCTURE"}</span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3"><span className="services-index-kicker text-[9px] font-bold tracking-[.2em]" dir="ltr">{english ? "FEATURED SERVICE / 01" : "خدمت محوری / ۰۱"}</span><span className="services-index-feature-line h-px w-12" /></div>
              <h3 className="services-index-feature-title mt-5 text-2xl font-black leading-[1.55] sm:text-3xl">{english ? (item.title_en || item.english_title) : item.title}</h3>
              <p className="services-index-feature-copy mt-4 max-w-2xl text-sm leading-8">{english ? (item.description_en || item.description) : item.description}</p>
              <span className="services-index-feature-link mt-7 inline-flex items-center gap-3 text-xs font-bold">{english ? "Explore this service" : "بررسی تخصص و جزئیات خدمت"} <span className="text-lg transition-transform group-hover:-translate-x-1">↖</span></span>
            </div>
          </a>; })()}
        </div>}
        <div className="services-index-list">
          {items.slice(1).map((item,index)=><a href={"/services/"+item.slug} key={item.id || item.slug} className="services-index-row group grid items-start gap-4 px-2 py-7 transition sm:grid-cols-[4.5rem_minmax(0,1fr)_auto] sm:gap-6 sm:px-4 sm:py-8">
            <span className="services-index-row-number pt-1 text-2xl font-extralight" dir="ltr">{String(index+2).padStart(2,"0")}</span>
            <span className="min-w-0">
              <span className="services-index-row-code block text-[9px] font-bold tracking-[.2em]" dir="ltr">{item.english_title}</span>
              <span className="services-index-row-title mt-2 block text-lg font-extrabold sm:text-xl">{english ? (item.title_en || item.english_title) : item.title}</span>
              <span className="services-index-row-copy mt-2 block max-w-3xl text-xs leading-8">{english ? (item.description_en || item.description) : item.description}</span>
            </span>
            <span className="services-index-row-arrow mt-1 grid h-10 w-10 place-items-center rounded-full transition" aria-hidden="true">↖</span>
          </a>)}
        </div>
      </div>
    </section>
    <PublicFooter site="main" />
  </main>;
}
