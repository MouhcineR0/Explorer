const BUSINESS_TIME_ZONE = 'Africa/Casablanca';
const calendarFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: BUSINESS_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export const calendarDayNumber = (date: Date) => {
  const parts = calendarFormatter.formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return Math.floor(Date.UTC(Number(values.year), Number(values.month) - 1, Number(values.day)) / 86_400_000);
};

export const diffInDays = (startDate: Date, endDate: Date) =>
  calendarDayNumber(endDate) - calendarDayNumber(startDate);
