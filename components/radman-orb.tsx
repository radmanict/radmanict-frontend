"use client";

const DOMAINS = [
  { n: "01", fa: "زیرساخت و شبکه", en: "INFRASTRUCTURE", type: "network", metric: "CONNECTED SYSTEMS", value: "24/7" },
  { n: "02", fa: "امنیت و نظارت تصویری", en: "SECURITY & CCTV", type: "security", metric: "ACTIVE PROTECTION", value: "360°" },
  { n: "03", fa: "خدمات و پشتیبانی IT", en: "IT SERVICES", type: "support", metric: "SERVICE DESK", value: "24/7" },
  { n: "04", fa: "توسعه نرم‌افزار و وب", en: "SOFTWARE & WEB", type: "code", metric: "DIGITAL PRODUCTS", value: "</>" },
  { n: "05", fa: "هوش مصنوعی و داده", en: "AI & DATA", type: "ai", metric: "INTELLIGENCE", value: "AI" },
  { n: "06", fa: "مشاوره سازمانی", en: "ENTERPRISE ADVISORY", type: "advisory", metric: "BUSINESS SYSTEMS", value: "→" },
  { n: "07", fa: "آموزش و آکادمی", en: "ACADEMY", type: "academy", metric: "KNOWLEDGE", value: "∞" },
];

function DomainVisual({ type }: { type: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.65, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (type) {
    case "network":
      return <svg viewBox="0 0 64 64" aria-hidden="true" {...common}><rect x="22" y="7" width="20" height="14" rx="4"/><rect x="5" y="43" width="20" height="14" rx="4"/><rect x="39" y="43" width="20" height="14" rx="4"/><path d="M32 21v10M15 43V35h34v8M32 31l-17 4M32 31l17 4"/><circle cx="32" cy="31" r="3" fill="currentColor" stroke="none"/></svg>;
    case "security":
      return <svg viewBox="0 0 64 64" aria-hidden="true" {...common}><path d="M32 6 51 14v14c0 13-8 22-19 29C21 50 13 41 13 28V14L32 6Z"/><path d="m23 31 6 6 13-14"/><path d="M7 22v-8h8M57 22v-8h-8M7 42v8h8M57 42v8h-8" opacity=".5"/></svg>;
    case "support":
      return <svg viewBox="0 0 64 64" aria-hidden="true" {...common}><path d="M12 34v-5a20 20 0 0 1 40 0v5"/><rect x="9" y="31" width="11" height="18" rx="5"/><rect x="44" y="31" width="11" height="18" rx="5"/><path d="M49 49c-2 6-8 8-16 8h-4M29 57h-5"/><circle cx="32" cy="57" r="2" fill="currentColor" stroke="none"/></svg>;
    case "code":
      return <svg viewBox="0 0 64 64" aria-hidden="true" {...common}><path d="m22 18-15 14 15 14M42 18l15 14-15 14M37 10 27 54"/><path d="M14 7h36" opacity=".35"/></svg>;
    case "ai":
      return <svg viewBox="0 0 64 64" aria-hidden="true" {...common}><circle cx="32" cy="32" r="6"/><circle cx="13" cy="15" r="4"/><circle cx="51" cy="13" r="4"/><circle cx="12" cy="49" r="4"/><circle cx="52" cy="49" r="4"/><path d="m17 18 11 10M47 16 37 28M16 46l12-10M48 46 37 36M32 6v20M32 38v20" opacity=".8"/><circle cx="32" cy="6" r="2" fill="currentColor" stroke="none"/><circle cx="32" cy="58" r="2" fill="currentColor" stroke="none"/></svg>;
    case "advisory":
      return <svg viewBox="0 0 64 64" aria-hidden="true" {...common}><path d="M9 53V11M9 53h48"/><path d="m15 43 12-12 9 5 17-20"/><path d="M42 16h11v11"/><circle cx="27" cy="31" r="3" fill="currentColor" stroke="none"/><circle cx="36" cy="36" r="3" fill="currentColor" stroke="none"/></svg>;
    default:
      return <svg viewBox="0 0 64 64" aria-hidden="true" {...common}><path d="M8 14c9-3 17-1 24 5v35c-7-6-15-8-24-5V14ZM56 14c-9-3-17-1-24 5v35c7-6 15-8 24-5V14Z"/><path d="M15 24c5-1 9 0 13 3M15 32c5-1 9 0 13 3M49 24c-5-1-9 0-13 3M49 32c-5-1-9 0-13 3"/></svg>;
  }
}

export default function RadmanOrb() {
  return (
    <section id="radman-capability-stage" className="radman-capability-stage" aria-label="هفت حوزه تخصصی توسعه فناوری رادمان">
      <div className="rcs-topline" dir="ltr">
        <span className="rcs-brand"><i /> RADMAN / TECHNOLOGY ECOSYSTEM</span>
        <span className="rcs-edition">CAPABILITIES <b>—</b> 2026</span>
      </div>
      <div className="rcs-intro">
        <div>
          <p className="rcs-overline">یکپارچگی در طراحی، اجرا و پشتیبانی</p>
          <h2>هفت مسیر؛ <span>یک راهکار یکپارچه</span></h2>
        </div>
        <p className="rcs-intro-note">از زیرساخت‌های حیاتی تا راهکارهای هوشمند؛ توانمندی‌هایی که در کنار هم، آینده دیجیتال سازمان شما را می‌سازند.</p>
      </div>

      <div className="rcs-stage">
        <div className="rcs-stage-glow" aria-hidden="true" />
        <div className="rcs-stage-grid" aria-hidden="true" />
        <div className="rcs-core" aria-label="هسته یکپارچه رادمان">
          <div className="rcs-core-orbit" aria-hidden="true"><span /><span /><span /></div>
          <div className="rcs-core-mark">R</div>
          <div className="rcs-core-caption" dir="ltr">RADMAN <small>INTEGRATED TECHNOLOGY</small></div>
          <div className="rcs-core-beam" aria-hidden="true" />
        </div>
        {DOMAINS.map((item, index) => (
          <a className={`rcs-domain rcs-domain-${index + 1}`} href="#services" key={item.n}>
            <div className="rcs-domain-head">
              <span className="rcs-domain-no">{item.n}</span>
              <span className="rcs-domain-visual"><DomainVisual type={item.type} /></span>
              <span className="rcs-domain-link" aria-hidden="true">↗</span>
            </div>
            <div className="rcs-domain-title">{item.fa}</div>
            <div className="rcs-domain-meta" dir="ltr"><span>{item.metric}</span><b>{item.value}</b></div>
            <span className="rcs-domain-edge" aria-hidden="true" />
          </a>
        ))}
        <div className="rcs-stage-stamp" dir="ltr"><span>STRATEGY</span><i /> <span>ENGINEERING</span><i /> <span>CONTINUITY</span></div>
      </div>
      <div className="rcs-bottomline">
        <span>توانمندی‌های مکمل، برای مسئله‌های واقعی</span>
        <span className="rcs-bottom-status"><i /> READY FOR WHAT'S NEXT</span>
      </div>
    </section>
  );
}
