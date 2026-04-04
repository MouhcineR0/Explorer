export const diffInDays = (startDate: Date, endDate: Date) => {
  const ms = endDate.getTime() - startDate.getTime();
  const rawDays = Math.ceil(ms / (1000 * 60 * 60 * 24));
  return Math.max(1, rawDays || 1);
};
