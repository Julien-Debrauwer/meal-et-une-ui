<template>
<button><slot /></button>
</template>

<script setup lang="ts">
  
</script>

<style scoped>
  button {
    border: none;
    cursor: pointer;
    border-radius: var(--radius-control);
    background-color: var(--color-action-primary);
    color: var(--color-text-inverted);
    padding: var(--space-component-padding-md);

    &:hover {
      background-color: var(--color-action-primary-hover);
    }

    &:focus-visible {
      outline: var(--border-focus-ring-width) solid var(--color-focus-ring);
      outline-offset: var(--border-focus-ring-offset);
    }
  }
</style>
