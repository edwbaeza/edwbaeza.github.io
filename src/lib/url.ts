export const SITE_URL = 'https://edwbaeza.github.io';
export const BASE_PATH = '/blog';

/**
 * Joins a site-relative path with the configured GitHub Pages base path.
 * Preserves external URLs, mailto links, and bare hash anchors unchanged.
 */
export function withBase(path: string, base: string = BASE_PATH): string {
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  if (normalizedPath === '/') {
    return `${normalizedBase}/`;
  }

  return `${normalizedBase}${normalizedPath}`;
}

export function getCanonicalUrl(pathname: string, site: string = SITE_URL): string {
  const normalizedSite = site.endsWith('/') ? site.slice(0, -1) : site;
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${normalizedSite}${normalizedPath}`;
}
