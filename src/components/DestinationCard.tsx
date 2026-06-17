import { useState } from 'react'
import type { Destination } from '../types'

export function DestinationCard({
  dest,
  index,
  onPick,
}: {
  dest: Destination
  index: number
  onPick: () => void
}) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <button
      className="dest-card"
      style={{ animationDelay: `${index * 60}ms`, background: dest.gradient }}
      onClick={onPick}
      aria-label={`Plan a trip to ${dest.name}, ${dest.country}`}
    >
      {!failed && (
        <img
          className={`dest-img ${loaded ? 'is-loaded' : ''}`}
          src={dest.image}
          alt=""
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
      <span className="dest-scrim" aria-hidden />
      <span className="dest-body">
        <span className="dest-country">{dest.country}</span>
        <span className="dest-name">{dest.name}</span>
        <span className="dest-tagline">{dest.tagline}</span>
      </span>
      <span className="dest-cta">
        Plan this trip
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </button>
  )
}
