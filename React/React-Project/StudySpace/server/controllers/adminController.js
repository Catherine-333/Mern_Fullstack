import Booking from '../models/Booking.js'
import StudySpace from '../models/StudySpace.js'
import User from '../models/User.js'

export async function getAllBookings(_req, res, next) {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 })
    res.json({ bookings })
  } catch (err) {
    next(err)
  }
}

export async function updateBookingStatus(req, res, next) {
  try {
    const { bookingStatus } = req.body
    const booking = await Booking.findById(req.params.id)
    if (!booking) return res.status(404).json({ message: 'Booking not found.' })

    const wasActive = booking.bookingStatus !== 'Cancelled'
    const becomesCancelled = bookingStatus === 'Cancelled'

    booking.bookingStatus = bookingStatus
    if (becomesCancelled) booking.paymentStatus = 'Refunded'
    await booking.save()

    const space = await StudySpace.findById(booking.studySpaceId)
    if (space) {
      if (wasActive && becomesCancelled) {
        space.availableSeats = Math.min(space.totalSeats, space.availableSeats + 1)
      } else if (!wasActive && !becomesCancelled) {
        space.availableSeats = Math.max(0, space.availableSeats - 1)
      }
      await space.save()
    }

    res.json({ booking })
  } catch (err) {
    next(err)
  }
}

export async function getAllUsers(_req, res, next) {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 })
    res.json({ users })
  } catch (err) {
    next(err)
  }
}
