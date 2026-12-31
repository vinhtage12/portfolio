const MONTHS_PER_YEAR = 12;

/** "2024-08-01T00:00:00Z" -> "08/2024", in UTC. */
export const formatMonth = (iso: string): string => {
  const date = new Date(iso);
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  return `${month}/${date.getUTCFullYear()}`;
};

/** Position on a year axis: July 2024 -> 2024.5. */
export const toDecimalYear = (date: Date): number => {
  return date.getUTCFullYear() + date.getUTCMonth() / MONTHS_PER_YEAR;
};
