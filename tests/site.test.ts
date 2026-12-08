import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CAPABILITY_GROUPS, CASE_STUDIES, EXPERIENCE, FOCUS_PILLARS, PROFILE } from '@/data/profile';
import { TRANSLATIONS } from '@/i18n/translations';
import { getCanonicalUrl, withBase } from '@/lib/url';

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj)
    .flatMap(([key, value]) => {
      const path = prefix ? `${prefix}.${key}` : key;
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        return collectKeys(value as Record<string, unknown>, path);
      }
      return [path];
    })
    .sort();
}

describe('URL helpers', () => {
  it('resolves internal routes cleanly at the root base path', () => {
    expect(withBase('/')).toBe('/');
    expect(withBase('/es/')).toBe('/es/');
    expect(withBase('/writing/hexagonal-go-microservices/')).toBe(
      '/writing/hexagonal-go-microservices/',
    );
    expect(withBase('favicon.svg')).toBe('/favicon.svg');
    expect(withBase('/es/', '/custom')).toBe('/custom/es/');
  });

  it('leaves external links, mailto, and hashes untouched', () => {
    expect(withBase('https://github.com/EdwBaeza')).toBe('https://github.com/EdwBaeza');
    expect(withBase('mailto:edwinbaeza05@gmail.com')).toBe('mailto:edwinbaeza05@gmail.com');
    expect(withBase('#experience')).toBe('#experience');
  });

  it('builds canonical URLs cleanly', () => {
    expect(getCanonicalUrl('/')).toBe('https://edwbaeza.github.io/');
    expect(getCanonicalUrl('es/')).toBe('https://edwbaeza.github.io/es/');
  });
});

describe('i18n and privacy invariants', () => {
  it('maintains identical translation keys across EN and ES', () => {
    expect(collectKeys(TRANSLATIONS.en as unknown as Record<string, unknown>)).toEqual(
      collectKeys(TRANSLATIONS.es as unknown as Record<string, unknown>),
    );
  });

  it('does not expose private phone numbers anywhere in public profile data', () => {
    const serialized = JSON.stringify({
      PROFILE,
      FOCUS_PILLARS,
      CASE_STUDIES,
      EXPERIENCE,
      CAPABILITY_GROUPS,
    });
    expect(serialized).not.toContain('9994169040');
  });

  it('ships public OG card and sanitized PDF CV assets', () => {
    expect(existsSync(join(process.cwd(), 'public/og-card.png'))).toBe(true);
    expect(existsSync(join(process.cwd(), 'public', PROFILE.cvPath.slice(1)))).toBe(true);
  });

  it('keeps EN and ES engineering notes in parity', () => {
    const enFiles = readdirSync(join(process.cwd(), 'src/content/writing/en')).sort();
    const esFiles = readdirSync(join(process.cwd(), 'src/content/writing/es')).sort();
    expect(enFiles.length).toBeGreaterThan(0);
    expect(esFiles).toEqual(enFiles);
  });
});
