<script setup lang="ts">
import Calendar from '@/components/Calendar/Calendar.vue'
import { LocaleEnum } from '@/components/Calendar/locales.ts'
</script>

<template>
  <Calendar :locale="LocaleEnum.EN" date="2022-10-15"></Calendar>
</template>

<style scoped></style>
