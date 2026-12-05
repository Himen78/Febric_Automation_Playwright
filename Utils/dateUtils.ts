export function getFormattedTodayDate(): string {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    month: '2-digit',
    day: '2-digit',
    year: 'numeric',
  });
  const dateStr = formatter.format(new Date());
  return dateStr.replace(/\//g, '-');
}
