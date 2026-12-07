import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '@/data/profile';
import { withBase } from '@/lib/url';

export interface CommandWritingItem {
  title: string;
  href: string;
  tags: string[];
}

export async function getWritingByLocale(locale: Locale): Promise<CollectionEntry<'writing'>[]> {
  const entries = await getCollection(
    'writing',
    ({ data }) => data.locale === locale && !data.draft,
  );
  return entries.sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime(),
  );
}

export function getNoteHref(locale: Locale, slug: string): string {
  return locale === 'en' ? withBase(`/writing/${slug}/`) : withBase(`/es/writing/${slug}/`);
}

export function toCommandWritingItems(
  locale: Locale,
  posts: CollectionEntry<'writing'>[],
): CommandWritingItem[] {
  return posts.map((post) => ({
    title: post.data.title,
    href: getNoteHref(locale, post.data.noteSlug),
    tags: post.data.tags,
  }));
}
