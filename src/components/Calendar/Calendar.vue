<script setup lang="ts">
import {getMonthDates} from "@/utils/get-month-dates.ts";
import {computed} from "vue";
import './calendar.styles.css'

const daysOfWeek = ['пн', 'вт', 'ср', 'чт', 'пт', 'суб', 'вс']
const {date} = defineProps<{ date: Date }>()

const calendarDays = computed(() => getMonthDates(date));
</script>

<template>
  <div class="calendar">
    <div class="calendar__grid">
      <div class="calendar__day" v-for="day in daysOfWeek">{{ day }}</div>
      <div class="calendar__week" v-for="(week, index) in calendarDays" :key="index">
        <div class="calendar__day" v-for="(day, index) in week" :key="index">
          {{ day ? day.getDate() : '' }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
