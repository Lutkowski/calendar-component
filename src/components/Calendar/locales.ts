export enum LocaleEnum {
  RU = 'ru-RU',
  EN = 'en-US',
}

export const locales: Record<
  LocaleEnum,
  {
    daysOfWeek: string[]
    chosenDate: string
    months: string[]
  }
> = {
  [LocaleEnum.RU]: {
    daysOfWeek: ['пн', 'вт', 'ср', 'чт', 'пт', 'суб', 'вс'],
    chosenDate: 'Выбранная дата',
    months: [
      'январь',
      'февраль',
      'март',
      'апрель',
      'май',
      'июнь',
      'июль',
      'август',
      'сентябрь',
      'октябрь',
      'ноябрь',
      'декабрь',
    ],
  },
  [LocaleEnum.EN]: {
    daysOfWeek: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
    chosenDate: 'Selected date',
    months: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
  },
}
