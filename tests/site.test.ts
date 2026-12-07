import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BLUEPRINT_TABS, CAPABILITY_GROUPS, EXPERIENCE, PROFILE } from '@/data/profile';
import { TRANSLATIONS } from '@/i18n/translations';
import { normalizeAndFilterRepos } from '@/lib/github';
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
  it('prefixes internal routes with /blog base path', () => {
    expect(withBase('/')).toBe('/blog/');
    expect(withBase('/es/')).toBe('/blog/es/');
    expect(withBase('/writing/hexagonal-go-microservices/')).toBe(
      '/blog/writing/hexagonal-go-microservices/',
    );
    expect(withBase('favicon.svg')).toBe('/blog/favicon.svg');
  });

  it('leaves external links, mailto, and hashes untouched', () => {
    expect(withBase('https://github.com/EdwBaeza')).toBe('https://github.com/EdwBaeza');
    expect(withBase('mailto:edwinbaeza05@gmail.com')).toBe('mailto:edwinbaeza05@gmail.com');
    expect(withBase('#experience')).toBe('#experience');
  });

  it('builds canonical URLs cleanly', () => {
    expect(getCanonicalUrl('/blog/')).toBe('https://edwbaeza.github.io/blog/');
    expect(getCanonicalUrl('blog/es/')).toBe('https://edwbaeza.github.io/blog/es/');
  });
});

describe('GitHub repository normalization', () => {
  it('filters forks and archived repos and sorts by stars then recency', () => {
    const result = normalizeAndFilterRepos([
      {
        id: 1,
        name: 'forked-repo',
        html_url: 'https://github.com/EdwBaeza/forked-repo',
        updated_at: '2026-06-01T00:00:00Z',
        fork: true,
        stargazers_count: 50,
      },
      {
        id: 2,
        name: 'archived-repo',
        html_url: 'https://github.com/EdwBaeza/archived-repo',
        updated_at: '2026-06-01T00:00:00Z',
        archived: true,
        stargazers_count: 20,
      },
      {
        id: 3,
        name: 'older-starred',
        html_url: 'https://github.com/EdwBaeza/older-starred',
        updated_at: '2024-01-01T00:00:00Z',
        language: 'Go',
        stargazers_count: 5,
      },
      {
        id: 4,
        name: 'recent-zero',
        html_url: 'https://github.com/EdwBaeza/recent-zero',
        updated_at: '2026-05-01T00:00:00Z',
        language: 'Rust',
        stargazers_count: 0,
      },
      {
        id: 5,
        name: 'older-zero',
        html_url: 'https://github.com/EdwBaeza/older-zero',
        updated_at: '2025-05-01T00:00:00Z',
        language: 'TypeScript',
        stargazers_count: 0,
      },
    ]);

    expect(result.map((r) => r.name)).toEqual([
      'older-starred',
      'recent-zero',
      'older-zero',
    ]);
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
      EXPERIENCE,
      CAPABILITY_GROUPS,
      BLUEPRINT_TABS,
    });
    expect(serialized).not.toContain('9994169040');
  });

  it('keeps EN and ES engineering notes in parity', () => {
    const enFiles = readdirSync(join(process.cwd(), 'src/content/writing/en')).sort();
    const esFiles = readdirSync(join(process.cwd(), 'src/content/writing/es')).sort();
    expect(enFiles.length).toBeGreaterThan(0);
    expect(esFiles).toEqual(enFiles);
  });
});
