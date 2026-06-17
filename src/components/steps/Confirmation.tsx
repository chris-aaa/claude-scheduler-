import { useState } from 'react'
import type { Booking } from '../../types'
import { BookingSummary, formatDate } from './BookingSummary'

export function Confirmation({
  booking,
  onModifyDate,
  onCancel,
  onHome,
}: {
  booking: Booking
  onModifyDate: () => void
  onCancel: () => void
  onHome: () => void
}) {
  const [confirmingCancel, setConfirmingCancel] = useState(false)
  const [cancelled, setCancelled] = useState(false)

  if (cancelled) {
    return (
      <div className="container confirm-wrap">
        <div className="confirm-card confirm-cancelled">
          <div className="confirm-icon confirm-icon--neutral" aria-hidden>↺</div>
          <h1 className="confirm-h">Your appointment was cancelled</h1>
          <p className="confirm-sub">No worries — you can plan a new trip whenever you're ready.</p>
          <button className="btn btn-primary" onClick={onCancel}>Browse destinations</button>
        </div>
      </div>
    )
  }

  const first = booking.contact.firstName || 'traveler'

  return (
    <div className="container confirm-wrap">
      <div className="confirm-card">
        <div className="confirm-badge" aria-hidden>
          <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h1 className="confirm-h">You're booked, {first}! 🎉</h1>
        <p className="confirm-sub">
          We've sent a confirmation to <strong>{booking.contact.email || 'your email'}</strong>.
          {booking.mode === 'online'
            ? ' Your secure video link is included.'
            : ' We look forward to seeing you in person.'}
        </p>

        <div className="confirm-id">
          Confirmation #<strong>{booking.confirmationId}</strong>
        </div>

        <div className="confirm-summary">
          <BookingSummary booking={booking} />
        </div>

        <div className="confirm-detailline">
          <CalendarBlock iso={booking.date} time={booking.time} />
          <div className="confirm-with">
            <p className="confirm-withlabel">Your advisor</p>
            <p className="confirm-withname">{booking.advisor?.name}</p>
            <p className="confirm-withmeta">
              {booking.mode === 'online'
                ? 'Joining by video — link in your email'
                : `${booking.branch?.name} · ${booking.branch?.address}`}
            </p>
          </div>
        </div>

        <div className="confirm-actions">
          <button className="btn btn-outline" onClick={onModifyDate}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
            Change date or time
          </button>
          {!confirmingCancel ? (
            <button className="btn btn-danger" onClick={() => setConfirmingCancel(true)}>
              Cancel appointment
            </button>
          ) : (
            <span className="confirm-cancelrow">
              <span>Cancel this appointment?</span>
              <button className="btn btn-danger" onClick={() => setCancelled(true)}>Yes, cancel</button>
              <button className="btn btn-ghost" onClick={() => setConfirmingCancel(false)}>Keep it</button>
            </span>
          )}
        </div>

        <button className="confirm-home" onClick={onHome}>← Back to home</button>
      </div>

      <div className="confirm-aside">
        <h3>What happens next</h3>
        <ol className="next-list">
          <li><strong>Check your inbox.</strong> Your confirmation and a calendar invite are on the way.</li>
          <li>
            <strong>{booking.mode === 'online' ? 'Join by video.' : 'Stop by the branch.'}</strong>{' '}
            {booking.mode === 'online'
              ? 'Click the link a few minutes before your time — no app needed.'
              : 'Arrive a few minutes early and ask for your advisor at the front desk.'}
          </li>
          <li><strong>Start planning.</strong> Come with rough dates and ideas — your advisor handles the rest.</li>
        </ol>
        <div className="next-help">
          Need to reach us? <a href="tel:18005551234">1-800-555-1234</a>
        </div>
      </div>
    </div>
  )
}

function CalendarBlock({ iso, time }: { iso: string | null; time: string | null }) {
  if (!iso) return null
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()
  return (
    <div className="confirm-cal">
      <span className="confirm-cal-month">{month}</span>
      <span className="confirm-cal-day">{date.getDate()}</span>
      <span className="confirm-cal-time">{time}</span>
      <span className="confirm-cal-full">{formatDate(iso)}</span>
    </div>
  )
}
