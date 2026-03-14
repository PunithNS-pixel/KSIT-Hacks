import { Router } from 'express'
import { db, generateOrderId } from '../db/data.js'
import { authenticate, requireRole } from '../middleware/auth.js'

const router = Router()

// ─── MATERIALS ───────────────────────────────────────────────────────────────

router.get('/materials', (req, res) => {
  let mats = [...db.materials]
  const { category, search, sort, bis, supplierId } = req.query

  if (category && category !== 'all') mats = mats.filter(m => m.category === category)
  if (search) mats = mats.filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || m.brand.toLowerCase().includes(search.toLowerCase()))
  if (bis === 'true') mats = mats.filter(m => m.bis)
  if (supplierId) mats = mats.filter(m => m.supplierId === supplierId)

  if (sort === 'price-asc') mats.sort((a, b) => a.price - b.price)
  else if (sort === 'price-desc') mats.sort((a, b) => b.price - a.price)
  else if (sort === 'rating') mats.sort((a, b) => b.rating - a.rating)
  else mats.sort((a, b) => b.reviews - a.reviews)

  // Enrich with supplier info
  const enriched = mats.map(m => ({
    ...m,
    supplierName: db.suppliers.find(s => s.id === m.supplierId)?.name || 'Unknown',
  }))

  res.json({ materials: enriched, total: enriched.length })
})

router.get('/materials/:id', (req, res) => {
  const mat = db.materials.find(m => m.id === req.params.id)
  if (!mat) return res.status(404).json({ error: 'Material not found' })
  const supplier = db.suppliers.find(s => s.id === mat.supplierId)
  const priceHistory = db.priceHistory[mat.id] || []
  res.json({ ...mat, supplier, priceHistory })
})

// ─── CATEGORIES ──────────────────────────────────────────────────────────────

router.get('/categories', (req, res) => {
  const cats = db.categories.map(c => ({
    ...c,
    count: db.materials.filter(m => m.category === c.id).length,
  }))
  res.json(cats)
})

// ─── SUPPLIERS ───────────────────────────────────────────────────────────────

router.get('/suppliers', (req, res) => {
  res.json(db.suppliers)
})

router.get('/suppliers/:id', (req, res) => {
  const supplier = db.suppliers.find(s => s.id === req.params.id)
  if (!supplier) return res.status(404).json({ error: 'Supplier not found' })
  const materials = db.materials.filter(m => m.supplierId === req.params.id)
  res.json({ ...supplier, materials })
})

// ─── ORDERS ──────────────────────────────────────────────────────────────────

router.get('/orders', authenticate, (req, res) => {
  const { status } = req.query
  let orders = req.user.role === 'supplier'
    ? db.orders.filter(o => o.supplierId === db.users.find(u => u.id === req.user.id)?.supplierId)
    : db.orders.filter(o => o.userId === req.user.id)

  if (status && status !== 'all') orders = orders.filter(o => o.status === status)

  const enriched = orders.map(o => ({
    ...o,
    items: o.items.map(item => ({
      ...item,
      material: db.materials.find(m => m.id === item.materialId),
    })),
    supplier: db.suppliers.find(s => s.id === o.supplierId),
  }))

  res.json({ orders: enriched, total: enriched.length })
})

