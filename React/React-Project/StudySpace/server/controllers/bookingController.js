import Booking from '../models/Booking.js'
import StudySpace from '../models/StudySpace.js'

function timeToMinutes(timeStr) {
  const [h, m] = String(timeStr || '09:00').split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

function overlaps(startA, durationA, startB, durationB) {
  const a0 = timeToMinutes(startA)
  const a1 = a0 + Number(durationA) * 60
  const b0 = timeToMinutes(startB)
  const b1 = b0 + Number(durationB) * 60
  return a0 < b1 && b0 < a1
}

export async function createBooking(req, res, next) {
  try {
    const { studySpaceId, seatNumber, bookingDate, startTime, duration, paymentMethod } = req.body
    if (!studySpaceId || !seatNumber || !bookingDate || !startTime || !duration) {
      return res.status(400).json({ message: 'All booking fields are required.' })
    }

    const space = await StudySpace.findById(studySpaceId)
    if (!space) return res.status(404).json({ message: 'Study space not found.' })
    if (space.availableSeats <= 0) {
      return res.status(400).json({ message: 'No seats are currently available at this space.' })
    }

    // Prevent double booking of the same seat for overlapping time slots
    const existingBookings = await Booking.find({
      studySpaceId,
      bookingDate,
      seatNumber,
      bookingStatus: { $ne: 'Cancelled' },
    })

    const hasConflict = existingBookings.some((b) =>
      overlaps(b.startTime, b.duration, startTime, duration)
    )
    if (hasConflict) {
      return res.status(409).json({
        message: `Seat ${seatNumber} is already booked for an overlapping time slot.`,
      })
    }

    const subtotal = space.pricePerHour * Number(duration)
    const discount = Number(duration) >= 6 ? Math.round(subtotal * 0.1) : 0
    const totalAmount = subtotal - discount

    const booking = await Booking.create({
      userId: req.user._id,
      userName: req.user.name,
      studySpaceId: space._id,
      studySpaceName: space.name,
      studySpaceArea: space.area,
      studySpaceImage: space.images?.[0] || '',
      seatNumber,
      bookingDate,
      startTime,
      duration: Number(duration),
      totalAmount,
      paymentMethod: paymentMethod || 'UPI',
      paymentStatus: 'Paid',
      bookingStatus: 'Confirmed',
    })

    space.availableSeats = Math.max(0, space.availableSeats - 1)
    await space.save()

    res.status(201).json({ booking })
  } catch (err) {
    next(err)
  }
}

export async function getMyBookings(req, res, next) {
  try {
    const bookings = await Booking.find({ userId: req.user._id }).sort({ createdAt: -1 })
    res.json({ bookings })
  } catch (err) {
    next(err)
  }
}

export async function cancelBooking(req, res, next) {
  try {
    const booking = await Booking.findById(req.params.id)
    if (!booking) return res.status(404).json({ message: 'Booking not found.' })

    if (String(booking.userId) !== String(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to cancel this booking.' })
    }

    if (booking.bookingStatus === 'Cancelled') {
      return res.status(400).json({ message: 'Booking is already cancelled.' })
    }

    booking.bookingStatus = 'Cancelled'
    booking.paymentStatus = 'Refunded'
    await booking.save()

    const space = await StudySpace.findById(booking.studySpaceId)
    if (space) {
      space.availableSeats = Math.min(space.totalSeats, space.availableSeats + 1)
      await space.save()
    }

    res.json({ booking })
  } catch (err) {
    next(err)
  }
}
