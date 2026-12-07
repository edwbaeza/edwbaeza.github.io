import type { Locale } from '@/data/profile';

export interface Dictionary {
  meta: {
    siteTitle: string;
    siteDescription: string;
    writingTitle: string;
    writingDescription: string;
  };
  nav: {
    focus: string;
    experience: string;
    stack: string;
    projects: string;
    writing: string;
    contact: string;
    commandHint: string;
    switchLocaleLabel: string;
    toggleThemeLabel: string;
    skipToContent: string;
  };
  hero: {
    kicker: string;
    primaryCta: string;
    secondaryCta: string;
    copyEmail: string;
    emailCopied: string;
    blueprintLabel: string;
    localTime: string;
  };
  sections: {
    focus: { index: string; title: string; subtitle: string };
    experience: { index: string; title: string; subtitle: string; educationLabel: string };
    stack: { index: string; title: string; subtitle: string; allFilter: string };
    projects: {
      index: string;
      title: string;
      subtitle: string;
      allFilter: string;
      viewAllGithub: string;
      liveLabel: string;
      codeLabel: string;
      updatedLabel: string;
      noDescription: string;
    };
    writing: {
      index: string;
      title: string;
      subtitle: string;
      readNote: string;
      allNotes: string;
      backToNotes: string;
      backHome: string;
      minRead: string;
      rssLabel: string;
    };
    contact: {
      index: string;
      title: string;
      subtitle: string;
      emailButton: string;
      copyButton: string;
      copiedToast: string;
    };
  };
  commandPalette: {
    placeholder: string;
    empty: string;
    groups: {
      navigate: string;
      writing: string;
      actions: string;
    };
    actions: {
      copyEmail: string;
      toggleTheme: string;
      switchLanguage: string;
      openGithub: string;
      openLinkedin: string;
    };
    footerHint: string;
  };
  footer: {
    builtWith: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Locale, Dictionary> = {
  en: {
    meta: {
      siteTitle: 'Edwin Baeza — Technical Lead & Software Engineer',
      siteDescription:
        'Technical Lead & Software Engineer with 8+ years specializing in Go distributed systems, Hexagonal Architecture, React/TypeScript, and AI-assisted engineering workflows.',
      writingTitle: 'Engineering Notes — Edwin Baeza',
      writingDescription:
        'Architecture notes on distributed systems, Hexagonal Go services, and AI-assisted engineering workflows.',
    },
    nav: {
      focus: 'Focus',
      experience: 'Experience',
      stack: 'Stack',
      projects: 'Open Source',
      writing: 'Writing',
      contact: 'Connect',
      commandHint: 'Command menu',
      switchLocaleLabel: 'Cambiar a Español',
      toggleThemeLabel: 'Toggle color theme',
      skipToContent: 'Skip to content',
    },
    hero: {
      kicker: 'Technical Lead · Distributed Systems & AI Workflows',
      primaryCta: 'Explore work',
      secondaryCta: 'Read notes',
      copyEmail: 'Copy email',
      emailCopied: 'Email copied',
      blueprintLabel: 'Interactive systems blueprint',
      localTime: 'Local time',
    },
    sections: {
      focus: {
        index: '01 / FOCUS',
        title: 'Where systems engineering meets agentic workflows.',
        subtitle:
          'Four domains I operate in daily — from resilient Go backends and engineering standards to custom Rust agents.',
      },
      experience: {
        index: '02 / EXPERIENCE',
        title: 'Career trajectory',
        subtitle:
          'Over 8 years progressing from data pipelines and backend engineering into technical leadership across distributed teams.',
        educationLabel: 'Education',
      },
      stack: {
        index: '03 / ARCHITECTURE & STACK',
        title: 'Capabilities matrix',
        subtitle:
          'Tools and architectural disciplines grouped by domain — chosen for clarity, throughput, and long-term maintainability.',
        allFilter: 'All domains',
      },
      projects: {
        index: '04 / OPEN SOURCE',
        title: 'Public repositories',
        subtitle:
          'Automatically synced from GitHub at build time. Filter by language to explore code and experiments.',
        allFilter: 'All',
        viewAllGithub: 'View full GitHub profile',
        liveLabel: 'Live',
        codeLabel: 'Source',
        updatedLabel: 'Updated',
        noDescription: 'Public repository on GitHub.',
      },
      writing: {
        index: '05 / WRITING',
        title: 'Engineering notes',
        subtitle:
          'Concise essays on backend architecture, Go services, and practical AI-assisted software engineering.',
        readNote: 'Read note',
        allNotes: 'All notes',
        backToNotes: 'All engineering notes',
        backHome: 'Back to home',
        minRead: 'min read',
        rssLabel: 'RSS Feed',
      },
      contact: {
        index: '06 / CONNECT',
        title: 'Let’s talk engineering.',
        subtitle:
          'Interested in distributed systems, AI-assisted engineering workflows, or technical leadership? Reach out directly.',
        emailButton: 'Send email',
        copyButton: 'Copy address',
        copiedToast: 'Copied to clipboard',
      },
    },
    commandPalette: {
      placeholder: 'Jump to section, note, or action...',
      empty: 'No matching commands.',
      groups: {
        navigate: 'Navigate',
        writing: 'Engineering Notes',
        actions: 'Quick Actions',
      },
      actions: {
        copyEmail: 'Copy email address',
        toggleTheme: 'Toggle dark / light theme',
        switchLanguage: 'Switch language to Español',
        openGithub: 'Open GitHub (@EdwBaeza)',
        openLinkedin: 'Open LinkedIn profile',
      },
      footerHint: '↑↓ navigate · ↵ select · esc close',
    },
    footer: {
      builtWith: 'Built with Astro, TypeScript & Tailwind · Deployed via GitHub Actions',
      rights: 'Edwin Baeza',
    },
  },
  es: {
    meta: {
      siteTitle: 'Edwin Baeza — Technical Lead e Ingeniero de Software',
      siteDescription:
        'Technical Lead e Ingeniero de Software con más de 8 años de experiencia en sistemas distribuidos en Go, Arquitectura Hexagonal, React/TypeScript y flujos de ingeniería asistidos por IA.',
      writingTitle: 'Notas de Ingeniería — Edwin Baeza',
      writingDescription:
        'Notas técnicas sobre sistemas distribuidos, servicios hexagonales en Go y flujos de ingeniería asistidos por IA.',
    },
    nav: {
      focus: 'Enfoque',
      experience: 'Experiencia',
      stack: 'Stack',
      projects: 'Open Source',
      writing: 'Notas',
      contact: 'Contacto',
      commandHint: 'Paleta de comandos',
      switchLocaleLabel: 'Switch to English',
      toggleThemeLabel: 'Cambiar tema de color',
      skipToContent: 'Ir al contenido',
    },
    hero: {
      kicker: 'Technical Lead · Sistemas Distribuidos y Flujos con IA',
      primaryCta: 'Ver trayectoria',
      secondaryCta: 'Leer notas',
      copyEmail: 'Copiar correo',
      emailCopied: 'Correo copiado',
      blueprintLabel: 'Plano interactivo de sistemas',
      localTime: 'Hora local',
    },
    sections: {
      focus: {
        index: '01 / ENFOQUE',
        title: 'Donde la ingeniería de sistemas se une a los flujos agénticos.',
        subtitle:
          'Cuatro áreas en las que trabajo a diario — desde backends resilientes en Go y estándares de equipo hasta agentes propios en Rust.',
      },
      experience: {
        index: '02 / EXPERIENCIA',
        title: 'Trayectoria profesional',
        subtitle:
          'Más de 8 años evolucionando desde pipelines de datos e ingeniería backend hacia el liderazgo técnico en equipos distribuidos.',
        educationLabel: 'Formación',
      },
      stack: {
        index: '03 / ARQUITECTURA Y STACK',
        title: 'Matriz de capacidades',
        subtitle:
          'Herramientas y disciplinas agrupadas por dominio — elegidas por claridad, rendimiento y mantenibilidad.',
        allFilter: 'Todos los dominios',
      },
      projects: {
        index: '04 / OPEN SOURCE',
        title: 'Repositorios públicos',
        subtitle:
          'Sincronizados automáticamente desde GitHub en tiempo de build. Filtra por lenguaje para explorar el código.',
        allFilter: 'Todos',
        viewAllGithub: 'Ver perfil completo en GitHub',
        liveLabel: 'Demo',
        codeLabel: 'Código',
        updatedLabel: 'Actualizado',
        noDescription: 'Repositorio público en GitHub.',
      },
      writing: {
        index: '05 / NOTAS',
        title: 'Notas de ingeniería',
        subtitle:
          'Artículos breves sobre arquitectura backend, servicios en Go e ingeniería de software asistida por IA.',
        readNote: 'Leer nota',
        allNotes: 'Todas las notas',
        backToNotes: 'Todas las notas de ingeniería',
        backHome: 'Volver al inicio',
        minRead: 'min de lectura',
        rssLabel: 'Feed RSS',
      },
      contact: {
        index: '06 / CONTACTO',
        title: 'Hablemos de ingeniería.',
        subtitle:
          '¿Te interesan los sistemas distribuidos, los flujos de ingeniería con IA o el liderazgo técnico? Escríbeme directo.',
        emailButton: 'Enviar correo',
        copyButton: 'Copiar correo',
        copiedToast: 'Copiado al portapapeles',
      },
    },
    commandPalette: {
      placeholder: 'Ir a sección, nota o acción...',
      empty: 'Sin comandos coincidentes.',
      groups: {
        navigate: 'Navegar',
        writing: 'Notas de Ingeniería',
        actions: 'Acciones Rápidas',
      },
      actions: {
        copyEmail: 'Copiar dirección de correo',
        toggleTheme: 'Cambiar tema oscuro / claro',
        switchLanguage: 'Switch language to English',
        openGithub: 'Abrir GitHub (@EdwBaeza)',
        openLinkedin: 'Abrir perfil de LinkedIn',
      },
      footerHint: '↑↓ navegar · ↵ seleccionar · esc cerrar',
    },
    footer: {
      builtWith: 'Construido con Astro, TypeScript y Tailwind · Desplegado con GitHub Actions',
      rights: 'Edwin Baeza',
    },
  },
};

export function t(locale: Locale): Dictionary {
  return TRANSLATIONS[locale];
}
