"use client";

import { useEffect, useRef } from "react";

/**
 * Animated dot-matrix background: a grid of tiny dots whose brightness follows
 * slowly drifting smoke (2-octave value noise). Brand greens on dark.
 * ~30 fps, pauses off-screen, renders one still frame under prefers-reduced-motion.
 */
export function DotField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // value-noise lattice
    const N = 256;
    const perm = new Uint8Array(N * 2);
    const vals = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      perm[i] = i;
      vals[i] = Math.random();
    }
    for (let i = N - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [perm[i], perm[j]] = [perm[j], perm[i]];
    }
    for (let i = 0; i < N; i++) perm[N + i] = perm[i];
    const lat = (x: number, y: number) => vals[perm[(perm[x & 255] + y) & 255]];
    const sm = (t: number) => t * t * (3 - 2 * t);
    const noise = (x: number, y: number) => {
      const xi = Math.floor(x);
      const yi = Math.floor(y);
      const xf = sm(x - xi);
      const yf = sm(y - yi);
      const a = lat(xi, yi);
      const b = lat(xi + 1, yi);
      const c = lat(xi, yi + 1);
      const d = lat(xi + 1, yi + 1);
      return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
    };

    let w = 0;
    let h = 0;
    let dpr = 1;
    const GAP = 9;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    };
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now() / 1000);
    });
    ro.observe(cv);

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / GAP);
      const rows = Math.ceil(h / GAP);
      const s = 0.022; // noise scale per grid cell
      const tx = t * 0.05;
      const ty = t * 0.032;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const n =
            noise(i * s * 3 + tx, j * s * 3 + ty) * 0.65 + noise(i * s * 7 - ty * 1.7, j * s * 7 + tx * 1.3) * 0.35;
          const v = (n - 0.48) / 0.3; // threshold into "smoke"
          if (v <= 0) continue;
          const a = Math.min(1, v) * 0.75;
          // mix lime ↔ mint across the field
          const m = noise(i * 0.01 + 50, j * 0.01 + t * 0.02);
          const r = Math.round(110 * (1 - m));
          const g = Math.round(232 * (1 - m) + 205 * m);
          const b = Math.round(39 * (1 - m) + 146 * m);
          ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
          ctx.fillRect(i * GAP, j * GAP, 2, 2);
        }
      }
    };

    let raf = 0;
    let last = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < 33) return;
      last = now;
      draw(now / 1000);
    };
    if (reduce) draw(10);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
