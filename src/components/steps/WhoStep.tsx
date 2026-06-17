import type { Advisor, Booking } from '../../types'
import { advisors } from '../../data'
import { StepNav } from './StepNav'

export function WhoStep({
  booking,
  onSelect,
  onNext,
  onBack,
}: {
  booking: Booking
  onSelect: (a: Advisor) => void
  onNext: () => void
  onBack: () => void
}) {
  return (
    <section className="step-panel" aria-labelledby="who-h">
      <header className="step-panel-head">
        <h2 id="who-h" className="step-h">Pick your travel advisor</h2>
        <p className="step-p">
          All of these experts are available {booking.time ? `at ${booking.time}` : 'at your selected time'}.
          Choose whoever feels like the best fit.
        </p>
      </header>

      <div className="advisor-grid">
        {advisors.map((a) => {
          const selected = booking.advisor?.id === a.id
          return (
            <button
              key={a.id}
              className={`advisor-card ${selected ? 'is-selected' : ''}`}
              onClick={() => onSelect(a)}
              aria-pressed={selected}
            >
              <span className="advisor-top">
                <Avatar advisor={a} />
                <span className="advisor-id">
                  <span className="advisor-name">{a.name}</span>
                  <span className="advisor-title">{a.title}</span>
                  <span className="advisor-rating">
                    <span className="stars" aria-hidden>★</span>
                    {a.rating.toFixed(1)}
                    <span className="advisor-reviews">({a.reviews} reviews)</span>
                  </span>
                </span>
                <span className="advisor-check" aria-hidden>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
              </span>
              <span className="advisor-blurb">{a.blurb}</span>
              <span className="advisor-tags">
                {a.specialties.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </span>
              <span className="advisor-foot">{a.trips.toLocaleString()}+ trips planned</span>
            </button>
          )
        })}
      </div>

      <StepNav onBack={onBack} onNext={onNext} nextDisabled={!booking.advisor} nextLabel="Continue" />
    </section>
  )
}

function Avatar({ advisor }: { advisor: Advisor }) {
  return (
    <span className="avatar">
      <img
        src={advisor.photo}
        alt=""
        onError={(e) => {
          const t = e.currentTarget
          t.style.display = 'none'
          ;(t.nextElementSibling as HTMLElement | null)?.style.setProperty('display', 'flex')
        }}
      />
      <span className="avatar-fallback" aria-hidden>{advisor.initials}</span>
    </span>
  )
}
