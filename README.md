# Wanderwell — Travel Advisor Scheduler

A React web app for booking a trip-planning appointment with a travel advisor — online or in-person at a local branch — in as few steps as possible. Brand palette and typography are sourced from the Figma "Website Redesign 4.0" design system (blue `#016BCD` primary, navy text, Inter type).

## The flow (4 steps + confirmation)

1. **Hero** — tap a popular destination tile to start.
2. **When** — pick a date on a live-availability calendar, then a time slot.
3. **Where** — choose Online video call _or_ an in-person branch near you (branch picker appears inline only when needed).
4. **Who** — pick your preferred advisor (all shown are available at your time).
5. **Details** — 4-field form (name, email, phone + optional note) with a live booking summary.
6. **Confirmation** — confirmation # plus **Change date/time** and **Cancel** actions. The booking persists in `localStorage`, so it's still there on reload.

UX choices for fewer clicks: meeting-type and branch are merged into one step; the progress bar lets you jump back to any completed step; inline validation; sticky summary so the user always sees what they're booking.

## Run

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # type-check + production build
```

## Structure

- `src/data.ts` — mock destinations, branches, advisors, and availability generator.
- `src/App.tsx` — screen state machine and booking state.
- `src/components/` — Header, Footer, Hero, DestinationCard, StepProgress, Calendar.
- `src/components/steps/` — WhenStep, WhereStep, WhoStep, DetailsStep, Confirmation, BookingSummary.
- `src/index.css` — design tokens + shared primitives. `src/App.css` — component styles.

Images load from Unsplash with a brand-gradient fallback if the network is unavailable, so the layout never breaks.
