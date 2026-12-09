import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SERVICE_ICON_KEYS } from './data/icon-keys';

/**
 * Content collections. Zod validates every entry at build time, so a typo in
 * frontmatter fails the build instead of shipping a broken page.
 */

const faqSchema = z.object({
  question: z.string().min(8),
  answer: z.string().min(20),
});

const services = defineCollection({
  loader: glob({ base: './src/content/services', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      /** H1 and nav label. */
      title: z.string().min(3).max(70),
      /** Shorter form for cards and breadcrumbs. Falls back to `title`. */
      shortTitle: z.string().max(40).optional(),
      /** Controls ordering on /services and in the quote-form select. */
      order: z.number().int().positive(),
      /**
       * Answer-first one-liner. This is the meta description and the sentence
       * an AI answer engine is most likely to quote, so it must stand alone.
       */
      summary: z.string().min(60).max(260),
      /** 3–5 scannable capability bullets. */
      bullets: z.array(z.string().min(10)).min(3).max(6),
      icon: z.enum(SERVICE_ICON_KEYS),
      /** Hero image for the service page and its card. */
      image: image(),
      imageAlt: z.string().min(12),
      /** Optional service temperature band, e.g. "−50 °C to +650 °C". */
      temperatureRange: z.string().optional(),
      /** Typical materials used, shown as a spec list. */
      materials: z.array(z.string()).min(2).optional(),
      /** Typical finishes or cladding. */
      finishes: z.array(z.string()).min(1).optional(),
      /** Which industry ids this service is most relevant to. */
      relatedIndustries: z.array(z.string()).optional(),
      /** Questions specific to this service; feed the page's FAQPage schema. */
      faqs: z.array(faqSchema).max(6).default([]),
      /** Override the generated <title>. Keep under 60 characters. */
      metaTitle: z.string().max(70).optional(),
      featured: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(3),
      order: z.number().int().positive(),
      /** Client name, or a generic descriptor if the client is confidential. */
      client: z.string(),
      location: z.string(),
      /** Which service lines the job covered; must match a service slug. */
      serviceSlugs: z.array(z.string()).min(1),
      scope: z.string().min(40),
      /** Headline outcome, e.g. "Completed inside a 9-day shutdown window". */
      outcome: z.string().optional(),
      year: z.number().int().min(1995).max(2100).optional(),
      image: image(),
      imageAlt: z.string().min(12),
      /**
       * Placeholder entries carry `isPlaceholder: true`. They render with a
       * visible "sample layout" badge so nothing reads as a fake credential,
       * and `scripts/` + GO-LIVE-CHECKLIST track them for replacement.
       */
      isPlaceholder: z.boolean().default(false),
    }),
});

export const collections = { services, projects };
