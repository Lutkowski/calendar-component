<script setup lang="ts">
import {ref} from 'vue'
import Calendar from '@/components/Calendar/Calendar.vue'

const myDate = ref<Date>(new Date())
</script>

<template>
  <Calendar :date="new Date(myDate)"></Calendar>
</template>

<style scoped></style>
