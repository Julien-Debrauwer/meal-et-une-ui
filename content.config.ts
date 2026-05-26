import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: '**',
    }),
    recipes: defineCollection({
      type: 'page',
      source: 'recettes/**',
      schema: z.object({
        description: z.string(),
        date: z.date(),
        category: z.string(),
        tags: z.array(z.string()),
        image: z.string().min(1).default('/images/recipe-placeholder.png'),
        duration: z.object({
          prep: z.string(),
          cook: z.string(),
          total: z.string(),
        }),
        servings: z.number(),
        difficulty: z.enum(['Facile', 'Moyen', 'Difficile']),
      }),
    }),
  },
})
