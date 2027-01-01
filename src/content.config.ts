import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const principal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/principal' }),
  schema: z.object({
    body: z.string().optional(),
  }),
});

export const collections = { principal };
