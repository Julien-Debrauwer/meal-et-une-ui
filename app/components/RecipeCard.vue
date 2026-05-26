<template>
  <NuxtLink :to="recipe.path" class="recipe-card__link">
  <article class="recipe-card">
    <img class="recipe-card__image" :src="recipe.image" :alt="recipe.title" />
    <header>
      <h2>{{ recipe.title }}</h2>
      <p>{{ recipe.category }}</p>
    </header>
    <p>{{ recipe.description }}</p>
    <footer>
      <dl class="recipe-card__meta">
        <div class="recipe-card__meta-item">
          <dt>Durée:</dt>
          <dd>{{ recipe.duration.total }}</dd>
        </div>
        <div class="recipe-card__meta-item">
          <dt>Difficulté:</dt>
          <dd>{{ recipe.difficulty }}</dd>
        </div>
        <div class="recipe-card__meta-item">
          <dt>Portions:</dt>
          <dd>{{ recipe.servings }}</dd>
        </div>
      </dl>
    </footer>
  </article>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Collections } from '@nuxt/content'

defineProps<{
  recipe: Collections['recipes']
}>()
</script>

<style scoped lang="scss">
.recipe-card {
  display: flex;
  flex-direction: column;
  background-color: var(--color-surface-elevated);
  gap: var(--space-layout-gap-lg);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-surface);
  padding: var(--space-component-padding-lg);
  color: var(--color-text-default);

  &__image {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    border-radius: var(--radius-surface);
  }

  &__meta {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-layout-gap-md);
    margin: 0;
  }

  &__meta-item {
    display: flex;
    gap: var(--space-layout-gap-sm);

    dt {
      color: var(--color-text-muted);
      margin: 0;
    }

    dd {
      color: var(--color-text-default);
      margin: 0;
    }
  }

  &__link {
    text-decoration: none;
    color: inherit;

    &:hover .recipe-card {
      border-color: var(--color-action-primary);
    }
      &:focus-visible {
    outline: var(--border-focus-ring-width) solid var(--color-focus-ring);
    outline-offset: var(--border-focus-ring-offset);
  }
  }
}
</style>
