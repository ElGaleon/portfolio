import { motion } from "motion/react";

const lines = [
  { lead: "I build", hit: "frontend.", color: "var(--blue-1)" },
  { lead: "I build", hit: "backend.", color: "#5eead4" },
  { lead: "I build", hit: "everything.", color: "var(--blue-2)" },
];

export function Manifesto() {
  return (
    <section className="manifesto">
      <div className="container">
        {lines.map((line, i) => (
          <h2 className="manifesto-line" key={line.hit}>
            <span>{line.lead}</span>
            <motion.span className="manifesto-hit" initial="hide" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
              <motion.i style={{ background: line.color }} variants={{ hide: { scaleX: 0 }, show: { scaleX: 1 } }} transition={{ duration: .7, delay: .15 + i * .15, ease: [.16, 1, .3, 1] }} />
              <b>{line.hit}</b>
            </motion.span>
          </h2>
        ))}
        <p>One person instead of a distributed team: interface, API, database, pipeline and cloud, in a single pair of hands. Nothing gets lost between departments, because there are no departments.</p>
      </div>
    </section>
  );
}
