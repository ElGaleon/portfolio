import { RecentTracks } from "../components/RecentTracks";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { SectionHeader } from "../components/SectionHeader";
import { HoverAlbum } from "../components/HoverAlbum";

const albums: Record<string, string[]> = {
  Sport: ["/sport-1.jpg", "/sport-2.jpg", "/sport-3.jpg", "/sport-4.jpg"],
  "Jersey design": [...Array.from({ length: 9 }, (_, i) => `/jersey-${i + 1}.webp`), "/jersey-10.png"],
};

const chapters = [
  { title: "Sport", text: "Since September 2018 I have played ultimate frisbee in Bologna, first with the Alligators and then with One Tribe. I train competitively, three times a week on the field and twice in the gym. In 2024 I was Italian vice-champion in the open men's division, and in 2023 European vice-champion in the mixed division, playing with the Italian national team." },
  { title: "Jersey design", text: "A blank shirt, a colour palette and a crest. Few things say as much about a club as what it wears, and I like designing it from scratch." },
  { title: "Music", text: "I love black music. I started from hip hop, and today I move mostly between R&B, soul, funk and jazz. Since 2024 I have been collecting vinyl, and I recently started studying the alto sax." },
];

// Placeholder copy built from your CV data: edit it to match where you are today.
export function About() {
  const [hover, setHover] = useState<{ title: string; x: number; y: number } | null>(null);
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
    <section className="section container"><SectionHeader eyebrow="Beyond" title={<>Code is the job. <em>The rest is me.</em></>} text="Outside work I design kits, play and follow sport, and listen to more music than is reasonable." /><div className="chapters">{chapters.map((chapter) => <article className="chapter" key={chapter.title} {...(albums[chapter.title] && { onMouseMove: (e) => setHover({ title: chapter.title, x: e.clientX, y: e.clientY }), onMouseLeave: () => setHover(null) })}><h3>{chapter.title}</h3>{chapter.title === "Music" ? <div><p>{chapter.text}</p><RecentTracks /></div> : <p>{chapter.text}</p>}</article>)}</div>{Object.entries(albums).map(([title, images]) => <HoverAlbum key={title} images={images} active={hover?.title === title} x={hover?.x ?? 0} y={hover?.y ?? 0} />)}</section>
    </>
  );
}
