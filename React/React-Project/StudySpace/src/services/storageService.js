import {
  DEMO_USERS,
  SEED_BOOKINGS,
  SEED_REVIEWS,
  SEED_SPACES,
  SEED_STUDY_PLANS,
} from '../data/seedData'

export const STORAGE_KEYS = {
  users: 'ss_demo_users',
  spaces: 'ss_demo_spaces',
  bookings: 'ss_demo_bookings',
  reviews: 'ss_demo_reviews',
  plans: 'ss_demo_study_plans',
  recent: 'ss_recently_viewed',
  token: 'ss_token',
  currentUser: 'ss_current_user',
  pendingBooking: 'ss_pending_booking',
}

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore storage quota issues
  }
}

export function ensureSeeded() {
  if (!window.localStorage.getItem(STORAGE_KEYS.users)) {
    writeStorage(STORAGE_KEYS.users, DEMO_USERS)
  }
  if (!window.localStorage.getItem(STORAGE_KEYS.spaces)) {
    writeStorage(STORAGE_KEYS.spaces, SEED_SPACES)
  }
  if (!window.localStorage.getItem(STORAGE_KEYS.bookings)) {
    writeStorage(STORAGE_KEYS.bookings, SEED_BOOKINGS)
  }
  if (!window.localStorage.getItem(STORAGE_KEYS.reviews)) {
    writeStorage(STORAGE_KEYS.reviews, SEED_REVIEWS)
  }
  if (!window.localStorage.getItem(STORAGE_KEYS.plans)) {
    writeStorage(STORAGE_KEYS.plans, SEED_STUDY_PLANS)
  }
}

export function sanitizeUser(user) {
  if (!user) return null
  const { password: _password, ...safe } = user
  return safe
}
