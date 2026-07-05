import { useState, type Dispatch, type FormEvent, type SetStateAction } from 'react'
import { BarChart } from './BarChart'
import { ymKey, shiftMonth, monthLabel } from './dates'
import { normalizeFlat } from './storage'
import type { MonthlyStore } from './types'

interface Props {
  store: MonthlyStore
  setStore: Dispatch<SetStateAction<MonthlyStore>>
  knownFlats: string[]
}

export function MonthlyTab({ store, setStore, knownFlats }: Props) {
  const [ym, setYm] = useState(() => ymKey(new Date()))
  const [draft, setDraft] = useState('')

  const flats = store[ym] ?? {}
  const rows = Object.entries(flats).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  const totalOrders = rows.reduce((sum, [, n]) => sum + n, 0)
  const topFlat = rows[0]
  const suggestions = knownFlats.filter((f) => !(f in flats)).slice(0, 8)

  const bump = (flat: string, delta: number) =>
    setStore((prev) => {
      const month = prev[ym] ?? {}
      return {
        ...prev,
        [ym]: { ...month, [flat]: Math.max(0, (month[flat] ?? 0) + delta) },
      }
    })

  const removeFlat = (flat: string) =>
    setStore((prev) => {
      const month = { ...(prev[ym] ?? {}) }
      delete month[flat]
      return { ...prev, [ym]: month }
    })

  const addFlat = (name: string) => {
    const flat = normalizeFlat(name)
    if (!flat) return
    bump(flat, 1)
    setDraft('')
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    addFlat(draft)
  }

  return (
    <div className="tab-panel">
      <div className="nav-row">
        <button type="button" className="nav-btn" onClick={() => setYm(shiftMonth(ym, -1))} aria-label="Previous month">
          ‹
        </button>
        <div className="nav-label">{monthLabel(ym)}</div>
        <button type="button" className="nav-btn" onClick={() => setYm(shiftMonth(ym, 1))} aria-label="Next month">
          ›
        </button>
      </div>

      <div className="stats-row">
        <div className="stat-card orange">
          <div className="stat-value">{totalOrders}</div>
          <div className="stat-label">orders</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-value">{rows.length}</div>
          <div className="stat-label">flats</div>
        </div>
        <div className="stat-card green">
          <div className="stat-value stat-value-sm">{topFlat ? topFlat[0] : '—'}</div>
          <div className="stat-label">top flat</div>
        </div>
      </div>

      {rows.length > 0 && (
        <section className="card">
          <BarChart data={rows.slice(0, 7).map(([label, value]) => ({ label, value }))} />
        </section>
      )}

      <form className="add-row" onSubmit={onSubmit}>
        <input
          className="field"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Flat no. — e.g. A-101"
          enterKeyHint="done"
          autoCapitalize="characters"
        />
        <button type="submit" className="btn-glow" disabled={!draft.trim()}>
          + Order
        </button>
      </form>

      {suggestions.length > 0 && (
        <div className="chip-row">
          {suggestions.map((flat) => (
            <button key={flat} type="button" className="chip" onClick={() => addFlat(flat)}>
              {flat}
            </button>
          ))}
        </div>
      )}

      {rows.length === 0 ? (
        <div className="empty">
          <div className="empty-glyph">✳</div>
          No orders logged for {monthLabel(ym).toLowerCase()} yet.
          <br />
          Add a flat above to start counting.
        </div>
      ) : (
        <ul className="list">
          {rows.map(([flat, count]) => (
            <li key={flat} className="row">
              <button
                type="button"
                className="row-delete"
                onClick={() => removeFlat(flat)}
                aria-label={`Remove ${flat}`}
              >
                ×
              </button>
              <span className="row-name">{flat}</span>
              <div className="stepper">
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => bump(flat, -1)}
                  disabled={count === 0}
                  aria-label={`One less order for ${flat}`}
                >
                  −
                </button>
                <span key={count} className="step-count">
                  {count}
                </span>
                <button
                  type="button"
                  className="step-btn plus"
                  onClick={() => bump(flat, 1)}
                  aria-label={`One more order for ${flat}`}
                >
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
