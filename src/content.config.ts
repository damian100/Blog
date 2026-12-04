import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { CATEGORIES } from "./consts";

const summary = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.coerce.date(),
  draft: z.boolean().default(false),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: summary.extend({
    category: z.enum(CATEGORIES),
    kind: z.enum(["Reading note", "Research report"]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: summary.extend({
    tags: z.array(z.string()).min(1),
    featuredOrder: z.number().int().positive().optional(),
    repoURL: z.url({ protocol: /^https$/ }).optional(),
  }),
});

export const collections = { blog, projects };
