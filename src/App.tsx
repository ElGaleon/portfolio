import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { HeatmapLogo } from "./components/HeatmapLogo";
import { LoadingScreen } from "./components/LoadingScreen";
import { ContactSection } from "./components/ContactSection";
import { Home } from "./pages/Home";
import { Projects } from "./pages/Projects";
import { ProjectDetail } from "./pages/ProjectDetail";
import { Experience } from "./pages/Experience";
import { About } from "./pages/About";

function Shell() {
  const [loading, setLoading] = useState(true);
  const [landed, setLanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const finishLoading = useCallback(() => setLoading(false), []);
  const landLogo = useCallback(() => setLanded(true), []);
  useEffect(() => { if (!location.hash) window.scrollTo(0, 0); setMenuOpen(false); }, [location.pathname, location.hash]);
  return <>
    {loading && <LoadingScreen onComplete={finishLoading} onLand={landLogo} />}
    <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
    <header className={landed ? "site-nav" : "site-nav is-loading"}><div className="nav-pill"><Link className="logo" to="/" aria-label="Christian Galeone home"><HeatmapLogo height={46} /></Link><span className="nav-divider" /><nav className={menuOpen ? "nav-links nav-links-open" : "nav-links"}><NavLink to="/" end>Home</NavLink><NavLink to="/about">About</NavLink><NavLink to="/experience">Experience</NavLink><NavLink to="/projects">Projects</NavLink><a href="#contact">Contact</a></nav><button className="menu-button" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button></div></header>
    <main>
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: .3 }}>
          <Routes location={location}><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/experience" element={<Experience />} /><Route path="/projects" element={<Projects />} /><Route path="/projects/:slug" element={<ProjectDetail />} /></Routes>
        </motion.div>
      </AnimatePresence>
      <ContactSection />
    </main>
  </>;
}

export default function App() {
  return <BrowserRouter><Shell /></BrowserRouter>;
}
