import { defineContentConfig, defineCollection } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: '**',
    }),
    recipes: defineCollection({
      type: 'page',
      source: 'recettes/**',
    }),
  },
})
