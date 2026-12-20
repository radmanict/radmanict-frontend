"use client";

import { useState } from "react";
import type { EnterpriseSolutionContent, SolutionCard, SolutionFaq } from "@/lib/enterprise-solution-content";

type Locale = "fa" | "en";
type Props = {
  value: { fa: EnterpriseSolutionContent; en: EnterpriseSolutionContent };
  onChange: (value: { fa: EnterpriseSolutionContent; en: EnterpriseSolutionContent }) => void;
};

const field = "mt-2 w-full rounded-xl border border-white/10 bg-[#0B1726] px-3.5 py-3 text-sm leading-7 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-[#55cfc9]/60 focus:ring-4 focus:ring-[#00a99d]/[.08]";
const labelClass = "block text-[11px] font-semibold text-slate-400";

function TextField({ label, value, onChange, multiline = false, dir }: {
  label: string; value: string; onChange: (value: string) => void; multiline?: boolean; dir?: "rtl" | "ltr";
}) {
  return <label className={labelClass}>{label}{multiline
    ? <textarea dir={dir} rows={3} value={value || ""} onChange={e => onChange(e.target.value)} className={field} />
    : <input dir={dir} value={value || ""} onChange={e => onChange(e.target.value)} className={field} />}</label>;
}

function CardList({ title, items, onChange }: { title: string; items: SolutionCard[]; onChange: (items: SolutionCard[]) => void }) {
  return <details className="group rounded-xl border border-white/[.08] bg-[#0b1827] open:border-[#55cfc9]/20" >
    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-4 transition hover:bg-white/[.025] [&::-webkit-details-marker]:hidden">
      <span className="flex min-w-0 items-center gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#55cfc9]/20 bg-[#00a99d]/10 text-[10px] font-black text-[#83ded8]">{items.length.toString().padStart(2,"0")}</span><span className="text-xs font-extrabold text-white">{title}</span></span>
      <span className="flex shrink-0 items-center gap-3 text-[10px] text-slate-500"><span>{items.length} مورد</span><span className="text-base transition group-open:rotate-180">⌄</span></span>
    </summary>
    <div className="space-y-3 border-t border-white/[.07] p-4">
      {items.map((item, index) => <div key={index} className="grid gap-2 rounded-xl border border-white/[.07] bg-white/[.02] p-3 sm:grid-cols-[1fr_1.5fr_auto] sm:items-start">
        <TextField label={`عنوان ${index + 1}`} value={item.title} onChange={title => onChange(items.map((x, i) => i === index ? { ...x, title } : x))} />
        <TextField label="توضیحات" multiline value={item.body} onChange={body => onChange(items.map((x, i) => i === index ? { ...x, body } : x))} />
        <button type="button" onClick={() => onChange(items.filter((_, i) => i !== index))} className="mt-5 rounded-lg px-3 py-2 text-xs text-rose-300 transition hover:bg-rose-400/10">حذف</button>
      </div>)}
      <button type="button" onClick={() => onChange([...items, { title: "", body: "" }])} className="rounded-lg border border-dashed border-[#55cfc9]/25 px-3 py-2 text-[11px] font-bold text-[#83ded8] transition hover:bg-[#00a99d]/[.07]">＋ افزودن مورد</button>
    </div>
  </details>;
}

