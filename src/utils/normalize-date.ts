export function normalizeDate(date: string | Date): Date {
  const d = typeof date === 'string' ? new Date(date) : date
  d.setHours(0, 0, 0, 0)
  return d
}
