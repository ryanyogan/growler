/** Small, pure formatting helpers. No I/O. */

const COMPASS = [
  "N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE",
  "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW",
] as const;

/** Wind bearing in degrees -> 16-point compass abbreviation. */
export function compass(degrees: number): string {
  const index = Math.round(degrees / 22.5) % 16;
  return COMPASS[(index + 16) % 16] ?? "N";
}

/** Round a temperature for display. */
export function roundTemp(value: number): number {
  return Math.round(value);
}

/** "2026-06-28" -> "Sun" (short weekday). */
export function weekday(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

/** "2026-06-28T05:51" -> "05:51". */
export function clock(isoDateTime: string): string {
  return isoDateTime.slice(11, 16);
}
