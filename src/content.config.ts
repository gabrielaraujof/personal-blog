import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // Articles are written in English. Only the archive is in Portuguese.
    lang: z.enum(['en', 'pt']).default('en'),
    archived: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
