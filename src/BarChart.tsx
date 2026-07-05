interface Bar {
  label: string
  value: number
}

const W = 340
const H = 180
const PAD_TOP = 22
const PAD_BOTTOM = 30

// Anthropic accent cycle: orange, blue, green.
const COLORS = ['#d97757', '#6a9bcc', '#788c5d']

/** Simple bar chart, pure SVG — no dependencies. */
export function BarChart({ data }: { data: Bar[] }) {
  if (data.length === 0) return null

  const max = Math.max(...data.map((d) => d.value), 1)
  const slot = W / data.length
  const barW = Math.min(34, slot * 0.55)
  const usable = H - PAD_TOP - PAD_BOTTOM

  return (
    <svg
      className="chart"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Orders per flat this month"
    >
      <line
        x1="4"
        x2={W - 4}
        y1={H - PAD_BOTTOM}
        y2={H - PAD_BOTTOM}
        stroke="#e8e6dc"
        strokeWidth="1.5"
      />

      {data.map((d, i) => {
        const h = Math.max((d.value / max) * usable, 4)
        const x = slot * i + (slot - barW) / 2
        const y = H - PAD_BOTTOM - h
        return (
          <g key={d.label}>
            <rect
              className="chart-bar"
              x={x}
              y={y}
              width={barW}
              height={h}
              rx="5"
              fill={COLORS[i % COLORS.length]}
            />
            <text className="chart-value" x={x + barW / 2} y={y - 7} textAnchor="middle">
              {d.value}
            </text>
            <text
              className="chart-label"
              x={slot * i + slot / 2}
              y={H - PAD_BOTTOM + 17}
              textAnchor="middle"
            >
              {d.label.length > 7 ? `${d.label.slice(0, 6)}…` : d.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
