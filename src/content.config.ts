import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    publishDate: z.coerce.date().optional(),
    heroImage: z.string(),
    thumbnail: z.string().optional(), // Made strictly optional as requested
    impact: z.string().optional(),
    metrics: z.array(z.object({
      label: z.string(),
      value: z.string()
    })).optional(),
  }),
});

const vault = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/vault" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    category: z.string().optional(),
    excerpt: z.string(),
    publishDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    duration: z.string().optional(),
    tools: z.array(z.object({
      name: z.string(),
      icon: z.string().optional()
    })).optional(),
    image: z.string().optional(), // Main thumbnail
    icon: z.string().optional(), // Icon next to title
  }),
});

export const collections = {
  projects: projects,
  vault: vault,
};
