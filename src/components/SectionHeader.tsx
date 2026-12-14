import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export function SectionHeader({ eyebrow, title, text, action, to }: { eyebrow: string; title: ReactNode; text: string; action?: string; to?: string }) {
  return <motion.div className="section-header reveal" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: .8 }}><div><div className="eyebrow"><span />{eyebrow}</div><h2>{title}</h2><p>{text}</p></div>{action && to && <Link className="text-link" to={to}>{action}<ArrowUpRight size={15} /></Link>}</motion.div>;
}
