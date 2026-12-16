"use client";

import { useEffect, useRef } from "react";

type P = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  c: string;
  s: number;
  d: number; // intro delay in frames
  ph: number; // shimmer phase
};

/**
 * The Quarkfly bird drawn from thousands of small particles ("quarks").
 * They drift in, assemble into the logo and scatter away from the cursor.
 */
export function ParticleBird({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let particles: P[] = [];
    let ambient: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    let w = 0;
    let h = 0;
    let frame = 0;
    let raf = 0;
    let visible = true;
    const mouse = { x: -9999, y: -9999 };
    const img = new Image();
    img.src = "/brand/bird.png";

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!img.complete || !img.naturalWidth) return;

      const scale = Math.min((h * 0.86) / img.naturalHeight, (w * 0.82) / img.naturalWidth);
      const bw = Math.round(img.naturalWidth * scale);
      const bh = Math.round(img.naturalHeight * scale);
      const off = document.createElement("canvas");
      off.width = bw;
      off.height = bh;
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.drawImage(img, 0, 0, bw, bh);
      const data = octx.getImageData(0, 0, bw, bh).data;

      const gap = w < 500 ? 4 : 5;
      const ox = (w - bw) / 2 + w * 0.02;
      const oy = (h - bh) / 2;
      const next: P[] = [];
      for (let y = 0; y < bh; y += gap) {
        for (let x = 0; x < bw; x += gap) {
          const i = (y * bw + x) * 4;
          if (data[i + 3] < 200) continue;
          // skip the dark anti-aliased rim left over from the original background
          if (data[i] + data[i + 1] + data[i + 2] < 260) continue;
          const tx = ox + x;
          const ty = oy + y;
          // particles drift in from the lower left, like a flock arriving
          const sx = -w * 0.2 + Math.random() * w * 0.7;
          const sy = h * (0.4 + Math.random() * 0.9);
          next.push({
            x: reduce ? tx : sx,
            y: reduce ? ty : sy,
            vx: 0,
            vy: 0,
            tx,
            ty,
            c: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`,
            s: gap * (0.42 + Math.random() * 0.22),
            d: Math.floor(((x + (bh - y)) / (bw + bh)) * 70 + Math.random() * 20),
            ph: Math.random() * Math.PI * 2,
          });
        }
      }
      particles = next;
      ambient = Array.from({ length: Math.round(w / 9) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 0.5,
      }));
      frame = 0;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // ambient quarks
      ctx.fillStyle = "rgba(33,91,241,0.22)";
      for (const a of ambient) {
        if (!reduce) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0) a.x = w;
          if (a.x > w) a.x = 0;
          if (a.y < 0) a.y = h;
          if (a.y > h) a.y = 0;
        }
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      const t = frame / 60;
      const R = Math.min(110, w * 0.16);
      for (const p of particles) {
        if (!reduce && frame > p.d) {
          // gentle shimmer so the bird feels alive
          const gx = p.tx + Math.sin(t * 1.3 + p.ph) * 0.9;
          const gy = p.ty + Math.cos(t * 1.1 + p.ph) * 0.9;
          p.vx += (gx - p.x) * 0.045;
          p.vy += (gy - p.y) * 0.045;
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < R * R) {
            const dist = Math.sqrt(dist2) || 1;
            const f = (1 - dist / R) * 5.5;
            p.vx += (dx / dist) * f;
            p.vy += (dy / dist) * f;
          }
          p.vx *= 0.82;
          p.vy *= 0.82;
          p.x += p.vx;
          p.y += p.vy;
        }
        const alpha = reduce || frame > p.d ? 1 : 0.15;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      frame++;
    };

    const loop = () => {
      if (visible) draw();
      raf = requestAnimationFrame(loop);
    };

    const onLoad = () => {
      build();
      if (reduce) draw();
      else loop();
    };
    if (img.complete) onLoad();
    else img.onload = onLoad;

    const ro = new ResizeObserver(() => {
      build();
      if (reduce) draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const leave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    window.addEventListener("pointermove", move, { passive: true });
    canvas.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-label="The Quarkfly bird made of small particles" role="img" />;
}
