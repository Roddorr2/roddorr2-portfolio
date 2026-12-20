import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    domain: z.string().min(1),
    constant: z.string().min(1),
    role: z.string().min(1).optional(),
    status: z.string().min(1),
    stack: z.array(z.string().min(1)).min(1),
    featured: z.boolean().default(true),
    order: z.number().int().positive(),
    highlights: z.array(z.string().min(1)).min(1),
    repoUrl: z.url().optional(),
    demoUrl: z.url().optional(),
    docsUrl: z.url().optional(),
  }),
});

export const collections = { projects };
