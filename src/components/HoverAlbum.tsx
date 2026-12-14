import { useEffect, useRef, useState } from "react";

// Random photo slideshow that follows the cursor while the parent is hovered.
export function HoverAlbum({ images, active, x, y }: { images: string[]; active: boolean; x: number; y: number }) {
  const [index, setIndex] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!active) return;
    const random = (not?: number) => { let n: number; do n = Math.floor(Math.random() * images.length); while (n === not && images.length > 1); return n; };
    setIndex(random());
    timer.current = window.setInterval(() => setIndex((i) => random(i)), 700);
    return () => { window.clearInterval(timer.current); setIndex(0); };
  }, [active, images.length]);
  return (
    <div className={`hover-album${active ? " is-active" : ""}`} style={{ transform: `translate(${x}px, ${y}px)` }} aria-hidden="true">
      {images.map((src, i) => <img key={src} src={src} alt="" className={i === index ? "is-current" : ""} />)}
    </div>
  );
}
