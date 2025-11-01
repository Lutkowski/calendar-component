export function getMonthDates(startDate: Date) {
  const year = startDate.getFullYear()
  const month = startDate.getMonth()
  const daysQuantity = new Date(year, month + 1, 0).getDate()
  const calendarDays: (Date | null)[][] = []

  const SUNDAY_INDEX = 0

  let dayIndex = 1
  let week = []
  while (dayIndex <= daysQuantity) {
    const currentDay = new Date(year, month, dayIndex++)
    week.push(currentDay)
    if (currentDay.getDay() === SUNDAY_INDEX) {
      calendarDays.push(week)
      week = []
    }
  }
  if (week.length) calendarDays.push(week)

  const firstWeek = calendarDays[0]
  if (firstWeek) {
    const daysInFirstWeek = firstWeek.length
    if (daysInFirstWeek < 7) {
      calendarDays[0]?.splice(0, 0, ...Array(7 - daysInFirstWeek).fill(null))
    }
  }

  const lastWeek = calendarDays[calendarDays.length - 1]
  if (lastWeek) {
    const daysInLastWeek = lastWeek.length
    if (daysInLastWeek < 7) {
      lastWeek?.splice(lastWeek.length, 0, ...Array(7 - lastWeek.length).fill(null))
    }
  }

  console.log(calendarDays)
  return calendarDays
}
