import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { CATEGORIES } from "./consts";

const summary = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  draft: z.boolean().default(false),
});

const validDates = (entry: { date: Date; updated?: Date }) =>
  !entry.updated || entry.updated >= entry.date;
const dateError = { message: "updated must be on or after date", path: ["updated"] };

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: summary.extend({
    category: z.enum(CATEGORIES),
    kind: z.enum(["Reading note", "Research report"]),
  }).refine(validDates, dateError),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: summary.extend({
    tags: z.array(z.string()).min(1),
    featuredOrder: z.number().int().positive().optional(),
    repoURL: z.url({ protocol: /^https$/ }).optional(),
  }).refine(validDates, dateError),
});

const knowledge = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/knowledge" }),
  schema: summary.extend({
    category: z.enum(CATEGORIES),
    topic: z.string().trim().min(1),
    order: z.number().int().positive().default(1000),
    prerequisites: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
  }).refine(validDates, dateError),
});

export const collections = { blog, projects, knowledge };
