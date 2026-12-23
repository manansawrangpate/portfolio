import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';

// The first photo is the cover, used on the home page. `focus` is a CSS
// object-position that decides which part survives when the cover is cropped.
// `credit` marks a photo someone else took: it is named under the photo, and the
// photo never becomes a tile in the projects grid.
const photos = ({ image }: SchemaContext) =>
  z.array(
    z.object({
      src: image(),
      alt: z.string().min(1),
      caption: z.string().optional(),
      focus: z.string().optional(),
      credit: z.object({ text: z.string(), href: z.url() }).optional(),
    }),
  );

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: (ctx) =>
    z.object({
      title: z.string(),
      /** One sentence, shown at the top of the project page. */
      summary: z.string().max(160),
      dates: z.string(),
      team: z.string(),
      /** Shown under the title on the project's tile. */
      kind: z.string(),
      order: z.number(),
      photos: photos(ctx).min(1),
      skills: z.array(z.string()).max(6),
      links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
    }),
});

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: (ctx) =>
    z.object({
      company: z.string(),
      /** Opened by the company's logo. */
      website: z.url(),
      title: z.string(),
      /** Shown after the title. */
      team: z.string().optional(),
      /** One sentence for the timeline. */
      summary: z.string().max(160).optional(),
      dates: z.string(),
      location: z.string().optional(),
      order: z.number(),
      logo: ctx.image(),
      photos: photos(ctx).default([]),
      skills: z.array(z.string()).max(6).default([]),
      /** False until there is something to read. Hides the page and its links. */
      page: z.boolean().default(true),
    }),
});

export const collections = { projects, work };
