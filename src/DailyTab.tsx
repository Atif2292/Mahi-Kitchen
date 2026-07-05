import { useState, type Dispatch, type FormEvent, type SetStateAction } from 'react'
import { ymdKey, shiftDay, dayLabel } from './dates'
import { normalizeFlat } from './storage'
import type { DailyStore } from './types'

interface Props {
  store: DailyStore
  setStore: Dispatch<SetStateAction<DailyStore>>
  knownFlats: string[]
}

export function DailyTab({ store, setStore, knownFlats }: Props) {
  const [ymd, setYmd] = useState(() => ymdKey(new Date()))
  const [draft, setDraft] = useState('')

  const entries = store[ymd] ?? []
  const paidCount = entries.filter((e) => e.paid).length
  const pending = entries.length - paidCount
  const progress = entries.length === 0 ? 0 : paidCount / entries.length
  const suggestions = knownFlats
    .filter((f) => !entries.some((e) => e.flat === f))
    .slice(0, 8)

  const addFlat = (name: string) => {
    const flat = normalizeFlat(name)
    if (!flat || entries.some((e) => e.flat === flat)) return
    setStore((prev) => ({
      ...prev,
      [ymd]: [...(prev[ymd] ?? []), { flat, paid: false }],
    }))
    setDraft('')
  }

  const togglePaid = (flat: string) =>
    setStore((prev) => ({
      ...prev,
      [ymd]: (prev[ymd] ?? []).map((e) => (e.flat === flat ? { ...e, paid: !e.paid } : e)),
    }))

  const removeFlat = (flat: string) =>
    setStore((prev) => ({
      ...prev,
      [ymd]: (prev[ymd] ?? []).filter((e) => e.flat !== flat),
    }))

  const markAllPaid = () =>
    setStore((prev) => ({
      ...prev,
      [ymd]: (prev[ymd] ?? []).map((e) => ({ ...e, paid: true })),
    }))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    addFlat(draft)
  }

  return (
    <div className="tab-panel">
      <div className="nav-row">
        <button type="button" className="nav-btn" onClick={() => setYmd(shiftDay(ymd, -1))} aria-label="Previous day">
          ‹
        </button>
        <div className="nav-label nav-label-date">
          {dayLabel(ymd)}
          <input
            type="date"
            className="date-jump"
            value={ymd}
            onChange={(e) => e.target.value && setYmd(e.target.value)}
            aria-label="Jump to date"
          />
        </div>
        <button type="button" className="nav-btn" onClick={() => setYmd(shiftDay(ymd, 1))} aria-label="Next day">
          ›
        </button>
      </div>

      <section className="card collect-card">
        <div className="collect-head">
          <span className="collect-title">Payments collected</span>
          <span className="collect-count">
            {paidCount}<span className="collect-total">/{entries.length}</span>
          </span>
        </div>
        <div className="progress-track" role="progressbar" aria-valuenow={paidCount} aria-valuemin={0} aria-valuemax={entries.length}>
          <div className="progress-fill" style={{ width: `${progress * 100}%` }} />
        </div>
        {pending > 0 && (
          <button type="button" className="mark-all" onClick={markAllPaid}>
            Mark all {pending} pending as paid
          </button>
        )}
      </section>

      <form className="add-row" onSubmit={onSubmit}>
        <input
          className="field"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Flat no. — e.g. B-204"
          enterKeyHint="done"
          autoCapitalize="characters"
        />
        <button type="submit" className="btn-glow" disabled={!draft.trim()}>
          + Add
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

      {entries.length === 0 ? (
        <div className="empty">
          <div className="empty-glyph">✳</div>
          No deliveries on this day.
          <br />
          Add the flats you delivered to above.
        </div>
      ) : (
        <ul className="list">
          {entries.map((entry) => (
            <li key={entry.flat} className={`row ${entry.paid ? 'row-paid' : ''}`}>
              <button
                type="button"
                className="row-delete"
                onClick={() => removeFlat(entry.flat)}
                aria-label={`Remove ${entry.flat}`}
              >
                ×
              </button>
              <span className="row-name">{entry.flat}</span>
              <button
                type="button"
                className={`pay-toggle ${entry.paid ? 'paid' : ''}`}
                onClick={() => togglePaid(entry.flat)}
                aria-pressed={entry.paid}
              >
                {entry.paid ? '✓ Paid' : 'Pending'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
