<script setup lang="ts">
const { title, prev, next } = defineProps<{
  title: string
  prev: () => void
  next: () => void
}>()
</script>

<template>
  <header class="calendar__controls">
    <button class="calendar__button-arrow" @click="prev">‹</button>
    <span class="calendar__title">{{ title }}</span>
    <button class="calendar__button-arrow" @click="next">›</button>
  </header>
</template>

<style scoped></style>
