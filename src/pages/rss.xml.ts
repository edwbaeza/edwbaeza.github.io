import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { PROFILE } from '@/data/profile';
import { getNoteHref, getWritingByLocale } from '@/lib/writing';
import { BASE_PATH, SITE_URL } from '@/lib/url';

export async function GET(context: APIContext) {
  const posts = await getWritingByLocale('en');
  const siteRoot = new URL(`${BASE_PATH}/`, context.site ?? SITE_URL).toString();

  return rss({
    title: `${PROFILE.name} — Engineering Notes`,
    description: PROFILE.headline.en,
    site: siteRoot,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      link: getNoteHref('en', post.data.noteSlug),
    })),
    customData: '<language>en-us</language>',
  });
}
