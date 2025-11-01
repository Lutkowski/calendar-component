<script setup lang="ts">
import {getMonthDates} from "@/utils/get-month-dates.ts";
import {computed, ref} from "vue";
import './calendar.styles.css'

const daysOfWeek = ['пн', 'вт', 'ср', 'чт', 'пт', 'суб', 'вс']
const {date} = defineProps<{ date?: string }>()

const currentDate = ref<Date>(date ? new Date(date) : new Date());
currentDate.value.setHours(0, 0, 0, 0)

const calendarDays = computed(() => getMonthDates(currentDate.value));

const title = computed(() => `${currentDate.value.toLocaleString('ru-RU', {month: 'long'})} ${currentDate.value.getFullYear()}`)

const nextMonth = () => {
  currentDate.value.setMonth(currentDate.value.getMonth() + 1)
  currentDate.value = new Date(currentDate.value)
}

const prevMonth = () => {
  currentDate.value.setMonth(currentDate.value.getMonth() - 1)
  currentDate.value = new Date(currentDate.value)
}

const selectDay = (day: Date | null) => {
  if (!day) return
  currentDate.value = new Date(day);
}

const returnSelectedData = (day: Date | null) => {
  if (!day) return

  selectDay(day);

  console.log(currentDate.value)
  alert(`Выбранная дата: ${currentDate.value.getDate()}.${currentDate.value.getMonth() + 1}.${currentDate.value.getFullYear()}`)
  return currentDate.value
}
</script>

<template>
  <div class="calendar">
    <header class="calendar__controls">
      <button class="calendar__button-arrow" @click="prevMonth">‹</button>
      <span>{{ title }}</span>
      <button class="calendar__button-arrow" @click="nextMonth">›</button>
    </header>
    <div class="calendar__grid">
      <div class="calendar__day" v-for="day in daysOfWeek">{{ day }}</div>
      <div class="calendar__week" v-for="(week, index) in calendarDays" :key="index">
        <div class="calendar__day"
             :class="{'is-active': day instanceof Date && day.getTime()===currentDate.getTime()}"
             v-for="(day, index) in week"
             :key="index" @click="returnSelectedData(day)">
          {{ day ? day.getDate() : '' }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
