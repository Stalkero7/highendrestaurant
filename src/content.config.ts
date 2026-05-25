// src/content.config.ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro:schema';

const menu = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/menu" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    price: z.number(),
    category: z.string(),
    image: z.string(),
  }),
});

const siteConfig = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/config" }),
  schema: z.object({
    heroTitle: z.string(),
    heroDescription: z.string(),
    contactEmail: z.string().email(),
    contactPhone: z.string(),
    contactAddress: z.string(),
    calendlyUrl: z.string().url().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    starter: z.string(),
    main_course: z.string(),
    dessert: z.string(),
    price: z.number(),
    image: z.string().optional(),
    published: z.boolean().default(true),
  }),
});

export const collections = {
  menu,
  blog,
  siteConfig,
};
