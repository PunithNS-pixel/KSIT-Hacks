// In-memory database — replace with PostgreSQL in production

export const db = {
  users: [
    { id: 'u1', name: 'Vikram Nair', email: 'builder@demo.com', passwordHash: '$2a$10$demo', role: 'builder', phone: '+91 98765 43210', plan: 'Pro Builder', gstin: '29AABCS1234X1Z5', city: 'Bengaluru', createdAt: '2024-01-01' },
    { id: 'u2', name: 'Rajesh Hegde', email: 'supplier@demo.com', passwordHash: '$2a$10$demo', role: 'supplier', phone: '+91 87654 32109', plan: 'Supplier', supplierId: 's1', city: 'Bengaluru', createdAt: '2024-01-02' },
    { id: 'u3', name: 'Admin', email: 'admin@demo.com', passwordHash: '$2a$10$demo', role: 'admin', plan: 'Admin', city: 'Bengaluru', createdAt: '2024-01-01' },
  ],

  materials: [
    { id: 'm1', name: 'OPC 53 Grade Cement', brand: 'UltraTech', category: 'cement', unit: 'bag (50kg)', price: 420, originalPrice: 450, stock: 500, rating: 4.8, reviews: 312, supplierId: 's1', bis: true, discount: 7, description: 'Premium OPC 53 grade cement for RCC structures.' },
    { id: 'm2', name: 'PPC Cement', brand: 'Ambuja', category: 'cement', unit: 'bag (50kg)', price: 395, originalPrice: 410, stock: 800, rating: 4.7, reviews: 245, supplierId: 's2', bis: true, discount: 4, description: 'Portland Pozzolana Cement for mass concrete.' },
    { id: 'm3', name: 'TMT Steel Bars Fe500D', brand: 'JSW', category: 'steel', unit: 'ton', price: 68500, originalPrice: 71000, stock: 50, rating: 4.9, reviews: 189, supplierId: 's3', bis: true, discount: 4, description: 'High-strength TMT bars, BIS certified Fe500D.' },
    { id: 'm4', name: 'TMT Steel Bars Fe550', brand: 'SAIL', category: 'steel', unit: 'ton', price: 71000, originalPrice: 74000, stock: 35, rating: 4.8, reviews: 156, supplierId: 's3', bis: true, discount: 4, description: 'Fe550 bars for seismic resistant structures.' },
    { id: 'm5', name: 'Red Clay Bricks (Class A)', brand: 'Karnataka Bricks', category: 'bricks', unit: '1000 units', price: 8500, originalPrice: 9000, stock: 200, rating: 4.5, reviews: 420, supplierId: 's4', bis: false, discount: 6, description: 'Grade A red clay bricks, 9x4x3 inch standard.' },
    { id: 'm6', name: 'Fly Ash Bricks', brand: 'EcoBuild', category: 'bricks', unit: '1000 units', price: 6800, originalPrice: 7200, stock: 500, rating: 4.6, reviews: 298, supplierId: 's4', bis: true, discount: 6, description: 'Eco-friendly fly ash bricks.' },
    { id: 'm7', name: 'River Sand (M-Sand)', brand: 'SandMart', category: 'aggregates', unit: '100 cft', price: 3200, originalPrice: 3500, stock: 150, rating: 4.3, reviews: 178, supplierId: 's5', bis: false, discount: 9, description: 'Washed M-sand from govt approved source.' },
    { id: 'm8', name: '20mm Crushed Aggregates', brand: 'RockSolid', category: 'aggregates', unit: 'cubic meter', price: 1800, originalPrice: 2000, stock: 300, rating: 4.4, reviews: 134, supplierId: 's5', bis: false, discount: 10, description: '20mm machine-crushed granite aggregates.' },
    { id: 'm9', name: 'AAC Blocks 600x200x200', brand: 'Siporex', category: 'blocks', unit: 'cubic meter', price: 4200, originalPrice: 4600, stock: 120, rating: 4.7, reviews: 203, supplierId: 's6', bis: true, discount: 9, description: 'Lightweight AAC blocks for fast construction.' },
    { id: 'm10', name: 'Vitrified Floor Tiles 600x600', brand: 'Kajaria', category: 'tiles', unit: 'box (4 tiles)', price: 1850, originalPrice: 2100, stock: 400, rating: 4.8, reviews: 567, supplierId: 's7', bis: false, discount: 12, description: 'Heavy-duty vitrified tiles, 8mm thick.' },
    { id: 'm11', name: 'CPVC Pipes 1 inch', brand: 'Astral', category: 'plumbing', unit: 'length (3m)', price: 320, originalPrice: 360, stock: 600, rating: 4.6, reviews: 289, supplierId: 's8', bis: true, discount: 11, description: 'CPVC pipes for hot and cold water.' },
    { id: 'm12', name: '4mm Electrical Wire (FRLS)', brand: 'Polycab', category: 'electrical', unit: 'coil (90m)', price: 2850, originalPrice: 3200, stock: 250, rating: 4.9, reviews: 412, supplierId: 's9', bis: true, discount: 11, description: 'FRLS PVC copper wire, ISI marked.' },
  ],

  suppliers: [
    { id: 's1', name: 'Metro Building Hub', city: 'Bengaluru', rating: 4.8, totalOrders: 1240, verified: true, deliveryTime: '4-8 hrs', categories: ['cement', 'bricks'], userId: 'u2', phone: '+91 98765 11111', gstin: '29ABCDE1234F1Z1' },
    { id: 's2', name: 'Ambuja Direct Store', city: 'Bengaluru', rating: 4.7, totalOrders: 980, verified: true, deliveryTime: '2-4 hrs', categories: ['cement'], phone: '+91 98765 22222' },
    { id: 's3', name: 'JSW Steel Depot', city: 'Bengaluru', rating: 4.9, totalOrders: 650, verified: true, deliveryTime: '6-12 hrs', categories: ['steel'], phone: '+91 98765 33333' },
    { id: 's4', name: 'Clay Works KA', city: 'Bengaluru', rating: 4.5, totalOrders: 820, verified: true, deliveryTime: '24 hrs', categories: ['bricks'], phone: '+91 98765 44444' },
    { id: 's5', name: 'Karnataka Aggregates', city: 'Bengaluru', rating: 4.4, totalOrders: 1100, verified: true, deliveryTime: '6-8 hrs', categories: ['aggregates'], phone: '+91 98765 55555' },
  ],

  orders: [
    { id: 'STR-2401', userId: 'u1', supplierId: 's1', items: [{ materialId: 'm1', qty: 100, price: 420 }], total: 42000, status: 'delivered', siteCoords: '12.9716,77.5946', site: 'Whitefield, Bengaluru', driverName: 'Ravi Kumar', driverPhone: '+91 98765 43210', createdAt: '2024-01-15', deliveredAt: '2024-01-15' },
    { id: 'STR-2398', userId: 'u1', supplierId: 's3', items: [{ materialId: 'm3', qty: 2, price: 68500 }], total: 137000, status: 'in-transit', siteCoords: '12.9352,77.6245', site: 'Marathahalli, Bengaluru', driverName: 'Suresh Babu', driverPhone: '+91 87654 32190', createdAt: '2024-01-14', deliveredAt: null },
    { id: 'STR-2390', userId: 'u1', supplierId: 's5', items: [{ materialId: 'm7', qty: 5, price: 3200 }], total: 16000, status: 'processing', siteCoords: '12.9352,77.6245', site: 'Koramangala, Bengaluru', driverName: null, driverPhone: null, createdAt: '2024-01-12', deliveredAt: null },
    { id: 'STR-2381', userId: 'u1', supplierId: 's4', items: [{ materialId: 'm5', qty: 10, price: 8500 }], total: 85000, status: 'delivered', siteCoords: '12.8399,77.6770', site: 'Electronic City, Bengaluru', driverName: 'Manjunath P', driverPhone: '+91 76543 21098', createdAt: '2024-01-10', deliveredAt: '2024-01-11' },
  ],

  categories: [
    { id: 'cement', name: 'Cement', icon: '🏗️' },
    { id: 'steel', name: 'Steel', icon: '⚙️' },
    { id: 'bricks', name: 'Bricks', icon: '🧱' },
    { id: 'aggregates', name: 'Sand & Aggregates', icon: '🪨' },
    { id: 'blocks', name: 'Blocks', icon: '🏛️' },
    { id: 'tiles', name: 'Tiles', icon: '🪟' },
    { id: 'plumbing', name: 'Plumbing', icon: '🔧' },
    { id: 'electrical', name: 'Electrical', icon: '⚡' },
  ],

  priceHistory: {
    'm1': [{ date: '2024-01-09', price: 435 }, { date: '2024-01-10', price: 432 }, { date: '2024-01-11', price: 428 }, { date: '2024-01-12', price: 430 }, { date: '2024-01-13', price: 425 }, { date: '2024-01-14', price: 422 }, { date: '2024-01-15', price: 420 }],
    'm3': [{ date: '2024-01-09', price: 67200 }, { date: '2024-01-10', price: 67800 }, { date: '2024-01-11', price: 68100 }, { date: '2024-01-12', price: 67900 }, { date: '2024-01-13', price: 68200 }, { date: '2024-01-14', price: 68400 }, { date: '2024-01-15', price: 68500 }],
  }
}

// Helper: generate order ID
let orderCounter = 2409
export const generateOrderId = () => `STR-${orderCounter++}`
