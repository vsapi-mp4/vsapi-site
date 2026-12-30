import { defineCollection, z } from "astro:content";
import type { CollectionConfig } from "astro/content/config";

const postsCollection: CollectionConfig<z.ZodType> = defineCollection({
	schema: z.object({
		title: z.string(),
		published: z.date(),
		updated: z.date().optional(),
		draft: z.boolean().optional().default(false),
		description: z.string().optional().default(""),
		image: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		category: z.string().optional().nullable().default(""),
		lang: z.string().optional().default(""),

		/* For internal use */
		prevTitle: z.string().default(""),
		prevSlug: z.string().default(""),
		nextTitle: z.string().default(""),
		nextSlug: z.string().default(""),
	}),
});
const specCollection: CollectionConfig<z.ZodType> = defineCollection({
	schema: z.object({}),
});
export const collections: {
	posts: CollectionConfig<z.ZodType>;
	spec: CollectionConfig<z.ZodType>;
} = {
	posts: postsCollection,
	spec: specCollection,
};
