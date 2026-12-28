"use client";

import styles from "./radman-orb.module.css";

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
    <section className={styles.expertise} aria-label="حوزه‌های تخصصی رادمان">
      <div className={styles.header}>
        <div className={styles.eyebrow}>
          <span className={styles.liveDot} />
          <span>RADMAN CAPABILITIES</span>
          <span className={styles.headerRule} />
          <span className={styles.count}>07 / 07</span>
        </div>
        <div className={styles.headingRow}>
          <div>
            <p className={styles.kicker}>یک مجموعه، هفت توانمندی تخصصی</p>
            <h2 className={styles.heading}>فناوری، <em>یکپارچه.</em></h2>
          </div>
          <p className={styles.description}>از زیرساخت تا هوشمندسازی؛ در کنار سازمان شما، از طراحی تا اجرا و پشتیبانی.</p>
        </div>
      </div>

      <div className={styles.domainGrid}>
        {DOMAINS.map((item, index) => (
          <a
            className={styles.domain}
            href="#services"
            key={item.n}
            style={{ "--i": index } as React.CSSProperties}
          >
            <span className={styles.domainIndex}>{item.n}</span>
            <span className={styles.domainMark} aria-hidden="true">{item.mark}</span>
            <span className={styles.domainCopy}>
              <strong>{item.fa}</strong>
              <small>{item.en}</small>
            </span>
            <span className={styles.domainArrow} aria-hidden="true">↗</span>
            <span className={styles.domainSweep} aria-hidden="true" />
          </a>
        ))}
      </div>

      <div className={styles.footer}>
        <span className={styles.footerLine} />
        <span>STRATEGY · ENGINEERING · CONTINUITY</span>
        <span className={styles.footerStatus}><i /> READY TO BUILD</span>
      </div>
    </section>
  );
}
