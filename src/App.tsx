import { type CSSProperties, type MouseEvent, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useScroll, useTransform } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Braces,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Github,
  GraduationCap,
  Heart,
  Linkedin,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserRound,
  Workflow,
} from "lucide-react";
import { AuroraScene } from "./components/AuroraScene";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";

gsap.registerPlugin(ScrollTrigger);

type PageKey = "home" | "about" | "experience" | "projects" | "stack" | "education" | "contact";

const routes: Record<PageKey, string> = {
  home: "/",
  about: "/about",
  experience: "/experience",
  projects: "/projects",
  stack: "/stack",
  education: "/education",
  contact: "/contact",
};

const navItems: Array<{ label: string; page: PageKey }> = [
  { label: "About", page: "about" },
  { label: "Experience", page: "experience" },
  { label: "Projects", page: "projects" },
  { label: "Stack", page: "stack" },
  { label: "Contact", page: "contact" },
];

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
    url: "https://supermario64.elgaleon.dev",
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

const aboutPhotos = [
  {
    src: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=85",
    alt: "Developer workspace with code on a laptop",
    caption: "Interfaces, systems, and the quiet joy of making complicated things usable.",
    speed: 110,
    rotate: -5,
  },
  {
    src: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=85",
    alt: "Athlete running on a sports field",
    caption: "Team sport keeps my head honest: timing, trust, and fast decisions.",
    speed: -70,
    rotate: 6,
  },
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",
    alt: "Person looking over a mountain landscape",
    caption: "I like the kind of curiosity that sends you outside after a long build.",
    speed: 86,
    rotate: 3,
  },
];

const interests = [
  "3D interfaces and playful interaction design",
  "Ultimate Frisbee, movement, and team dynamics",
  "Cloud-native systems that stay understandable",
  "Useful AI, accessibility, and products with a calm surface",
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
  const [page, setPage] = useState<PageKey>(() => pageFromPath(window.location.pathname));
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const codeRainY = useTransform(scrollYProgress, [0, 1], [0, -620]);

  const highlightStats = useMemo(
    () => [
      { value: "75%", label: "resource reduction in Kubernetes operator research" },
      { value: "110/110", label: "MSc Computer Engineering final grade" },
      { value: "WCAG", label: "accessibility-centered frontend refactoring" },
    ],
    [],
  );

  const navigateTo = (nextPage: PageKey) => {
    const nextPath = routes[nextPage];
    if (nextPath !== window.location.pathname) {
      window.history.pushState({}, "", nextPath);
    }
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRouteClick = (event: MouseEvent<HTMLAnchorElement>, nextPage: PageKey) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    navigateTo(nextPage);
  };

  useEffect(() => {
    const handlePopState = () => setPage(pageFromPath(window.location.pathname));
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    document.title = page === "home" ? "Christian Galeone" : `${pageLabel(page)} - Christian Galeone`;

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

      gsap.fromTo(
        ".page-reveal",
        { opacity: 0, y: 46, filter: "blur(18px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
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

      gsap.fromTo(
        ".scroll-scanline",
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".page-shell",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.35,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".about-photo-card").forEach((card, index) => {
        gsap.fromTo(
          card,
          { yPercent: index % 2 === 0 ? 18 : -12, rotateZ: index % 2 === 0 ? -4 : 4 },
          {
            yPercent: index % 2 === 0 ? -14 : 14,
            rotateZ: 0,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      gsap.fromTo(
        ".about-copy-line",
        { backgroundSize: "0% 100%" },
        {
          backgroundSize: "100% 100%",
          stagger: 0.18,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-copy",
            start: "top 72%",
            end: "bottom 46%",
            scrub: 0.8,
          },
        },
      );
    }, rootRef);

    const controls = animate(".magnetic-dot", { scale: [1, 1.18, 1] }, { duration: 2.8, repeat: Infinity });
    ScrollTrigger.refresh();

    return () => {
      controls.stop();
      ctx.revert();
    };
  }, [page]);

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
          <a
            href={routes.home}
            onClick={(event) => handleRouteClick(event, "home")}
            className="flex items-center gap-3 text-sm font-semibold tracking-[0.22em] text-zinc-100"
          >
            <span className="magnetic-dot h-2.5 w-2.5 rounded-full bg-cyan-200 shadow-[0_0_24px_rgba(125,255,246,0.9)]" />
            CG
          </a>
          <div className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <a
                key={item.page}
                href={routes[item.page]}
                onClick={(event) => handleRouteClick(event, item.page)}
                className={`nav-link ${page === item.page ? "nav-link-active" : ""}`}
              >
                {item.label}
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
        {page === "home" && (
          <HomePage
            highlightStats={highlightStats}
            onNavigate={navigateTo}
          />
        )}
        {page === "about" && <AboutPage />}
        {page === "experience" && <ExperiencePage />}
        {page === "projects" && <ProjectsPage />}
        {page === "stack" && <StackPage />}
        {page === "education" && <EducationPage />}
        {page === "contact" && <ContactPage />}
      </main>
    </div>
  );
}

function HomePage({
  highlightStats,
  onNavigate,
}: {
  highlightStats: Array<{ value: string; label: string }>;
  onNavigate: (page: PageKey) => void;
}) {
  const { scrollYProgress } = useScroll();
  const heroCopyY = useTransform(scrollYProgress, [0, 0.42], [0, -86]);
  const heroConsoleY = useTransform(scrollYProgress, [0, 0.42], [0, -34]);
  const heroSceneY = useTransform(scrollYProgress, [0, 0.42], [0, 170]);
  const heroSceneScale = useTransform(scrollYProgress, [0, 0.42], [1, 1.08]);

  return (
    <section className="relative min-h-screen px-5 pt-28 sm:px-8">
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
            <Button onClick={() => onNavigate("projects")}>
              View work
              <ArrowUpRight size={17} />
            </Button>
            <Button onClick={() => onNavigate("about")} variant="glass">
              <UserRound size={17} />
              About
            </Button>
            <Button asChild variant="ghost">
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
  );
}

function AboutPage() {
  return (
    <PageShell>
      <div className="scroll-scanline" />
      <div className="about-layout">
        <div className="about-copy">
          <PageHero icon={<UserRound />} eyebrow="About" title="A builder with a product brain and a restless curiosity." />
          <div className="mt-8 grid gap-5 text-lg leading-8 text-zinc-300">
            <p className="about-copy-line">
              I am Christian, a full stack developer who likes interfaces that look sharp because the underlying system is sharp too.
            </p>
            <p className="about-copy-line">
              My sweet spot is where frontend craft, cloud architecture, and human behavior overlap: dashboards, medical workflows, mobile tools, and playful 3D experiments.
            </p>
            <p className="about-copy-line">
              Away from code, I am drawn to sport, photography-like observation, travel, and anything that teaches timing, rhythm, or better taste.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {interests.map((interest) => (
              <div key={interest} className="interest-pill page-reveal">
                <Heart size={15} />
                <span>{interest}</span>
              </div>
            ))}
          </div>
        </div>
        <FloatingPhotoField />
      </div>
    </PageShell>
  );
}

function FloatingPhotoField() {
  return (
    <div className="floating-photo-field" aria-label="Personal moodboard">
      {aboutPhotos.map((photo, index) => (
        <FloatingPhotoCard key={photo.src} photo={photo} index={index} />
      ))}
    </div>
  );
}

function FloatingPhotoCard({
  photo,
  index,
}: {
  photo: (typeof aboutPhotos)[number];
  index: number;
}) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [photo.speed * -0.35, photo.speed]);
  const rotate = useTransform(scrollYProgress, [0, 1], [photo.rotate, photo.rotate * -0.6]);

  return (
    <motion.figure
      className={`about-photo-card about-photo-card-${index + 1}`}
      style={{ y, rotate }}
      whileHover={{ scale: 1.035, zIndex: 6 }}
      transition={{ type: "spring", stiffness: 180, damping: 20 }}
    >
      <img src={photo.src} alt={photo.alt} loading="lazy" />
      <figcaption>{photo.caption}</figcaption>
    </motion.figure>
  );
}

