import { useEffect, useMemo, useState } from 'react'
import type { Advisor, Booking, Branch, ContactInfo, Destination, MeetingMode } from './types'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { StepProgress, type FlowStep, FLOW_ORDER } from './components/StepProgress'
import { WhenStep } from './components/steps/WhenStep'
import { WhereStep } from './components/steps/WhereStep'
import { WhoStep } from './components/steps/WhoStep'
import { DetailsStep } from './components/steps/DetailsStep'
import { Confirmation } from './components/steps/Confirmation'

type Screen = 'hero' | FlowStep | 'confirmation'

const emptyContact: ContactInfo = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  notes: '',
}

const emptyBooking: Booking = {
  destination: null,
  mode: null,
  date: null,
  time: null,
  branch: null,
  advisor: null,
  contact: emptyContact,
  confirmationId: null,
}

const STORAGE_KEY = 'ta-booking-v1'

function makeConfirmationId(): string {
  // Deterministic-ish readable id without external deps
  const t = Date.now().toString(36).toUpperCase().slice(-5)
  const r = Math.floor(Math.random() * 46656)
    .toString(36)
    .toUpperCase()
    .padStart(3, '0')
  return `TA-${t}${r}`
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('hero')
  const [booking, setBooking] = useState<Booking>(emptyBooking)

  // Restore a confirmed booking on reload so "modify / cancel" still works.
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        const saved = JSON.parse(raw) as Booking
        if (saved.confirmationId) {
          setBooking(saved)
          setScreen('confirmation')
        }
      } catch {
        /* ignore */
      }
    }
  }, [])

  const patch = (p: Partial<Booking>) => setBooking((b) => ({ ...b, ...p }))

  const startFlow = (destination: Destination) => {
    setBooking({ ...emptyBooking, destination })
    setScreen('when')
    window.scrollTo({ top: 0 })
  }

  const goTo = (s: Screen) => {
    setScreen(s)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const next = () => {
    const idx = FLOW_ORDER.indexOf(screen as FlowStep)
    if (idx >= 0 && idx < FLOW_ORDER.length - 1) goTo(FLOW_ORDER[idx + 1])
  }
  const back = () => {
    const idx = FLOW_ORDER.indexOf(screen as FlowStep)
    if (idx > 0) goTo(FLOW_ORDER[idx - 1])
    else if (idx === 0) goTo('hero')
  }

  const confirm = () => {
    const id = makeConfirmationId()
    const finalBooking = { ...booking, confirmationId: id }
    setBooking(finalBooking)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(finalBooking))
    goTo('confirmation')
  }

  const cancelBooking = () => {
    localStorage.removeItem(STORAGE_KEY)
    setBooking(emptyBooking)
    goTo('hero')
  }

  const modifyDate = () => {
    // keep everything, send user back to the calendar
    setBooking((b) => ({ ...b, confirmationId: null }))
    localStorage.removeItem(STORAGE_KEY)
    goTo('when')
  }

  const inFlow = FLOW_ORDER.includes(screen as FlowStep)

  // Which steps are reachable by clicking the progress bar (only completed ones)
  const completed = useMemo<Set<FlowStep>>(() => {
    const set = new Set<FlowStep>()
    if (booking.date && booking.time) set.add('when')
    if (booking.mode === 'online' || booking.branch) set.add('where')
    if (booking.advisor) set.add('who')
    return set
  }, [booking])

  return (
    <div className="app">
      <Header onHome={() => goTo('hero')} />

      <main className="app-main">
        {screen === 'hero' && <Hero onPick={startFlow} />}

        {inFlow && (
          <div className="flow">
            <div className="container flow-inner">
              <FlowSummaryBar booking={booking} onChangeDestination={() => goTo('hero')} />
              <StepProgress
                current={screen as FlowStep}
                completed={completed}
                onJump={(s) => goTo(s)}
              />

              {screen === 'when' && (
                <WhenStep
                  booking={booking}
                  onSelect={(date, time) => patch({ date, time })}
                  onNext={next}
                  onBack={back}
                />
              )}
              {screen === 'where' && (
                <WhereStep
                  booking={booking}
                  onMode={(mode: MeetingMode) => patch({ mode, ...(mode === 'online' ? { branch: null } : {}) })}
                  onBranch={(branch: Branch) => patch({ branch })}
                  onNext={next}
                  onBack={back}
                />
              )}
              {screen === 'who' && (
                <WhoStep
                  booking={booking}
                  onSelect={(advisor: Advisor) => patch({ advisor })}
                  onNext={next}
                  onBack={back}
                />
              )}
              {screen === 'details' && (
                <DetailsStep
                  booking={booking}
                  onChange={(contact) => patch({ contact })}
                  onConfirm={confirm}
                  onBack={back}
                />
              )}
            </div>
          </div>
        )}

        {screen === 'confirmation' && (
          <Confirmation booking={booking} onModifyDate={modifyDate} onCancel={cancelBooking} onHome={() => goTo('hero')} />
        )}
      </main>
    </div>
  )
}

/** A slim contextual bar reminding the user which trip they're planning. */
function FlowSummaryBar({
  booking,
  onChangeDestination,
}: {
  booking: Booking
  onChangeDestination: () => void
}) {
  if (!booking.destination) return null
  const d = booking.destination
  return (
    <div className="flow-summary">
      <div className="flow-summary-dest">
        <span className="flow-summary-pin" aria-hidden>✦</span>
        <div>
          <div className="flow-summary-label">Planning your trip to</div>
          <div className="flow-summary-name">
            {d.name}, <span>{d.country}</span>
          </div>
        </div>
      </div>
      <button className="btn btn-ghost" onClick={onChangeDestination}>
        Change destination
      </button>
    </div>
  )
}
