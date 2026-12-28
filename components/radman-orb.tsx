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

      // Premium circuit artwork: layered traces, precision terminals and a luminous processor core.
      ctx.save();
      // Keep the circuit artwork footprint and placement established for the original orb.
      ctx.translate(size / 2, size / 2);
      ctx.scale(1.25, 1.25);
      ctx.translate(-size / 2, -size / 2);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // A restrained radial field gives the processor depth without creating another sphere.
      const coreAura = ctx.createRadialGradient(256, 256, 8, 256, 256, 154);
      coreAura.addColorStop(0, "rgba(45,205,207,.13)");
      coreAura.addColorStop(.48, "rgba(25,139,164,.055)");
      coreAura.addColorStop(1, "rgba(15,70,94,0)");
      ctx.fillStyle = coreAura;
      ctx.fillRect(90, 90, 332, 332);

      // Fine guide arcs, deliberately incomplete to keep the composition technical and light.
      [76, 91].forEach((radius, index) => {
        ctx.beginPath();
        ctx.arc(256, 256, radius, -.22 * Math.PI, .28 * Math.PI);
        ctx.strokeStyle = index === 0 ? "rgba(110,239,235,.16)" : "rgba(104,184,220,.10)";
        ctx.lineWidth = 1;
        ctx.setLineDash(index === 0 ? [2, 7] : [1, 10]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(256, 256, radius, .78 * Math.PI, 1.28 * Math.PI);
        ctx.stroke();
      });

      // Each route receives a soft underglow and a crisp two-tone signal trace.
      ROUTES.forEach((points, index) => {
        const path = () => {
          ctx.beginPath();
          points.forEach((point, pointIndex) => {
            if (pointIndex === 0) ctx.moveTo(point.x, point.y);
            else ctx.lineTo(point.x, point.y);
          });
        };
        path();
        ctx.strokeStyle = "rgba(41,204,211,.10)";
        ctx.lineWidth = index < 4 ? 5 : 3.5;
        ctx.shadowColor = "rgba(44,214,220,.34)";
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.shadowBlur = 0;

        path();
        const first = points[0];
        const last = points[points.length - 1];
        const trace = ctx.createLinearGradient(first.x, first.y, last.x, last.y);
        trace.addColorStop(0, "rgba(143,255,247,.58)");
        trace.addColorStop(.52, index % 2 === 0 ? "rgba(72,218,222,.38)" : "rgba(112,190,232,.34)");
        trace.addColorStop(1, "rgba(111,208,225,.16)");
        ctx.strokeStyle = trace;
        ctx.lineWidth = index < 4 ? 1.35 : 1;
        ctx.stroke();

        // Short precision ticks near selected junctions add a designed, engineered feel.
        if (index < 4) {
          const junction = points[1];
          ctx.beginPath();
          ctx.arc(junction.x, junction.y, 4.2, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(135,246,242,.24)";
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(junction.x, junction.y, 1.25, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(188,255,250,.72)";
          ctx.fill();
        }

        // Layered endpoint contacts: outer socket, illuminated ring and center pin.
        const terminal = last;
        ctx.beginPath();
        ctx.arc(terminal.x, terminal.y, 5.2, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(112,232,235,.23)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(terminal.x, terminal.y, 2.65, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(87,225,225,.24)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(terminal.x, terminal.y, 1.15, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(202,255,250,.9)";
        ctx.shadowColor = "rgba(54,225,225,.8)";
        ctx.shadowBlur = 7;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Central processor: beveled octagonal package with fine pins and a precise inner core.
      const pulse = .5 + .5 * Math.sin(time * 1.45);
      const octagon = (radius: number) => {
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const angle = Math.PI / 8 + (Math.PI * 2 * i) / 8;
          const x = 256 + Math.cos(angle) * radius;
          const y = 256 + Math.sin(angle) * radius;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
      };

      octagon(49);
      ctx.fillStyle = "rgba(5,31,43,.54)";
      ctx.fill();
      ctx.strokeStyle = "rgba(126,247,241,.48)";
      ctx.lineWidth = 1.25;
      ctx.shadowColor = "rgba(45,215,220,.24)";
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.shadowBlur = 0;

      octagon(41);
      ctx.strokeStyle = "rgba(112,210,226,.23)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Eight pairs of short contacts around the processor package.
      for (let side = 0; side < 8; side++) {
        const angle = Math.PI / 8 + (Math.PI * 2 * side) / 8;
        const ux = Math.cos(angle);
        const uy = Math.sin(angle);
        for (let pin = -1; pin <= 1; pin++) {
          const offset = pin * 7;
          const tangentX = -uy * offset;
          const tangentY = ux * offset;
          const x1 = 256 + ux * 49 + tangentX;
          const y1 = 256 + uy * 49 + tangentY;
          const x2 = 256 + ux * 57 + tangentX;
          const y2 = 256 + uy * 57 + tangentY;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = "rgba(119,239,235,.42)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Inner glass-like chip and its geometric signal mark.
      const chip = ctx.createRadialGradient(239, 235, 2, 256, 256, 37);
      chip.addColorStop(0, "rgba(73,208,207,.28)");
      chip.addColorStop(.62, "rgba(17,91,108,.24)");
      chip.addColorStop(1, "rgba(5,32,45,.64)");
      ctx.beginPath();
      ctx.roundRect(231, 231, 50, 50, 9);
      ctx.fillStyle = chip;
      ctx.fill();
      ctx.strokeStyle = "rgba(170,255,248,.42)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.save();
      ctx.translate(256, 256);
      ctx.rotate(Math.PI / 4);
      ctx.beginPath();
      ctx.roundRect(-13, -13, 26, 26, 4);
      ctx.strokeStyle = "rgba(164,255,248,.76)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(-6, -6, 12, 12, 2);
      ctx.fillStyle = `rgba(123,255,244,${.28 + pulse * .34})`;
      ctx.shadowColor = "rgba(80,244,232,.8)";
      ctx.shadowBlur = 12 + pulse * 8;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();

      // Four tiny status lights give the processor a subtle living heartbeat.
      [[239, 239], [273, 239], [239, 273], [273, 273]].forEach(([x, y], index) => {
        ctx.beginPath();
        ctx.arc(x, y, 1.15, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(175,255,248,${.35 + .4 * Math.sin(time * 1.6 + index * 1.3) ** 2})`;
        ctx.fill();
      });

      // Moving data packets carry a short luminous tail along the existing routes.
      PACKET_ROUTES.forEach((routeIndex, index) => {
        const progress = reducedMotion ? .42 : (time * (.055 + (index % 3) * .012) + index * .137) % 1;
        const point = routePoint(ROUTES[routeIndex], progress);
        const previous = routePoint(ROUTES[routeIndex], Math.max(0, progress - .045));
        ctx.beginPath();
        ctx.moveTo(previous.x, previous.y);
        ctx.lineTo(point.x, point.y);
        ctx.strokeStyle = "rgba(159,255,246,.54)";
        ctx.lineWidth = 1.6;
        ctx.shadowColor = "rgba(54,225,225,.85)";
        ctx.shadowBlur = 8;
        ctx.stroke();
        ctx.shadowBlur = 0;

        const glow = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, 12);
        glow.addColorStop(0, "rgba(218,255,250,.95)");
        glow.addColorStop(.22, "rgba(68,238,226,.66)");
        glow.addColorStop(1, "rgba(54,225,225,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(point.x - 12, point.y - 12, 24, 24);
        ctx.beginPath();
        ctx.arc(point.x, point.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "#d7fffb";
        ctx.fill();
      });

      // Micro telemetry marks remain restrained and secondary to the circuit itself.
      const markers = [
        [142, 128], [292, 126], [370, 132], [388, 190],
        [116, 316], [132, 370], [220, 382], [318, 394], [372, 382],
      ];
      markers.forEach(([x, y], index) => {
        const alpha = .3 + .2 * Math.sin(time * 1.1 + index * .8);
        ctx.beginPath();
        ctx.arc(x, y, 1.25, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180,255,249,${alpha})`;
        ctx.fill();
      });

      ctx.restore();

      if (!reducedMotion) frame = window.requestAnimationFrame(draw);
    };

    frame = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className={styles.stage} role="img" aria-label="مدار دیجیتال رادمان با مدارهای الکترونیکی و جریان داده">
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
      <div className={styles.domains} aria-label="حوزه‌های تخصصی رادمان">
        <div className={styles.domainRailLeft}>
          <a className={styles.domain} href="#services"><span className={styles.domainDot}/><span className={styles.domainLine}/><span>زیرساخت و شبکه</span></a>
          <a className={styles.domain} href="#services"><span className={styles.domainDot}/><span className={styles.domainLine}/><span>امنیت و نظارت تصویری</span></a>
          <a className={styles.domain} href="#services"><span className={styles.domainDot}/><span className={styles.domainLine}/><span>خدمات و پشتیبانی IT</span></a>
        </div>
        <div className={styles.domainRailRight}>
          <a className={styles.domain} href="#services"><span className={styles.domainDot}/><span className={styles.domainLine}/><span>توسعه نرم‌افزار و وب</span></a>
          <a className={styles.domain} href="#services"><span className={styles.domainDot}/><span className={styles.domainLine}/><span>هوش مصنوعی و داده</span></a>
          <a className={styles.domain} href="#services"><span className={styles.domainDot}/><span className={styles.domainLine}/><span>مشاوره سازمانی</span></a>
          <a className={styles.domain} href="#services"><span className={styles.domainDot}/><span className={styles.domainLine}/><span>آموزش و آکادمی</span></a>
        </div>
      </div>
    </div>
  );
}
