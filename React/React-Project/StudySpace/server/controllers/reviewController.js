import Review from '../models/Review.js'
import StudySpace from '../models/StudySpace.js'

export async function getSpaceReviews(req, res, next) {
  try {
    const reviews = await Review.find({ studySpaceId: req.params.id }).sort({ createdAt: -1 })
    res.json({ reviews })
  } catch (err) {
    next(err)
  }
}

export async function addSpaceReview(req, res, next) {
  try {
    const { rating, comment } = req.body
    if (!rating || !comment?.trim()) {
      return res.status(400).json({ message: 'Rating and comment are required.' })
    }

    const space = await StudySpace.findById(req.params.id)
    if (!space) return res.status(404).json({ message: 'Study space not found.' })

    const review = await Review.create({
      userId: req.user._id,
      userName: req.user.name,
      studySpaceId: space._id,
      rating: Number(rating),
      comment: comment.trim(),
    })

    const allReviews = await Review.find({ studySpaceId: space._id })
    const avg =
      allReviews.reduce((sum, r) => sum + Number(r.rating), 0) / allReviews.length
    space.rating = Number(avg.toFixed(1))
    space.reviewCount = allReviews.length
    await space.save()

    res.status(201).json({ review })
  } catch (err) {
    next(err)
  }
}
