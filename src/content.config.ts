import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const services = defineCollection({
    loader: glob({
        pattern: '**/*.md', base: './src/content/services'
    }),
    schema: z.object({
        title: z.string(),
        tagline: z.string(),
        cta: z.string(),
        ctaUrl: z.string(),
        order: z.number(),
    }),
});

const hero = defineCollection({
  loader: glob({ pattern: 'hero.md', base: './src/content/sections' }),
  schema: z.object({
    eyebrow: z.string(),
    heading: z.string(),
    primaryCta: z.string(),
    primaryUrl: z.string(),
    secondaryCta: z.string(),
    secondaryUrl: z.string(),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: 'about.md', base: './src/content/sections' }),
  schema: z.object({
    heading: z.string(),
    photo: z.string(),
    photoAlt: z.string(),
    name: z.string(),
    title: z.string(),
  }),
});

export const collections = { services, hero, about };