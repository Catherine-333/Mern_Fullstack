import bcrypt from 'bcryptjs'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import Booking from './models/Booking.js'
import Review from './models/Review.js'
import StudySpace from './models/StudySpace.js'
import User from './models/User.js'
import { DEMO_USERS, SEED_REVIEWS, SEED_SPACES } from '../src/data/seedData.js'

dotenv.config()

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studyspace'
  await mongoose.connect(uri)
  console.log('Connected to MongoDB for seeding...')

  await Promise.all([
    User.deleteMany({}),
    StudySpace.deleteMany({}),
    Booking.deleteMany({}),
    Review.deleteMany({}),
  ])

  const usersToInsert = await Promise.all(
    DEMO_USERS.map(async (u) => ({
      name: u.name,
      email: u.email,
      password: await bcrypt.hash(u.password, 10),
      role: u.role,
      examGoal: u.examGoal,
      phone: u.phone,
    }))
  )
  const insertedUsers = await User.insertMany(usersToInsert)

  const spacesToInsert = SEED_SPACES.map(({ _id, ...rest }) => rest)
  const insertedSpaces = await StudySpace.insertMany(spacesToInsert)

  const student = insertedUsers.find((u) => u.email === 'student@studyspace.app')
  const firstSpace = insertedSpaces[0]

  if (student && firstSpace) {
    await Booking.create({
      userId: student._id,
      userName: student.name,
      studySpaceId: firstSpace._id,
      studySpaceName: firstSpace.name,
      studySpaceArea: firstSpace.area,
      studySpaceImage: firstSpace.images?.[0] || '',
      seatNumber: 'A3',
      bookingDate: new Date().toISOString().slice(0, 10),
      startTime: '09:00',
      duration: 4,
      totalAmount: firstSpace.pricePerHour * 4,
      paymentMethod: 'UPI',
      paymentStatus: 'Paid',
      bookingStatus: 'Confirmed',
    })

    await Review.insertMany(
      SEED_REVIEWS.slice(0, 2).map((r) => ({
        userId: student._id,
        userName: r.userName,
        studySpaceId: firstSpace._id,
        rating: r.rating,
        comment: r.comment,
      }))
    )
  }

  console.log(`Seeded ${insertedUsers.length} users and ${insertedSpaces.length} study spaces.`)
  await mongoose.disconnect()
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
