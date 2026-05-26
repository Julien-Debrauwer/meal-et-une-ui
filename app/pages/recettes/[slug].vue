<template>
  <main>
    <article v-if="recipe">
      <ContentRenderer :value="recipe" />
    </article>
  </main>
</template>

<script setup lang="ts">
const route = useRoute()

const { data: recipe } = await useAsyncData(`recipe-${route.path}`, () =>
  queryCollection('recipes').path(route.path).first(),
)

if (!recipe.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Recette non trouvée',
    fatal: true,
  })
}
</script>