function ExperiencePage() {
  return (
    <PageShell>
      <div className="scroll-scanline" />
      <SectionTitle icon={<BriefcaseBusiness />} eyebrow="Experience" title="Complex products, clean interfaces." />
      <div className="grid gap-5">
        {experience.map((item) => (
          <motion.article
            key={item.company}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="timeline-item page-reveal"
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
    </PageShell>
  );
}

function ProjectsPage() {
  return (
    <PageShell>
      <div className="scroll-scanline" />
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
            className="project-card page-reveal"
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
    </PageShell>
  );
}

function StackPage() {
  return (
    <PageShell>
      <div className="scroll-scanline" />
      <SectionTitle icon={<Code2 />} eyebrow="Technology stack" title="Frontend taste, full-stack range." />
      <div className="stack-grid">
        {Object.entries(stack).map(([group, tools]) => (
          <Card key={group} className="page-reveal">
            <CardContent>
              <h3 className="capitalize text-lg font-semibold">{group}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {tools.map((tool) => <Badge key={tool} variant={group === "frontend" ? "accent" : "default"}>{tool}</Badge>)}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}

function EducationPage() {
  return (
    <PageShell>
      <div className="scroll-scanline" />
      <SectionTitle icon={<GraduationCap />} eyebrow="Education & certification" title="Computer engineering with UX discipline." />
      <div className="grid gap-4">
        {education.map((item) => (
          <div key={item.title} className="education-row page-reveal">
            <div>
              <h3>{item.title}</h3>
              <p className="mt-1 text-sm text-cyan-100">{item.meta}</p>
            </div>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

function ContactPage() {
  return (
    <PageShell>
      <div className="scroll-scanline" />
      <section className="contact-band page-reveal">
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
    </PageShell>
  );
}

function PageShell({ children }: { children: ReactNode }) {
  return (
    <section className="page-shell section-wrap">
      <motion.div className="section-parallax-ruler" aria-hidden="true" />
      {children}
    </section>
  );
}

function PageHero({
  icon,
  eyebrow,
  title,
}: {
  icon: ReactNode;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="page-hero page-reveal">
      <div className="mb-4 flex items-center gap-2 text-sm uppercase tracking-[0.22em] text-cyan-100">
        <span className="grid h-9 w-9 place-items-center rounded-md border border-white/10 bg-white/[0.06] text-cyan-100">
          {icon}
        </span>
        {eyebrow}
      </div>
      <h1>{title}</h1>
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
    <div className="mb-9 flex max-w-4xl items-end justify-between gap-6 page-reveal">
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

function pageFromPath(pathname: string): PageKey {
  const match = (Object.entries(routes) as Array<[PageKey, string]>).find(([, route]) => route === pathname);
  return match?.[0] ?? "home";
}

function pageLabel(page: PageKey) {
  const labels: Record<PageKey, string> = {
    home: "Home",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    stack: "Stack",
    education: "Education",
    contact: "Contact",
  };
  return labels[page];
}

export default App;
