import { Router } from 'express'
import { addSpaceReview, getSpaceReviews } from '../controllers/reviewController.js'
import {
  createSpace,
  deleteSpace,
  getSpaceById,
  getSpaces,
  updateSpace,
} from '../controllers/spaceController.js'
import { adminOnly, protect } from '../middleware/authMiddleware.js'

const router = Router()

router.route('/').get(getSpaces).post(protect, adminOnly, createSpace)
router
  .route('/:id')
  .get(getSpaceById)
  .put(protect, adminOnly, updateSpace)
  .delete(protect, adminOnly, deleteSpace)

router.route('/:id/reviews').get(getSpaceReviews).post(protect, addSpaceReview)

export default router
