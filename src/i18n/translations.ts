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
  };
  sections: {
    focus: { index: string; title: string };
    experience: { index: string; title: string; educationLabel: string };
    stack: { index: string; title: string; allFilter: string };
    writing: {
      index: string;
      title: string;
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
    rights: string;
  };
}

export const TRANSLATIONS: Record<Locale, Dictionary> = {
  en: {
    meta: {
      siteTitle: 'Edwin Baeza — Technical Lead & Software Engineer',
      siteDescription:
        'Technical Lead & Software Engineer. 8+ years in Go distributed systems, React/TypeScript, and AI-assisted engineering.',
      writingTitle: 'Notes — Edwin Baeza',
      writingDescription:
        'Engineering notes on distributed systems, Go architecture, and AI-assisted workflows.',
    },
    nav: {
      focus: 'Focus',
      experience: 'Experience',
      stack: 'Stack',
      writing: 'Notes',
      contact: 'Connect',
      commandHint: 'Command menu',
      switchLocaleLabel: 'Cambiar a Español',
      toggleThemeLabel: 'Toggle theme',
      skipToContent: 'Skip to content',
    },
    hero: {
      kicker: 'Technical Lead · Software Engineer',
      primaryCta: 'Get in touch',
      secondaryCta: 'Notes',
      copyEmail: 'Copy email',
      emailCopied: 'Copied',
    },
    sections: {
      focus: {
        index: '01 / FOCUS',
        title: 'Core domains',
      },
      experience: {
        index: '02 / EXPERIENCE',
        title: 'Trajectory',
        educationLabel: 'Education',
      },
      stack: {
        index: '03 / STACK',
        title: 'Capabilities',
        allFilter: 'All',
      },
      writing: {
        index: '04 / NOTES',
        title: 'Writing',
        readNote: 'Read',
        allNotes: 'All notes',
        backToNotes: 'All notes',
        backHome: 'Home',
        minRead: 'min',
        rssLabel: 'RSS',
      },
      contact: {
        index: '05 / CONNECT',
        title: 'Let’s talk.',
        emailButton: 'Email',
        copyButton: 'Copy',
        copiedToast: 'Copied',
      },
    },
    commandPalette: {
      placeholder: 'Search sections, notes, or actions...',
      empty: 'No matches.',
      groups: {
        navigate: 'Navigate',
        writing: 'Notes',
        actions: 'Actions',
      },
      actions: {
        copyEmail: 'Copy email',
        toggleTheme: 'Toggle theme',
        switchLanguage: 'Switch to Español',
        openGithub: 'GitHub',
        openLinkedin: 'LinkedIn',
      },
      footerHint: '↑↓ navigate · ↵ select · esc close',
    },
    footer: {
      rights: 'Edwin Baeza',
    },
  },
  es: {
    meta: {
      siteTitle: 'Edwin Baeza — Technical Lead e Ingeniero de Software',
      siteDescription:
        'Technical Lead e Ingeniero de Software. 8+ años en sistemas distribuidos en Go, React/TypeScript e ingeniería con IA.',
      writingTitle: 'Notas — Edwin Baeza',
      writingDescription:
        'Notas técnicas sobre sistemas distribuidos, arquitectura en Go y flujos de ingeniería con IA.',
    },
    nav: {
      focus: 'Enfoque',
      experience: 'Experiencia',
      stack: 'Stack',
      writing: 'Notas',
      contact: 'Contacto',
      commandHint: 'Comandos',
      switchLocaleLabel: 'Switch to English',
      toggleThemeLabel: 'Cambiar tema',
      skipToContent: 'Ir al contenido',
    },
    hero: {
      kicker: 'Technical Lead · Ingeniero de Software',
      primaryCta: 'Contacto',
      secondaryCta: 'Notas',
      copyEmail: 'Copiar correo',
      emailCopied: 'Copiado',
    },
    sections: {
      focus: {
        index: '01 / ENFOQUE',
        title: 'Áreas clave',
      },
      experience: {
        index: '02 / EXPERIENCIA',
        title: 'Trayectoria',
        educationLabel: 'Formación',
      },
      stack: {
        index: '03 / STACK',
        title: 'Capacidades',
        allFilter: 'Todo',
      },
      writing: {
        index: '04 / NOTAS',
        title: 'Escritos',
        readNote: 'Leer',
        allNotes: 'Ver todas',
        backToNotes: 'Todas las notas',
        backHome: 'Inicio',
        minRead: 'min',
        rssLabel: 'RSS',
      },
      contact: {
        index: '05 / CONTACTO',
        title: 'Hablemos.',
        emailButton: 'Correo',
        copyButton: 'Copiar',
        copiedToast: 'Copiado',
      },
    },
    commandPalette: {
      placeholder: 'Buscar secciones, notas o acciones...',
      empty: 'Sin resultados.',
      groups: {
        navigate: 'Navegar',
        writing: 'Notas',
        actions: 'Acciones',
      },
      actions: {
        copyEmail: 'Copiar correo',
        toggleTheme: 'Cambiar tema',
        switchLanguage: 'Switch to English',
        openGithub: 'GitHub',
        openLinkedin: 'LinkedIn',
      },
      footerHint: '↑↓ navegar · ↵ abrir · esc cerrar',
    },
    footer: {
      rights: 'Edwin Baeza',
    },
  },
};

export function t(locale: Locale): Dictionary {
  return TRANSLATIONS[locale];
}
