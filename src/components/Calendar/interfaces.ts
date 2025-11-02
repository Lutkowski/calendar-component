import type {LocaleEnum} from '@/components/Calendar/locales.ts'

export interface CalendarProps {
  date?: string
  locale?: LocaleEnum
}

export interface CalendarHeaderProps {
  title: string,
  prev: () => void,
  next: () => void,
}
