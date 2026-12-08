export type Locale = 'en' | 'es';

export interface LocalizedText {
  en: string;
  es: string;
}

export interface FocusPillar {
  id: string;
  index: string;
  title: LocalizedText;
  summary: LocalizedText;
  tags: string[];
}

export interface CaseStudy {
  id: string;
  index: string;
  title: LocalizedText;
  problem: LocalizedText;
  decision: LocalizedText;
  impact: LocalizedText;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  location: LocalizedText;
  period: LocalizedText;
  current?: boolean;
  highlights: {
    en: string[];
    es: string[];
  };
  stack: string[];
}

export interface CapabilityGroup {
  id: 'distributed' | 'ai' | 'frontend' | 'data';
  label: LocalizedText;
  items: {
    name: string;
    detail: LocalizedText;
  }[];
}

export const PROFILE = {
  name: 'Edwin Baeza',
  monogram: 'EB',
  handle: 'EdwBaeza',
  role: {
    en: 'Technical Lead & Software Engineer',
    es: 'Technical Lead e Ingeniero de Software',
  },
  headline: {
    en: 'Distributed systems & AI engineering.',
    es: 'Sistemas distribuidos e ingeniería con IA.',
  },
  subheadline: {
    en: '8+ years leading backend and full-stack teams across Go, TypeScript, and Rust.',
    es: '8+ años liderando equipos backend y full-stack con Go, TypeScript y Rust.',
  },
  location: {
    city: 'Mérida, MX',
    short: 'Mérida, MX',
    timezone: 'America/Merida',
    utcLabel: 'UTC-6',
  },
  availability: {
    en: 'Remote · Open to technical conversations',
    es: 'Remoto · Abierto a conversaciones técnicas',
  },
  // Public contact channels only; personal phone and address are intentionally omitted.
  email: 'edwinbaeza05@gmail.com',
  cvPath: '/Edwin-Baeza-CV.pdf',
  links: {
    github: 'https://github.com/EdwBaeza',
    linkedin: 'https://www.linkedin.com/in/edwinbaeza',
  },
  education: {
    degree: {
      en: 'B.S. Computer Systems Engineering',
      es: 'Ing. en Sistemas Computacionales',
    },
    institution: 'Instituto Tecnológico de Mérida',
    period: '2015 — 2019',
  },
} as const;

