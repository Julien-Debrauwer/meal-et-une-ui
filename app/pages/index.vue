<template>
  <main>
    <h1>Recettes</h1>
    <div class="recipes-list">
      <RecipeCard v-for="recipe in recipes" :key="recipe.path" :recipe="recipe" />
    </div>
  </main>
</template>
<script setup lang="ts">
const { data: recipes } = await useAsyncData('recipes', () => queryCollection('recipes').all())
</script>
<style scoped lang="scss">
.recipes-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: var(--space-layout-gap-lg);
}
</style>