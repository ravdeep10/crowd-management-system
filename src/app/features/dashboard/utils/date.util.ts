
export function getUtcRange(
  date: Date,
  timezone: string
): { fromUtc: number; toUtc: number } {

  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });

  const parts = formatter.formatToParts(date);

  const values: Record<string, string> = {};

  parts.forEach(part => {
    values[part.type] = part.value;
  });

  const year = Number(values['year']);
  const month = Number(values['month']);
  const day = Number(values['day']);

  function getTimestamp(
    hours: number,
    minutes: number,
    seconds: number
  ): number {

    const targetUtc = Date.UTC(
      year, month - 1, day,
      hours, minutes, seconds
    );

    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23'
    });

    const target = formatted.formatToParts(new Date(targetUtc));

    const result: Record<string, number> = {};

    target.forEach(part => {
      result[part.type] = Number(part.value);
    });

    const representedUtc = Date.UTC(
      result['year'],
      result['month'] - 1,
      result['day'],
      result['hour'],
      result['minute'],
      result['second']
    );

    const offset = representedUtc - targetUtc;

    return targetUtc - offset;
  }

  return {
    fromUtc: getTimestamp(0, 0, 0),
    toUtc: getTimestamp(23, 59, 59) + 999
  };
}
