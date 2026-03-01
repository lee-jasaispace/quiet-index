import { defineCollection, z } from 'astro:content';

const entries = defineCollection({
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    type: z.enum(['Seminars', 'Curatorial', 'Philosophy']),
    excerpt: z.string().optional(),
    featured: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
  })
});

export const collections = { entries };