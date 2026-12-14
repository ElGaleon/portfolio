export interface Project {
  slug: string; title: string; category: string; summary: string; technologies: string[]; image?: string;
  links: { label: string; href?: string; soon?: boolean }[];
  problem?: string; solution?: string;
  stack?: { group: string; items: string[] }[];
  choices?: { title: string; text: string }[];
  challenges?: { title: string; text: string }[];
}

export const projects: Project[] = [
  {
    slug: "super-mario-64-3d", title: "Super Mario 64 3D", category: "Creative coding",
    summary: "Interactive 3D recreation of the Super Mario 64 mirror room, rendered in real time in the browser with Three.js.",
    technologies: ["Three.js", "WebGL", "TypeScript", "Vite"], image: "/supermario64.jpg",
    links: [{ label: "GitHub repo", href: "https://github.com/ElGaleon/super-mario-64-three-js" }, { label: "Live site", href: "https://supermario64.elgaleon.dev/" }],
    problem: "The mirror room is one of the most recognisable spaces in Super Mario 64, and one of the hardest to fake: reflective surfaces, textured marble and a character moving through it. I wanted to see how far a plain browser could go without a game engine.",
    solution: "A small but complete real-time scene: models loaded at runtime, materials configured after loading, reflective mirrors, shadows, a camera that follows Mario while still letting the player orbit it, keyboard and touch controls, collisions and an optional debug panel.",
    stack: [
      { group: "Rendering", items: ["Three.js", "WebGL", "OBJ / MTL", "GLB"] },
      { group: "Language & tooling", items: ["TypeScript", "Vite"] },
      { group: "Debug", items: ["lil-gui"] },
    ],
    choices: [
      { title: "Three.js without a game engine", text: "Renderer, scene, lights and the animation loop are plain TypeScript. The build is a static bundle, so it deploys anywhere." },
      { title: "One orchestrating scene file", text: "The main scene wires renderer, camera, lights, UI and loop. Controls, objects and lights each live in their own module." },
      { title: "Character logic kept apart", text: "Movement, animation, collision and camera following sit in a dedicated controls helper, separate from rendering." },
      { title: "Mobile from the start", text: "Touch controls and loading feedback are part of the scene, so it runs on a phone as well as with a keyboard." },
    ],
    challenges: [
      { title: "Models missing after deploy", text: "OBJ, MTL, texture and GLB files are loaded at runtime, so a plain build left them out. The build now copies the runtime assets into the output." },
      { title: "Controls on mobile", text: "Gamepad and touch behaviour needed several fixes before the room was playable on a phone as well as on a keyboard." },
      { title: "Realism against frame rate", text: "Shadows, bump maps and mirrors all cost GPU time, so each effect is applied only where it adds something. Mirrors use Three.js Reflector, and materials such as marble and carpet get their own shininess, reflectivity and bump settings." },
      { title: "Animations that do not clash", text: "Continuous movement and one-shot actions like jump or dance are handled separately, with short fades, so changing state never looks abrupt." },
    ],
  },
  {
    slug: "opsn", title: "OPSN", category: "Full stack",
    summary: "Full-stack web application built with Python and React to manage rental properties, monitor their performance, and generate forecasts. The name comes from Neapolitan: rent is called \"'o pesone\", and OPSN is a shortened form of that phrase.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "SQLite"], image: "/opsn.png",
    links: [{ label: "GitHub repo", href: "https://github.com/ElGaleon/opsn" }, { label: "Website", soon: true }],
    problem: "A family that owns rental properties together has to track many things at once: who owns which share of each property, which rents are due and which are late, what each owner is owed, and how the whole portfolio is doing. Spreadsheets and notes make that hard to follow.",
    solution: "OPSN brings it all into one operational dashboard. Properties and units hold their values, mortgages, condominium costs and ownership shares. Lease contracts and tenants track rent, deposits, due dates and arrears. Movements record income, expenses and transfers between owners, and each owner has a balance of credits and debts. On top of this the dashboard shows KPIs, monthly trends, accruals, cash flow and forecasts.",
    stack: [
      { group: "Frontend", items: ["React", "Vite", "TypeScript", "Tailwind", "Zod", "React Hook Form"] },
      { group: "Backend", items: ["Python", "FastAPI", "SQLAlchemy", "Pydantic"] },
      { group: "Data", items: ["SQLite"] },
      { group: "Auth & runtime", items: ["Clerk (optional)", "Docker Compose"] },
    ],
    choices: [
      { title: "FastAPI and React, split cleanly", text: "The backend is organised as routers, core, database, domain and services, with the accounting logic kept in its own services layer. The frontend is organised by feature." },
      { title: "SQLite and Docker Compose", text: "A single file database and one command to run everything locally or on a VPS, which is enough for a family-sized portfolio of properties." },
      { title: "Zod and React Hook Form", text: "Forms are validated in the browser with the same schemas that describe the data, so errors show up before a request is sent." },
    ],
    challenges: [
      { title: "Family-owned rentals", text: "Properties belong to several owners with different shares. The app tracks ownership shares, owner balances, credits, debts and internal transfers in one place." },
      { title: "Arrears and forecasts that add up", text: "Accruals, cash flow and arrears had to match across dashboard, contracts and tenants. Several fixes went into the arrears and forecast calculations until the numbers agreed." },
      { title: "A dashboard that stays fast", text: "Lazy loading and a code refactor cut the load of the heavier sections." },
      { title: "Safe in production", text: "Demo data is never seeded in production, and authentication through Clerk is optional so the same app runs locally without a login." },
    ],
  },
  {
    slug: "knite", title: "Knite", category: "Master's thesis",
    summary: "Master's thesis. Event-driven Kubernetes operator on K3s with Knative and RabbitMQ, with a Rust and WebAssembly runtime. It used 75% fewer resources than the stateful baseline in a multi-CRD benchmark, measured with Prometheus and Grafana.",
    technologies: ["Kubernetes", "K3s", "Knative", "RabbitMQ", "Rust", "Wasm"],
    links: [{ label: "GitHub repo", href: "https://github.com/ElGaleon/master-thesis" }],
    problem: "Kubernetes operators are usually long-running stateful processes: they keep consuming resources even when nothing changes in the cluster, and the cost grows with every custom resource type they watch.",
    solution: "Knite makes the operator event-driven. Work runs on demand on K3s with Knative, triggered by RabbitMQ events, with a Rust runtime compiled to WebAssembly. In a multi-CRD benchmark it used 75% fewer resources than the stateful baseline.",
    stack: [
      { group: "Orchestration", items: ["Kubernetes", "K3s", "Knative"] },
      { group: "Messaging", items: ["RabbitMQ"] },
      { group: "Runtime", items: ["Rust", "WebAssembly"] },
      { group: "Observability", items: ["Prometheus", "Grafana"] },
      { group: "Thesis", items: ["LaTeX", "Python (charts)"] },
    ],
    choices: [
      { title: "Event-driven instead of stateful", text: "Reconciliation is triggered by events rather than by a process that is always running, so idle time costs almost nothing." },
      { title: "Knative on K3s", text: "A lightweight cluster with a serverless layer on top, to run the operator logic only when there is work to do." },
      { title: "Rust and WebAssembly runtime", text: "Small, fast-starting units of work, a good fit for code that is started and stopped by events." },
      { title: "Measured, not assumed", text: "A multi-CRD benchmark against the stateful baseline, with Prometheus and Grafana for the numbers behind the 75%." },
    ],
    challenges: [
      { title: "Idle cost of operators", text: "A stateful operator keeps consuming resources even with nothing to do. Making it event-driven brought resource usage down by 75% in a multi-CRD benchmark." },
    ],
  },
  {
    slug: "tiki-bot", title: "Tiki-bot", category: "Automation",
    summary: "Telegram bot for an ultimate frisbee team: it runs training attendance polls, tracks gym check-ins from photos and publishes team stats on a read-only dashboard.",
    technologies: ["Python", "python-telegram-bot", "SQLAlchemy", "Streamlit", "Docker"],
    links: [{ label: "GitHub repo", href: "https://github.com/ElGaleon/tiki-bot" }],
    problem: "Knowing who is coming to training meant chasing answers in the group chat and keeping attendance by hand in spreadsheets.",
    solution: "A bot that lives in the team group and does it automatically: a poll the day before every training, a reminder for who has not voted, a closing time, a leaderboard and monthly summaries. Stats are also published on a read-only site behind a secret link.",
    stack: [
      { group: "Bot", items: ["Python 3.12", "python-telegram-bot", "JobQueue"] },
      { group: "Data", items: ["SQLAlchemy 2 (async)", "SQLite", "Alembic"] },
      { group: "Stats site", items: ["Streamlit"] },
      { group: "Quality", items: ["pytest", "ruff", "mypy (strict)"] },
      { group: "Deploy", items: ["Docker Compose", "uv"] },
    ],
    choices: [
      { title: "The database is the source of truth", text: "Telegram polls and messages are only the interface. Anything needed after a restart is persisted, never kept in memory." },
      { title: "Handlers and services separated", text: "Each feature has a thin Telegram adapter and a service that holds the logic and never imports Telegram, so the logic is testable on its own." },
      { title: "Polling, single process", text: "No webhook and no extra infrastructure: one container on the team's VPS is enough for this load." },
      { title: "No admin to configure", text: "Coaches and captains are simply the group's administrators, so permissions follow the group instead of a second list to maintain." },
      { title: "Spec-driven with OpenSpec", text: "Behaviour is written down as specs first, then implemented, so the rules stay documented." },
    ],
    challenges: [
      { title: "Fair equipment duty", text: "Four people are drawn after every training. Staff are never picked, the draw can be recomputed with a command, and missing a vote now carries a penalty." },
      { title: "The same numbers everywhere", text: "The bot and the stats site had to agree. Absences and late joiners are counted the same way in both, and players are shown as surname and first name." },
      { title: "Scoring a match from the sideline", text: "A Telegram Mini App records a game point by point, step by step, with an offline queue so a bad connection at the field does not lose points." },
      { title: "Keeping the group clean", text: "New members enter only after registering, with admin approval on the invite link, and admins can see who has not completed registration." },
    ],
  },
  {
    slug: "one-tribe", title: "One Tribe", category: "Website",
    summary: "Website to promote One Tribe, the ultimate frisbee club run by BUG ASD, and to introduce it to potential new members.", technologies: ["Next.js", "React", "TypeScript", "Tailwind"], image: "/onetribe.webp",
    links: [{ label: "Visit site", href: "https://www.onetribeultimate.it" }],
    problem: "Ultimate frisbee is still little known, and the club had no place of its own online to present itself. Potential new members had no easy way to find out who it is, what it stands for and how to join, and the club lacked a formal presence in the ultimate frisbee world.",
    solution: "A website for BUG ASD that publicises the club and makes it known: its mission and vision, the training sessions and the opportunities open to new potential members, with a more formal tone for the sport's community.",
    stack: [
      { group: "Framework", items: ["Next.js 15", "React 19", "TypeScript"] },
      { group: "Styling & motion", items: ["Tailwind 4", "Motion", "Lenis"] },
      { group: "Deploy", items: ["Static export", "GitHub Actions"] },
    ],
    challenges: [
      { title: "An oversized serverless function", text: "The Vercel build produced a function too large to deploy, so the site switched to a static export." },
      { title: "Heavy media", text: "The home page has a hero video and many photos. Images are optimised into thumbnails and the video has a poster, so the first screen stays light." },
      { title: "Security of the framework", text: "An update fixed the React Server Components vulnerabilities reported on the project." },
      { title: "Deploy without manual steps", text: "A GitHub Actions workflow publishes the site to the club's hosting, so updating it is just a push." },
      { title: "Looks right on a phone", text: "Theme colour and viewport settings make the browser bars blend with the site on mobile." },
    ],
  },
  {
    slug: "groove", title: "Groove", category: "Full stack",
    summary: "Private web app where a family keeps its shared vinyl collection, with optional Discogs import and values.",
    technologies: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Docker"], image: "/groove.webp",
    links: [{ label: "GitHub repo", href: "https://github.com/ElGaleon/groove" }],
    problem: "When a family collects vinyl together, nobody knows what is already at home while standing in a record shop, so duplicates happen.",
    solution: "A private app where one household shares a single collection. Anyone can add, edit and search records, even from a phone in a shop, and see at once whether a record is already at home. Each member can link Discogs to import their collection and track values.",
    stack: [
      { group: "Frontend", items: ["React 19", "TypeScript", "Vite", "Tailwind 4", "shadcn", "TanStack Query", "zod"] },
      { group: "API", items: ["Python 3.12", "FastAPI", "SQLAlchemy 2", "Alembic"] },
      { group: "Data", items: ["PostgreSQL 16"] },
      { group: "Infrastructure", items: ["Docker Compose", "Caddy (automatic HTTPS)"] },
      { group: "Process", items: ["OpenSpec"] },
    ],
    choices: [
      { title: "One origin", text: "Caddy serves the app and proxies /api, so there is no CORS and cookies are first-party." },
      { title: "Secrets stay on the server", text: "The browser never talks to Discogs: every call goes through the API, and member tokens are stored encrypted." },
      { title: "Household isolation", text: "Every query is scoped to the household. A record from another household is simply not found, never forbidden." },
      { title: "One shared contract", text: "Pydantic models generate the OpenAPI schema and the zod schemas, and the browser validates every response." },
      { title: "Money as integers", text: "Amounts are stored in minor units plus an ISO currency, never as floats." },
    ],
    challenges: [
      { title: "Two pressings are not duplicates", text: "Every record has a version, made of catalogue number and country, so two pressings of the same album can both live in the collection." },
      { title: "Discogs without losing manual data", text: "Calls are rate limited and go through the API. A value entered by hand is never overwritten by a refresh without confirmation." },
      { title: "No email in the app", text: "A forgotten password is reset with a one-time link created by another member of the family." },
      { title: "Members who leave", text: "When someone leaves the household, their records become shared instead of disappearing." },
      { title: "Searching from a phone in a shop", text: "On small screens filters move to a bottom sheet and the menu to a hamburger, so the question \"do we already own this?\" is quick to answer." },
    ],
  },
];
export const experience = [
  { role: "Full Stack Software Engineer", org: "Akkodis · Logistics client", period: "Nov 2026 — Present", text: "End-to-end development of the Eagle Eye computer vision platform for a client in logistics, within their R&D department, covering the NestJS backend, the Vue.js frontend and the integrations with the client's systems. I work in an Agile Scrum environment managed through Azure DevOps.", points: ["Deliver new features and enhancements across backend (NestJS) and frontend (Vue.js), released within Scrum sprints, with unit, integration and e2e tests.", "Refactor the UI/UX to make the interface more intuitive, consistent and maintainable, and reduce open defects through systematic bug fixing.", "Manage HLS video streaming and TCP/IP communication with connected devices, and build the integrations with the client's systems.", "Implement CI/CD pipelines."], tags: ["NestJS", "Vue.js", "TypeScript", "HLS", "TCP/IP", "Azure DevOps", "CI/CD"] },
  { role: "Full Stack Software Engineer", org: "Xenia Reply", period: "Dec 2022 — Nov 2026", text: "I contribute to multiple telemedicine products in an Agile environment, with monorepos and microservices. On PRT, the main regional telemedicine platform on Google Cloud Platform, I develop end-to-end clinical workflows. I also independently managed MTB, an application for discussing complex oncology cases with a panel of specialists.", points: ["Frontend: Angular interfaces for PRT and React for MTB, WCAG refactoring of shared components, Figma prototypes, Storybook documentation and Jitsi Meet video calls.", "Backend: Java 21 and Spring Boot features, API endpoints and business logic, MongoDB aggregation pipelines, database migrations, RabbitMQ messaging and a Python microservice for DICOM anonymization.", "DevOps: MTB deployed on client infrastructure with Keycloak (OAuth 2.0, MFA) and NGINX as API gateway, plus Jenkins CI/CD pipelines.", "Mobile and quality: Flutter app with native medical-device integrations, and unit, integration and end-to-end tests."], tags: ["Angular", "React", "TypeScript", "Java 21", "Spring Boot", "Python", "MongoDB", "PostgreSQL", "Flutter"] },
  { role: "Mobile Developer Intern", org: "DeaSoftware", period: "Feb 2022 — Sep 2022", text: "Cross-platform mobile apps with Instant Developer Cloud, including an attendance tracker for an ultimate frisbee event that became the subject of my bachelor's thesis.", tags: ["Instant Developer Cloud", "HTML", "CSS", "JavaScript"] },
];
export const education = [
  { role: "MSc in Computer Engineering", org: "University of Bologna", period: "Sep 2022 — Mar 2026", text: "Final grade 110/110. Thesis: Evolution of Kubernetes Operators, a comparative analysis of stateful and event-driven approaches." },
  { role: "BSc in Computer Engineering", org: "University of Bologna", period: "Sep 2019 — Oct 2022", text: "Final grade 104/110. Thesis: Instant Developer Cloud, a framework for developing hybrid cloud applications." },
];
export const certifications = [
  { role: "Google UX Certificate", org: "Google", period: "Dec 2024", text: "Wireframing, prototyping, and accessible interface design." },
];
export const explorations = [
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=700&q=85",
];

export const stack = [
  { group: "Frontend", text: "Accessible interfaces for clinical workflows, from documented components to tested interfaces.", items: ["Angular", "React", "Vue.js", "TypeScript", "WCAG", "Storybook", "Jest", "Cypress"] },
  { group: "Backend", text: "APIs and microservices that hold up, from the data schema to the message queue between services.", items: ["NestJS", "Java", "Spring Boot", "Python", "PostgreSQL", "MongoDB", "RabbitMQ"] },
  { group: "DevOps", text: "Containers, clusters and pipelines, with metrics so a problem shows before a user reports it.", items: ["Docker", "NGINX", "Kubernetes", "K3s", "Knative", "Prometheus", "Grafana", "Jenkins"] },
  { group: "Mobile", text: "Flutter apps with native integrations, including medical devices.", items: ["Flutter", "Dart", "Native integrations"] },
];
