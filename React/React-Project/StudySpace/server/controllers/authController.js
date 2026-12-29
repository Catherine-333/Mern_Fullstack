import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

function signToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'studyspace_dev_secret', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  })
}

function toSafeUser(user) {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    examGoal: user.examGoal,
    phone: user.phone,
    createdAt: user.createdAt,
  }
}

export async function registerUser(req, res, next) {
  try {
    const { name, email, password, examGoal } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' })
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' })
    }

    const exists = await User.findOne({ email: email.toLowerCase().trim() })
    if (exists) {
      return res.status(409).json({ message: 'An account with this email already exists.' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: 'user',
      examGoal: examGoal || 'Self Study',
    })

    return res.status(201).json({
      token: signToken(user._id),
      user: toSafeUser(user),
    })
  } catch (err) {
    next(err)
  }
}

export async function loginUser(req, res, next) {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' })
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() })
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' })
    }

    return res.json({
      token: signToken(user._id),
      user: toSafeUser(user),
    })
  } catch (err) {
    next(err)
  }
}

export async function getMe(req, res) {
  res.json({ user: toSafeUser(req.user) })
}
