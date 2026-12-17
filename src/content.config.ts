import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.url() });

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    /** One sentence, shown on the home page card. */
    summary: z.string(),
    /** What kind of thing it is, e.g. "Programming language". */
    kind: z.string(),
    /** Role in the project, e.g. "Designer and sole developer". */
    role: z.string(),
    period: z.string(),
    status: z.string(),
    stack: z.array(z.string()),
    links: z.array(link).min(1),
    /** Accent colour for this project, as a CSS colour. */
    accent: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    /** Optional short code sample shown on the card. */
    sample: z
      .object({ caption: z.string(), language: z.string(), code: z.string() })
      .optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    /** A subtitle or the book's direction of travel. */
    subtitle: z.string(),
    summary: z.string(),
    status: z.string(),
    href: z.url(),
    /** Optional link to a case study on this site. */
    caseStudy: z.string().optional(),
    order: z.number().default(100),
  }),
});

export const collections = { work, writing };
