"use client";

const DOMAINS = [
  { n: "01", fa: "زیرساخت و شبکه", en: "INFRASTRUCTURE", mark: "⌘" },
  { n: "02", fa: "امنیت و نظارت تصویری", en: "SECURITY SYSTEMS", mark: "◈" },
  { n: "03", fa: "خدمات و پشتیبانی IT", en: "IT SUPPORT", mark: "＋" },
  { n: "04", fa: "توسعه نرم‌افزار و وب", en: "SOFTWARE & WEB", mark: "⌁" },
  { n: "05", fa: "هوش مصنوعی و داده", en: "AI & DATA", mark: "✳" },
  { n: "06", fa: "مشاوره سازمانی", en: "ENTERPRISE ADVISORY", mark: "↗" },
  { n: "07", fa: "آموزش و آکادمی", en: "ACADEMY", mark: "▤" },
];

export default function RadmanOrb() {
  return (
    <section className={"radman-expertise"} aria-label="حوزه‌های تخصصی رادمان">
      <div className={"radman-header"}>
        <div className={"radman-eyebrow"}>
          <span className={"radman-liveDot"} />
          <span>RADMAN CAPABILITIES</span>
          <span className={"radman-header"Rule} />
          <span className={"radman-count"}>07 / 07</span>
        </div>
        <div className={"radman-headingRow"}>
          <div>
            <p className={"radman-kicker"}>یک مجموعه، هفت توانمندی تخصصی</p>
            <h2 className={"radman-heading"}>فناوری، <em>یکپارچه.</em></h2>
          </div>
          <p className={"radman-description"}>از زیرساخت تا هوشمندسازی؛ در کنار سازمان شما، از طراحی تا اجرا و پشتیبانی.</p>
        </div>
      </div>

      <div className={"radman-domainGrid"}>
        {DOMAINS.map((item) => (
          <a
            className={"radman-domain"}
            href="#services"
            key={item.n}
          >
            <span className={"radman-domain"Index}>{item.n}</span>
            <span className={"radman-domain"Mark} aria-hidden="true">{item.mark}</span>
            <span className={"radman-domain"Copy}>
              <strong>{item.fa}</strong>
              <small>{item.en}</small>
            </span>
            <span className={"radman-domain"Arrow} aria-hidden="true">↗</span>
            <span className={"radman-domain"Sweep} aria-hidden="true" />
          </a>
        ))}
      </div>

      <div className={"radman-footer"}>
        <span className={"radman-footer"Line} />
        <span>STRATEGY · ENGINEERING · CONTINUITY</span>
        <span className={"radman-footer"Status}><i /> READY TO BUILD</span>
      </div>
    </section>
  );
}
