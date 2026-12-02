import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notes = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
	schema: z.object({
		title: z.string(),
		description: z.string().optional(),
		summary: z.string().optional(),
		pubDate: z.coerce.date()
	})
});

const projects = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
	schema: z.object({
		title: z.string(),
		description: z.string().optional(),
		summary: z.string().optional(),
		stack: z.string().optional(),
		tags: z.array(z.string()).optional(),
		order: z.number().optional(),
		featured: z.boolean().optional(),
		demoUrl: z.string().url().optional(),
		repoUrl: z.string().url().optional(),
		pubDate: z.coerce.date()
	})
});

const watchlist = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/watchlist' }),
	schema: z.object({
		year: z.number(),
		items: z
			.array(
				z.object({
					title: z.string(),
					year: z.number().optional(),
					type: z.enum(['Movie', 'TV', 'Korean Drama', 'Japanese Drama', 'Chinese Drama']),
					status: z.enum(['Watching', 'Finished', 'Dropped', 'On Hold']),
					watchedDate: z.coerce.date(),
					episodes: z.number().optional(),
					rating: z.number().min(0).max(5).optional(),
					review: z.string().optional(),
					audio: z.string().optional(),
					poster: z.string().optional()
				})
			)
			.default([]),
		planned: z
			.array(
				z.object({
					title: z.string(),
					year: z.number().optional(),
					type: z.enum(['Movie', 'TV'])
				})
			)
			.default([])
	})
});

export const collections = { notes, projects, watchlist };
