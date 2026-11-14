import { defineCollection, z } from "astro:content";

const community = defineCollection({
  schema: z.object({
    title: z.string(),
    author: z.string(),
    difficulty: z.string().optional(),
    version: z.string().optional()
  })
});

const guides = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string()
  })
});

export const collections = {
  community,
  guides
};