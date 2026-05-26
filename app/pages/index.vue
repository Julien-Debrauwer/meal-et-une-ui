<template>
  <main>
    <h1>Recettes</h1>
    <ul>
      <li v-for="recipe in recipes" :key="recipe.path">
        {{ recipe.title }}
      </li>
    </ul>
  </main>
</template>
<script setup lang="ts">
const { data: recipes } = await useAsyncData('recipes', () =>
  queryCollection('recipes').all()
)
</script>