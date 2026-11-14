import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const community = defineCollection({
  schema: z.object({
    title: z.string(),
    author: z.string(),
    description: z.string(),
    published: z.date(),
  }),
});

export const collections = {
  community,
};