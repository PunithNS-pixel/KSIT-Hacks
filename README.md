# 🧱 STRUCTO — Building Materials, On Demand

> India's first on-demand construction materials delivery platform. Zomato's model applied to cement, steel, bricks, and aggregates.

---

## 🏗️ What is STRUCTO?

STRUCTO connects **builders & architects** with **verified material suppliers**, orchestrating real-time, GPS-tracked delivery of construction materials right to the site — with escrow payments, GST-compliant invoices, and subscription plans.

| Zomato Analogy | STRUCTO Role |
|---|---|
| Restaurants | Material Suppliers (cement plants, steel mills, hardware stores) |
| Customers | Builders, Architects, Contractors |
| Delivery Executives | Heavy vehicle operators (trucks, flatbeds) |
| Zomato Gold | Pro Builder subscription (₹2,999/mo) |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 9+

### 1. Install Dependencies

```bash
# From project root
npm run install:all
```

### 2. Set up Backend Environment

```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your settings
```

### 3. Run Development Servers

```bash
# Both frontend + backend concurrently
npm run dev

# Or separately:
npm run dev:backend    # API on http://localhost:5000
npm run dev:frontend   # App on http://localhost:3000
```

---

## 🎮 Demo Accounts

| Role | Email | Password |
|---|---|---|
| Builder (Pro) | `builder@demo.com` | `demo123` |
| Supplier | `supplier@demo.com` | `demo123` |
| Admin | `admin@demo.com` | `demo123` |

---

## 🗂 Project Structure

```
structo/
├── frontend/               # React + Vite + Tailwind
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Landing.jsx         ← Public landing page
│   │   │   ├── Auth.jsx            ← Login + Signup
│   │   │   ├── BuilderDashboard.jsx
│   │   │   ├── Catalog.jsx         ← Material catalog + cart
│   │   │   ├── Orders.jsx          ← Order history
│   │   │   ├── TrackDelivery.jsx   ← Live GPS tracking
│   │   │   ├── Subscription.jsx    ← Plans + upgrade
│   │   │   ├── Checkout.jsx        ← Order placement
│   │   │   └── SupplierDashboard.jsx
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── AppLayout.jsx       ← Sidebar layout
│   │   ├── utils/data.js           ← Mock data + helpers
│   │   ├── store.js                ← Zustand state
│   │   └── App.jsx                 ← Router
│   ├── Dockerfile
│   └── nginx.conf
│
├── backend/                # Node.js + Express REST API
│   ├── server.js           ← Entry point
│   ├── routes/
│   │   ├── auth.js         ← /api/auth/*
│   │   └── api.js          ← /api/materials, orders, etc.
│   ├── middleware/auth.js   ← JWT middleware
│   ├── db/data.js          ← In-memory DB + seed data
│   └── Dockerfile
│
├── docker-compose.yml
└── package.json
```

---

## 📡 API Reference

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/signup` | Register user |
| GET | `/api/auth/me` | Get current user (auth) |

### Materials
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/materials` | List materials (filters: category, search, sort, bis) |
| GET | `/api/materials/:id` | Material detail + price history |
| GET | `/api/categories` | All categories |

### Orders
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/orders` | My orders (auth) |
| POST | `/api/orders` | Place order (auth, builder) |
| PATCH | `/api/orders/:id/status` | Update order status (auth) |

### Dashboard
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard/builder` | Builder stats (auth) |
| GET | `/api/dashboard/supplier` | Supplier stats (auth) |

---

## 🐳 Docker Deployment

```bash
# Build and run with Docker Compose
docker compose up --build

# App available at http://localhost
# API available at http://localhost/api
```

---

## 🏭 Production Upgrade Checklist

When graduating from prototype to production, replace these:

| Current (Prototype) | Production Replacement |
|---|---|
| In-memory db/data.js | PostgreSQL (Supabase or RDS) |
| Demo password check | bcrypt + proper hash storage |
| Mock JWT secret | AWS Secrets Manager / env vars |
| Fake GPS tracking | Google Maps Platform API |
| Simulated payments | Razorpay live keys |
| WhatsApp placeholder | Meta Cloud API / 360dialog |
| Email support placeholder | SendGrid / AWS SES |
| KYC placeholder | Digio / Signzy API |
| GST placeholder | Sandbox.co.in GSTN API |

---

## 🔑 Key Features

- ✅ **Multi-role auth** — Builder, Supplier, Admin
- ✅ **Material catalog** — 12 SKUs, 8 categories, real-time filters
- ✅ **Cart & Checkout** — GPS site pin, delivery slot, payment method
- ✅ **Order tracking** — Live animated GPS simulation
- ✅ **Supplier dashboard** — Accept/reject orders, revenue analytics
- ✅ **Subscription plans** — Free / Pro / Enterprise with ROI calculator
- ✅ **GST invoices** — Auto-generated, compliant invoices
- ✅ **Escrow payments** — Payment released on delivery confirmation
- ✅ **Mobile responsive** — Works on phones, tablets, and desktop
- ✅ **Dark-first design** — Industrial, clean, production-grade UI

---

## 💰 Business Model

| Revenue Stream | Rate | Notes |
|---|---|---|
| Transaction commission | 8–15% per order | Primary revenue |
| Pro subscriptions | ₹2,999/mo per builder | High-margin recurring |
| Supplier listing fees | ₹5,000–20,000/mo | Premium placement |
| Delivery surge pricing | +₹200–800/order | Peak season |
| Data & analytics | B2B licensing | Phase 2 |

**Target City: Bengaluru** → Expand to Hyderabad, Chennai, Pune

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS |
| State | Zustand (persistent) |
| Charts | Recharts |
| Backend | Node.js + Express |
| Auth | JWT + bcryptjs |
| DB (proto) | In-memory (upgrade to PostgreSQL) |
| Payments | Razorpay (integrate in production) |
| Deployment | Docker + Nginx |

---

Built with ❤️ for India's construction industry.
# KSIT-Hacks
