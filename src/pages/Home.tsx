import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PrismGradient } from "../components/ui/prism-gradient";
import { SectionHeader } from "../components/SectionHeader";
import { Intro } from "../components/Intro";
import { Manifesto } from "../components/Manifesto";
import { WorkWith } from "../components/WorkWith";
import { PixelField } from "../components/PixelField";
import { ProjectList } from "../components/ProjectList";

const roles = ["full stack engineer", "product builder", "UI/UX focused mind", "AI enthusiast", "curious human"];

export function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => { const timer = window.setInterval(() => setRoleIndex((index) => (index + 1) % roles.length), 2200); return () => window.clearInterval(timer); }, []);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".name-reveal", { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 1.1, delay: .2, ease: "power3.out" });
      gsap.fromTo(".blur-in", { opacity: 0, y: 18, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: .9, delay: .35, stagger: .1, ease: "power3.out" });
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".hero-fade", { y: -90, opacity: 0, ease: "none", scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom 30%", scrub: true } });
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);
  return <>
    <section id="home" ref={heroRef} className="hero"><PrismGradient speed={1} style={{ zIndex: -2, opacity: 0.85 }} /><div className="video-scrim" /><div className="hero-fade"><div className="hero-content"><p className="hero-tag blur-in">@elgaleon</p><h1 className="name-reveal">Christian<br /><em>Galeone</em></h1><p className="hero-role blur-in"><AnimatePresence mode="wait"><motion.span key={roles[roleIndex]} style={{ display: "inline-block" }} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .25 }}>{/^(AI|[aeio])/.test(roles[roleIndex]) ? "An" : "A"} <em>{roles[roleIndex]}</em></motion.span></AnimatePresence> based in Bologna.</p><p className="hero-description blur-in">I like solving the problems closest to me by building full stack projects, from the interface to the system behind it.</p><div className="hero-actions blur-in"><Link className="button button-solid" to="/projects">See works <ArrowRight size={16} /></Link><Link className="button button-outline" to="/about">About me <ArrowUpRight size={16} /></Link></div></div></div><a className="scroll-indicator" href="#intro"><span>Scroll</span><span className="scroll-line" /></a></section>
    <Intro />
    <PixelField>
    <Manifesto />
    <WorkWith />
    <section id="featured" className="section container"><SectionHeader eyebrow="Selected projects" title={<>Featured <em>projects</em></>} text="A selection of projects I've worked on, from concept to launch." action="View all projects" to="/projects" /><ProjectList /></section>
    <section className="section about-teaser container"><motion.div className="reveal" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: .8 }}><p>Away from the keyboard I design jersey kits, shoot photographs, follow sport and chase good music.</p><Link className="text-link" to="/about">The rest of the story <ArrowUpRight size={15} /></Link></motion.div></section>
    </PixelField>
  </>;
}
