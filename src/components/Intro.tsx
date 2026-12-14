import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const text = "I'm Christian, a full stack software engineer in Bologna. Through Akkodis I build a computer vision platform for a logistics client: Vue.js interfaces and NestJS services, from video streaming to the network layer. Before that, telemedicine platforms at Xenia Reply.";
const facts = [
  { label: "Now", value: "Full Stack Engineer, Akkodis" },
  { label: "Studied", value: "MSc Computer Engineering, 110/110" },
  { label: "Focus", value: "Accessible frontend, Java and Spring backend, Kubernetes" },
];

// Words light up one by one as you scroll through the sticky section; the facts follow.
export function Intro() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: .6 } });
      tl.fromTo(".intro-word", { opacity: .14 }, { opacity: 1, stagger: .1, ease: "none", duration: 1 })
        .fromTo(".intro-fact", { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: .15, duration: .4 }, ">-0.2");
    }, root);
    return () => mm.revert();
  }, []);
  return (
    <section id="intro" ref={root} className="intro">
      <div className="intro-sticky container">
        <p className="intro-text">{text.split(" ").map((word, i) => <span className="intro-word" key={i}>{word} </span>)}</p>
        <div className="intro-facts">{facts.map((fact) => <div className="intro-fact" key={fact.label}><span>{fact.label}</span><strong>{fact.value}</strong></div>)}</div>
      </div>
    </section>
  );
}
