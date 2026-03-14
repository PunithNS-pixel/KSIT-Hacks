import axios from 'axios'

// ── Axios instance ─────────────────────────────────────────────────────────────
const API_BASE = import.meta.env.VITE_API_URL || '/api'

export const api = axios.create({ baseURL: API_BASE })

api.interceptors.request.use(cfg => {
  try {
    const auth = JSON.parse(localStorage.getItem('structo-auth') || '{}')
    const token = auth?.state?.token
    if (token) cfg.headers.Authorization = `Bearer ${token}`
  } catch {}
  return cfg
})

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('structo-auth')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// ── API helpers ────────────────────────────────────────────────────────────────
export const fetchMaterials      = (params = {}) => api.get('/materials',          { params }).then(r => r.data.materials)
export const fetchCategories     = ()             => api.get('/categories').then(r => r.data)
export const fetchOrders         = (params = {}) => api.get('/orders',             { params }).then(r => r.data.orders)
export const placeOrder          = (payload)      => api.post('/orders', payload).then(r => r.data)
export const updateOrderStatus   = (id, status)   => api.patch(`/orders/${id}/status`, { status }).then(r => r.data)
export const fetchBuilderDash    = ()             => api.get('/dashboard/builder').then(r => r.data)
export const fetchSupplierDash   = ()             => api.get('/dashboard/supplier').then(r => r.data)

// ── Real image URLs (stable Unsplash embeds — no API key needed) ───────────────
export const MATERIAL_IMAGES = {
  m1:  'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500&q=80',
  m2:  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80',
  m3:  'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&q=80',
  m4:  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&q=80',
  m5:  'https://images.unsplash.com/photo-1565372195458-9de0b320ef04?w=500&q=80',
  m6:  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80',
  m7:  'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=500&q=80',
  m8:  'https://images.unsplash.com/photo-1566041510394-cf7c1b1edc61?w=500&q=80',
  m9:  'https://images.unsplash.com/photo-1509606931-e5d4a92a4bb7?w=500&q=80',
  m10: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=500&q=80',
  m11: 'https://images.unsplash.com/photo-1558618047-f4e60cfa3cc5?w=500&q=80',
  m12: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=500&q=80',
}

// ── Static fallback data ───────────────────────────────────────────────────────
export const MATERIALS = [
  { id: 'm1',  name: 'OPC 53 Grade Cement',          brand: 'UltraTech',        category: 'cement',     unit: 'bag (50 kg)',   price: 420,   originalPrice: 450,   stock: 500, rating: 4.8, reviews: 312, supplierId: 's1', supplierName: 'Metro Building Hub',    bis: true,  discount: 7,  description: 'Premium OPC 53 grade cement, ideal for RCC structures, bridges, and high-strength applications. BIS IS:12269 certified.' },
  { id: 'm2',  name: 'PPC Cement',                    brand: 'Ambuja',           category: 'cement',     unit: 'bag (50 kg)',   price: 395,   originalPrice: 410,   stock: 800, rating: 4.7, reviews: 245, supplierId: 's2', supplierName: 'Ambuja Direct Store',   bis: true,  discount: 4,  description: 'Portland Pozzolana Cement ideal for mass concrete, marine structures, and plastering works.' },
  { id: 'm3',  name: 'TMT Steel Bars Fe500D',         brand: 'JSW',              category: 'steel',      unit: 'metric ton',    price: 68500, originalPrice: 71000, stock: 50,  rating: 4.9, reviews: 189, supplierId: 's3', supplierName: 'JSW Steel Depot',       bis: true,  discount: 4,  description: 'High-strength TMT bars with superior ductility. BIS Fe500D certified for earthquake-prone zones.' },
  { id: 'm4',  name: 'TMT Steel Bars Fe550',          brand: 'SAIL',             category: 'steel',      unit: 'metric ton',    price: 71000, originalPrice: 74000, stock: 35,  rating: 4.8, reviews: 156, supplierId: 's3', supplierName: 'JSW Steel Depot',       bis: true,  discount: 4,  description: 'Fe550 high-strength bars for seismic resistant structures.' },
  { id: 'm5',  name: 'Red Clay Bricks (Class A)',     brand: 'Karnataka Bricks', category: 'bricks',     unit: '1000 units',    price: 8500,  originalPrice: 9000,  stock: 200, rating: 4.5, reviews: 420, supplierId: 's4', supplierName: 'Clay Works KA',         bis: false, discount: 6,  description: 'Grade A red clay bricks, 9"×4"×3" standard size, compressive strength ≥ 7.5 MPa.' },
  { id: 'm6',  name: 'Fly Ash Bricks',                brand: 'EcoBuild',         category: 'bricks',     unit: '1000 units',    price: 6800,  originalPrice: 7200,  stock: 500, rating: 4.6, reviews: 298, supplierId: 's4', supplierName: 'Clay Works KA',         bis: true,  discount: 6,  description: 'Eco-friendly fly ash bricks with lower water absorption and superior surface finish.' },
  { id: 'm7',  name: 'River Sand (M-Sand)',            brand: 'SandMart',         category: 'aggregates', unit: '100 cft',       price: 3200,  originalPrice: 3500,  stock: 150, rating: 4.3, reviews: 178, supplierId: 's5', supplierName: 'Karnataka Aggregates',  bis: false, discount: 9,  description: 'Washed & sieved manufactured sand, government approved source, ideal for plastering and masonry.' },
  { id: 'm8',  name: '20mm Crushed Aggregates',       brand: 'RockSolid',        category: 'aggregates', unit: 'cubic meter',   price: 1800,  originalPrice: 2000,  stock: 300, rating: 4.4, reviews: 134, supplierId: 's5', supplierName: 'Karnataka Aggregates',  bis: false, discount: 10, description: '20mm machine-crushed granite aggregates for all grades of concrete mix.' },
  { id: 'm9',  name: 'AAC Blocks 600×200×200',        brand: 'Siporex',          category: 'blocks',     unit: 'cubic meter',   price: 4200,  originalPrice: 4600,  stock: 120, rating: 4.7, reviews: 203, supplierId: 's6', supplierName: 'Modern Materials',      bis: true,  discount: 9,  description: 'Autoclaved Aerated Concrete blocks. Lightweight, thermally insulating, 3× faster than brick.' },
  { id: 'm10', name: 'Vitrified Floor Tiles 600×600', brand: 'Kajaria',          category: 'tiles',      unit: 'box (4 tiles)', price: 1850,  originalPrice: 2100,  stock: 400, rating: 4.8, reviews: 567, supplierId: 's7', supplierName: 'Tile World',            bis: false, discount: 12, description: 'Double charged vitrified tiles, 8mm thick, rated for heavy commercial foot traffic.' },
  { id: 'm11', name: 'CPVC Pipes 1 inch',             brand: 'Astral',           category: 'plumbing',   unit: 'length (3 m)',  price: 320,   originalPrice: 360,   stock: 600, rating: 4.6, reviews: 289, supplierId: 's8', supplierName: 'PlumbTech',             bis: true,  discount: 11, description: 'Chlorinated PVC pipes, pressure rated for hot & cold water supply up to 93°C.' },
  { id: 'm12', name: '4mm Electrical Wire (FRLS)',    brand: 'Polycab',          category: 'electrical', unit: 'coil (90 m)',   price: 2850,  originalPrice: 3200,  stock: 250, rating: 4.9, reviews: 412, supplierId: 's9', supplierName: 'Electrical Hub',        bis: true,  discount: 11, description: 'FRLS PVC insulated flexible copper wire. ISI marked, flame retardant low smoke.' },
]

