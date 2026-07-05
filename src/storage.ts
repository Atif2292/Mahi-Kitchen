import { useEffect, useState } from 'react'

/**
 * React state persisted to localStorage. Each device keeps its own data,
 * which is the whole privacy model of this app.
 */
export function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw !== null ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage unavailable (private mode) or full — app keeps working in-memory.
    }
  }, [key, value])

  return [value, setValue] as const
}

/** Normalise a flat label: trim, collapse spaces, uppercase ("a 101" -> "A 101"). */
export function normalizeFlat(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toUpperCase()
}