router.post('/orders', authenticate, requireRole('builder', 'architect'), (req, res) => {
  const { items, supplierId, siteCoords, siteNote, deliverySlot, paymentMethod, gstin } = req.body
  if (!items?.length) return res.status(400).json({ error: 'Items required' })

  // Calculate total
  let subtotal = 0
  for (const item of items) {
    const mat = db.materials.find(m => m.id === item.materialId)
    if (!mat) return res.status(400).json({ error: `Material ${item.materialId} not found` })
    if (mat.stock < item.qty) return res.status(400).json({ error: `Insufficient stock for ${mat.name}` })
    subtotal += mat.price * item.qty
  }
  const gst = Math.floor(subtotal * 0.18)
  const platformFee = Math.floor(subtotal * 0.02)
  const total = subtotal + gst + platformFee

  const orderId = generateOrderId()
  const newOrder = {
    id: orderId,
    userId: req.user.id,
    supplierId: supplierId || items[0] && db.materials.find(m => m.id === items[0].materialId)?.supplierId,
    items: items.map(i => ({ ...i, price: db.materials.find(m => m.id === i.materialId)?.price })),
    subtotal, gst, platformFee, total,
    status: 'processing',
    siteCoords: siteCoords || null,
    siteNote: siteNote || null,
    deliverySlot: deliverySlot || 'standard',
    paymentMethod: paymentMethod || 'upi',
    gstin: gstin || null,
    driverName: null,
    driverPhone: null,
    createdAt: new Date().toISOString().split('T')[0],
    deliveredAt: null,
    escrowReleased: false,
  }

  db.orders.push(newOrder)

  // Reduce stock
  items.forEach(item => {
    const mat = db.materials.find(m => m.id === item.materialId)
    if (mat) mat.stock = Math.max(0, mat.stock - item.qty)
  })

  res.status(201).json({
    success: true,
    order: newOrder,
    message: `Order ${orderId} placed successfully!`,
  })
})

router.patch('/orders/:id/status', authenticate, (req, res) => {
  const { status } = req.body
  const order = db.orders.find(o => o.id === req.params.id)
  if (!order) return res.status(404).json({ error: 'Order not found' })

  const validTransitions = {
    processing: ['confirmed', 'cancelled'],
    confirmed: ['in-transit', 'cancelled'],
    'in-transit': ['delivered'],
    delivered: [],
    cancelled: [],
  }

  if (!validTransitions[order.status]?.includes(status)) {
    return res.status(400).json({ error: `Cannot transition from ${order.status} to ${status}` })
  }

  order.status = status
  if (status === 'delivered') {
    order.deliveredAt = new Date().toISOString().split('T')[0]
    order.escrowReleased = true
  }

  res.json({ success: true, order })
})

// ─── DASHBOARD STATS ─────────────────────────────────────────────────────────

router.get('/dashboard/builder', authenticate, requireRole('builder', 'architect'), (req, res) => {
  const userOrders = db.orders.filter(o => o.userId === req.user.id)
  const totalSpend = userOrders.reduce((s, o) => s + o.total, 0)
  const delivered = userOrders.filter(o => o.status === 'delivered').length
  const inTransit = userOrders.filter(o => o.status === 'in-transit')

  const categorySpend = {}
  userOrders.forEach(o => {
    o.items.forEach(item => {
      const mat = db.materials.find(m => m.id === item.materialId)
      if (mat) {
        categorySpend[mat.category] = (categorySpend[mat.category] || 0) + item.price * item.qty
      }
    })
  })

  res.json({
    stats: {
      totalOrders: userOrders.length,
      totalSpend,
      delivered,
      inTransit: inTransit.length,
      cashback: Math.floor(totalSpend * 0.05),
    },
    recentOrders: userOrders.slice(-5).reverse(),
    categorySpend,
    activeDeliveries: inTransit,
  })
})

router.get('/dashboard/supplier', authenticate, requireRole('supplier'), (req, res) => {
  const user = db.users.find(u => u.id === req.user.id)
  const supplierOrders = db.orders.filter(o => o.supplierId === user?.supplierId)

  res.json({
    stats: {
      totalOrders: supplierOrders.length,
      totalRevenue: supplierOrders.reduce((s, o) => s + o.total, 0),
      pendingOrders: supplierOrders.filter(o => o.status === 'processing').length,
      delivered: supplierOrders.filter(o => o.status === 'delivered').length,
    },
    pendingOrders: supplierOrders.filter(o => o.status === 'processing'),
    recentOrders: supplierOrders.slice(-10).reverse(),
  })
})

// ─── PRICE HISTORY ───────────────────────────────────────────────────────────

router.get('/prices/:materialId/history', (req, res) => {
  const history = db.priceHistory[req.params.materialId]
  if (!history) return res.json({ history: [] })
  res.json({ history })
})

export default router
