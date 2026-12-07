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

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  location: LocalizedText;
  period: LocalizedText;
  current?: boolean;
  summary: LocalizedText;
  highlights: {
    en: string[];
    es: string[];
  };
  stack: string[];
}

export interface CapabilityGroup {
  id: 'distributed' | 'ai' | 'frontend' | 'data';
  label: LocalizedText;
  description: LocalizedText;
  items: {
    name: string;
    detail: LocalizedText;
  }[];
}

export interface BlueprintTab {
  id: string;
  filename: string;
  caption: LocalizedText;
  nodes: {
    id: string;
    label: string;
    meta: string;
    detail: LocalizedText;
  }[];
  snippet: string;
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
    en: 'Architecting distributed systems and AI-assisted engineering workflows.',
    es: 'Diseñando sistemas distribuidos y flujos de ingeniería asistidos por IA.',
  },
  subheadline: {
    en: '8+ years building resilient backend platforms, modular microservices, and modern web applications — now focused on technical leadership, custom Rust agents, MCP tooling, and high-leverage developer systems.',
    es: 'Más de 8 años construyendo plataformas backend resilientes, microservicios modulares y aplicaciones web modernas — hoy enfocado en liderazgo técnico, agentes en Rust, herramientas MCP y sistemas de alto apalancamiento para ingeniería.',
  },
  location: {
    city: 'Mérida, Yucatán, México',
    short: 'Mérida, MX',
    timezone: 'America/Merida',
    utcLabel: 'UTC-6',
  },
  availability: {
    en: 'Open to technical conversations & advisory',
    es: 'Abierto a conversaciones técnicas y asesoría',
  },
  // Public contact channels only; personal phone and address are intentionally omitted.
  email: 'edwinbaeza05@gmail.com',
  links: {
    github: 'https://github.com/EdwBaeza',
    linkedin: 'https://www.linkedin.com/in/edwinbaeza',
  },
  education: {
    degree: {
      en: 'B.S. in Computer Systems Engineering',
      es: 'Ingeniería en Sistemas Computacionales',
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
      en: 'Distributed Systems & Architecture',
      es: 'Sistemas Distribuidos y Arquitectura',
    },
    summary: {
      en: 'Designing modular microservices with DDD and Hexagonal Architecture in Go, balancing strict domain boundaries with pragmatic throughput and operational clarity.',
      es: 'Diseño de microservicios modulares con DDD y Arquitectura Hexagonal en Go, equilibrando límites claros de dominio con rendimiento y claridad operativa.',
    },
    tags: ['Go', 'Gin', 'gRPC', 'DDD', 'Hexagonal'],
  },
  {
    id: 'ai-engineering',
    index: '02',
    title: {
      en: 'AI-Assisted Engineering & Agents',
      es: 'Ingeniería Asistida por IA y Agentes',
    },
    summary: {
      en: 'Building deterministic, composable engineering workflows using MCP servers, reusable Skills, subagent topologies, multi-LLM orchestration, and custom Rust agents with Rig.',
      es: 'Construcción de flujos de ingeniería deterministas y componibles con servidores MCP, Skills reutilizables, topologías de subagentes, múltiples LLMs y agentes propios en Rust con Rig.',
    },
    tags: ['MCP', 'Skills', 'Subagents', 'Rust · Rig', 'Multi-LLM'],
  },
  {
    id: 'leadership',
    index: '03',
    title: {
      en: 'Technical Leadership & Web Craft',
      es: 'Liderazgo Técnico y Web Moderna',
    },
    summary: {
      en: 'Mentoring backend and frontend engineers, codifying maintainable engineering standards, and shipping hands-on React and TypeScript applications across SPA and SSR patterns.',
      es: 'Acompañamiento a equipos backend y frontend, estándares de mantenibilidad y desarrollo práctico con React y TypeScript en arquitecturas SPA y SSR.',
    },
    tags: ['Tech Lead', 'React', 'TypeScript', 'SPA & SSR', 'Standards'],
  },
  {
    id: 'data-cloud',
    index: '04',
    title: {
      en: 'Data Pipelines & Cloud Delivery',
      es: 'Datos y Entrega en la Nube',
    },
    summary: {
      en: 'Polyglot backend foundations spanning Python, Ruby, and SQL/NoSQL engines, backed by containerized workloads, GCP/AWS primitives, and automated CI/CD.',
      es: 'Base políglota en Python, Ruby y motores SQL/NoSQL, respaldada por contenedores, servicios en GCP/AWS y entrega continua automatizada.',
    },
    tags: ['PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'GCP · AWS'],
  },
];

