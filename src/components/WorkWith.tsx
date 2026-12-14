import { motion } from "motion/react";
import { stack } from "../content";

export function WorkWith() {
  return (
    <section className="section container work-with">
      <motion.div className="reveal" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: .8 }}>
        <div className="eyebrow"><span />Languages &amp; tools</div>
        <h2 className="work-with-title">What I work with</h2>
      </motion.div>
      <div className="work-list">
        {stack.map((row, i) => (
          <motion.article className="work-row" key={row.group} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .6 }}>
            <span className="work-index">{String(i + 1).padStart(2, "0")}</span>
            <div className="work-main"><h3>{row.group}</h3><p>{row.text}</p></div>
            <div className="tags">{row.items.map((item) => <span key={item}>{item}</span>)}</div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
