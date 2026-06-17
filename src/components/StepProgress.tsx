export type FlowStep = 'when' | 'where' | 'who' | 'details'

export const FLOW_ORDER: FlowStep[] = ['when', 'where', 'who', 'details']

const LABELS: Record<FlowStep, { title: string; hint: string }> = {
  when: { title: 'Date & time', hint: 'When' },
  where: { title: 'How to meet', hint: 'Where' },
  who: { title: 'Your advisor', hint: 'Who' },
  details: { title: 'Your details', hint: 'Confirm' },
}

export function StepProgress({
  current,
  completed,
  onJump,
}: {
  current: FlowStep
  completed: Set<FlowStep>
  onJump: (s: FlowStep) => void
}) {
  const currentIdx = FLOW_ORDER.indexOf(current)
  return (
    <ol className="steps" aria-label="Booking progress">
      {FLOW_ORDER.map((step, i) => {
        const isCurrent = step === current
        const isDone = completed.has(step) && !isCurrent
        const reachable = isDone || i < currentIdx
        return (
          <li
            key={step}
            className={`step ${isCurrent ? 'is-current' : ''} ${isDone ? 'is-done' : ''}`}
          >
            <button
              className="step-btn"
              disabled={!reachable && !isCurrent}
              onClick={() => reachable && onJump(step)}
              aria-current={isCurrent ? 'step' : undefined}
            >
              <span className="step-dot">
                {isDone ? (
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <span className="step-text">
                <span className="step-hint">{LABELS[step].hint}</span>
                <span className="step-title">{LABELS[step].title}</span>
              </span>
            </button>
            {i < FLOW_ORDER.length - 1 && <span className="step-line" aria-hidden />}
          </li>
        )
      })}
    </ol>
  )
}
