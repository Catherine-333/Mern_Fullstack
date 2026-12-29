import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { isSlotOverlapping } from '../data/seedData'
import api, { isNetworkError } from '../services/api'
import { STORAGE_KEYS, ensureSeeded, readStorage, writeStorage } from '../services/storageService'
import { useAuth } from './AuthContext'

const StudyContext = createContext(null)

export function StudyProvider({ children }) {
  const { user, apiMode } = useAuth()

  const [spaces, setSpaces] = useState(() => {
    ensureSeeded()
    return readStorage(STORAGE_KEYS.spaces, [])
  })
  const [bookings, setBookings] = useState(() => {
    ensureSeeded()
    return readStorage(STORAGE_KEYS.bookings, [])
  })
  const [reviews, setReviews] = useState(() => {
    ensureSeeded()
    return readStorage(STORAGE_KEYS.reviews, [])
  })
  const [studyPlans, setStudyPlans] = useState(() => {
    ensureSeeded()
    return readStorage(STORAGE_KEYS.plans, [])
  })
  const [recentlyViewedIds, setRecentlyViewedIds] = useState(() =>
    readStorage(STORAGE_KEYS.recent, ['sp-1', 'sp-3'])
  )
  const [pendingBooking, setPendingBooking] = useState(() =>
    readStorage(STORAGE_KEYS.pendingBooking, null)
  )
  const [loadingSpaces, setLoadingSpaces] = useState(false)
  const [error, setError] = useState(null)

  const syncLiveData = useCallback(async () => {
    if (apiMode !== 'live') return
    setLoadingSpaces(true)
    setError(null)
    try {
      const { data } = await api.get('/spaces')
      if (Array.isArray(data.spaces) && data.spaces.length > 0) {
        setSpaces(data.spaces)
        writeStorage(STORAGE_KEYS.spaces, data.spaces)
      }
      if (user) {
        const endpoint = user.role === 'admin' ? '/admin/bookings' : '/bookings/my'
        const bkRes = await api.get(endpoint)
        if (Array.isArray(bkRes.data.bookings)) {
          setBookings(bkRes.data.bookings)
        }
      }
    } catch (err) {
      if (!isNetworkError(err)) {
        setError(err.response?.data?.message || 'Unable to fetch study spaces.')
      }
    } finally {
      setLoadingSpaces(false)
    }
  }, [apiMode, user])

  useEffect(() => {
    syncLiveData()
  }, [syncLiveData])

  const recordRecentlyViewed = useCallback((spaceId) => {
    setRecentlyViewedIds((prev) => {
      const updated = [spaceId, ...prev.filter((id) => id !== spaceId)].slice(0, 4)
      writeStorage(STORAGE_KEYS.recent, updated)
      return updated
    })
  }, [])

  const savePendingBooking = useCallback((draft) => {
    setPendingBooking(draft)
    writeStorage(STORAGE_KEYS.pendingBooking, draft)
  }, [])

  const clearPendingBooking = useCallback(() => {
    setPendingBooking(null)
    window.localStorage.removeItem(STORAGE_KEYS.pendingBooking)
  }, [])

  const getSpaceById = useCallback(
    (id) => spaces.find((s) => s._id === id),
    [spaces]
  )

  const getReviewsForSpace = useCallback(
    (spaceId) => reviews.filter((r) => r.studySpaceId === spaceId),
    [reviews]
  )

  // Return seat labels already booked for an overlapping time slot on the same date
  const getBookedSeatsForSlot = useCallback(
    (spaceId, bookingDate, startTime, duration) => {
      return bookings
        .filter(
          (b) =>
            b.studySpaceId === spaceId &&
            b.bookingDate === bookingDate &&
            b.bookingStatus !== 'Cancelled' &&
            isSlotOverlapping(b.startTime, b.duration, startTime, duration)
        )
        .map((b) => b.seatNumber)
    },
    [bookings]
  )

  const createBooking = async (draft, paymentMethod = 'UPI') => {
    if (!user) {
      return { ok: false, message: 'Please log in to complete your booking.' }
    }

    // Overlap guard
    const conflicts = getBookedSeatsForSlot(
      draft.studySpaceId,
      draft.bookingDate,
      draft.startTime,
      draft.duration
    )
    if (conflicts.includes(draft.seatNumber)) {
      return {
        ok: false,
        message: `Seat ${draft.seatNumber} was just reserved for an overlapping slot. Please pick another seat.`,
      }
    }

    if (apiMode === 'live') {
      try {
        const { data } = await api.post('/bookings', {
          studySpaceId: draft.studySpaceId,
          seatNumber: draft.seatNumber,
          bookingDate: draft.bookingDate,
          startTime: draft.startTime,
          duration: draft.duration,
          paymentMethod,
        })
        const created = data.booking
        setBookings((prev) => [created, ...prev])
        await syncLiveData()
        clearPendingBooking()
        return { ok: true, booking: created }
      } catch (err) {
        if (!isNetworkError(err)) {
          return {
            ok: false,
            message: err.response?.data?.message || 'Booking failed. Please retry.',
          }
        }
      }
    }

    const space = spaces.find((s) => s._id === draft.studySpaceId)
    if (!space) return { ok: false, message: 'Study space not found.' }
    if (space.availableSeats <= 0) {
      return { ok: false, message: 'No seats are currently available at this study space.' }
    }

    const newBooking = {
      _id: `SS-BK-${Math.floor(1050 + Math.random() * 8900)}`,
      userId: user._id,
      userName: user.name,
      studySpaceId: space._id,
      studySpaceName: space.name,
      studySpaceArea: space.area,
      studySpaceImage: space.images?.[0] || '',
      seatNumber: draft.seatNumber,
      bookingDate: draft.bookingDate,
      startTime: draft.startTime,
      duration: Number(draft.duration),
      pricePerHour: space.pricePerHour,
      totalAmount: Number(draft.totalAmount),
      paymentMethod,
      paymentStatus: 'Paid',
      bookingStatus: 'Confirmed',
      createdAt: new Date().toISOString(),
    }

    const updatedBookings = [newBooking, ...bookings]
    setBookings(updatedBookings)
    writeStorage(STORAGE_KEYS.bookings, updatedBookings)

    // Decrement available seats dynamically
    const updatedSpaces = spaces.map((s) =>
      s._id === space._id ? { ...s, availableSeats: Math.max(0, s.availableSeats - 1) } : s
    )
    setSpaces(updatedSpaces)
    writeStorage(STORAGE_KEYS.spaces, updatedSpaces)
    clearPendingBooking()

    return { ok: true, booking: newBooking }
  }

  const updateBookingStatus = async (bookingId, nextStatus) => {
    const existing = bookings.find((b) => b._id === bookingId)
    if (!existing) return { ok: false, message: 'Booking not found.' }

    if (apiMode === 'live') {
      try {
        const endpoint =
          nextStatus === 'Cancelled' && user?.role !== 'admin'
            ? `/bookings/${bookingId}/cancel`
            : `/admin/bookings/${bookingId}`
        const { data } = await api.patch(endpoint, { bookingStatus: nextStatus })
        setBookings((prev) => prev.map((b) => (b._id === bookingId ? data.booking : b)))
        await syncLiveData()
        return { ok: true, booking: data.booking }
      } catch (err) {
        if (!isNetworkError(err)) {
          return { ok: false, message: err.response?.data?.message || 'Unable to update booking.' }
        }
      }
    }

    const wasActive = existing.bookingStatus !== 'Cancelled'
    const becomesCancelled = nextStatus === 'Cancelled'

    const updatedBookings = bookings.map((b) =>
      b._id === bookingId
        ? {
            ...b,
            bookingStatus: nextStatus,
            paymentStatus: becomesCancelled ? 'Refunded' : b.paymentStatus,
          }
        : b
    )
    setBookings(updatedBookings)
    writeStorage(STORAGE_KEYS.bookings, updatedBookings)

    // Restore or deduct seat count when status flips to/from Cancelled
    if (wasActive && becomesCancelled) {
      const updatedSpaces = spaces.map((s) =>
        s._id === existing.studySpaceId
          ? { ...s, availableSeats: Math.min(s.totalSeats, s.availableSeats + 1) }
          : s
      )
      setSpaces(updatedSpaces)
      writeStorage(STORAGE_KEYS.spaces, updatedSpaces)
    } else if (!wasActive && !becomesCancelled) {
      const updatedSpaces = spaces.map((s) =>
        s._id === existing.studySpaceId
          ? { ...s, availableSeats: Math.max(0, s.availableSeats - 1) }
          : s
      )
      setSpaces(updatedSpaces)
      writeStorage(STORAGE_KEYS.spaces, updatedSpaces)
    }

    return { ok: true }
  }

  const addReview = async (studySpaceId, rating, comment) => {
    if (!user) return { ok: false, message: 'Please log in to write a review.' }

    if (apiMode === 'live') {
      try {
        const { data } = await api.post(`/spaces/${studySpaceId}/reviews`, { rating, comment })
        setReviews((prev) => [data.review, ...prev])
        await syncLiveData()
        return { ok: true, review: data.review }
      } catch (err) {
        if (!isNetworkError(err)) {
          return { ok: false, message: err.response?.data?.message || 'Failed to add review.' }
        }
      }
    }

    const newReview = {
      _id: `rev-${Date.now()}`,
      userId: user._id,
      userName: user.name,
      studySpaceId,
      rating: Number(rating),
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    }
    const updatedReviews = [newReview, ...reviews]
    setReviews(updatedReviews)
    writeStorage(STORAGE_KEYS.reviews, updatedReviews)

    // Recompute space rating & review count
    const spaceReviews = updatedReviews.filter((r) => r.studySpaceId === studySpaceId)
    const avgRating =
      spaceReviews.reduce((acc, r) => acc + Number(r.rating), 0) / spaceReviews.length
    const updatedSpaces = spaces.map((s) =>
      s._id === studySpaceId
        ? { ...s, rating: Number(avgRating.toFixed(1)), reviewCount: s.reviewCount + 1 }
        : s
    )
    setSpaces(updatedSpaces)
    writeStorage(STORAGE_KEYS.spaces, updatedSpaces)

    return { ok: true, review: newReview }
  }

  // Admin CRUD for Study Spaces
  const addSpace = async (payload) => {
    if (apiMode === 'live') {
      try {
        const { data } = await api.post('/spaces', payload)
        setSpaces((prev) => [data.space, ...prev])
        writeStorage(STORAGE_KEYS.spaces, [data.space, ...spaces])
        return { ok: true, space: data.space }
      } catch (err) {
        if (!isNetworkError(err)) {
          return { ok: false, message: err.response?.data?.message || 'Failed to create space.' }
        }
      }
    }
    const newSpace = {
      ...payload,
      _id: `sp-${Date.now()}`,
      rating: 4.7,
      reviewCount: 0,
      distance: Number(payload.distance || 3.2),
      images:
        payload.images?.length > 0
          ? payload.images
          : [
              'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=85',
            ],
    }
    const updated = [newSpace, ...spaces]
    setSpaces(updated)
    writeStorage(STORAGE_KEYS.spaces, updated)
    return { ok: true, space: newSpace }
  }

  const updateSpace = async (spaceId, payload) => {
    if (apiMode === 'live') {
      try {
        const { data } = await api.put(`/spaces/${spaceId}`, payload)
        const updated = spaces.map((s) => (s._id === spaceId ? data.space : s))
        setSpaces(updated)
        writeStorage(STORAGE_KEYS.spaces, updated)
        return { ok: true, space: data.space }
      } catch (err) {
        if (!isNetworkError(err)) {
          return { ok: false, message: err.response?.data?.message || 'Failed to update space.' }
        }
      }
    }
    const updated = spaces.map((s) => (s._id === spaceId ? { ...s, ...payload } : s))
    setSpaces(updated)
    writeStorage(STORAGE_KEYS.spaces, updated)
    return { ok: true }
  }

  const deleteSpace = async (spaceId) => {
    if (apiMode === 'live') {
      try {
        await api.delete(`/spaces/${spaceId}`)
      } catch (err) {
        if (!isNetworkError(err)) {
          return { ok: false, message: err.response?.data?.message || 'Failed to delete space.' }
        }
      }
    }
    const updated = spaces.filter((s) => s._id !== spaceId)
    setSpaces(updated)
    writeStorage(STORAGE_KEYS.spaces, updated)
    return { ok: true }
  }

  // Personal Study Planner actions
  const addStudyPlan = (plan) => {
    const newPlan = {
      ...plan,
      _id: `plan-${Date.now()}`,
      userId: user?._id || 'usr-student-1',
      completed: false,
    }
    const updated = [newPlan, ...studyPlans]
    setStudyPlans(updated)
    writeStorage(STORAGE_KEYS.plans, updated)
    return newPlan
  }

  const toggleStudyPlan = (planId) => {
    const updated = studyPlans.map((p) =>
      p._id === planId ? { ...p, completed: !p.completed } : p
    )
    setStudyPlans(updated)
    writeStorage(STORAGE_KEYS.plans, updated)
  }

  const deleteStudyPlan = (planId) => {
    const updated = studyPlans.filter((p) => p._id !== planId)
    setStudyPlans(updated)
    writeStorage(STORAGE_KEYS.plans, updated)
  }

  const userBookings = user
    ? bookings.filter((b) => b.userId === user._id)
    : []

  const recentlyViewedSpaces = recentlyViewedIds
    .map((id) => spaces.find((s) => s._id === id))
    .filter(Boolean)

  return (
    <StudyContext.Provider
      value={{
        spaces,
        bookings,
        userBookings,
        reviews,
        studyPlans,
        recentlyViewedSpaces,
        pendingBooking,
        loadingSpaces,
        error,
        getSpaceById,
        getReviewsForSpace,
        getBookedSeatsForSlot,
        recordRecentlyViewed,
        savePendingBooking,
        clearPendingBooking,
        createBooking,
        updateBookingStatus,
        addReview,
        addSpace,
        updateSpace,
        deleteSpace,
        addStudyPlan,
        toggleStudyPlan,
        deleteStudyPlan,
      }}
    >
      {children}
    </StudyContext.Provider>
  )
}

export function useStudy() {
  const ctx = useContext(StudyContext)
  if (!ctx) throw new Error('useStudy must be used within StudyProvider')
  return ctx
}
