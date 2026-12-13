"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; r: number };

export default function ParticleNetwork() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    let width = 0, height = 0, raf = 0, last = 0;
    let particles: Particle[] = [];
    let ink = "190,198,207";
    let link = "255,255,255";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const themeRoot = document.documentElement;

    // Keep the particle network bright and neutral on dark surfaces.
    const readTheme = () => {
      const academyTheme = themeRoot.dataset.academyTheme;
      const academyRoot = document.querySelector<HTMLElement>(".radman-journal.academy-root");
      const activeTheme = academyTheme || academyRoot?.dataset.academyTheme || themeRoot.dataset.theme;
      const light = activeTheme === "light";
      ink = light ? "112,121,128" : "255,255,255";
      link = light ? "18,23,30" : "255,255,255";
      canvas.style.opacity = light ? ".76" : "1";
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(42, Math.min(112, Math.round(width * height / 14500)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - .5) * 34,
        vy: (Math.random() - .5) * 34,
        r: Math.random() * 1.1 + 1.1
      }));
      draw(0, false);
    };

    const draw = (dt: number, move: boolean) => {
      ctx.clearRect(0, 0, width, height);
      if (move) {
        const step = Math.min(dt, 32) / 1000;
        for (const p of particles) {
          p.x += p.vx * step;
          p.y += p.vy * step;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
          p.x = Math.max(0, Math.min(width, p.x));
          p.y = Math.max(0, Math.min(height, p.y));
        }
      }

      const maxDist = 158;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < maxDist * maxDist) {
            const alpha = (1 - Math.sqrt(d2) / maxDist) * .3;
            ctx.strokeStyle = `rgba(${link},${alpha})`;
            ctx.lineWidth = .55;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${ink},.82)`;
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      if (document.hidden) { raf = 0; return; }
      const dt = last ? time - last : 16;
      last = time;
      draw(dt, true);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduceMotion.matches || document.hidden || raf) return;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };

    readTheme();
    const observer = new MutationObserver(readTheme);
    observer.observe(themeRoot, { attributes: true, attributeFilter: ["data-theme", "data-academy-theme"] });
    const academyRoot = document.querySelector<HTMLElement>(".radman-journal.academy-root");
    if (academyRoot) observer.observe(academyRoot, { attributes: true, attributeFilter: ["data-academy-theme"] });
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const onVisibility = () => document.hidden ? stop() : start();
    const onMotion = () => { stop(); draw(0, false); start(); };
    document.addEventListener("visibilitychange", onVisibility);
    reduceMotion.addEventListener("change", onMotion);
    resize();
    start();

    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      reduceMotion.removeEventListener("change", onMotion);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="radman-particle-network pointer-events-none absolute inset-x-0 top-0 z-0 h-[min(100svh,980px)] w-full" />;
}
