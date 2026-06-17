import { useMemo, useState } from 'react'
import { isoOf, type DayAvailability } from '../data'

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
const DOW = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

export function Calendar({
  availability,
  selected,
  onSelect,
}: {
  availability: Record<string, DayAvailability>
  selected: string | null
  onSelect: (iso: string) => void
}) {
  const today = useMemo(() => {
    const t = new Date()
    t.setHours(0, 0, 0, 0)
    return t
  }, [])

  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))

  const lastAvailableIso = useMemo(() => {
    const keys = Object.keys(availability).sort()
    return keys[keys.length - 1]
  }, [availability])
  const lastDate = lastAvailableIso ? availability[lastAvailableIso].date : today

  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1)
  const canNext =
    new Date(view.getFullYear(), view.getMonth(), 1) <
    new Date(lastDate.getFullYear(), lastDate.getMonth(), 1)

  const cells = useMemo(() => {
    const firstDow = new Date(view.getFullYear(), view.getMonth(), 1).getDay()
    const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate()
    const out: (Date | null)[] = []
    for (let i = 0; i < firstDow; i++) out.push(null)
    for (let d = 1; d <= daysInMonth; d++) out.push(new Date(view.getFullYear(), view.getMonth(), d))
    return out
  }, [view])

  return (
    <div className="cal">
      <div className="cal-head">
        <button
          className="cal-nav"
          onClick={() => canPrev && setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
          disabled={!canPrev}
          aria-label="Previous month"
        >
          ‹
        </button>
        <div className="cal-month">{MONTHS[view.getMonth()]} {view.getFullYear()}</div>
        <button
          className="cal-nav"
          onClick={() => canNext && setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
          disabled={!canNext}
          aria-label="Next month"
        >
          ›
        </button>
      </div>

      <div className="cal-dow">
        {DOW.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      <div className="cal-grid">
        {cells.map((d, i) => {
          if (!d) return <span key={`e${i}`} className="cal-cell is-empty" />
          const iso = isoOf(d)
          const day = availability[iso]
          const available = !!day && day.slots.length > 0
          const isSel = iso === selected
          const isToday = iso === isoOf(today)
          return (
            <button
              key={iso}
              className={`cal-cell ${available ? 'is-available' : 'is-off'} ${isSel ? 'is-selected' : ''} ${isToday ? 'is-today' : ''}`}
              disabled={!available}
              onClick={() => available && onSelect(iso)}
              aria-label={`${MONTHS[d.getMonth()]} ${d.getDate()}${available ? `, ${day!.slots.length} times available` : ', no availability'}`}
              aria-pressed={isSel}
            >
              <span className="cal-num">{d.getDate()}</span>
              {available && <span className="cal-pip" aria-hidden />}
            </button>
          )
        })}
      </div>

      <div className="cal-legend">
        <span><i className="lg-dot lg-avail" /> Available</span>
        <span><i className="lg-dot lg-off" /> Unavailable</span>
      </div>
    </div>
  )
}
