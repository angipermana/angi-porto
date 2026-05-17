import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blogCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    publishDate: z.date(),
    tags: z.array(z.string()),
    category: z.string(),
    lang: z.enum(['en', 'id']),
    author: z.string().default('Angi'),
    coverImage: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  })
});

const portfolioCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/portfolio' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    techStack: z.array(z.string()),
    images: z.array(z.string()),
    liveUrl: z.string().optional(),
    githubUrl: z.string().optional(),
    category: z.string(),
    completedDate: z.date(),
    featured: z.boolean().default(false),
    clientName: z.string().optional(),
  })
});

const pluginCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/plugins' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    features: z.array(z.string()),
    price: z.number(),
    currency: z.string().default('USD'),
    buyUrl: z.string(),
    screenshots: z.array(z.string()),
    version: z.string(),
    tags: z.array(z.string()),
    featured: z.boolean().default(false),
  })
});

const testimonialCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/testimonials' }),
  schema: z.object({
    clientName: z.string(),
    clientTitle: z.string(),
    clientCompany: z.string(),
    clientAvatar: z.string().optional(),
    content: z.string(),
    rating: z.number().min(1).max(5),
    projectSlug: z.string().optional(),
    date: z.coerce.date(),
  })
});

export const collections = {
  'blog': blogCollection,
  'portfolio': portfolioCollection,
  'plugins': pluginCollection,
  'testimonials': testimonialCollection,
};
