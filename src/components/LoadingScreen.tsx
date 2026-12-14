import { useEffect, useRef, useState } from "react";
import { AsciiLoader } from "./AsciiLoader";

export function LoadingScreen({ onComplete, onLand }: { onComplete: () => void; onLand: () => void }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const screen = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const started = performance.now();
    let frame = 0;
    // The big logo flies to the header logo while the rest of the screen fades out.
    const exit = () => {
      const el = logo.current, bg = screen.current, target = document.querySelector(".site-nav .heatmap-logo");
      if (!el || !bg || !target || matchMedia("(prefers-reduced-motion: reduce)").matches) { onLand(); return onComplete(); }
      const a = el.getBoundingClientRect(), b = target.getBoundingClientRect();
      const move = el.animate([{ transform: "none" }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${b.height / a.height})` }], { duration: 900, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" });
      bg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, delay: 300, easing: "ease", fill: "forwards" });
      // on arrival the header logo fades in while the flying one fades out, so there is no hard swap
      move.onfinish = () => {
        onLand();
        el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, easing: "ease", fill: "forwards" }).onfinish = onComplete;
      };
    };
    const tick = (now: number) => {
      const next = Math.min(100, Math.floor(((now - started) / 1800) * 100));
      setCount(next);
      if (next < 100) frame = requestAnimationFrame(tick);
      else { setDone(true); window.setTimeout(exit, 1300); } // the ASCII spiral becomes the real logo, then flies up
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete, onLand]);
  return <><div className="loading-screen" ref={screen}><div className="loading-top"><span>ELGALEON@2026</span></div><div className="loading-count">{String(count).padStart(3, "0")}</div><div className="loading-progress"><span style={{ transform: `scaleX(${count / 100})` }} /></div></div><div className="loading-logo" ref={logo}><div className={done ? "loading-ascii is-done" : "loading-ascii"}><AsciiLoader progress={count / 100} done={done} /></div><div className={done ? "loading-real is-done" : "loading-real"}></div></div></>;
}
