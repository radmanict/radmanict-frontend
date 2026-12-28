"use client";

import { useEffect, useRef } from "react";
import styles from "./radman-orb.module.css";

type Point = { x: number; y: number };

const ROUTES: Point[][] = [
  [{ x: 256, y: 256 }, { x: 256, y: 170 }, { x: 198, y: 170 }, { x: 198, y: 112 }],
  [{ x: 256, y: 256 }, { x: 330, y: 256 }, { x: 330, y: 190 }, { x: 388, y: 190 }],
  [{ x: 256, y: 256 }, { x: 256, y: 336 }, { x: 318, y: 336 }, { x: 318, y: 394 }],
  [{ x: 256, y: 256 }, { x: 178, y: 256 }, { x: 178, y: 316 }, { x: 116, y: 316 }],
  [{ x: 198, y: 170 }, { x: 142, y: 170 }, { x: 142, y: 128 }],
  [{ x: 330, y: 190 }, { x: 370, y: 190 }, { x: 370, y: 132 }],
  [{ x: 318, y: 336 }, { x: 372, y: 336 }, { x: 372, y: 382 }],
  [{ x: 178, y: 316 }, { x: 132, y: 316 }, { x: 132, y: 370 }],
  [{ x: 256, y: 170 }, { x: 256, y: 126 }, { x: 292, y: 126 }],
  [{ x: 256, y: 336 }, { x: 256, y: 382 }, { x: 220, y: 382 }],
];

const PACKET_ROUTES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function routePoint(points: Point[], progress: number): Point {
  const lengths = points.slice(1).map((point, index) => {
    const previous = points[index];
    return Math.hypot(point.x - previous.x, point.y - previous.y);
  });
  const total = lengths.reduce((sum, length) => sum + length, 0);
  let distance = ((progress % 1) + 1) % 1 * total;
  for (let i = 0; i < lengths.length; i++) {
    if (distance <= lengths[i]) {
      const start = points[i];
      const end = points[i + 1];
      const ratio = lengths[i] ? distance / lengths[i] : 0;
      return {
        x: start.x + (end.x - start.x) * ratio,
        y: start.y + (end.y - start.y) * ratio,
      };
    }
    distance -= lengths[i];
  }
  return points[points.length - 1];
}

export default function RadmanOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const size = 512;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const draw = (timestamp: number) => {
      const time = reducedMotion ? 0 : timestamp * 0.001;
      const ctx = context;
      ctx.clearRect(0, 0, size, size);

      // Fine circuit paths: the existing CSS orb remains the only circular shell.
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ROUTES.forEach((points, index) => {
        ctx.beginPath();
        points.forEach((point, pointIndex) => {
          if (pointIndex === 0) ctx.moveTo(point.x, point.y);
          else ctx.lineTo(point.x, point.y);
        });
        ctx.strokeStyle = index % 2 === 0 ? "rgba(77,226,229,.23)" : "rgba(90,166,210,.16)";
        ctx.lineWidth = index < 4 ? 1.35 : 1;
        ctx.stroke();

        const end = points[points.length - 1];
        ctx.beginPath();
        ctx.arc(end.x, end.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(123,246,242,.62)";
        ctx.shadowColor = "rgba(54,225,225,.7)";
        ctx.shadowBlur = 9;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Central processor: a compact square chip, not a second sphere.
      const pulse = .5 + .5 * Math.sin(time * 1.5);
      ctx.strokeStyle = "rgba(133,247,241,.42)";
      ctx.lineWidth = 1;
      ctx.strokeRect(224, 224, 64, 64);
      ctx.strokeStyle = "rgba(133,247,241,.2)";
      ctx.strokeRect(232, 232, 48, 48);
      ctx.fillStyle = `rgba(46,190,194,${.07 + pulse * .08})`;
      ctx.fillRect(236, 236, 40, 40);

      for (let i = 0; i < 8; i++) {
        const offset = 232 + i * 7;
        ctx.beginPath();
        ctx.moveTo(offset, 216);
        ctx.lineTo(offset, 224);
        ctx.moveTo(offset, 288);
        ctx.lineTo(offset, 296);
        ctx.moveTo(216, offset);
        ctx.lineTo(224, offset);
        ctx.moveTo(288, offset);
        ctx.lineTo(296, offset);
        ctx.strokeStyle = "rgba(123,246,242,.38)";
        ctx.stroke();
      }

      // Moving packets travel along the circuit paths to show information flow.
      PACKET_ROUTES.forEach((routeIndex, index) => {
        const progress = reducedMotion ? .42 : (time * (.055 + (index % 3) * .012) + index * .137) % 1;
        const point = routePoint(ROUTES[routeIndex], progress);
        const glow = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, 11);
        glow.addColorStop(0, "rgba(192,255,249,.95)");
        glow.addColorStop(.24, "rgba(54,225,225,.52)");
        glow.addColorStop(1, "rgba(54,225,225,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(point.x - 11, point.y - 11, 22, 22);
        ctx.beginPath();
        ctx.arc(point.x, point.y, 2.1, 0, Math.PI * 2);
        ctx.fillStyle = "#c5fffb";
        ctx.fill();
      });

      // Small interface markers add depth without adding decorative stars.
      const markers = [
        [142, 128], [292, 126], [370, 132], [388, 190],
        [116, 316], [132, 370], [220, 382], [318, 394], [372, 382],
      ];
      markers.forEach(([x, y], index) => {
        const alpha = .34 + .22 * Math.sin(time * 1.2 + index);
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(190,255,250,${alpha})`;
        ctx.fill();
      });

      ctx.restore();

      if (!reducedMotion) frame = window.requestAnimationFrame(draw);
    };

    frame = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className={styles.stage}
      style={{ position: "relative", display: "grid", width: "100%", minHeight: 430, placeItems: "center", isolation: "isolate" }}
      role="img"
      aria-label="مدار دیجیتال رادمان با مدارهای الکترونیکی و جریان داده"
    >
      <div
        className={styles.orb}
        style={{
          position: "relative",
          display: "flex",
          aspectRatio: "1 / 1",
          alignItems: "center",
          justifyContent: "center",
          flex: "0 0 auto",
          width: "min(305px, 68vw)",
          borderRadius: "50%",
          background: "radial-gradient(52.27% 100% at 60.66% 0%, #123e4d 0%, #0f2127 100%)",
          boxShadow: "0 30px 90px rgba(0,0,0,.24), inset 0 1px 0 rgba(255,255,255,.12), 0 0 70px rgba(54,225,225,.075)",
        }}
      >
        <div
          className={styles.inner}
          style={{
            position: "absolute",
            inset: "5%",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,.11)",
            borderRadius: "50%",
            background: "radial-gradient(100% 100% at 100% 0%, rgba(255,255,255,.18) 0%, rgba(255,255,255,0) 100%)",
            boxShadow: "inset 0 0 34px rgba(255,255,255,.035), 0 0 28px rgba(54,225,225,.055)",
          }}
        >
          <canvas
            ref={canvasRef}
            className={styles.canvas}
            style={{ position: "absolute", inset: 0, display: "block", width: "100%", height: "100%" }}
            aria-hidden="true"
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
