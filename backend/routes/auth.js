import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { v4 as uuidv4 } from 'uuid'
import { db } from '../db/data.js'

const router = Router()
const JWT_SECRET = process.env.JWT_SECRET || 'structo_dev_secret'

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' })

    // Demo shortcut
    const DEMO_PASSWORDS = { 'builder@demo.com': 'demo123', 'supplier@demo.com': 'demo123', 'admin@demo.com': 'demo123' }
    const user = db.users.find(u => u.email === email)
    if (!user) return res.status(401).json({ error: 'Invalid credentials' })

    const validPassword = DEMO_PASSWORDS[email] === password
    if (!validPassword) return res.status(401).json({ error: 'Invalid credentials' })

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' })
    const { passwordHash, ...safeUser } = user

    res.json({ success: true, token, user: safeUser })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, phone, role, gstin } = req.body
    if (!name || !email || !password) return res.status(400).json({ error: 'Name, email, and password required' })

    if (db.users.find(u => u.email === email)) {
      return res.status(409).json({ error: 'Email already in use' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const newUser = {
      id: uuidv4(),
      name, email, passwordHash,
      phone: phone || null,
      role: role || 'builder',
      plan: 'Free',
      gstin: gstin || null,
      city: 'Bengaluru',
      createdAt: new Date().toISOString().split('T')[0],
    }
    db.users.push(newUser)

    const token = jwt.sign({ id: newUser.id, email: newUser.email, role: newUser.role, name: newUser.name }, JWT_SECRET, { expiresIn: '7d' })
    const { passwordHash: _, ...safeUser } = newUser

    res.status(201).json({ success: true, token, user: safeUser })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

// GET /api/auth/me
router.get('/me', (req, res) => {
  const authHeader = req.headers.authorization
  if (!authHeader?.startsWith('Bearer ')) return res.status(401).json({ error: 'No token' })
  try {
    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, JWT_SECRET)
    const user = db.users.find(u => u.id === decoded.id)
    if (!user) return res.status(404).json({ error: 'User not found' })
    const { passwordHash, ...safeUser } = user
    res.json(safeUser)
  } catch {
    res.status(401).json({ error: 'Invalid token' })
  }
})

export default router
