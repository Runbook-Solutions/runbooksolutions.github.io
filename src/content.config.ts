import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const metadataDefinition = () =>
  z
    .object({
      title: z.string().optional(),
      ignoreTitleTemplate: z.boolean().optional(),

      canonical: z.url().optional(),

      robots: z
        .object({
          index: z.boolean().optional(),
          follow: z.boolean().optional(),
        })
        .optional(),

      description: z.string().optional(),

      openGraph: z
        .object({
          url: z.string().optional(),
          siteName: z.string().optional(),
          images: z
            .array(
              z.object({
                url: z.string(),
                width: z.number().optional(),
                height: z.number().optional(),
              })
            )
            .optional(),
          locale: z.string().optional(),
          type: z.string().optional(),
        })
        .optional(),

      twitter: z
        .object({
          handle: z.string().optional(),
          site: z.string().optional(),
          cardType: z.string().optional(),
        })
        .optional(),
    })
    .optional();

const postCollection = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/data/post' }),
  schema: z.object({
    publishDate: z.date().optional(),
    updateDate: z.date().optional(),
    draft: z.boolean().optional(),

    title: z.string(),
    excerpt: z.string().optional(),
    image: z.string().optional(),

    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),

    metadata: metadataDefinition(),
  }),
});

const solutionCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/data/solutions' }),
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    order: z.number(),
    description: z.string().optional(),

    // Flat pricing tiers (Projects, Retainer, Hourly)
    tiers: z
      .array(
        z.object({
          title: z.string(),
          subtitle: z.string().nullish(),
          price: z.string(),
          period: z.string(),
          items: z.array(z.string()),
          ribbon: z.string().optional(),
          cta: z.string().optional(),
        })
      )
      .optional(),

    // Categories of individually-listed items (A La Carte)
    categories: z
      .array(
        z.object({
          name: z.string(),
          subtitle: z.string().nullish(),
          items: z.array(z.string()),
        })
      )
      .optional(),
  }),
});

const processCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/data/process' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    icon: z.string(),
    description: z.string().nullish(),
  }),
});

export const collections = {
  post: postCollection,
  solutions: solutionCollection,
  process: processCollection,
};
