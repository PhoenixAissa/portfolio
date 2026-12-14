import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({
    base: "./src/blog",
    pattern: "**/*.md",
  }),
  schema: ({ image }) =>
    z.object({
      slug: z.string(),
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      coverImage: image(),
      readingRate: z.number(),
    }),
});

const projects = defineCollection({
  loader: glob({
    base: "./src/projects",
    pattern: "**/*.json",
  }),
  schema: z.object({
    slug: z.string(),
    name: z.string(),
    description: z.string(),
    link: z.string().optional(),
    images: z.array(z.string()),
    details: z.string(),
    youtubeId: z.string().optional(),
  }),
});

export const collections = { blog, projects };
