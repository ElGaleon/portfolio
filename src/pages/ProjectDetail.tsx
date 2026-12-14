import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../content";
import { TechChip } from "../components/TechChip";

export function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return <Navigate to="/projects" replace />;
  const project = projects[index], next = projects[(index + 1) % projects.length];
  return (
    <section className="section page-top container project-detail">
      <Link className="text-link" to="/projects"><ArrowLeft size={15} />All projects</Link>
      <header className="project-head"><div className="eyebrow"><span />{project.category}</div><h1>{project.title}</h1><p>{project.summary}</p><div className="tags">{project.technologies.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.links.map((link, i) => link.href ? <a key={link.label} className={i === 0 ? "button button-solid" : "button button-outline"} href={link.href} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={16} /></a> : <span key={link.label} className="button button-outline button-soon" aria-disabled="true">{link.label}: soon available</span>)}</div></header>
      {project.image && <img className="project-cover" src={project.image} alt="" />}
      {project.problem && project.solution && (
        <div className="chapters"><div className="chapter"><h3>Problem</h3><p>{project.problem}</p></div><div className="chapter"><h3>Approach</h3><p>{project.solution}</p></div></div>
      )}
      {project.stack && (
        <div className="tech-stack"><div className="eyebrow"><span />Tech stack</div>{project.stack.map((row) => <div className="stack-row" key={row.group}><span className="resume-period">{row.group}</span><div className="tech-chips">{row.items.map((item) => <TechChip key={item} name={item} />)}</div></div>)}</div>
      )}
      {project.choices && (
        <div className="chapters"><div className="eyebrow"><span />Technical choices</div>{project.choices.map((choice) => <div className="chapter" key={choice.title}><h4>{choice.title}</h4><p>{choice.text}</p></div>)}</div>
      )}
      {project.challenges && (
        <div className="chapters"><div className="eyebrow"><span />Problems solved</div>{project.challenges.map((item) => <div className="chapter" key={item.title}><h4>{item.title}</h4><p>{item.text}</p></div>)}</div>
      )}
      <Link className="project-next" to={`/projects/${next.slug}`}><span className="eyebrow"><span />Next project</span><strong>{next.title}</strong><ArrowUpRight size={22} /></Link>
    </section>
  );
}
