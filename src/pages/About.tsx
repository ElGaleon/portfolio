import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Explorations } from "../components/Explorations";
import { SectionHeader } from "../components/SectionHeader";

const chapters = [
  { name: "Kits", title: "Jersey design", text: "A blank shirt, a colour palette and a crest. Few things say as much about a club as what it wears, and I like designing it from scratch." },
  { name: "Frames", title: "Photography", text: "I carry a camera to catch light, streets and the moments between the big ones." },
  { name: "Sound", title: "Music", text: "There is always something playing while I build. Good music sets the pace of the work." },
  { name: "Play", title: "Sport", text: "Sport taught me about teams, pressure and showing up. It is also where my side project Universe Point started." },
];

// Placeholder copy built from your CV data: edit it to match where you are today.
export function About() {
  return (
    <>
    <section className="section page-top container about-intro">
      <SectionHeader eyebrow="About" title={<>Where I am <em>right now</em></>} text="A short update on what I'm working on today." />
      <div className="about-copy">
        <p>I'm a full stack engineer based in Bologna. Since November 2026 I've been at Akkodis, working on a computer vision platform for a logistics client with NestJS and Vue.js. Before that, from December 2022, I built telemedicine platforms at Xenia Reply, working across Angular, React, Java 21, Spring Boot, Python and Flutter, with a focus on accessibility and end-to-end ownership.</p>
        <p>In March 2026 I finished my master's degree in Computer Engineering at the University of Bologna (110/110), with a thesis on Kubernetes Operators. These days I'm most interested in where frontend craft meets cloud-native systems.</p>
        <div className="about-links"><Link className="text-link" to="/experience">Experience <ArrowUpRight size={15} /></Link><Link className="text-link" to="/projects">Projects <ArrowUpRight size={15} /></Link></div>
      </div>
    </section>
    <section className="section container"><SectionHeader eyebrow="Beyond" title={<>Code is the job. <em>The rest is me.</em></>} text="Outside work I design kits, take photographs, play and follow sport, and listen to more music than is reasonable." /><div className="chapters">{chapters.map((chapter) => <article className="chapter" key={chapter.name}><h3>{chapter.name}</h3><div><h4>{chapter.title}</h4><p>{chapter.text}</p></div></article>)}</div></section>
    <Explorations />
    </>
  );
}
