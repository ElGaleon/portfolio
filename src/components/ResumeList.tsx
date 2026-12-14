type Entry = { role: string; org: string; period: string; text: string; points?: string[]; tags?: string[] };

export function ResumeList({ items }: { items: Entry[] }) {
  return <div className="resume-list">{items.map((item) => <article className="resume-row" key={item.role + item.period}><span className="resume-period">{item.period}</span><div className="resume-main"><h3>{item.role}</h3><span className="resume-org">{item.org}</span></div><div className="resume-body"><p>{item.text}</p>{item.points && <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>}{item.tags && <div className="tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>}</div></article>)}</div>;
}