export const CATEGORIES = [
  { id: 'all',        name: 'All Materials',     icon: '📦', count: 12 },
  { id: 'cement',     name: 'Cement',            icon: '🏗️', count: 2  },
  { id: 'steel',      name: 'Steel',             icon: '⚙️', count: 2  },
  { id: 'bricks',     name: 'Bricks',            icon: '🧱', count: 2  },
  { id: 'aggregates', name: 'Sand & Aggregates', icon: '🪨', count: 2  },
  { id: 'blocks',     name: 'Blocks',            icon: '🏛️', count: 1  },
  { id: 'tiles',      name: 'Tiles',             icon: '🪟', count: 1  },
  { id: 'plumbing',   name: 'Plumbing',          icon: '🔧', count: 1  },
  { id: 'electrical', name: 'Electrical',        icon: '⚡', count: 1  },
]

export const ORDERS = [
  { id: 'STR-2401', date: '2024-01-15', status: 'delivered',  items: [{ name: 'OPC 53 Cement',   qty: 100, unit: 'bags' }], total: 42000,  supplier: 'Metro Building Hub',   driver: 'Ravi Kumar',  site: 'Whitefield, Bengaluru'     },
  { id: 'STR-2398', date: '2024-01-14', status: 'in-transit', items: [{ name: 'TMT Steel Bars',  qty: 2,   unit: 'tons' }], total: 137000, supplier: 'JSW Steel Depot',      driver: 'Suresh Babu', site: 'Marathahalli, Bengaluru'    },
  { id: 'STR-2390', date: '2024-01-12', status: 'processing', items: [{ name: 'River Sand',      qty: 500, unit: 'cft'  }], total: 16000,  supplier: 'Karnataka Aggregates', driver: null,          site: 'Koramangala, Bengaluru'     },
  { id: 'STR-2381', date: '2024-01-10', status: 'delivered',  items: [{ name: 'Red Clay Bricks', qty: 10,  unit: 'k pcs'}], total: 85000,  supplier: 'Clay Works KA',        driver: 'Manjunath P', site: 'Electronic City, Bengaluru' },
  { id: 'STR-2375', date: '2024-01-08', status: 'cancelled',  items: [{ name: 'AAC Blocks',      qty: 50,  unit: 'sqm'  }], total: 210000, supplier: 'Modern Materials',     driver: null,          site: 'HSR Layout, Bengaluru'      },
]

export const STATUS_CONFIG = {
  'delivered':   { label: 'Delivered',   color: 'green',  icon: '✓'  },
  'in-transit':  { label: 'In Transit',  color: 'blue',   icon: '🚚' },
  'processing':  { label: 'Processing',  color: 'yellow', icon: '⏳' },
  'cancelled':   { label: 'Cancelled',   color: 'red',    icon: '✕'  },
  'confirmed':   { label: 'Confirmed',   color: 'orange', icon: '📋' },
}

export const formatCurrency = (n) =>
  '₹' + Number(n || 0).toLocaleString('en-IN')
