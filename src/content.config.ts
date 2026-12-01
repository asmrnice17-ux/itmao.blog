import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sourceSchema = z.object({
  title: z.string(),
  url: z.string().url().optional(),
  publisher: z.string().optional(),
  note: z.string().optional(),
});

const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()).default([]),
    searchIntent: z.enum(['informational', 'commercial', 'navigational', 'transactional']).default('informational'),
    category: z.enum(['ai', 'apple', 'nvidia', 'gaming', 'technology', 'guides']),
    tags: z.array(z.string()).default([]),
    author: z.enum(['editorial', 'network', 'hardware']).default('editorial'),
    publishedAt: z.string(),
    updatedAt: z.string(),
    verifiedAt: z.string(),
    status: z.enum(['research', 'outline', 'draft', 'review', 'published', 'update-required']).default('published'),
    featured: z.boolean().default(false),
    readingMinutes: z.number().default(8),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    keyTakeaways: z.array(z.string()).default([]),
    sources: z.array(sourceSchema).default([]),
    faqs: z.array(faqSchema).default([]),
    relatedSlugs: z.array(z.string()).default([]),
  }),
});

const airports = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/airports' }),
  schema: z.object({
    airportSlug: z.string(),
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    author: z.enum(['editorial', 'network', 'hardware']).default('network'),
    publishedAt: z.string(),
    updatedAt: z.string(),
    verifiedAt: z.string(),
    status: z.enum(['research', 'outline', 'draft', 'review', 'published', 'update-required']).default('published'),
    readingMinutes: z.number().default(7),
    summaryVerdict: z.string(),
    pros: z.array(z.string()),
    cons: z.array(z.string()),
    cautions: z.array(z.string()),
    faqs: z.array(faqSchema).default([]),
  }),
});

export const collections = { articles, airports };
