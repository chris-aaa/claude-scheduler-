import { useState } from 'react'
import type { Booking, ContactInfo } from '../../types'
import { BookingSummary } from './BookingSummary'

export function DetailsStep({
  booking,
  onChange,
  onConfirm,
  onBack,
}: {
  booking: Booking
  onChange: (c: ContactInfo) => void
  onConfirm: () => void
  onBack: () => void
}) {
  const c = booking.contact
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)
  const phoneOk = c.phone.replace(/\D/g, '').length >= 10
  const valid = c.firstName.trim() && c.lastName.trim() && emailOk && phoneOk

  const set = (k: keyof ContactInfo, v: string) => onChange({ ...c, [k]: v })
  const blur = (k: string) => setTouched((t) => ({ ...t, [k]: true }))

  return (
    <section className="step-panel" aria-labelledby="details-h">
      <header className="step-panel-head">
        <h2 id="details-h" className="step-h">Almost done — where do we send the confirmation?</h2>
        <p className="step-p">Just four quick details. We'll never share your info.</p>
      </header>

      <div className="details-grid">
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault()
            if (valid) onConfirm()
          }}
        >
          <div className="field-row">
            <Field
              label="First name"
              value={c.firstName}
              onChange={(v) => set('firstName', v)}
              onBlur={() => blur('firstName')}
              error={touched.firstName && !c.firstName.trim() ? 'Required' : ''}
              autoComplete="given-name"
            />
            <Field
              label="Last name"
              value={c.lastName}
              onChange={(v) => set('lastName', v)}
              onBlur={() => blur('lastName')}
              error={touched.lastName && !c.lastName.trim() ? 'Required' : ''}
              autoComplete="family-name"
            />
          </div>

          <Field
            label="Email"
            type="email"
            value={c.email}
            onChange={(v) => set('email', v)}
            onBlur={() => blur('email')}
            error={touched.email && !emailOk ? 'Enter a valid email' : ''}
            autoComplete="email"
            placeholder="you@example.com"
          />

          <Field
            label="Mobile phone"
            type="tel"
            value={c.phone}
            onChange={(v) => set('phone', v)}
            onBlur={() => blur('phone')}
            error={touched.phone && !phoneOk ? 'Enter a valid phone number' : ''}
            autoComplete="tel"
            placeholder="(555) 123-4567"
            hint="For appointment reminders only."
          />

          <label className="field">
            <span className="field-label">
              Anything you'd like your advisor to know? <span className="field-optional">(optional)</span>
            </span>
            <textarea
              className="field-input"
              rows={3}
              value={c.notes}
              onChange={(e) => set('notes', e.target.value)}
              placeholder="Travel dates, budget, who's going, must-sees…"
            />
          </label>

          <div className="step-nav">
            <button type="button" className="btn btn-ghost" onClick={onBack}>← Back</button>
            <button type="submit" className="btn btn-primary step-next" disabled={!valid}>
              Confirm appointment
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </button>
          </div>
          <p className="form-reassure">Free to book · No payment required · Cancel anytime</p>
        </form>

        <BookingSummary booking={booking} />
      </div>
    </section>
  )
}

function Field({
  label,
  value,
  onChange,
  onBlur,
  error,
  type = 'text',
  autoComplete,
  placeholder,
  hint,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  onBlur?: () => void
  error?: string
  type?: string
  autoComplete?: string
  placeholder?: string
  hint?: string
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <input
        className={`field-input ${error ? 'has-error' : ''}`}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        autoComplete={autoComplete}
        placeholder={placeholder}
      />
      {error ? <span className="field-error">{error}</span> : hint ? <span className="field-hint">{hint}</span> : null}
    </label>
  )
}
