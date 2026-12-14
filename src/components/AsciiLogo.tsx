import { useEffect, useRef } from "react";

const CW = 6, CH = 10, RADIUS = 110, RAMP = " .:-=+*#%@";

// The logo spiral in ASCII. It idles faintly and lights up teal around the pointer, staying lit while it fades.
export function AsciiLogo() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(devicePixelRatio, 2);
    const mouse = { x: -999, y: -999 };
    let cells: { x: number; y: number; phase: number; heat: number }[] = [], w = 0, h = 0, raf = 0, visible = true;
    const img = new Image();

    const build = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      const cols = Math.floor(w / CW), rows = Math.floor(h / CH);
      const ox = (w - cols * CW) / 2, oy = (h - rows * CH) / 2;
      const off = document.createElement("canvas"); off.width = cols; off.height = rows;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      o.drawImage(img, 0, 0, cols, rows);
      const d = o.getImageData(0, 0, cols, rows).data;
      cells = [];
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        if (d[(j * cols + i) * 4 + 3] > 77) cells.push({ x: ox + i * CW + CW / 2, y: oy + j * CH + CH / 2, phase: Math.random() * 6.28, heat: 0 });
      }
    };

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.font = `${CH - 2}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (const c of cells) {
        const near = Math.max(0, 1 - Math.hypot(c.x - mouse.x, c.y - mouse.y) / RADIUS);
        const wave = .5 + .5 * Math.sin(t / 1400 + c.phase + c.x / 90);
        c.heat = Math.max(c.heat * .992, near);
        const lvl = Math.min(1, .45 + .2 * wave + c.heat * .9);
        ctx.fillStyle = c.heat > .03 ? `rgba(45,212,191,${.2 + c.heat * .75})` : `rgba(242,242,240,${.2 + .15 * wave})`;
        ctx.fillText(RAMP[Math.max(1, Math.round(lvl * (RAMP.length - 1)))], c.x, c.y);
      }
    };
    const loop = (t: number) => { if (visible) draw(t); raf = requestAnimationFrame(loop); };
    img.onload = () => { build(); still ? draw(0) : (raf = requestAnimationFrame(loop)); };
    img.src = "/logo.svg";
    const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const leave = () => { mouse.x = mouse.y = -999; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    const ro = new ResizeObserver(() => img.complete && build());
    io.observe(canvas); ro.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true }); document.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); };
  }, []);
  return <div className="ascii-logo" aria-hidden="true"><canvas ref={ref} /></div>;
}
