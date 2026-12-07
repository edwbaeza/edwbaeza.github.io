export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  updatedAt: string;
  isFork: boolean;
  isArchived: boolean;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  description?: string | null;
  html_url: string;
  homepage?: string | null;
  language?: string | null;
  stargazers_count?: number;
  forks_count?: number;
  topics?: string[];
  updated_at: string;
  fork?: boolean;
  archived?: boolean;
}

export const GITHUB_USERNAME = 'EdwBaeza';

const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: 'blog',
    description: 'Personal engineering site, architecture notes, and interactive portfolio built with Astro and TypeScript.',
    htmlUrl: 'https://github.com/EdwBaeza/blog',
    homepage: 'https://edwbaeza.github.io/blog/',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    topics: ['astro', 'tailwindcss', 'portfolio'],
    updatedAt: '2026-01-01T00:00:00Z',
    isFork: false,
    isArchived: false,
  },
];

export function normalizeAndFilterRepos(rawRepos: RawGitHubRepo[], limit = 9): GitHubRepo[] {
  return rawRepos
    .filter((repo) => !repo.fork && !repo.archived)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description?.trim() || null,
      htmlUrl: repo.html_url,
      homepage: repo.homepage?.trim() || null,
      language: repo.language || null,
      stars: repo.stargazers_count ?? 0,
      forks: repo.forks_count ?? 0,
      topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 4) : [],
      updatedAt: repo.updated_at,
      isFork: Boolean(repo.fork),
      isArchived: Boolean(repo.archived),
    }))
    .sort((a, b) => {
      if (b.stars !== a.stars) return b.stars - a.stars;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    })
    .slice(0, limit);
}

let cachedRepos: Promise<GitHubRepo[]> | null = null;

/**
 * Fetches public repositories at build time so visitors never hit browser
 * GitHub API rate limits. Falls back cleanly when offline.
 */
export async function getPublicRepositories(limit = 9): Promise<{
  repos: GitHubRepo[];
  source: 'live' | 'fallback';
}> {
  if (!cachedRepos) {
    cachedRepos = (async () => {
      const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'edwin-baeza-portfolio-build',
      };

      const token = process.env.GITHUB_TOKEN;
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);

      try {
        const response = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30&type=owner`,
          { headers, signal: controller.signal },
        );

        if (!response.ok) {
          return [];
        }

        const data = (await response.json()) as RawGitHubRepo[];
        if (!Array.isArray(data)) {
          return [];
        }

        return normalizeAndFilterRepos(data, 18);
      } catch {
        return [];
      } finally {
        clearTimeout(timeout);
      }
    })();
  }

  const repos = await cachedRepos;
  if (repos.length === 0) {
    return { repos: FALLBACK_REPOS.slice(0, limit), source: 'fallback' };
  }

  return { repos: repos.slice(0, limit), source: 'live' };
}
