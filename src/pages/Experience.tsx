import { ResumeList } from "../components/ResumeList";
import { SectionHeader } from "../components/SectionHeader";
import { certifications, education, experience, stack } from "../content";

export function Experience() {
  return <>
    <section className="section page-top container"><SectionHeader eyebrow="Work experience" title={<>Where I've <em>worked</em></>} text="Complex products, clean interfaces." /><ResumeList items={experience} /></section>
    <section className="section container"><SectionHeader eyebrow="Academic experience" title={<>Where I've <em>studied</em></>} text="Computer engineering with UX discipline." /><ResumeList items={education} /></section>
    <section className="section container"><SectionHeader eyebrow="Certifications" title={<>What I've <em>certified</em></>} text="Formal training that sharpened the craft." /><ResumeList items={certifications} /></section>
    <section className="section container"><SectionHeader eyebrow="Technology stack" title={<>Tools I <em>use</em></>} text="Frontend taste, full-stack range." /><div className="resume-list">{stack.map((row) => <div className="stack-row" key={row.group}><span className="resume-period">{row.group}</span><div className="tags">{row.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div></section>
    <section className="section stats-section container"><div className="stats-grid"><div><strong>75%</strong><span>less resource usage in cloud research</span></div><div><strong>110/110</strong><span>master's degree final grade</span></div><div><strong>WCAG</strong><span>accessibility in every frontend decision</span></div></div></section>
  </>;
}
