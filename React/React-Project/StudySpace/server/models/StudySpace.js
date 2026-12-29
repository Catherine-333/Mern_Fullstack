import mongoose from 'mongoose'

const studySpaceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, default: 'Silent Library' },
    area: { type: String, default: 'Chennai' },
    city: { type: String, default: 'Chennai' },
    address: { type: String, required: true, trim: true },
    distance: { type: Number, default: 2.5 },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    images: { type: [String], default: [] },
    facilities: { type: [String], default: [] },
    totalSeats: { type: Number, required: true, min: 1 },
    availableSeats: { type: Number, required: true, min: 0 },
    pricePerHour: { type: Number, required: true, min: 0 },
    pricePerDay: { type: Number, default: 250 },
    pricePerMonth: { type: Number, default: 2500 },
    openingHours: { type: String, default: '06:00 AM – 10:00 PM' },
    description: { type: String, default: '' },
    rating: { type: Number, default: 4.7 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true }
)

export default mongoose.model('StudySpace', studySpaceSchema)
