import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X } from "lucide-react";
import { explorations } from "../content";

gsap.registerPlugin(ScrollTrigger);

export function Explorations() {
  const root = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<string | null>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".parallax-item").forEach((item, index) => gsap.to(item, { y: index % 2 ? -120 : 100, rotate: index % 2 ? 4 : -4, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 } }));
    }, root);
    return () => ctx.revert();
  }, []);
  return <>
    <section ref={root} className="explorations"><div className="exploration-center"><div className="eyebrow"><span />Explorations</div><h2>Visual <em>playground</em></h2><p>A few visual experiments, references, and happy accidents collected along the way.</p></div><div className="exploration-grid">{explorations.map((image, index) => <button type="button" className={`parallax-item exploration-card exploration-${index + 1}`} key={image} aria-label={`Visual exploration ${index + 1}`} onClick={() => setSelected(image)}><img src={image} alt="" /></button>)}</div></section>
    {selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Visual exploration preview" onClick={() => setSelected(null)}><button type="button" aria-label="Close preview" onClick={() => setSelected(null)}><X size={22} /></button><img src={selected} alt="Selected visual exploration" onClick={(event) => event.stopPropagation()} /></div>}
  </>;
}
