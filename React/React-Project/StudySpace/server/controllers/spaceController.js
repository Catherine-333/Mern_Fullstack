import StudySpace from '../models/StudySpace.js'

export async function getSpaces(req, res, next) {
  try {
    const { q, maxPrice, facility, sort } = req.query
    const filter = {}

    if (q) {
      const regex = new RegExp(String(q).trim(), 'i')
      filter.$or = [{ name: regex }, { area: regex }, { address: regex }, { category: regex }]
    }
    if (maxPrice) {
      filter.pricePerHour = { $lte: Number(maxPrice) }
    }
    if (facility) {
      const list = Array.isArray(facility) ? facility : [facility]
      filter.facilities = { $all: list }
    }

    let query = StudySpace.find(filter)
    if (sort === 'price-asc') query = query.sort({ pricePerHour: 1 })
    else if (sort === 'price-desc') query = query.sort({ pricePerHour: -1 })
    else if (sort === 'rating') query = query.sort({ rating: -1 })
    else query = query.sort({ createdAt: -1 })

    const spaces = await query
    res.json({ spaces })
  } catch (err) {
    next(err)
  }
}

export async function getSpaceById(req, res, next) {
  try {
    const space = await StudySpace.findById(req.params.id)
    if (!space) return res.status(404).json({ message: 'Study space not found.' })
    res.json({ space })
  } catch (err) {
    next(err)
  }
}

export async function createSpace(req, res, next) {
  try {
    const space = await StudySpace.create(req.body)
    res.status(201).json({ space })
  } catch (err) {
    next(err)
  }
}

export async function updateSpace(req, res, next) {
  try {
    const space = await StudySpace.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!space) return res.status(404).json({ message: 'Study space not found.' })
    res.json({ space })
  } catch (err) {
    next(err)
  }
}

export async function deleteSpace(req, res, next) {
  try {
    const space = await StudySpace.findByIdAndDelete(req.params.id)
    if (!space) return res.status(404).json({ message: 'Study space not found.' })
    res.json({ message: 'Study space deleted successfully.' })
  } catch (err) {
    next(err)
  }
}
