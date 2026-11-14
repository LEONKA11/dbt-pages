import { defineCollection, z } from "astro:content";

const community = defineCollection({
  schema: z.object({
    title: z.string(),
    author: z.string(),
    description: z.string(),
    published: z.string(),
  }),
});

export const collections = {
  community,
};