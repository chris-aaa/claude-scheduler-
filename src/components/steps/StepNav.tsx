export function StepNav({
  onBack,
  onNext,
  nextDisabled,
  nextLabel = 'Continue',
  backLabel = 'Back',
}: {
  onBack: () => void
  onNext: () => void
  nextDisabled?: boolean
  nextLabel?: string
  backLabel?: string
}) {
  return (
    <div className="step-nav">
      <button className="btn btn-ghost" onClick={onBack}>
        ← {backLabel}
      </button>
      <button className="btn btn-primary step-next" onClick={onNext} disabled={nextDisabled}>
        {nextLabel}
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
    </div>
  )
}
