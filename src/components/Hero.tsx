import { destinations } from '../data'
import type { Destination } from '../types'
import { DestinationCard } from './DestinationCard'

export function Hero({ onPick }: { onPick: (d: Destination) => void }) {
  return (
    <section className="destinations container" id="destinations">
      <div className="section-head">
        <div>
          <h2 className="section-title">Most popular destinations</h2>
          <p className="section-sub">Tap any destination to start planning — it takes about a minute.</p>
        </div>
        <a className="section-link" href="#">View all 60+ destinations →</a>
      </div>

      <div className="dest-grid">
        {destinations.map((d, i) => (
          <DestinationCard key={d.id} dest={d} index={i} onPick={() => onPick(d)} />
        ))}
      </div>
    </section>
  )
}
