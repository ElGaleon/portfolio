import { useEffect, useRef, type ReactNode } from "react";

const GAP = 8;          // cell size in px
const SIZE = 6;         // drawn pixel size
const BRUSH = 3;        // cursor radius in cells
const SPEED = .02;      // heat lost per frame: lower means longer trails
const COLORS = ["#2a2a28", "#55554f", "#8b8b88", "#d4d4d0"]; // coolest to hottest

const RAMP = COLORS.map((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)));
const colorAt = (h: number) => {
  const p = h * (RAMP.length - 1), i = Math.min(Math.floor(p), RAMP.length - 2), f = p - i;
  return RAMP[i].map((v, k) => Math.round(v + (RAMP[i + 1][k] - v) * f));
};

// Pixel grid: cells light up under the cursor and fade out through a teal ramp.
function PixelGrid() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d")!;
    const interactive = matchMedia("(hover: hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(devicePixelRatio, 2);
    let w = 0, h = 0, cols = 0, rows = 0, raf = 0, heat = new Float32Array(0);

    const step = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const k = j * cols + i, v = heat[k];
        if (v <= 0) continue;
        alive = true;
        const [r, g, b] = colorAt(v);
        ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(1, v * 1.4) * .45})`;
        ctx.fillRect(i * GAP + (GAP - SIZE) / 2, j * GAP + (GAP - SIZE) / 2, SIZE, SIZE);
        heat[k] = Math.max(0, v - SPEED);
      }
      raf = alive ? requestAnimationFrame(step) : 0;
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const ci = Math.floor((e.clientX - r.left) / GAP), cj = Math.floor((e.clientY - r.top) / GAP);
      for (let j = cj - BRUSH; j <= cj + BRUSH; j++) for (let i = ci - BRUSH; i <= ci + BRUSH; i++) {
        if (i < 0 || j < 0 || i >= cols || j >= rows) continue;
        const d = Math.hypot(i - ci, j - cj);
        if (d <= BRUSH && Math.random() < 1 - d / (BRUSH + 1)) heat[j * cols + i] = 1;
      }
      if (!raf) raf = requestAnimationFrame(step);
    };
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      cols = Math.ceil(w / GAP); rows = Math.ceil(h / GAP);
      heat = new Float32Array(cols * rows);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (interactive) window.addEventListener("pointermove", onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener("pointermove", onMove); };
  }, []);
  return <canvas ref={ref} className="pixel-grid" aria-hidden="true" />;
}

export function PixelField({ children }: { children: ReactNode }) {
  return <div className="pixel-field"><PixelGrid />{children}</div>;
}
