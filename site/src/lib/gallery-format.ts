// Number formats of the gallery, shared by the build and by the browser (the
// electricity slider rewrites costs in place). No Node imports here.

/** "0.77 c€" — an electricity cost in euro cents, two significant digits. */
export function formatCents(kwh: number, eurPerKwh: number): string {
  return `${Number((kwh * eurPerKwh * 100).toPrecision(2))} c€`;
}

/** "5.7 s", "48 s", "3 min 12 s", "57 min", "1 h 22 min". */
export function formatDuration(seconds: number): string {
  if (seconds < 10) return `${seconds.toFixed(1)} s`;
  if (seconds < 60) return `${Math.round(seconds)} s`;
  if (seconds < 600) {
    const s = Math.round(seconds);
    return s % 60 === 0 ? `${s / 60} min` : `${Math.floor(s / 60)} min ${s % 60} s`;
  }
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min`;
  return minutes % 60 === 0 ? `${minutes / 60} h` : `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
}

/** "0.33 Wh", "280 Wh" — energy in watt-hours, two significant digits. */
export function formatWattHours(kwh: number): string {
  return `${Number((kwh * 1000).toPrecision(2)).toLocaleString('en-US')} Wh`;
}
