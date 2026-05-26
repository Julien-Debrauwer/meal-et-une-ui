<template>
  <div>
    <h3>Counter: {{ count }}</h3>
    <div class="counter">
      <Button @click="increment">
        Increment
      </Button>
      <Button @click="decrement">
        Decrement
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
const count = ref(0)

const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}
</script>

<style scoped> 
  .counter {
    display: flex;
    gap: var(--space-layout-gap-md);
  }
</style>