"use client";

import styles from "./radman-orb.module.css";

const TECHNOLOGY_ARTWORK =
  "https://images.ctfassets.net/r1z2h4v25zaa/5tm3yiM4zrMfmJd6ADc7jz/85ed449761641b36b7031f0cadf1deee/021775601034706641eeff61d3ee2fcea48be1db3eef9078c733f_0.jpeg";

export default function RadmanOrb() {
  return (
    <div className={styles.stage} role="img" aria-label="هولوگرام مغز دیجیتال و شبکه هوشمند">
      <div className={styles.orb}>
        <div className={styles.inner}>
          <img
            className={styles.artwork}
            src={TECHNOLOGY_ARTWORK}
            alt=""
            aria-hidden="true"
            draggable={false}
          />
        </div>
        <span className={styles.shine} aria-hidden="true" />
        <button className={styles.info} type="button" aria-label="درباره راهکارهای رادمان" title="راهکارهای هوشمند رادمان">
          <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="currentColor" opacity=".22" /><path d="M16 9.5v8M16 22.5v.1" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          <span className={styles.infoShine} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
