import { PixelField } from "../components/PixelField";
import { SectionHeader } from "../components/SectionHeader";
import { ProjectList } from "../components/ProjectList";

export function Projects() {
  return <PixelField>
    <section className="section page-top container"><SectionHeader eyebrow="Projects" title={<>Things I've <em>built</em></>} text="Personal projects: cloud research, desktop tools, games and sports analytics, from first sketch to running system." /><ProjectList /></section>
  </PixelField>;
}
