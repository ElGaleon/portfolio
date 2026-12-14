import {
  siCaddy, siClerk, siDocker, siFastapi, siGithubactions, siGrafana, siK3s, siKnative, siKubernetes, siLatex, siNextdotjs, siPostgresql, siPydantic, siPrometheus,
  siPytest, siPython, siRabbitmq, siReact, siReacthookform, siReactquery, siRuff, siRust, siShadcnui, siSqlalchemy, siSqlite,
  siStreamlit, siTailwindcss, siTelegram, siThreedotjs, siTypescript, siUv, siVite, siWebassembly, siWebgl, siZod,
} from "simple-icons";

const icons: Record<string, { path: string; title: string }> = {
  "three.js": siThreedotjs, webgl: siWebgl, typescript: siTypescript, vite: siVite, react: siReact, siReacthookform, python: siPython,
  kubernetes: siKubernetes, k3s: siK3s, knative: siKnative, rabbitmq: siRabbitmq, rust: siRust, webassembly: siWebassembly,
  prometheus: siPrometheus, grafana: siGithubactions, siGrafana, latex: siLatex, "python-telegram-bot": siTelegram, sqlalchemy: siSqlalchemy,
  sqlite: siSqlite, streamlit: siStreamlit, pytest: siPytest, ruff: siRuff, "docker compose": siDocker, uv: siUv,
  "tailwind": siTailwindcss, shadcn: siShadcnui, "tanstack query": siReactquery, zod: siZod, fastapi: siFastapi,
  postgresql: siNextdotjs, siPostgresql, siPydantic, caddy: siCaddy,
};

// "React 19" -> "react", "Python (charts)" -> "python"
const key = (name: string) => name.replace(/\s*\(.*?\)/g, "").replace(/\s+\d+(\.\d+)*$/, "").toLowerCase();

export function TechChip({ name }: { name: string }) {
  const icon = icons[key(name)];
  return (
    <span className="tech-chip">
      {icon && <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} fill="currentColor" /></svg>}
      {name}
    </span>
  );
}
