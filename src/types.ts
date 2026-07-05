/** Orders per flat, keyed by month ("2026-07") then flat name. */
export type MonthlyStore = Record<string, Record<string, number>>

export interface DailyEntry {
  flat: string
  paid: boolean
}

/** Delivery list keyed by day ("2026-07-05"). */
export type DailyStore = Record<string, DailyEntry[]>