export const BLUEPRINT_TABS: BlueprintTab[] = [
  {
    id: 'agent-workflow',
    filename: 'agent.workflow.ts',
    caption: {
      en: 'Composable AI-assisted engineering pipeline with strict tool contracts',
      es: 'Flujo componible de ingeniería asistida por IA con contratos estrictos de herramientas',
    },
    nodes: [
      {
        id: 'orchestrator',
        label: 'Orchestrator',
        meta: 'Claude · Codex · OpenCode',
        detail: {
          en: 'Routes engineering tasks across specialized models and scopes context per step.',
          es: 'Enruta tareas de ingeniería entre modelos especializados acotando el contexto por etapa.',
        },
      },
      {
        id: 'protocol',
        label: 'MCP + Skills',
        meta: 'Typed Tooling Layer',
        detail: {
          en: 'Encodes repeatable engineering standards, codebase memory, and safe repository actions.',
          es: 'Codifica estándares repetibles de ingeniería, memoria del código y acciones seguras.',
        },
      },
      {
        id: 'runtime',
        label: 'Custom Agents',
        meta: 'Rust + Rig · Subagents',
        detail: {
          en: 'Low-overhead autonomous workers in Rust executing isolated verification and analysis.',
          es: 'Workers autónomos de bajo overhead en Rust para análisis y verificación aislada.',
        },
      },
    ],
    snippet: `// Agentic workflow contract
const pipeline = compose({
  models: ["claude", "codex", "opencode"],
  protocols: ["mcp", "skills", "subagents"],
  runtime: "rust::rig",
  guardrails: ["typed-schemas", "tests", "human-review"],
});`,
  },
  {
    id: 'hex-service',
    filename: 'service.hex.go',
    caption: {
      en: 'DDD + Hexagonal boundary keeping domain logic independent from transport and storage',
      es: 'Frontera DDD + Hexagonal que aísla la lógica de dominio del transporte y almacenamiento',
    },
    nodes: [
      {
        id: 'inbound',
        label: 'Inbound Adapters',
        meta: 'gRPC · REST (Gin)',
        detail: {
          en: 'Thin transport handlers translating protocol payloads into domain commands.',
          es: 'Handlers delgados que traducen payloads de red en comandos de dominio.',
        },
      },
      {
        id: 'domain',
        label: 'Domain Core',
        meta: 'Entities · Use Cases',
        detail: {
          en: 'Zero framework coupling; pure business invariants verified with fast unit tests.',
          es: 'Sin acoplamiento a frameworks; invariantes puros validados con pruebas unitarias rápidas.',
        },
      },
      {
        id: 'outbound',
        label: 'Outbound Ports',
        meta: 'MongoDB · Postgres · Redis',
        detail: {
          en: 'Swappable persistence and cloud adapters deployed via Docker and GitHub Actions.',
          es: 'Adaptadores intercambiables de persistencia y nube desplegados con Docker y GitHub Actions.',
        },
      },
    ],
    snippet: `type OrderPort interface {
    Save(ctx context.Context, agg domain.Aggregate) error
}

// gRPC/HTTP -> UseCase -> Domain -> Port`,
  },
  {
    id: 'whoami',
    filename: 'whoami.json',
    caption: {
      en: 'Public engineering telemetry and current focus areas',
      es: 'Telemetría pública de ingeniería y áreas actuales de enfoque',
    },
    nodes: [
      {
        id: 'role',
        label: 'Technical Lead',
        meta: '8+ yrs · Remote',
        detail: {
          en: 'Leading backend & frontend engineers while staying hands-on in architecture and code.',
          es: 'Liderando equipos backend y frontend manteniéndome activo en arquitectura y código.',
        },
      },
      {
        id: 'languages',
        label: 'Core Languages',
        meta: 'Go · TypeScript · Rust · Python · Ruby',
        detail: {
          en: 'Choosing the right runtime per constraint: Go/Rust for services & agents, TS/React for web.',
          es: 'Eligiendo cada lenguaje según el problema: Go/Rust en servicios y agentes, TS/React en web.',
        },
      },
      {
        id: 'base',
        label: 'Mérida, MX',
        meta: 'UTC-6 · Async-first',
        detail: {
          en: 'Experienced collaborating with distributed product and engineering teams remotely.',
          es: 'Experiencia colaborando de forma remota con equipos distribuidos de producto e ingeniería.',
        },
      },
    ],
    snippet: `{
  "name": "Edwin Baeza",
  "role": "Technical Lead & Software Engineer",
  "focus": ["distributed-systems", "hexagonal-ddd", "ai-workflows"],
  "location": "Merida, Yucatan, MX (UTC-6)"
}`,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: '99minutos-lead',
    role: {
      en: 'Technical Lead',
      es: 'Technical Lead',
    },
    company: '99minutos',
    location: { en: 'Remote', es: 'Remoto' },
    period: { en: 'May 2024 — Present', es: 'Mayo 2024 — Actualidad' },
    current: true,
    summary: {
      en: 'Leading backend and frontend engineers, setting architecture and quality standards, and pioneering AI-assisted engineering workflows across the team.',
      es: 'Liderazgo de equipos backend y frontend, definición de estándares de arquitectura y calidad, y diseño de flujos de ingeniería asistidos por IA.',
    },
    highlights: {
      en: [
        'Architected modular microservices focused on performance, scalability, and long-term maintainability.',
        'Designed AI-assisted engineering workflows combining custom agents, Skills, MCP servers, and subagent architectures across Claude, Codex, and OpenCode.',
        'Built custom autonomous engineering agents in Rust using Rig.',
        'Contributed hands-on to modern React & TypeScript web applications (SPA and SSR) while mentoring engineers.',
      ],
      es: [
        'Arquitectura de microservicios modulares enfocados en rendimiento, escalabilidad y mantenibilidad.',
        'Diseño de flujos de ingeniería asistidos por IA con agentes propios, Skills, MCP y subagentes sobre Claude, Codex y OpenCode.',
        'Desarrollo de agentes personalizados en Rust utilizando Rig.',
        'Contribución práctica en aplicaciones web con React y TypeScript (SPA y SSR) junto al acompañamiento del equipo.',
      ],
    },
    stack: ['Go', 'Rust (Rig)', 'MCP / Agents', 'React', 'TypeScript', 'Microservices'],
  },
  {
    id: '99minutos-sr',
    role: {
      en: 'Senior Software Engineer',
      es: 'Ingeniero de Software Senior',
    },
    company: '99minutos',
    location: { en: 'Remote', es: 'Remoto' },
    period: { en: 'Jan 2023 — May 2024', es: 'Ene 2023 — Mayo 2024' },
    summary: {
      en: 'Engineered distributed backend services in Go alongside modern React/TypeScript interfaces on Google Cloud.',
      es: 'Desarrollo de servicios distribuidos en Go junto con interfaces modernas en React y TypeScript sobre Google Cloud.',
    },
    highlights: {
      en: [
        'Implemented DDD and Hexagonal Architecture microservices in Go (Gin) exposing gRPC and REST APIs.',
        'Automated build and delivery pipelines with Docker and GitHub Actions on Google Cloud and MongoDB.',
        'Delivered full-stack features across React, JavaScript, and TypeScript (SPA & SSR).',
      ],
      es: [
        'Implementación de microservicios con DDD y Arquitectura Hexagonal en Go (Gin) sobre gRPC y REST.',
        'Automatización de CI/CD con Docker y GitHub Actions en Google Cloud y MongoDB.',
        'Entrega de funcionalidades full-stack en React, JavaScript y TypeScript (SPA y SSR).',
      ],
    },
    stack: ['Go', 'Gin', 'gRPC', 'DDD + Hexagonal', 'MongoDB', 'GCP', 'React', 'GitHub Actions'],
  },
  {
    id: 'meru-lead',
    role: {
      en: 'Backend Lead',
      es: 'Backend Lead',
    },
    company: 'Meru Mx',
    location: { en: 'Remote', es: 'Remoto' },
    period: { en: 'Jan 2022 — Feb 2023', es: 'Ene 2022 — Feb 2023' },
    summary: {
      en: 'Guided technical execution, scoping, and cross-functional collaboration for marketplace platform teams.',
      es: 'Dirección técnica, planeación y coordinación entre ingeniería backend, frontend y QA en plataforma marketplace.',
    },
    highlights: {
      en: [
        'Led technical planning, estimation, and architecture breakdown aligned with marketplace business goals.',
        'Provided technical mentorship and day-to-day follow-up for backend, frontend, and QA engineers.',
      ],
      es: [
        'Planeación técnica, estimación y descomposición de arquitectura alineada a objetivos del marketplace.',
        'Seguimiento técnico y mentoría para ingenieros de backend, frontend y QA.',
      ],
    },
    stack: ['Technical Leadership', 'Architecture', 'Marketplace', 'Team Management'],
  },
  {
    id: 'meru-ruby',
    role: {
      en: 'Ruby Backend Developer',
      es: 'Desarrollador Backend Ruby',
    },
    company: 'Meru Mx',
    location: { en: 'Remote', es: 'Remoto' },
    period: { en: 'Jan 2021 — Jan 2022', es: 'Ene 2021 — Ene 2022' },
    summary: {
      en: 'Designed and delivered backend features and external service integrations with Ruby on Rails.',
      es: 'Diseño y desarrollo de servicios backend e integraciones externas con Ruby on Rails.',
    },
    highlights: {
      en: [
        'Built tested RESTful APIs and third-party integrations backed by PostgreSQL, Redis, and AWS.',
        'Containerized development and CI/CD workflows with Docker and Docker Compose.',
      ],
      es: [
        'Construcción de APIs REST probadas e integraciones con terceros sobre PostgreSQL, Redis y AWS.',
        'Entornos contenerizados y pipelines CI/CD con Docker y Docker Compose.',
      ],
    },
    stack: ['Ruby', 'Rails', 'PostgreSQL', 'Redis', 'AWS', 'Docker'],
  },
  {
    id: 'homie-data',
    role: {
      en: 'Data Engineer & Python Developer',
      es: 'Ingeniero de Datos y Desarrollador Python',
    },
    company: 'HOMIE MX',
    location: { en: 'Mérida, MX', es: 'Mérida, MX' },
    period: { en: 'Nov 2019 — Jan 2021', es: 'Nov 2019 — Ene 2021' },
    summary: {
      en: 'Built automated data ingestion pipelines, serverless ETL jobs, and internal analytics platforms.',
      es: 'Construcción de pipelines de ingesta automatizada, procesos ETL serverless y plataformas internas de analítica.',
    },
    highlights: {
      en: [
        'Automated multi-source data extraction and ETL workflows using Python, Bash, AWS Lambda, and S3.',
        'Developed internal web applications with Django / DRF and interactive dashboards with R Shiny.',
      ],
      es: [
        'Automatización de extracción de datos y ETL con Python, Bash, AWS Lambda y S3.',
        'Desarrollo de plataformas internas con Django / DRF y tableros analíticos con R Shiny.',
      ],
    },
    stack: ['Python', 'Django / DRF', 'ETL', 'AWS Lambda & S3', 'PostgreSQL', 'MongoDB', 'R Shiny'],
  },
  {
    id: 'early-career',
    role: {
      en: 'Backend Developer (.NET & Python)',
      es: 'Desarrollador Backend (.NET y Python)',
    },
    company: 'Advanced Consulting Solutions · Geolytics BI',
    location: { en: 'Mérida, MX', es: 'Mérida, MX' },
    period: { en: 'Nov 2018 — Nov 2019', es: 'Nov 2018 — Nov 2019' },
    summary: {
      en: 'Early engineering roles building REST services, web interfaces, and BI data pipelines.',
      es: 'Primeros roles de ingeniería creando servicios REST, interfaces web y pipelines de datos BI.',
    },
    highlights: {
      en: [
        'Built .NET / .NET Core REST APIs with SQL Server and Angular frontends at Advanced Consulting Solutions.',
        'Created automated extraction scripts, Django REST APIs, and metrics dashboards at Geolytics BI.',
      ],
      es: [
        'Desarrollo de APIs REST en .NET / .NET Core, SQL Server y Angular en Advanced Consulting Solutions.',
        'Scripts de extracción automatizada, APIs Django REST y tableros de métricas en Geolytics BI.',
      ],
    },
    stack: ['C#', '.NET Core', 'SQL Server', 'Angular', 'Python', 'Django', 'PostgreSQL'],
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: 'distributed',
    label: { en: 'Backend & Distributed', es: 'Backend y Distribuidos' },
    description: {
      en: 'Core production systems, service boundaries, and API contracts.',
      es: 'Sistemas productivos, límites de servicio y contratos de API.',
    },
    items: [
      {
        name: 'Go · Gin Gonic',
        detail: { en: 'Primary language for microservices & APIs', es: 'Lenguaje principal en microservicios y APIs' },
      },
      {
        name: 'DDD + Hexagonal',
        detail: { en: 'Ports & adapters, clean domain isolation', es: 'Puertos y adaptadores, dominio aislado' },
      },
      {
        name: 'gRPC & REST',
        detail: { en: 'High-throughput internal & external APIs', es: 'APIs internas y externas de alto rendimiento' },
      },
      {
        name: 'Ruby on Rails',
        detail: { en: 'Product backends & third-party integrations', es: 'Backends de producto e integraciones' },
      },
      {
        name: 'Python · Django / DRF',
        detail: { en: 'Web services, automation & internal tools', es: 'Servicios web, automatización y herramientas' },
      },
      {
        name: 'SOLID & Design Patterns',
        detail: { en: 'Maintainable team-scale architecture', es: 'Arquitectura mantenible a escala de equipo' },
      },
    ],
  },
  {
    id: 'ai',
    label: { en: 'AI & Agentic Systems', es: 'IA y Sistemas Agénticos' },
    description: {
      en: 'Tooling and workflows multiplying engineering velocity safely.',
      es: 'Herramientas y flujos que multiplican la velocidad de ingeniería con control.',
    },
    items: [
      {
        name: 'MCP & Skills',
        detail: { en: 'Structured tool protocols & reusable instructions', es: 'Protocolos de herramientas e instrucciones reutilizables' },
      },
      {
        name: 'Rust · Rig',
        detail: { en: 'Custom autonomous agents in Rust', es: 'Agentes autónomos personalizados en Rust' },
      },
      {
        name: 'Subagent Architectures',
        detail: { en: 'Delegated verification & parallel task graphs', es: 'Verificación delegada y grafos paralelos' },
      },
      {
        name: 'Multi-LLM Orchestration',
        detail: { en: 'Claude, Codex, OpenCode & specialized models', es: 'Claude, Codex, OpenCode y modelos especializados' },
      },
    ],
  },
  {
    id: 'frontend',
    label: { en: 'Frontend & Web', es: 'Frontend y Web' },
    description: {
      en: 'Hands-on modern interfaces built with strict types and performance.',
      es: 'Interfaces modernas con tipado estricto y alto rendimiento.',
    },
    items: [
      {
        name: 'React & TypeScript',
        detail: { en: 'Component systems & strict type safety', es: 'Sistemas de componentes y tipado estricto' },
      },
      {
        name: 'SPA & SSR',
        detail: { en: 'Client-driven and server-rendered architectures', es: 'Arquitecturas cliente y renderizado en servidor' },
      },
      {
        name: 'HTML, CSS & Tailwind',
        detail: { en: 'Accessible, responsive design systems', es: 'Sistemas de diseño accesibles y responsivos' },
      },
    ],
  },
  {
    id: 'data',
    label: { en: 'Data, Cloud & Delivery', es: 'Datos, Nube y CI/CD' },
    description: {
      en: 'Storage engines, pipelines, and automated cloud infrastructure.',
      es: 'Motores de datos, pipelines e infraestructura automatizada.',
    },
    items: [
      {
        name: 'PostgreSQL · MongoDB · Redis',
        detail: { en: 'Relational, document & caching layers', es: 'Capas relacionales, documentales y caché' },
      },
      {
        name: 'Google Cloud & AWS',
        detail: { en: 'Cloud workloads, Lambda & S3 pipelines', es: 'Cargas cloud, Lambda y pipelines en S3' },
      },
      {
        name: 'Docker & GitHub Actions',
        detail: { en: 'Containerized builds & automated CI/CD', es: 'Builds en contenedores y CI/CD automatizado' },
      },
      {
        name: 'ETL & Data Engineering',
        detail: { en: 'Automated ingestion, scraping & analytics', es: 'Ingesta automatizada, extracción y analítica' },
      },
    ],
  },
];
