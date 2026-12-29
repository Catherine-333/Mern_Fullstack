import { Router } from 'express'
import {
  cancelBooking,
  createBooking,
  getMyBookings,
} from '../controllers/bookingController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

router.use(protect)
router.post('/', createBooking)
router.get('/my', getMyBookings)
router.patch('/:id/cancel', cancelBooking)

export default router
