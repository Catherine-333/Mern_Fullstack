import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String, default: '' },
    studySpaceId: { type: mongoose.Schema.Types.ObjectId, ref: 'StudySpace', required: true },
    studySpaceName: { type: String, default: '' },
    studySpaceArea: { type: String, default: '' },
    studySpaceImage: { type: String, default: '' },
    seatNumber: { type: String, required: true, trim: true },
    bookingDate: { type: String, required: true }, // YYYY-MM-DD
    startTime: { type: String, required: true },   // HH:MM
    duration: { type: Number, required: true, min: 1 },
    totalAmount: { type: Number, required: true, min: 0 },
    paymentMethod: {
      type: String,
      enum: ['UPI', 'Debit Card', 'Credit Card'],
      default: 'UPI',
    },
    paymentStatus: {
      type: String,
      enum: ['Pending', 'Paid', 'Refunded'],
      default: 'Paid',
    },
    bookingStatus: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
      default: 'Confirmed',
    },
  },
  { timestamps: true }
)

bookingSchema.index({ studySpaceId: 1, bookingDate: 1, seatNumber: 1 })

export default mongoose.model('Booking', bookingSchema)
