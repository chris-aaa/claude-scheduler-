import type { Booking, Branch, MeetingMode } from '../../types'
import { branches } from '../../data'
import { StepNav } from './StepNav'

export function WhereStep({
  booking,
  onMode,
  onBranch,
  onNext,
  onBack,
}: {
  booking: Booking
  onMode: (m: MeetingMode) => void
  onBranch: (b: Branch) => void
  onNext: () => void
  onBack: () => void
}) {
  const mode = booking.mode
  const canContinue = mode === 'online' || (mode === 'branch' && !!booking.branch)

  return (
    <section className="step-panel" aria-labelledby="where-h">
      <header className="step-panel-head">
        <h2 id="where-h" className="step-h">How would you like to meet?</h2>
        <p className="step-p">Both options are free. Choose whatever's most convenient.</p>
      </header>

      <div className="mode-grid">
        <button
          className={`mode-card ${mode === 'online' ? 'is-selected' : ''}`}
          onClick={() => onMode('online')}
          aria-pressed={mode === 'online'}
        >
          <span className="mode-icon" aria-hidden>
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="15" height="16" rx="2" />
              <path d="m17 9 5-3v12l-5-3" />
            </svg>
          </span>
          <span className="mode-title">Online video call</span>
          <span className="mode-desc">Meet from anywhere. We'll send a secure link.</span>
          <span className="mode-tag">Fastest — book in seconds</span>
        </button>

        <button
          className={`mode-card ${mode === 'branch' ? 'is-selected' : ''}`}
          onClick={() => onMode('branch')}
          aria-pressed={mode === 'branch'}
        >
          <span className="mode-icon" aria-hidden>
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </span>
          <span className="mode-title">In person at a branch</span>
          <span className="mode-desc">Sit down with an advisor at a location near you.</span>
          <span className="mode-tag">{branches.length} branches near you</span>
        </button>
      </div>

      {mode === 'branch' && (
        <div className="branch-list" aria-label="Branches near you">
          <h3 className="branch-list-title">Pick a branch near you</h3>
          {branches
            .slice()
            .sort((a, b) => a.distanceMi - b.distanceMi)
            .map((b) => (
              <button
                key={b.id}
                className={`branch-card ${booking.branch?.id === b.id ? 'is-selected' : ''}`}
                onClick={() => onBranch(b)}
                aria-pressed={booking.branch?.id === b.id}
              >
                <span className="branch-pin" aria-hidden>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="branch-body">
                  <span className="branch-name">{b.name}</span>
                  <span className="branch-addr">{b.address} · {b.city}</span>
                  <span className="branch-open">{b.openToday}</span>
                </span>
                <span className="branch-dist">{b.distanceMi} mi</span>
                <span className="branch-check" aria-hidden>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
              </button>
            ))}
        </div>
      )}

      <StepNav onBack={onBack} onNext={onNext} nextDisabled={!canContinue} nextLabel="Continue" />
    </section>
  )
}
