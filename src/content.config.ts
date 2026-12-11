import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// sitereal content type: team
const team = defineCollection({
  loader: glob({ base: './src/content/team', pattern: '*.{md,mdx,json}' }),
  schema: z.looseObject({
    id: z.string().optional(),
    title: z.string().optional(),
    slug: z.string().optional(),
    headshot: z.string().optional(),
    department: z.string().optional(),
    bio: z.string().optional(),
    created: z.string().optional(),
    order: z.number().optional(),
    draft: z.boolean().optional(),
  }),
});

export const collections = {
  team,
};