export const FOCUS_PILLARS: FocusPillar[] = [
  {
    id: 'distributed',
    index: '01',
    title: {
      en: 'Distributed Systems',
      es: 'Sistemas Distribuidos',
    },
    summary: {
      en: 'Modular Go microservices with DDD, Hexagonal Architecture, and gRPC.',
      es: 'Microservicios modulares en Go con DDD, Arquitectura Hexagonal y gRPC.',
    },
    tags: ['Go', 'gRPC', 'DDD', 'Hexagonal'],
  },
  {
    id: 'ai-engineering',
    index: '02',
    title: {
      en: 'AI-Assisted Engineering',
      es: 'Ingeniería con IA',
    },
    summary: {
      en: 'Custom workflows with MCP, Skills, subagents, agent harnesses, and Rust (Rig).',
      es: 'Flujos con MCP, Skills, subagentes, agent harnesses y agentes en Rust (Rig).',
    },
    tags: ['MCP', 'Skills', 'Subagents', 'Rust · Rig'],
  },
  {
    id: 'leadership',
    index: '03',
    title: {
      en: 'Leadership & Web',
      es: 'Liderazgo y Web',
    },
    summary: {
      en: 'Mentoring backend and frontend teams while shipping React & TypeScript apps.',
      es: 'Liderazgo de equipos backend/frontend y desarrollo práctico en React y TypeScript.',
    },
    tags: ['Tech Lead', 'React', 'TypeScript', 'SPA & SSR'],
  },
  {
    id: 'data-cloud',
    index: '04',
    title: {
      en: 'Data & Cloud',
      es: 'Datos y Nube',
    },
    summary: {
      en: 'Polyglot foundations across Python, Ruby, SQL/NoSQL, Docker, GCP, and AWS.',
      es: 'Base políglota en Python, Ruby, SQL/NoSQL, Docker, GCP y AWS.',
    },
    tags: ['PostgreSQL', 'MongoDB', 'Docker', 'GCP · AWS'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'hexagonal-go-services',
    index: '01',
    title: {
      en: 'Modular Go Microservices',
      es: 'Microservicios Modulares en Go',
    },
    problem: {
      en: 'Services tightly coupled to HTTP handlers and storage slowed feature delivery.',
      es: 'Servicios acoplados a handlers HTTP y persistencia frenaban cambios.',
    },
    decision: {
      en: 'Standardized Go (Gin) services on DDD + Hexagonal boundaries with gRPC and REST ports.',
      es: 'Estandarización en Go (Gin) con DDD + Arquitectura Hexagonal y puertos gRPC/REST.',
    },
    impact: {
      en: 'Isolated domain tests, faster team onboarding, and swappable infrastructure.',
      es: 'Pruebas aisladas de dominio, onboarding más rápido e infraestructura intercambiable.',
    },
    tags: ['Go', 'DDD', 'Hexagonal', 'gRPC'],
  },
  {
    id: 'agentic-engineering-workflows',
    index: '02',
    title: {
      en: 'AI-Assisted Engineering Workflows',
      es: 'Flujos de Ingeniería con IA',
    },
    problem: {
      en: 'Ad-hoc prompting drifted from team coding standards and review rigor.',
      es: 'El prompting aislado se desviaba de los estándares de código y revisión.',
    },
    decision: {
      en: 'Designed repeatable workflows combining MCP, Skills, subagents, agent harnesses, and Rust (Rig).',
      es: 'Flujos repetibles combinando MCP, Skills, subagentes, agent harnesses y Rust (Rig).',
    },
    impact: {
      en: 'Consistent standards across backend and frontend teams with deterministic guardrails.',
      es: 'Estándares consistentes en backend y frontend con validaciones deterministas.',
    },
    tags: ['MCP', 'Skills', 'Subagents', 'Rust · Rig'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: '99minutos-lead',
    role: { en: 'Technical Lead', es: 'Technical Lead' },
    company: '99minutos',
    location: { en: 'Remote', es: 'Remoto' },
    period: { en: 'May 2024 — Present', es: 'May 2024 — Actual' },
    current: true,
    highlights: {
      en: [
        'Lead backend and frontend engineers, coding standards, and microservice architecture.',
        'Build AI-assisted workflows with MCP, Skills, subagents, agent harnesses, and Rust (Rig).',
        'Contribute hands-on to React & TypeScript SPA/SSR applications.',
      ],
      es: [
        'Liderazgo de equipos backend y frontend, estándares y arquitectura de microservicios.',
        'Diseño de flujos con IA usando MCP, Skills, subagentes, agent harnesses y Rust (Rig).',
        'Contribución práctica en aplicaciones SPA y SSR con React y TypeScript.',
      ],
    },
    stack: ['Go', 'Rust · Rig', 'MCP / Agents', 'React', 'TypeScript'],
  },
  {
    id: '99minutos-sr',
    role: { en: 'Senior Software Engineer', es: 'Ingeniero de Software Senior' },
    company: '99minutos',
    location: { en: 'Remote', es: 'Remoto' },
    period: { en: 'Jan 2023 — May 2024', es: 'Ene 2023 — May 2024' },
    highlights: {
      en: [
        'Built Go (Gin) microservices using DDD, Hexagonal Architecture, gRPC, and REST.',
        'Operated MongoDB, GCP, Docker, GitHub Actions CI/CD, and React/TypeScript web apps.',
      ],
      es: [
        'Microservicios en Go (Gin) con DDD, Arquitectura Hexagonal, gRPC y REST.',
        'MongoDB, GCP, Docker, CI/CD en GitHub Actions y frontends en React/TypeScript.',
      ],
    },
    stack: ['Go', 'Gin', 'gRPC', 'MongoDB', 'GCP', 'React'],
  },
  {
    id: 'meru-lead',
    role: { en: 'Backend Lead', es: 'Backend Lead' },
    company: 'Meru Mx',
    location: { en: 'Remote', es: 'Remoto' },
    period: { en: 'Jan 2022 — Feb 2023', es: 'Ene 2022 — Feb 2023' },
    highlights: {
      en: [
        'Led technical planning, estimation, and cross-functional follow-up across backend, frontend, and QA.',
      ],
      es: [
        'Planeación técnica, estimación y seguimiento entre equipos de backend, frontend y QA.',
      ],
    },
    stack: ['Leadership', 'Architecture', 'Marketplace'],
  },
  {
    id: 'meru-ruby',
    role: { en: 'Ruby Backend Developer', es: 'Desarrollador Backend Ruby' },
    company: 'Meru Mx',
    location: { en: 'Remote', es: 'Remoto' },
    period: { en: 'Jan 2021 — Jan 2022', es: 'Ene 2021 — Ene 2022' },
    highlights: {
      en: [
        'Delivered Ruby on Rails REST services, third-party integrations, PostgreSQL, Redis, and AWS workloads.',
      ],
      es: [
        'Servicios REST en Ruby on Rails, integraciones externas, PostgreSQL, Redis y AWS.',
      ],
    },
    stack: ['Ruby', 'Rails', 'PostgreSQL', 'Redis', 'AWS', 'Docker'],
  },
  {
    id: 'homie-data',
    role: { en: 'Data Engineer & Python Developer', es: 'Ingeniero de Datos y Python' },
    company: 'HOMIE MX',
    location: { en: 'Mérida', es: 'Mérida' },
    period: { en: 'Nov 2019 — Jan 2021', es: 'Nov 2019 — Ene 2021' },
    highlights: {
      en: [
        'Automated ETL pipelines on AWS Lambda/S3, internal Django/DRF apps, and R Shiny dashboards.',
      ],
      es: [
        'Pipelines ETL en AWS Lambda/S3, plataformas internas Django/DRF y tableros en R Shiny.',
      ],
    },
    stack: ['Python', 'Django', 'ETL', 'AWS Lambda', 'PostgreSQL', 'MongoDB'],
  },
  {
    id: 'early-career',
    role: { en: 'Backend Developer (.NET & Python)', es: 'Desarrollador Backend (.NET y Python)' },
    company: 'Advanced Consulting Solutions · Geolytics BI',
    location: { en: 'Mérida', es: 'Mérida' },
    period: { en: 'Nov 2018 — Nov 2019', es: 'Nov 2018 — Nov 2019' },
    highlights: {
      en: [
        'Built .NET Core/SQL Server APIs, Angular views, and Python/Django data extraction pipelines.',
      ],
      es: [
        'APIs en .NET Core y SQL Server, vistas en Angular y pipelines de extracción con Python/Django.',
      ],
    },
    stack: ['C#', '.NET Core', 'SQL Server', 'Angular', 'Python', 'Django'],
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: 'distributed',
    label: { en: 'Backend', es: 'Backend' },
    items: [
      { name: 'Go · Gin', detail: { en: 'Microservices & APIs', es: 'Microservicios y APIs' } },
      { name: 'DDD + Hexagonal', detail: { en: 'Clean boundaries', es: 'Fronteras limpias' } },
      { name: 'gRPC & REST', detail: { en: 'Service contracts', es: 'Contratos de servicio' } },
      { name: 'Ruby on Rails', detail: { en: 'Product backends', es: 'Backends de producto' } },
      { name: 'Python · Django', detail: { en: 'APIs & automation', es: 'APIs y automatización' } },
    ],
  },
  {
    id: 'ai',
    label: { en: 'AI & Agents', es: 'IA y Agentes' },
    items: [
      { name: 'MCP & Skills', detail: { en: 'Structured tool workflows', es: 'Flujos con herramientas' } },
      { name: 'Rust · Rig', detail: { en: 'Custom agents', es: 'Agentes propios' } },
      { name: 'Subagents', detail: { en: 'Scoped task graphs', es: 'Subagentes acotados' } },
      { name: 'Agent Harnesses', detail: { en: 'Claude, Codex, OpenCode', es: 'Claude, Codex, OpenCode' } },
    ],
  },
  {
    id: 'frontend',
    label: { en: 'Frontend', es: 'Frontend' },
    items: [
      { name: 'React & TypeScript', detail: { en: 'Typed UI systems', es: 'Interfaces tipadas' } },
      { name: 'SPA & SSR', detail: { en: 'Modern web rendering', es: 'Renderizado moderno' } },
      { name: 'HTML · CSS · Tailwind', detail: { en: 'Minimalist UI craft', es: 'Diseño minimalista' } },
    ],
  },
  {
    id: 'data',
    label: { en: 'Cloud & Data', es: 'Nube y Datos' },
    items: [
      { name: 'Postgres · Mongo · Redis', detail: { en: 'Storage & caching', es: 'Persistencia y caché' } },
      { name: 'GCP & AWS', detail: { en: 'Cloud & serverless', es: 'Cloud y serverless' } },
      { name: 'Docker · GitHub Actions', detail: { en: 'Containers & CI/CD', es: 'Contenedores y CI/CD' } },
      { name: 'ETL & Data', detail: { en: 'Pipelines & scraping', es: 'Pipelines e ingesta' } },
    ],
  },
];
