import { useEffect, useRef } from "react";

const CW = 5, CH = 8, RAMP = ".:-=+*#%@";

// The logo spiral in ASCII that fills from the bottom up as `progress` goes from 0 to 1.
export function AsciiLoader({ progress, done }: { progress: number; done: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const cells = useRef<{ x: number; y: number; key: number; ch: number }[]>([]);
  const state = useRef({ progress: 0, w: 0, h: 0, dpr: 1, tint: 0 });
  state.current.progress = progress;

  const draw = () => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!, { progress: p, w, h, dpr, tint } = state.current;
    const mix = (a: number, b: number) => Math.round(a + (b - a) * tint);
    const rgb = `${mix(242, 251)},${mix(242, 146)},${mix(240, 60)}`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.font = `${CH - 1}px "JetBrains Mono", monospace`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (const c of cells.current) {
      const age = p * 1.25 - c.key; // < 0: not reached yet
      if (age < 0) continue;
      const fresh = Math.max(0, 1 - age * 6); // a bright head where the fill is passing
      ctx.fillStyle = `rgba(${rgb},${.55 + .45 * Math.max(fresh, tint)})`;
      ctx.fillText(RAMP[Math.min(RAMP.length - 1, Math.floor(c.ch * (.55 + .45 * (1 - fresh)) * RAMP.length))], c.x, c.y);
    }
  };

  useEffect(() => {
    const canvas = ref.current!, img = new Image();
    img.onload = () => {
      const dpr = Math.min(devicePixelRatio, 2), w = canvas.clientWidth, h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      state.current = { ...state.current, w, h, dpr };
      const cols = Math.floor(w / CW), rows = Math.floor(h / CH), ox = (w - cols * CW) / 2, oy = (h - rows * CH) / 2;
      const off = document.createElement("canvas"); off.width = cols; off.height = rows;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      o.drawImage(img, 0, 0, cols, rows);
      const d = o.getImageData(0, 0, cols, rows).data;
      cells.current = [];
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        if (d[(j * cols + i) * 4 + 3] > 77) cells.current.push({ x: ox + i * CW + CW / 2, y: oy + j * CH + CH / 2, key: (1 - j / rows) * .8 + Math.random() * .2, ch: Math.random() });
      }
      draw();
    };
    img.src = "/logo.svg";
  }, []);

  useEffect(draw, [progress]);
  // when loading ends the characters turn orange
  useEffect(() => {
    if (!done) return;
    const t0 = performance.now();
    let raf = 0;
    const run = (now: number) => { state.current.tint = Math.min(1, (now - t0) / 500); draw(); if (state.current.tint < 1) raf = requestAnimationFrame(run); };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [done]);
  return <canvas ref={ref} style={{ width: "100%", height: "100%", display: "block" }} aria-hidden="true" />;
}
