const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const pad = (n: number) => String(n).padStart(2, '0')

/** "2026-07" for the given date (local time). */
export const ymKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`

/** "2026-07-05" for the given date (local time). */
export const ymdKey = (d: Date) => `${ymKey(d)}-${pad(d.getDate())}`

export function shiftMonth(ym: string, delta: number): string {
  const [y, m] = ym.split('-').map(Number)
  return ymKey(new Date(y, m - 1 + delta, 1))
}

export function shiftDay(ymd: string, delta: number): string {
  const [y, m, d] = ymd.split('-').map(Number)
  return ymdKey(new Date(y, m - 1, d + delta))
}

/** "July 2026" */
export function monthLabel(ym: string): string {
  const [y, m] = ym.split('-').map(Number)
  return `${MONTHS[m - 1]} ${y}`
}

/** "Sat · Jul 5" (or "Today · Jul 5" when it is today). */
export function dayLabel(ymd: string): string {
  const [y, m, d] = ymd.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  const prefix = ymd === ymdKey(new Date()) ? 'Today' : DAYS[date.getDay()]
  return `${prefix} · ${MONTHS[m - 1].slice(0, 3)} ${d}`
}
