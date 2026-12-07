import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    noteSlug: z.string(),
    locale: z.enum(['en', 'es']),
    publishedAt: z.coerce.date(),
    readingMinutes: z.number().int().positive(),
    tags: z.array(z.string()).min(1).max(5),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing };
