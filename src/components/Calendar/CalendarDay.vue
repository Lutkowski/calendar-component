<script setup lang="ts">
import {computed} from "vue";


const {day, selected} = defineProps<{
  day: Date | null,
  selected: Date
}>()

const emit = defineEmits<{
  (e: 'select', value: Date): void
}>()

const isActive = computed(() =>
  day instanceof Date && day.getTime() === selected.getTime()
)

const onClick = () => {
  if (!day) return
  emit('select', day)
}
</script>

<template>
  <div
    class="calendar__day"
    :class="{ 'is-active': isActive }"
    @click="onClick"
  >
    {{ day ? day.getDate() : '' }}
  </div>
</template>

<style scoped>

</style>
