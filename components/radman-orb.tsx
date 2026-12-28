"use client";

import { useEffect, useRef } from "react";
import styles from "./radman-orb.module.css";

const NETWORK_GLOBE_ANIMATION =
  "https://lottie.host/a9dd7309-d9a5-4a49-bd0f-611682003e92/EifgNUZKhC.json";

const LOTTIE_PLAYER_SCRIPT =
  "https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js";

export default function RadmanOrb() {
  const animationHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = animationHostRef.current;
    if (!host) return;

    let cancelled = false;

    const mountAnimation = () => {
      if (cancelled || !host) return;

      const player = document.createElement("lottie-player");
      player.setAttribute("src", NETWORK_GLOBE_ANIMATION);
      player.setAttribute("background", "transparent");
      player.setAttribute("speed", "0.85");
      player.setAttribute("loop", "");
      player.setAttribute("autoplay", "");
      player.setAttribute("preserveAspectRatio", "xMidYMid meet");
      Object.assign(player.style, {
        display: "block",
        width: "100%",
        height: "100%",
      });

      host.replaceChildren(player);
    };

    if (customElements.get("lottie-player")) {
      mountAnimation();
    } else {
      let script = document.querySelector<HTMLScriptElement>(
        'script[data-radman-lottie-player="true"]',
      );

      if (!script) {
        script = document.createElement("script");
        script.src = LOTTIE_PLAYER_SCRIPT;
        script.async = true;
        script.dataset.radmanLottiePlayer = "true";
        script.addEventListener("load", mountAnimation, { once: true });
        document.head.appendChild(script);
      } else {
        script.addEventListener("load", mountAnimation, { once: true });
      }
    }

    return () => {
      cancelled = true;
      host.replaceChildren();
    };
  }, []);

  return (
    <div className={styles.stage} role="img" aria-label="گوی دیجیتال متحرک با شبکه‌ای از ارتباطات جهانی">
      <div className={styles.orb}>
        <div className={styles.inner}>
          <div ref={animationHostRef} className={styles.canvas} aria-hidden="true" />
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