function StringList({ title, items, onChange }: { title: string; items: string[]; onChange: (items: string[]) => void }) {
  return <details className="group rounded-xl border border-white/[.08] bg-[#0b1827] open:border-[#55cfc9]/20">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 [&::-webkit-details-marker]:hidden"><span className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#00a99d]/10 text-[10px] font-black text-[#83ded8]">{items.length.toString().padStart(2,"0")}</span><span className="text-xs font-extrabold text-white">{title}</span></span><span className="flex items-center gap-3 text-[10px] text-slate-500">{items.length} مورد <span className="text-base transition group-open:rotate-180">⌄</span></span></summary>
    <div className="space-y-3 border-t border-white/[.07] p-4">
      {items.map((item, index) => <div key={index} className="flex items-center gap-2"><input value={item} onChange={e => onChange(items.map((x, i) => i === index ? e.target.value : x))} className={field + " mt-0"} /><button type="button" onClick={() => onChange(items.filter((_, i) => i !== index))} aria-label="حذف مورد" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-rose-300 hover:bg-rose-400/10">×</button></div>)}
      <button type="button" onClick={() => onChange([...items, ""])} className="rounded-lg border border-dashed border-[#55cfc9]/25 px-3 py-2 text-[11px] font-bold text-[#83ded8] hover:bg-[#00a99d]/[.07]">＋ افزودن مورد</button>
    </div>
  </details>;
}

function FaqList({ items, onChange }: { items: SolutionFaq[]; onChange: (items: SolutionFaq[]) => void }) {
  return <details className="group rounded-xl border border-white/[.08] bg-[#0b1827] open:border-[#55cfc9]/20">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 [&::-webkit-details-marker]:hidden"><span className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#00a99d]/10 text-[10px] font-black text-[#83ded8]">{items.length.toString().padStart(2,"0")}</span><span className="text-xs font-extrabold text-white">پرسش‌های متداول</span></span><span className="flex items-center gap-3 text-[10px] text-slate-500">{items.length} پرسش <span className="text-base transition group-open:rotate-180">⌄</span></span></summary>
    <div className="space-y-3 border-t border-white/[.07] p-4">
      {items.map((item, index) => <div key={index} className="space-y-2 rounded-xl border border-white/[.07] p-3">
        <div className="flex items-center justify-between"><span className="text-[10px] text-cyan-200">پرسش {index + 1}</span><button type="button" onClick={() => onChange(items.filter((_, i) => i !== index))} className="text-[10px] text-rose-300">حذف پرسش</button></div>
        <TextField label="سؤال" value={item.question} onChange={question => onChange(items.map((x, i) => i === index ? { ...x, question } : x))} />
        <TextField label="پاسخ" multiline value={item.answer} onChange={answer => onChange(items.map((x, i) => i === index ? { ...x, answer } : x))} />
      </div>)}
      <button type="button" onClick={() => onChange([...items, { question: "", answer: "" }])} className="rounded-lg border border-dashed border-[#55cfc9]/25 px-3 py-2 text-[11px] font-bold text-[#83ded8]">＋ افزودن پرسش</button>
    </div>
  </details>;
}

export default function SolutionDetailContentEditor({ value, onChange }: Props) {
  const [locale, setLocale] = useState<Locale>("fa");
  const current = value[locale];
  const patch = <K extends keyof EnterpriseSolutionContent>(key: K, next: EnterpriseSolutionContent[K]) => {
    onChange({ ...value, [locale]: { ...current, [key]: next } });
  };
  return <div dir="rtl" className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#55cfc9]/15 bg-[#0b1827] p-3">
      <div><p dir="ltr" className="text-[9px] font-bold tracking-[.18em] text-[#65d9d2]">SOLUTION DETAIL CONTENT</p><p className="mt-1 text-[11px] text-slate-400">تمام بخش‌های محتوایی صفحه اختصاصی را برای هر زبان مدیریت کنید.</p></div>
      <div className="flex rounded-xl border border-white/10 bg-black/20 p-1">
        <button type="button" onClick={() => setLocale("fa")} className={locale === "fa" ? "rounded-lg bg-[#00a99d]/20 px-4 py-2 text-xs font-bold text-[#8ce8df]" : "rounded-lg px-4 py-2 text-xs text-slate-400"}>فارسی</button>
        <button type="button" onClick={() => setLocale("en")} className={locale === "en" ? "rounded-lg bg-[#00a99d]/20 px-4 py-2 text-xs font-bold text-[#8ce8df]" : "rounded-lg px-4 py-2 text-xs text-slate-400"}>English</button>
      </div>
    </div>
    <details className="group rounded-xl border border-white/[.08] bg-[#101f30] open:border-[#55cfc9]/20">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 [&::-webkit-details-marker]:hidden"><span className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#00a99d]/10 text-[#83ded8]">01</span><span className="text-xs font-extrabold text-white">محتوای پایه و تنظیمات متن صفحه</span></span><span className="text-base text-slate-500 transition group-open:rotate-180">⌄</span></summary>
      <div className="grid gap-4 border-t border-white/[.07] p-4 sm:grid-cols-2">
      <TextField label="عنوان صفحه" value={current.title} onChange={v => patch("title", v)} />
      <TextField label="تیتر اصلی / Lead" multiline value={current.lead} onChange={v => patch("lead", v)} />
      <div className="sm:col-span-2"><TextField label="معرفی و توضیحات ابتدایی" multiline value={current.intro} onChange={v => patch("intro", v)} /></div>
      <div className="sm:col-span-2"><TextField label="مخاطبان این راهکار" multiline value={current.audience} onChange={v => patch("audience", v)} /></div>
      <TextField label="عنوان بخش چالش‌ها" value={current.challengeTitle} onChange={v => patch("challengeTitle", v)} />
      <TextField label="توضیح بخش چالش‌ها" multiline value={current.challengeIntro} onChange={v => patch("challengeIntro", v)} />
      <TextField label="عنوان دعوت به اقدام" multiline value={current.ctaTitle} onChange={v => patch("ctaTitle", v)} />
      <TextField label="توضیح دعوت به اقدام" multiline value={current.ctaBody} onChange={v => patch("ctaBody", v)} />
    <details className="group rounded-xl border border-white/[.08] bg-[#0b1827]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 [&::-webkit-details-marker]:hidden"><span className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#00a99d]/10 text-[10px] font-black text-[#83ded8]">02</span><span className="text-xs font-extrabold text-white">عنوان‌ها و متن‌های ثابت سکشن‌ها</span></span><span className="text-base text-slate-500 transition group-open:rotate-180">⌄</span></summary>
      <div className="space-y-3 border-t border-white/[.07] p-4">
      <h4 className="text-xs font-extrabold text-white">عنوان‌ها و توضیحات ثابت بخش‌های صفحه</h4>
      <p className="text-[10px] leading-6 text-slate-500">برچسب‌ها، تیترها و متن‌های معرفی هر سکشن نیز برای هر زبان قابل تنظیم‌اند.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {([
          ["challengeEyebrow","برچسب بخش چالش‌ها"],["architectureEyebrow","برچسب معماری"],
          ["capabilitiesEyebrow","برچسب توانمندی‌ها"],["scenariosEyebrow","برچسب سناریوها"],
          ["processEyebrow","برچسب مراحل اجرا"],["deliverablesEyebrow","برچسب خروجی‌ها"],
          ["measuresEyebrow","برچسب شاخص‌ها"],["faqEyebrow","برچسب پرسش‌ها"],
          ["architectureTitle","عنوان معماری"],["capabilitiesTitle","عنوان توانمندی‌ها"],
          ["capabilitiesIntro","توضیح توانمندی‌ها"],["scenariosTitle","عنوان سناریوها"],
          ["processTitle","عنوان مراحل اجرا"],["deliverablesTitle","عنوان خروجی‌ها"],
          ["measuresTitle","عنوان شاخص‌ها"],["measuresIntro","توضیح شاخص‌ها"],
          ["faqTitle","عنوان پرسش‌های متداول"],["faqIntro","توضیح پرسش‌های متداول"],
          ["relatedTitle","عنوان خدمات مرتبط"],["relatedBody","توضیح خدمات مرتبط"],
          ["ctaButtonLabel","متن دکمه پایانی"],["footerNote","متن پایانی صفحه"],
        ] as const).map(([key,label]) => <TextField key={key} label={label} multiline={["capabilitiesIntro","measuresIntro","faqIntro","relatedBody","footerNote"].includes(key)} value={String(current[key] || "")} onChange={v => patch(key, v as never)} />)}
      </div>
      </div>
    </details>

      </div>
    </details>
    <CardList title="چالش‌های مخاطب" items={current.challenges} onChange={v => patch("challenges", v)} />
    <CardList title="اصول و رویکردهای راهکار" items={current.principles} onChange={v => patch("principles", v)} />
    <CardList title="لایه‌های معماری راهکار" items={current.architecture} onChange={v => patch("architecture", v)} />
    <CardList title="توانمندی‌ها و خدمات قابل ارائه" items={current.capabilities} onChange={v => patch("capabilities", v)} />
    <CardList title="سناریوهای کاربردی" items={current.scenarios} onChange={v => patch("scenarios", v)} />
    <CardList title="مراحل اجرا و تحویل" items={current.process} onChange={v => patch("process", v)} />
    <StringList title="خروجی‌های قابل تحویل پروژه" items={current.deliverables} onChange={v => patch("deliverables", v)} />
    <CardList title="شاخص‌های سنجش و ارزیابی" items={current.measures} onChange={v => patch("measures", v)} />
    <FaqList items={current.faqs} onChange={v => patch("faqs", v)} />
    <details className="group rounded-xl border border-white/[.08] bg-[#0b1827]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 [&::-webkit-details-marker]:hidden"><span className="text-xs font-extrabold text-white">خدمات تخصصی مرتبط</span><span className="text-base text-slate-500 transition group-open:rotate-180">⌄</span></summary>
      <section className="space-y-3 border-t border-white/[.07] p-4">
      <h4 className="text-xs font-extrabold text-white">خدمات تخصصی مرتبط</h4>
      {current.related.map((item, index) => <div key={index} className="grid gap-2 rounded-xl border border-white/[.07] p-3 sm:grid-cols-3">
        <TextField label="عنوان خدمت" value={item.title} onChange={title => patch("related", current.related.map((x, i) => i === index ? { ...x, title } : x))} />
        <TextField label="توضیح کوتاه" value={item.description} onChange={description => patch("related", current.related.map((x, i) => i === index ? { ...x, description } : x))} />
        <TextField label="آدرس صفحه" dir="ltr" value={item.href} onChange={href => patch("related", current.related.map((x, i) => i === index ? { ...x, href } : x))} />
        <div className="sm:col-span-3 flex justify-end"><button type="button" onClick={() => patch("related", current.related.filter((_, i) => i !== index))} className="text-[10px] text-rose-300">حذف خدمت</button></div>
      </div>)}
      <button type="button" onClick={() => patch("related", [...current.related, { title: "", href: "/services", description: "" }])} className="rounded-lg border border-dashed border-[#55cfc9]/25 px-3 py-2 text-[11px] font-bold text-[#83ded8]">＋ افزودن خدمت مرتبط</button>
      </section>
    </details>
  </div>;
}
