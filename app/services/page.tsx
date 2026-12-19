"use client";

import { useEffect, useState } from "react";
import SiteHeader from "@/components/site-header";
import CurrentYear from "@/components/current-year";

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
    <section className="mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8">
      <p className="mb-5 text-xs tracking-[.3em] text-[#D4AF37]" dir="ltr">OUR SERVICES / 2026</p>
      <h1 className="max-w-3xl text-4xl font-black leading-[1.6] sm:text-6xl">{english ? "Technology services," : "خدمات فناوری،"}<br/><span className="text-[#D4AF37]">{english ? "built around your real needs." : "متناسب با نیاز واقعی شما."}</span></h1>
      <p className="mt-7 max-w-2xl text-sm leading-9 text-white/55 sm:text-base">{english ? "From infrastructure design to digital product development, Radman helps organizations make technology more secure, resilient and effective." : "از طراحی زیرساخت تا توسعه راهکارهای دیجیتال؛ رادمان در کنار سازمان‌هاست تا فناوری را امن‌تر، پایدارتر و اثربخش‌تر به کار بگیرند."}</p>
    </section>
    <section className="mx-auto grid max-w-7xl gap-4 px-5 pb-24 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
      {items.map((item, index) => <article key={item.id || item.slug} className="group rounded-2xl border border-white/10 bg-white/[.025] p-7 transition hover:-translate-y-1 hover:border-[#D4AF37]/40">
        <div className="flex items-center justify-between"><span className="text-3xl font-light text-[#D4AF37]">{String(index + 1).padStart(2, "0")}</span><span className="text-xl text-[#D4AF37]">{item.icon}</span><span className="text-[9px] tracking-[.18em] text-white/30" dir="ltr">{item.english_title}</span></div>
        <h2 className="mt-12 text-xl font-bold">{english ? (item.title_en || ({ "network-infrastructure":"Network & Infrastructure", "information-security":"Information Security", "cctv-surveillance":"CCTV & Video Surveillance", "web-software":"Web & Software Development", "it-support":"IT Support & Service Management", "organizational-solutions":"Enterprise Consulting & Solutions" }[item.slug] || item.english_title) ) : item.title}</h2><p className="mt-4 text-sm leading-8 text-white/50">{english ? (item.description_en || ({ "network-infrastructure":"Design and delivery of LAN/WAN networks, structured cabling, active and passive equipment, servers and enterprise storage.", "information-security":"Risk assessment, infrastructure hardening, access control, backup strategy and data protection solutions.", "cctv-surveillance":"Design, installation and support of video surveillance systems, recording, image retention and access control.", "web-software":"Custom websites, enterprise portals and web applications designed around real business processes.", "it-support":"Proactive monitoring, maintenance, troubleshooting and optimization of IT equipment and services.", "organizational-solutions":"Needs assessment, technology roadmaps, documentation and solution selection aligned with organizational goals." }[item.slug] || "Technology solutions designed around your organization’s needs.")) : item.description}</p>
        <a href="/#contact" className="mt-8 inline-flex items-center gap-2 text-sm text-[#D4AF37]">{english ? "Request a consultation" : "درخواست مشاوره"} <span>←</span></a>
      </article>)}
    </section>
    <footer className="border-t border-white/10 px-5 py-8 text-center text-xs text-white/35">© <CurrentYear /> Radman ICT — شرکت توسعه فناوری رادمان ایرانیان</footer>
  </main>;
}
