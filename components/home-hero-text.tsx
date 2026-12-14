"use client";

import { useEffect, useState } from "react";
import { fetchPublicSiteContent } from "@/lib/public-content";

const fallback = {
  eyebrow: "راهکارهای دیجیتال برای فردا",
  title_line1: "فناوری را",
  title_highlight: "متفاوت تجربه کنید.",
  description: "از ایده تا اجرا؛ تجربه‌های دیجیتال می‌سازیم، داده‌ها را به بینش تبدیل می‌کنیم و مسیر یادگیری را هموار می‌کنیم.",
  primary_label: "شروع همکاری",
  primary_href: "/services",
  secondary_label: "درباره رادمان",
  secondary_href: "#about",
};

export default function HomeHeroText() {
  const [content, setContent] = useState(fallback);
  const [english, setEnglish] = useState(false);
  useEffect(() => {
    let active = true;
    const isEnglish = document.documentElement.lang === "en";
    setEnglish(isEnglish);
    if (!isEnglish) fetchPublicSiteContent().then((data) => { if (active && data?.hero) setContent(data.hero); });
    return () => { active = false; };
  }, []);

  return <>
    <div className="mb-5 inline-flex items-center gap-2 text-[12px] font-bold text-[#1B50B2]"><span className="h-2 w-2 rounded-full bg-[#B9293A] shadow-[0_0_0_5px_rgba(185,41,58,.10)]" />{english ? "Digital solutions for what’s next" : content.eyebrow}</div>
    <h1 className="max-w-xl text-[2rem] font-black leading-[1.55] tracking-tight text-[#342855] sm:text-[2.5rem] lg:text-[3rem]">{english ? "Experience" : content.title_line1}<br /><span className="text-[#1B50B2]">{english ? "technology differently." : content.title_highlight}</span></h1>
    <p className="mt-4 max-w-lg text-sm leading-8 text-[#687287] sm:text-[15px]">{english ? "From strategy to delivery, we build digital experiences, turn data into insight and create pathways for continuous learning." : content.description}</p>
    <div className="radman-hero-actions mt-6 flex flex-wrap items-center justify-start gap-3"><a href={english ? "/en/services" : content.primary_href} className="radman-primary-action"><span>{english ? "Start a conversation" : content.primary_label}</span><span className="radman-action-arrow">↗</span></a><a href={english ? "/en/about" : content.secondary_href} className="radman-secondary-action"><span className="radman-secondary-mark">✳</span><span>{english ? "About Radman" : content.secondary_label}</span></a></div>
  </>;
}
