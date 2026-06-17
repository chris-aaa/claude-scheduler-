import type { Booking } from '../../types'

export function formatDate(iso: string | null): string {
  if (!iso) return '—'
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function BookingSummary({ booking }: { booking: Booking }) {
  const d = booking.destination
  return (
    <aside className="summary" aria-label="Your appointment summary">
      {d && (
        <div className="summary-hero" style={{ background: d.gradient }}>
          <img
            src={d.image}
            alt=""
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
          <span className="summary-hero-scrim" aria-hidden />
          <span className="summary-hero-text">
            <span className="summary-hero-label">Trip planning</span>
            <span className="summary-hero-name">{d.name}, {d.country}</span>
          </span>
        </div>
      )}
      <ul className="summary-list">
        <SummaryRow icon="calendar" label="Date" value={formatDate(booking.date)} />
        <SummaryRow icon="clock" label="Time" value={booking.time ?? '—'} />
        <SummaryRow
          icon="video"
          label="Meeting"
          value={
            booking.mode === 'online'
              ? 'Online video call'
              : booking.mode === 'branch'
              ? booking.branch?.name ?? 'In person'
              : '—'
          }
          sub={booking.mode === 'branch' ? booking.branch?.address : undefined}
        />
        <SummaryRow
          icon="user"
          label="Advisor"
          value={booking.advisor?.name ?? '—'}
          sub={booking.advisor?.title}
        />
      </ul>
      <div className="summary-note">
        <span aria-hidden>✓</span> 30-minute session · Free · No payment required
      </div>
    </aside>
  )
}

function SummaryRow({
  icon,
  label,
  value,
  sub,
}: {
  icon: 'calendar' | 'clock' | 'video' | 'user'
  label: string
  value: string
  sub?: string
}) {
  return (
    <li className="summary-row">
      <span className="summary-ico" aria-hidden>{ICONS[icon]}</span>
      <span className="summary-rowtext">
        <span className="summary-rowlabel">{label}</span>
        <span className="summary-rowvalue">{value}</span>
        {sub && <span className="summary-rowsub">{sub}</span>}
      </span>
    </li>
  )
}

const ICONS = {
  calendar: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
  ),
  video: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m16 10 6-3v10l-6-3" /></svg>
  ),
  user: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
  ),
}
