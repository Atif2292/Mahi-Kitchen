import { useMemo, useState } from 'react'
import { MonthlyTab } from './MonthlyTab'
import { DailyTab } from './DailyTab'
import { useStoredState } from './storage'
import type { DailyStore, MonthlyStore } from './types'

type Tab = 'daily' | 'monthly'

export default function App() {
  const [tab, setTab] = useState<Tab>('daily')
  const [monthly, setMonthly] = useStoredState<MonthlyStore>('mahikitchen.monthly.v1', {})
  const [daily, setDaily] = useStoredState<DailyStore>('mahikitchen.daily.v1', {})

  // Every flat recorded so far, used for quick-add chips.
  const knownFlats = useMemo(() => {
    const flats = new Set<string>()
    for (const month of Object.values(monthly)) {
      for (const flat of Object.keys(month)) flats.add(flat)
    }
    for (const day of Object.values(daily)) {
      for (const entry of day) flats.add(entry.flat)
    }
    return [...flats].sort()
  }, [monthly, daily])

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <svg className="logo-mark" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M18 52h64v6c0 14-12 26-26 26h-12c-14 0-26-12-26-26z" fill="#d97757" />
            <path
              d="M36 40c0-6 6-6 6-12M52 40c0-6 6-6 6-12"
              stroke="#b0aea5"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          Mahi&rsquo;s Kitchen
        </div>
        <div className="header-sub">Order Ledger</div>
      </header>

      <main className="main" key={tab}>
        {tab === 'daily' ? (
          <DailyTab store={daily} setStore={setDaily} knownFlats={knownFlats} />
        ) : (
          <MonthlyTab store={monthly} setStore={setMonthly} knownFlats={knownFlats} />
        )}
      </main>

      <nav className="tabbar" aria-label="Sections">
        <button
          type="button"
          className={`tab ${tab === 'daily' ? 'active' : ''}`}
          onClick={() => setTab('daily')}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="3" />
            <path d="M3 10h18" />
            <path d="M8 2v5M16 2v5" />
            <path d="m8.5 15.5 2.2 2.2 4.8-4.7" />
          </svg>
          Daily
        </button>
        <button
          type="button"
          className={`tab ${tab === 'monthly' ? 'active' : ''}`}
          onClick={() => setTab('monthly')}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 20V10M10 20V4M16 20v-9M21 20H3" />
          </svg>
          Monthly
        </button>
      </nav>
    </div>
  )
}
