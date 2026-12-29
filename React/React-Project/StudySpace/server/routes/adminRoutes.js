import { Router } from 'express'
import {
  getAllBookings,
  getAllUsers,
  updateBookingStatus,
} from '../controllers/adminController.js'
import { adminOnly, protect } from '../middleware/authMiddleware.js'

const router = Router()

router.use(protect, adminOnly)
router.get('/bookings', getAllBookings)
router.patch('/bookings/:id', updateBookingStatus)
router.get('/users', getAllUsers)

export default router
