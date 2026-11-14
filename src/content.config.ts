import { defineCollection, z } from "astro:content";

const community = defineCollection({
  schema: z.object({})
});

export const collections = {
  community
};