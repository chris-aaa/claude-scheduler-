export type MeetingMode = 'online' | 'branch'

export interface Destination {
  id: string
  name: string
  country: string
  tagline: string
  image: string
  /** fallback gradient if the image fails to load */
  gradient: string
}

export interface Branch {
  id: string
  name: string
  address: string
  city: string
  distanceMi: number
  openToday: string
}

export interface Advisor {
  id: string
  name: string
  title: string
  initials: string
  photo: string
  rating: number
  reviews: number
  trips: number
  specialties: string[]
  blurb: string
}

export interface ContactInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  notes: string
}

export interface Booking {
  destination: Destination | null
  mode: MeetingMode | null
  date: string | null // ISO yyyy-mm-dd
  time: string | null
  branch: Branch | null
  advisor: Advisor | null
  contact: ContactInfo
  confirmationId: string | null
}
