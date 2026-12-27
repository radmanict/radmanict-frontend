"use client";

import { useEffect, useRef } from "react";
import styles from "./radman-orb.module.css";

function Star({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 1.5 24.7 14.8 38.5 20 24.7 25.2 20 38.5 15.3 25.2 1.5 20 15.3 14.8Z" fill="url(#radman-star-fill)" />
      <defs><linearGradient id="radman-star-fill" x1="7" y1="4" x2="32" y2="36"><stop stopColor="#C5FFFF" /><stop offset=".48" stopColor="#36E1E1" /><stop offset="1" stopColor="#78A8FF" /></linearGradient></defs>
    </svg>
  );
}

export default function RadmanOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const size = 512;
    canvas.width = size;
    canvas.height = size;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let animation = 0;

    const draw = (timestamp: number) => {
      const t = reducedMotion ? 0.35 : timestamp * 0.00016;
      const ctx = context;
      const cx = size / 2;
      const cy = size / 2;
      const radius = 174;
      ctx.clearRect(0, 0, size, size);

      const halo = ctx.createRadialGradient(cx, cy, 10, cx, cy, 238);
      halo.addColorStop(0, "rgba(54,225,225,.19)");
      halo.addColorStop(.52, "rgba(20,126,145,.09)");
      halo.addColorStop(1, "rgba(10,25,32,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, size, size);

      const sphere = ctx.createRadialGradient(cx - 65, cy - 82, 12, cx + 12, cy + 18, radius + 24);
      sphere.addColorStop(0, "rgba(48,116,132,.34)");
      sphere.addColorStop(.42, "rgba(15,49,60,.28)");
      sphere.addColorStop(.82, "rgba(6,23,31,.54)");
      sphere.addColorStop(1, "rgba(2,12,18,.08)");
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphere;
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius - 1, 0, Math.PI * 2);
      ctx.clip();

      const sheen = ctx.createLinearGradient(90, 85, 420, 430);
      sheen.addColorStop(0, "rgba(172,255,255,.11)");
      sheen.addColorStop(.38, "rgba(54,225,225,.015)");
      sheen.addColorStop(1, "rgba(1,10,16,.22)");
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, size, size);

      ctx.translate(cx, cy);
      ctx.rotate(t * .22);

      for (let i = 0; i < 7; i++) {
        const y = -132 + i * 44;
        const width = Math.sqrt(Math.max(0, radius * radius - y * y));
        ctx.beginPath();
        ctx.ellipse(0, y * .72, width, 17 + i * 1.8, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(86,224,229,${i === 3 ? .23 : .105})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.rotate((Math.PI / 5) * i + t * (i % 2 ? -.16 : .16));
        ctx.beginPath();
        ctx.ellipse(0, 0, 56 + i * 22, radius - 8, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(77,214,224,${.11 + i * .012})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      for (let i = 0; i < 34; i++) {
        const angle = i * 2.399963 + t * (i % 2 ? .42 : -.28);
        const ring = 42 + (i % 6) * 23;
        const x = Math.cos(angle) * ring;
        const y = Math.sin(angle) * ring * .88;
        const depth = .35 + (Math.cos(angle + t) + 1) * .28;
        ctx.beginPath();
        ctx.arc(x, y, i % 7 === 0 ? 2.4 : 1.15, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(117,247,246,${depth})`;
        ctx.shadowColor = "rgba(54,225,225,.8)";
        ctx.shadowBlur = i % 7 === 0 ? 10 : 4;
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      const core = ctx.createRadialGradient(-26, -36, 2, 0, 0, 88);
      core.addColorStop(0, "rgba(137,255,251,.24)");
      core.addColorStop(.35, "rgba(35,178,190,.11)");
      core.addColorStop(1, "rgba(16,65,77,0)");
      ctx.beginPath();
      ctx.arc(0, 0, 88, 0, Math.PI * 2);
      ctx.fillStyle = core;
      ctx.fill();

      ctx.restore();

      const rim = ctx.createLinearGradient(90, 110, 420, 400);
      rim.addColorStop(0, "rgba(202,255,255,.48)");
      rim.addColorStop(.45, "rgba(54,225,225,.16)");
      rim.addColorStop(1, "rgba(54,225,225,.38)");
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = rim;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const glintX = cx + Math.cos(t * .7) * 116;
      const glintY = cy + Math.sin(t * .7) * 116;
      const glint = ctx.createRadialGradient(glintX, glintY, 0, glintX, glintY, 22);
      glint.addColorStop(0, "rgba(183,255,255,.9)");
      glint.addColorStop(1, "rgba(54,225,225,0)");
      ctx.fillStyle = glint;
      ctx.fillRect(glintX - 22, glintY - 22, 44, 44);

      if (!reducedMotion) animation = window.requestAnimationFrame(draw);
    };

    animation = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(animation);
      frame += 1;
    };
  }, []);

  return (
    <div className={styles.stage} role="img" aria-label="گوی شیشه‌ای دیجیتال رادمان با شبکه‌ای از نور و داده">
      <Star className={styles.starOne} />
      <Star className={styles.starTwo} />
      <Star className={styles.starThree} />
      <div className={styles.orb}>
        <div className={styles.inner}>
          <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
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
