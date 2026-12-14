import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../content";

export function ProjectList() {
  return <div className="project-list">{projects.map((project, index) => <motion.div key={project.slug} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .6, delay: index * .07 }}><Link className="project-row" to={`/projects/${project.slug}`}><span className="project-index">0{index + 1}</span><span className="project-title">{project.title}<ArrowUpRight className="project-arrow" strokeWidth={1.5} /></span><span className="project-category">{project.category}</span></Link></motion.div>)}</div>;
}
