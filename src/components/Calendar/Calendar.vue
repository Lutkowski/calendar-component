<script setup lang="ts">
import { getMonthDates } from '@/utils/get-month-dates.ts'
import { computed, ref } from 'vue'
import './calendar.styles.css'
import { LocaleEnum, locales } from '@/components/Calendar/locales.ts'
import { normalizeDate } from '@/utils/normalize-date.ts'
import type { CalendarProps } from '@/components/Calendar/interfaces.ts'

const { date, locale = LocaleEnum.RU } = defineProps<CalendarProps>()

const currentDate = ref<Date>(date ? new Date(date) : new Date())
currentDate.value = normalizeDate(currentDate.value)

const calendarDays = computed(() => getMonthDates(currentDate.value))
const title = computed(
  () => `${months.value[currentDate.value.getMonth()]} ${currentDate.value.getFullYear()}`,
)
const daysOfWeeks = computed(() => locales[locale]?.daysOfWeek ?? locales[LocaleEnum.RU].daysOfWeek)
const months = computed(() => locales[locale]?.months ?? locales[LocaleEnum.RU].months)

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
  currentDate.value = new Date(day)
}

const returnSelectedData = (day: Date | null) => {
  if (!day) return
  selectDay(day)
  alert(
    `${locales[locale].chosenDate}: ${currentDate.value.getDate()}.${currentDate.value.getMonth() + 1}.${currentDate.value.getFullYear()}`,
  )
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
      <div class="calendar__day" v-for="(day, dayIndex) in daysOfWeeks" :key="dayIndex">
        {{ day }}
      </div>
      <div class="calendar__week" v-for="(week, weekIndex) in calendarDays" :key="weekIndex">
        <div
          class="calendar__day"
          :class="{ 'is-active': day instanceof Date && day.getTime() === currentDate.getTime() }"
          v-for="(day, index) in week"
          :key="index"
          @click="returnSelectedData(day)"
        >
          {{ day ? day.getDate() : '' }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
