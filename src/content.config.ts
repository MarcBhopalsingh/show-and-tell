import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    // Optional thumbnail, e.g. `cover: ./plannet.png` next to the .md file.
    cover: image().optional(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    date: z.coerce.date(),
    featured: z.boolean().default(false),
    link: z.url().optional(),
    repo: z.url().optional(),
  }),
});

export const collections = { projects };
