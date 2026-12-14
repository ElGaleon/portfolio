import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { AsciiLogo } from "./AsciiLogo";

export function ContactSection() {
  return <section id="contact" className="contact"><div className="marquee" aria-hidden="true"><div>BUILDING THE FUTURE <span>•</span> BUILDING THE FUTURE <span>•</span> BUILDING THE FUTURE <span>•</span></div></div><div className="contact-content container"><div className="eyebrow"><span />Have a good one?</div><h2>Let's make something<br /><em>worth remembering.</em></h2><a className="email-link" href="mailto:galeonechristian7@gmail.com">galeonechristian7@gmail.com <ArrowUpRight size={24} /></a></div><footer className="footer container"><div className="footer-socials"><a href="https://github.com/ElGaleon" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a><a href="https://www.linkedin.com/in/christiangaleone/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a><a href="mailto:galeonechristian7@gmail.com"><Mail size={16} /> Email</a></div><div className="availability"><span />Available for projects</div><span className="footer-copy">© 2026 Christian Galeone</span></footer><AsciiLogo /></section>;
}
