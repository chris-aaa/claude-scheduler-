import type { Advisor, Branch, Destination } from './types'

const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`

export const destinations: Destination[] = [
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    tagline: 'Café mornings & timeless avenues',
    image: u('1502602898657-3e91760cbb34'),
    gradient: 'linear-gradient(135deg, #5075a7, #324a72)',
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    tagline: 'Whitewashed cliffs over the Aegean',
    image: u('1570077188670-e3a8d69ac5ff'),
    gradient: 'linear-gradient(135deg, #048cf3, #016bcd)',
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    tagline: 'Neon nights & quiet temples',
    image: u('1540959733332-eab4deabeeaf'),
    gradient: 'linear-gradient(135deg, #be3317, #d93c1c)',
  },
  {
    id: 'maui',
    name: 'Maui',
    country: 'Hawaii, USA',
    tagline: 'Black-sand beaches & the Road to Hāna',
    image: u('1542259009477-d625272157b7'),
    gradient: 'linear-gradient(135deg, #0c7a93, #3e6b20)',
  },
  {
    id: 'rome',
    name: 'Rome',
    country: 'Italy',
    tagline: 'Ancient streets & long dinners',
    image: u('1552832230-c0197dd311b5'),
    gradient: 'linear-gradient(135deg, #7293be, #3f5f90)',
  },
  {
    id: 'cancun',
    name: 'Cancún',
    country: 'Mexico',
    tagline: 'Turquoise water & all-inclusive ease',
    image: u('1510097467424-192d713fd8b2'),
    gradient: 'linear-gradient(135deg, #6fe4f1, #0c7a93)',
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    tagline: 'Rice terraces & island calm',
    image: u('1537996194471-e657df975ab4'),
    gradient: 'linear-gradient(135deg, #a7dc7a, #3e6b20)',
  },
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    tagline: 'Royal landmarks & West End nights',
    image: u('1513635269975-59663e0ac1ad'),
    gradient: 'linear-gradient(135deg, #5075a7, #0b3e6f)',
  },
]

export const branches: Branch[] = [
  {
    id: 'b1',
    name: 'Downtown Travel Center',
    address: '120 Market St, Suite 200',
    city: 'San Francisco, CA',
    distanceMi: 1.2,
    openToday: 'Open until 6:00 PM',
  },
  {
    id: 'b2',
    name: 'Marina District Branch',
    address: '2401 Chestnut St',
    city: 'San Francisco, CA',
    distanceMi: 2.8,
    openToday: 'Open until 5:30 PM',
  },
  {
    id: 'b3',
    name: 'Bayview Travel & Insurance',
    address: '845 Mission Bay Blvd',
    city: 'San Francisco, CA',
    distanceMi: 4.5,
    openToday: 'Open until 6:00 PM',
  },
  {
    id: 'b4',
    name: 'Oakland City Center',
    address: '1 Frank H. Ogawa Plaza',
    city: 'Oakland, CA',
    distanceMi: 9.1,
    openToday: 'Open until 6:30 PM',
  },
]

const a = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=240&q=80`

export const advisors: Advisor[] = [
  {
    id: 'adv1',
    name: 'Maya Robinson',
    title: 'Senior Travel Advisor',
    initials: 'MR',
    photo: a('1573497019940-1c28c88b4f3e'),
    rating: 4.9,
    reviews: 214,
    trips: 1200,
    specialties: ['Europe', 'Honeymoons', 'Luxury'],
    blurb: 'Specializes in slow, story-rich trips across the Mediterranean.',
  },
  {
    id: 'adv2',
    name: 'David Chen',
    title: 'Travel Advisor',
    initials: 'DC',
    photo: a('1500648767791-00dcc994a43e'),
    rating: 4.8,
    reviews: 168,
    trips: 940,
    specialties: ['Asia', 'Family', 'Adventure'],
    blurb: 'Loves crafting multi-stop Asia itineraries that the whole family enjoys.',
  },
  {
    id: 'adv3',
    name: 'Sofia Alvarez',
    title: 'Senior Travel Advisor',
    initials: 'SA',
    photo: a('1487412720507-e7ab37603c6f'),
    rating: 5.0,
    reviews: 301,
    trips: 1580,
    specialties: ['Beaches', 'All-Inclusive', 'Cruises'],
    blurb: 'Your go-to for stress-free beach escapes and value cruise fares.',
  },
  {
    id: 'adv4',
    name: 'James Okafor',
    title: 'Travel Advisor',
    initials: 'JO',
    photo: a('1506794778202-cad84cf45f1d'),
    rating: 4.9,
    reviews: 142,
    trips: 760,
    specialties: ['Adventure', 'Africa', 'Solo'],
    blurb: 'Builds bucket-list adventures with a focus on local guides.',
  },
]

/** Build the next ~45 days, marking weekends busier (fewer slots). */
export interface DayAvailability {
  iso: string
  date: Date
  slots: string[]
}

const SLOTS_WEEKDAY = ['9:00 AM', '10:30 AM', '12:00 PM', '1:30 PM', '3:00 PM', '4:30 PM']
const SLOTS_LIGHT = ['10:00 AM', '1:00 PM', '3:30 PM']

export function buildAvailability(daysAhead = 45): Record<string, DayAvailability> {
  const map: Record<string, DayAvailability> = {}
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  for (let i = 0; i < daysAhead; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    const dow = d.getDay()
    const iso = isoOf(d)
    // Sundays closed; today has no slots (need lead time); Sat lighter
    let slots: string[] = []
    if (i === 0 || dow === 0) slots = []
    else if (dow === 6) slots = SLOTS_LIGHT
    else slots = SLOTS_WEEKDAY
    // sprinkle a few "fully booked" days for realism
    if ([3, 9, 16].includes(i)) slots = []
    map[iso] = { iso, date: d, slots }
  }
  return map
}

export function isoOf(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
