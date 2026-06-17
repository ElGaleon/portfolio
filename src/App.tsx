import { type CSSProperties, type ReactNode, useEffect, useMemo, useRef } from "react";
import { animate, motion, useScroll, useTransform } from "motion/react";
import gsap from "gsap";
import {
  ArrowUpRight,
  Braces,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { AuroraScene } from "./components/AuroraScene";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";

const stack = {
  frontend: ["Angular", "TypeScript", "Tailwind CSS", "Bootstrap", "Flutter Web"],
  mobile: ["Flutter", "Dart", "SwiftUI", "Kotlin"],
  backend: ["Java Spring", "MongoDB", "PostgreSQL", "RabbitMQ", "NATS"],
  cloud: ["Docker", "Kubernetes", "Knative", "Linux", "Nginx"],
  observability: ["Jenkins", "Prometheus", "Grafana", "WASM"],
};

const experience = [
  {
    role: "Full Stack Developer",
    company: "Xenia Reply",
    period: "Dec 2022 - Present",
    text: "Telemedicine platforms on a microservices architecture, with a strong focus on client-side quality, accessibility, performance, and mobile workflows.",
    points: [
      "Developed and optimized a regional telemedicine web platform using Angular, Java Spring, and MongoDB.",
      "Led frontend refactoring initiatives for WCAG accessibility, usability, and component standardization.",
      "Built Flutter applications with native medical-device integrations and managed test deployments with Nginx API Gateway configuration.",
    ],
    tags: ["Angular", "TypeScript", "Java Spring", "PostgreSQL", "MongoDB", "Flutter"],
  },
  {
    role: "Mobile Developer Intern",
    company: "DeaSoftware",
    period: "Feb 2022 - Sep 2022",
    text: "Cross-platform mobile applications with Instant Developer Cloud, strengthening HTML, CSS, and JavaScript foundations.",
    points: [
      "Created an attendance-management app for an Ultimate Frisbee event, later expanded as a thesis project.",
    ],
    tags: ["Instant Developer Cloud", "HTML", "CSS", "JavaScript"],
  },
];

const projects = [
  {
    name: "Super Mario 64 3D",
    detail:
      "Three.js platformer experiment with a custom low-poly scene, animated coins, blocks, pipes, and arcade-style interactions rendered directly in the browser.",
    tags: ["Three.js", "WebGL", "3D"],
    snippet: "scene.add(platformerWorld({ blocks, coins, pipes }))",
    url: "https://supermario64.elgaleon.dev"
  },
  {
    name: "Knite",
    detail:
      "Replicated a Kubernetes Operator with event-driven and stateless approaches, reducing resource consumption by 75% in a multi-CRD scenario.",
    tags: ["Kubernetes", "etcd", "DevOps"],
    snippet: "operator.reconcile(crds).optimize({ resources: '-75%' })",
  },
  {
    name: "M3U Player",
    detail:
      "Flutter desktop app for live TV, movies, and series from .m3u files, enriched with TMDB API metadata.",
    tags: ["Flutter", "Dart", "API"],
    snippet: "await playlist.parse().then(tmdb.enrich)",
  },
  {
    name: "Totore",
    detail:
      "Telegram bot in Python for training attendance, integrated with Excel to generate attendance statistics.",
    tags: ["Bot", "Python", "Excel"],
    snippet: "bot.command('/stats', export_excel)",
  },
  {
    name: "Universe Point",
    detail:
      "Cross-platform app for collecting, managing, and visualizing Ultimate Frisbee player and team statistics.",
    tags: ["HTML", "CSS", "JavaScript"],
    snippet: "match.stats.reduce(teamDashboard)",
  },
];

const education = [
  {
    title: "Master's Degree in Computer Engineering",
    meta: "University of Bologna - 110/110 - Sep 2022 - Mar 2026",
    text: "Cloud & Big Data Architectures, Artificial Intelligence, Distributed Systems, Computer Vision, and a thesis on Kubernetes Operators.",
  },
  {
    title: "Bachelor's Degree in Computer Engineering",
    meta: "University of Bologna - 104/110 - Sep 2019 - Oct 2022",
    text: "Algorithms, software engineering, web development, and hybrid cloud application development.",
  },
  {
    title: "Google UX Design Certification",
    meta: "Dec 2024",
    text: "UX process, wireframing, prototyping, UI design, and accessibility.",
  },
];

const codeRain = [
  "const craft = ['frontend', 'mobile', 'cloud'];",
  "interface Product { accessible: true; fast: true }",
  "kubectl apply -f operator.yaml",
  "three.scene.add(new PlatformerWorld());",
  "flutter build macos --release",
  "await apiGateway.route('/telemedicine');",
  "git commit -m 'refactor accessible flows'",
];

function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const codeRainY = useTransform(scrollYProgress, [0, 1], [0, -620]);
  const heroCopyY = useTransform(scrollYProgress, [0, 0.42], [0, -86]);
  const heroConsoleY = useTransform(scrollYProgress, [0, 0.42], [0, -34]);
  const heroSceneY = useTransform(scrollYProgress, [0, 0.42], [0, 170]);
  const heroSceneScale = useTransform(scrollYProgress, [0, 0.42], [1, 1.08]);

  const highlightStats = useMemo(
    () => [
      { value: "75%", label: "resource reduction in Kubernetes operator research" },
      { value: "110/110", label: "MSc Computer Engineering final grade" },
      { value: "WCAG", label: "accessibility-centered frontend refactoring" },
    ],
    [],
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-reveal",
        { opacity: 0, y: 34, filter: "blur(14px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.05,
          stagger: 0.08,
          ease: "power3.out",
        },
      );
      gsap.to(".orbital-line", {
        rotate: 360,
        duration: 32,
        repeat: -1,
        ease: "none",
      });
    }, rootRef);

    animate(".magnetic-dot", { scale: [1, 1.18, 1] }, { duration: 2.8, repeat: Infinity });
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen overflow-x-hidden bg-[#050608] text-white">
      <motion.div
        style={{ y: backgroundY }}
        className="fixed inset-x-0 -top-20 h-[calc(100vh+320px)] bg-[radial-gradient(circle_at_18%_10%,rgba(125,255,246,0.18),transparent_24%),radial-gradient(circle_at_78%_5%,rgba(255,196,112,0.13),transparent_22%),linear-gradient(180deg,#050608_0%,#0b0c10_48%,#050608_100%)]"
      />
      <div className="fixed inset-0 noise-layer" />
      <motion.div style={{ y: codeRainY }} className="fixed inset-0 code-rain" aria-hidden="true">
        {codeRain.map((line, index) => (
          <span key={line} style={{ "--row": index } as CSSProperties}>
            {line}
          </span>
        ))}
      </motion.div>

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/25 backdrop-blur-2xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3 text-sm font-semibold tracking-[0.22em] text-zinc-100">
            <span className="magnetic-dot h-2.5 w-2.5 rounded-full bg-cyan-200 shadow-[0_0_24px_rgba(125,255,246,0.9)]" />
            CG
          </a>
          <div className="hidden items-center gap-2 md:flex">
            {["Experience", "Projects", "Stack", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="rounded-md px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/[0.07] hover:text-white">
                {item}
              </a>
            ))}
          </div>
          <Button asChild variant="glass" size="default">
            <a href="mailto:galeonechristian7@gmail.com">
              <Mail size={16} />
              Contact
            </a>
          </Button>
        </nav>
      </header>

      <main className="relative z-10">
        <section id="top" className="relative min-h-[94vh] px-5 pt-28 sm:px-8">
          <motion.div style={{ y: heroSceneY, scale: heroSceneScale }} className="parallax-scene-layer">
            <AuroraScene />
          </motion.div>
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <motion.div style={{ y: heroCopyY }} className="max-w-3xl parallax-foreground">
              <Badge variant="accent" className="gsap-reveal mb-6">
                <Sparkles size={13} className="mr-2" />
                <span className="code-token">~/portfolio</span> Full Stack Developer
              </Badge>
              <h1 className="gsap-reveal text-balance text-5xl font-semibold leading-[0.96] text-white sm:text-7xl lg:text-8xl">
                Christian Galeone
              </h1>
              <p className="gsap-reveal mt-7 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
                I design and build accessible, high-performance interfaces for complex products, from regional telemedicine platforms to cross-platform Flutter apps and cloud-native systems.
              </p>
              <div className="gsap-reveal mt-6 flex max-w-2xl items-center gap-3 rounded-lg border border-white/10 bg-black/35 px-4 py-3 text-sm text-cyan-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
                <Terminal size={16} />
                <span className="typing-line">npm run render:workstation -- --threejs --webgl</span>
              </div>
              <div className="gsap-reveal mt-8 flex flex-wrap gap-3">
                <Button asChild>
                  <a href="#projects">
                    View work
                    <ArrowUpRight size={17} />
                  </a>
                </Button>
                <Button asChild variant="glass">
                  <a href="https://github.com/ElGaleon" target="_blank" rel="noreferrer">
                    <Github size={17} />
                    GitHub
                  </a>
                </Button>
                <Button asChild variant="ghost">
                  <a href="https://www.linkedin.com/in/christiangaleone/" target="_blank" rel="noreferrer">
                    <Linkedin size={17} />
                    LinkedIn
                  </a>
                </Button>
              </div>
            </motion.div>

            <motion.div style={{ y: heroConsoleY }} className="parallax-console-layer">
            <Card className="gsap-reveal hero-console overflow-hidden">
              <CardContent className="p-0">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                  <span className="text-xs text-zinc-400">dev-profile.ts</span>
                  <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-xs text-emerald-100">
                    available
                  </span>
                </div>
                <div className="space-y-5 p-5 text-sm text-zinc-300">
                  <p><span className="text-cyan-200">export const focus</span> = ['frontend architecture', 'accessibility', 'mobile'];</p>
                  <p><span className="text-cyan-200">domain</span> = 'telemedicine + cloud-native platforms';</p>
                  <p><span className="text-cyan-200">languages</span> = ['Italian native', 'English B2', 'Spanish B1'];</p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {highlightStats.map((stat) => (
                      <div key={stat.value} className="rounded-lg border border-white/10 bg-black/20 p-4">
                        <div className="text-2xl font-semibold text-white">{stat.value}</div>
                        <div className="mt-2 text-xs leading-5 text-zinc-400">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
            </motion.div>
          </div>
        </section>

        <ParallaxSection id="experience">
          <SectionTitle icon={<BriefcaseBusiness />} eyebrow="Experience" title="Complex products, clean interfaces." />
          <div className="grid gap-5">
            {experience.map((item) => (
              <motion.article
                key={item.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.65 }}
                className="timeline-item"
              >
                <div>
                  <p className="text-sm text-cyan-100">{item.period}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{item.role} @ {item.company}</h3>
                  <p className="mt-4 max-w-3xl leading-7 text-zinc-300">{item.text}</p>
                </div>
                <ul className="mt-5 grid gap-3 text-sm leading-6 text-zinc-300">
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}
                </div>
              </motion.article>
            ))}
          </div>
        </ParallaxSection>

        <ParallaxSection id="projects" strength={54}>
          <SectionTitle icon={<Workflow />} eyebrow="Projects" title="Research-minded engineering with product polish." />
          <div className="project-grid">
            {projects.map((project, index) => (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotateX: 2, rotateY: index % 2 ? -2 : 2 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.58 }}
                className="project-card"
              >
                <div className="orbital-line" />
                <div className="project-code-tag">
                  <Braces size={15} />
                  <span>{project.snippet}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.detail}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => <Badge key={tag} variant={index === 0 ? "accent" : "default"}>{tag}</Badge>)}
                </div>
                {project.url && (
                  <a className="project-link" href={project.url} target="_blank" rel="noreferrer">
                    Apri progetto
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        </ParallaxSection>

        <ParallaxSection id="stack" strength={42}>
          <SectionTitle icon={<Code2 />} eyebrow="Technology stack" title="Frontend taste, full-stack range." />
          <div className="stack-grid">
            {Object.entries(stack).map(([group, tools]) => (
              <Card key={group}>
                <CardContent>
                  <h3 className="capitalize text-lg font-semibold">{group}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {tools.map((tool) => <Badge key={tool} variant={group === "frontend" ? "accent" : "default"}>{tool}</Badge>)}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ParallaxSection>

        <ParallaxSection strength={36}>
          <SectionTitle icon={<GraduationCap />} eyebrow="Education & certification" title="Computer engineering with UX discipline." />
          <div className="grid gap-4">
            {education.map((item) => (
              <div key={item.title} className="education-row">
                <div>
                  <h3>{item.title}</h3>
                  <p className="mt-1 text-sm text-cyan-100">{item.meta}</p>
                </div>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </ParallaxSection>

        <section id="contact" className="contact-band">
          <div>
            <Badge variant="warm" className="mb-5">
              <ShieldCheck size={13} className="mr-2" />
              Accessible by design
            </Badge>
            <h2>Let's build interfaces that feel precise, fast, and humane.</h2>
          </div>
          <div className="contact-actions">
            <Button asChild>
              <a href="mailto:galeonechristian7@gmail.com">
                <Mail size={17} />
                Email
              </a>
            </Button>
            <Button asChild variant="glass">
              <a href="tel:+393518232478">
                <Phone size={17} />
                Call
              </a>
            </Button>
            <Button asChild variant="glass">
              <a href="https://github.com/ElGaleon" target="_blank" rel="noreferrer">
                <Github size={17} />
                GitHub
              </a>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}

function SectionTitle({
  icon,
  eyebrow,
  title,
}: {
  icon: ReactNode;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-9 flex max-w-4xl items-end justify-between gap-6">
      <div>
        <div className="mb-4 flex items-center gap-2 text-sm uppercase tracking-[0.22em] text-cyan-100">
          <span className="grid h-9 w-9 place-items-center rounded-md border border-white/10 bg-white/[0.06] text-cyan-100">
            {icon}
          </span>
          {eyebrow}
        </div>
        <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">{title}</h2>
      </div>
      <Cloud className="hidden text-zinc-700 lg:block" size={38} />
    </div>
  );
}

function ParallaxSection({
  id,
  children,
  strength = 46,
}: {
  id?: string;
  children: ReactNode;
  strength?: number;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [strength, -strength]);
  const accentY = useTransform(scrollYProgress, [0, 1], [strength * -0.9, strength * 0.9]);

  return (
    <section ref={sectionRef} id={id} className="section-wrap parallax-section">
      <motion.div style={{ y: accentY }} className="section-parallax-ruler" aria-hidden="true" />
      <motion.div style={{ y: contentY }} className="parallax-section-content">
        {children}
      </motion.div>
    </section>
  );
}

export default App;
