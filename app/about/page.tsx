import SiteHeader from "@/components/site-header";
import CurrentYear from "@/components/current-year";
import { getPublicLocale } from "@/lib/server-locale";

export const instant = false;

const valuesFa = [
  ["01", "مسئله‌محوری", "راهکار را از شناخت دقیق نیاز و شرایط واقعی سازمان آغاز می‌کنیم."],
  ["02", "کیفیت مهندسی", "در طراحی و اجرا، امنیت، پایداری، مستندسازی و قابلیت توسعه را جدی می‌گیریم."],
  ["03", "همراهی بلندمدت", "رابطه ما با تحویل پروژه تمام نمی‌شود؛ پشتیبانی و بهبود مستمر بخشی از مسیر است."],
] as const;

const valuesEn = [
  ["01", "Problem-led thinking", "We start with a clear understanding of the organization’s actual needs and operating context."],
  ["02", "Engineering quality", "Security, reliability, documentation and scalability are built into how we design and deliver."],
  ["03", "Long-term partnership", "Our relationship does not end at delivery; ongoing support and continuous improvement are part of the journey."],
] as const;

export default async function AboutPage() {
  const english = (await getPublicLocale()) === "en";
  const values = english ? valuesEn : valuesFa;

  return (
    <main dir={english ? "ltr" : "rtl"} className="min-h-screen bg-[#0B1220] text-[#E5E7EB]">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8">
        <p className="mb-5 text-xs tracking-[.3em] text-[#D4AF37]" dir="ltr">ABOUT RADMAN</p>
        <h1 className="max-w-4xl text-4xl font-black leading-[1.65] sm:text-6xl">
          {english ? "Technology should serve" : "فناوری باید در خدمت"}
          <br />
          <span className="text-[#D4AF37]">{english ? "better organizational performance." : "عملکرد بهتر سازمان باشد."}</span>
        </h1>
        <p className="mt-8 max-w-3xl text-base leading-10 text-white/55">
          {english
            ? "Radman Iranian Technology Development Company delivers integrated, organization-focused solutions across information and communications technology, infrastructure, networking, cybersecurity, video surveillance and software development. Our goal is to build dependable, scalable solutions aligned with each organization’s priorities."
            : "شرکت توسعه فناوری رادمان ایرانیان با تمرکز بر فناوری اطلاعات و ارتباطات، راهکارهای زیرساختی، شبکه، امنیت، نظارت تصویری و توسعه نرم‌افزار را با نگاه یکپارچه و سازمان‌محور دنبال می‌کند. هدف ما ایجاد راهکارهایی قابل اتکا، قابل توسعه و متناسب با اولویت‌های هر مجموعه است."}
        </p>
      </section>
      <section className="border-y border-white/10 bg-[#0D1B2A]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="text-xs tracking-[.3em] text-[#D4AF37]" dir="ltr">OUR APPROACH</p>
            <h2 className="mt-5 text-3xl font-bold leading-relaxed">
              {english ? "Strategic thinking" : "ترکیب نگاه راهبردی"}
              <br />
              {english ? "with disciplined execution" : "با اجرای دقیق"}
            </h2>
            <p className="mt-5 text-sm leading-9 text-white/50">
              {english
                ? "Every engagement begins by listening and understanding the challenge. We then define the technical approach, delivery scope, resources and support requirements — so the outcome becomes a lasting part of the organization’s operations, not just a one-time installation."
                : "هر پروژه با شنیدن و تحلیل آغاز می‌شود. سپس راهکار فنی، محدوده اجرا، منابع و الزامات پشتیبانی روشن می‌شوند تا خروجی نهایی فقط یک نصب یا تحویل مقطعی نباشد؛ بلکه بخشی پایدار از عملیات سازمان شود."}
            </p>
          </div>
          <div className="grid gap-3">
            {values.map(([number, title, description]) => (
              <article key={number} className="rounded-xl border border-white/10 bg-white/[.025] p-6">
                <span className="text-xs text-[#D4AF37]">{number}</span>
                <h3 className="mt-3 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/45">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="rounded-3xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#14243A] to-[#0B1220] p-8 sm:p-12">
          <p className="text-xs tracking-[.3em] text-[#D4AF37]" dir="ltr">LET&apos;S WORK TOGETHER</p>
          <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
            {english ? "Let’s understand what your organization needs." : "برای شناخت نیاز سازمانتان گفتگو کنیم."}
          </h2>
          <a href={english ? "/en/#contact" : "/#contact"} className="mt-8 inline-flex rounded-full bg-[#D4AF37] px-7 py-3 text-sm font-bold text-[#0B1220]">
            {english ? "Talk to Radman ↖" : "ارتباط با رادمان ↖"}
          </a>
        </div>
      </section>
      <footer className="border-t border-white/10 px-5 py-8 text-center text-xs text-white/35">© <CurrentYear /> Radman ICT</footer>
    </main>
  );
}
