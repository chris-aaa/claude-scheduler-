import { useMemo } from 'react'
import type { Booking } from '../../types'
import { buildAvailability } from '../../data'
import { Calendar } from '../Calendar'
import { StepNav } from './StepNav'

export function WhenStep({
  booking,
  onSelect,
  onNext,
  onBack,
}: {
  booking: Booking
  onSelect: (date: string, time: string | null) => void
  onNext: () => void
  onBack: () => void
}) {
  const availability = useMemo(() => buildAvailability(45), [])
  const selectedDay = booking.date ? availability[booking.date] : null

  return (
    <section className="step-panel" aria-labelledby="when-h">
      <header className="step-panel-head">
        <h2 id="when-h" className="step-h">When works best for you?</h2>
        <p className="step-p">Pick a day and a time that fits your schedule. Sessions run about 30 minutes.</p>
      </header>

      <div className="when-grid">
        <Calendar
          availability={availability}
          selected={booking.date}
          onSelect={(iso) => onSelect(iso, null)}
        />

        <div className="slots">
          {!selectedDay && (
            <div className="slots-empty">
              <span className="slots-empty-emoji" aria-hidden>🗓️</span>
              <p>Select an available day to see open times.</p>
            </div>
          )}
          {selectedDay && (
            <>
              <h3 className="slots-title">{formatLong(selectedDay.date)}</h3>
              <p className="slots-sub">{selectedDay.slots.length} times available</p>
              <div className="slots-grid">
                {selectedDay.slots.map((t) => (
                  <button
                    key={t}
                    className={`slot ${booking.time === t ? 'is-selected' : ''}`}
                    onClick={() => onSelect(booking.date!, t)}
                    aria-pressed={booking.time === t}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <StepNav
        onBack={onBack}
        onNext={onNext}
        nextDisabled={!booking.date || !booking.time}
        nextLabel="Continue"
      />
    </section>
  )
}

function formatLong(d: Date) {
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}
