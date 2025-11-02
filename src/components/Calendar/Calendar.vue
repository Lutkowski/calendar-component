<script setup lang="ts">
import { getMonthDates } from '@/utils/get-month-dates.ts'
import { computed, ref } from 'vue'
import './calendar.styles.css'
import { LocaleEnum, locales } from '@/components/Calendar/locales.ts'
import { normalizeDate } from '@/utils/normalize-date.ts'
import type { CalendarProps } from '@/components/Calendar/interfaces.ts'
import CalendarHeader from '@/components/Calendar/CalendarHeader.vue'
import CalendarDay from '@/components/Calendar/CalendarDay.vue'

const { date, locale = LocaleEnum.RU } = defineProps<CalendarProps>()

const parsedDate = date ? new Date(date) : new Date()
const selectedDate = ref<Date>(isNaN(parsedDate.getTime()) ? new Date() : parsedDate)
selectedDate.value = normalizeDate(selectedDate.value)
const viewDate = ref(new Date(selectedDate.value))

const calendarDays = computed(() => getMonthDates(viewDate.value))
const daysOfWeeks = computed(() => locales[locale]?.daysOfWeek ?? locales[LocaleEnum.RU].daysOfWeek)
const months = computed(() => locales[locale]?.months ?? locales[LocaleEnum.RU].months)
const title = computed(
  () => `${months.value[viewDate.value.getMonth()]} ${viewDate.value.getFullYear()}`,
)

const nextMonth = () => {
  viewDate.value.setMonth(viewDate.value.getMonth() + 1)
  viewDate.value = new Date(viewDate.value)
}

const prevMonth = () => {
  viewDate.value.setMonth(viewDate.value.getMonth() - 1)
  viewDate.value = new Date(viewDate.value)
}

const selectDay = (day: Date | null) => {
  if (!day) return
  selectedDate.value = new Date(day)
  alert(
    `${locales[locale].chosenDate}:${selectedDate.value.getDate()}.${selectedDate.value.getMonth() + 1}.${selectedDate.value.getFullYear()}`,
  )
}
</script>

<template>
  <div class="calendar">
    <CalendarHeader :title="title" :next="nextMonth" :prev="prevMonth"></CalendarHeader>
    <div class="calendar__grid">
      <div
        class="calendar__cell calendar__cell--day"
        v-for="(day, dayIndex) in daysOfWeeks"
        :key="dayIndex"
      >
        {{ day }}
      </div>
      <div class="calendar__week" v-for="(week, weekIndex) in calendarDays" :key="weekIndex">
        <CalendarDay
          v-for="(day, di) in week"
          :key="di"
          :day="day"
          :selected="selectedDate"
          @select="selectDay"
        />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
