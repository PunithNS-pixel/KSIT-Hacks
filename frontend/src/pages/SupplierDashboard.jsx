import { useState, useEffect } from 'react'
import { Package, TrendingUp, Star, AlertCircle, CheckCircle2, Clock, XCircle, ArrowUpRight, Plus } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import AppLayout from '../components/AppLayout'
import { useAuthStore } from '../store'
import { formatCurrency, MATERIAL_IMAGES, fetchSupplierDash } from '../utils/data'
import toast from 'react-hot-toast'

const REVENUE_DATA = [
  { day: 'Mon', revenue: 85000, orders: 12 },
  { day: 'Tue', revenue: 120000, orders: 18 },
  { day: 'Wed', revenue: 94000, orders: 14 },
  { day: 'Thu', revenue: 145000, orders: 22 },
  { day: 'Fri', revenue: 167000, orders: 25 },
  { day: 'Sat', revenue: 110000, orders: 16 },
  { day: 'Sun', revenue: 72000, orders: 10 },
]

const PENDING_ORDERS = [
  { id: 'STR-2405', builder: 'Vikram Nair', items: '200 bags OPC 53 Cement', total: 84000, site: 'Whitefield', time: '12 mins ago', urgent: true },
  { id: 'STR-2406', builder: 'Arun Kumar', items: '50 bags PPC Cement', total: 19750, site: 'Koramangala', time: '28 mins ago', urgent: false },
  { id: 'STR-2407', builder: 'Priya Menon', items: '100 bags OPC 53 Cement', total: 42000, site: 'Indiranagar', time: '1 hr ago', urgent: false },
]

const INVENTORY = [
  { id: 'm1', name: 'OPC 53 Grade Cement',      brand: 'UltraTech',        stock: 500, unit: 'bags',     price: 420,  status: 'good' },
  { id: 'm2', name: 'PPC Cement',                brand: 'Ambuja',           stock: 800, unit: 'bags',     price: 395,  status: 'good' },
  { id: 'm5', name: 'Red Clay Bricks (Class A)', brand: 'Karnataka Bricks', stock: 12,  unit: 'thousand', price: 8500, status: 'low'  },
  { id: 'm7', name: 'M-Sand',                    brand: 'SandMart',         stock: 0,   unit: 'loads',    price: 3200, status: 'out'  },
]

export default function SupplierDashboard() {
  const { user } = useAuthStore()
  const [orders, setOrders] = useState(PENDING_ORDERS)
  const [actionLoading, setActionLoading] = useState(null)
  const [stats, setStats] = useState(null)

  useEffect(() => {
    fetchSupplierDash()
      .then(data => {
        if (data?.stats) setStats(data.stats)
        if (data?.pendingOrders?.length) setOrders(data.pendingOrders)
      })
      .catch(() => {/* keep defaults */})
  }, [])

  const handleOrder = async (id, action) => {
    setActionLoading(id + action)
    await new Promise(r => setTimeout(r, 800))
    setOrders(prev => prev.filter(o => o.id !== id))
    toast.success(`Order ${id} ${action === 'accept' ? 'accepted! Assign a driver.' : 'rejected.'}`)
    setActionLoading(null)
  }

  return (
    <AppLayout role="supplier">
      <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="section-title">Supplier Dashboard</h1>
          <p className="section-subtitle">Welcome back, {user?.name?.split(' ')[0] || 'Supplier'} · Metro Building Hub</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost text-sm flex items-center gap-2 py-2">
            <Plus size={15}/> Add Inventory
          </button>
        </div>
      </div>

      {/* Pending orders alert */}
      {orders.length > 0 && (
        <div className="card p-4 mb-6 border-yellow-500/30 bg-yellow-500/5 flex items-center gap-3">
          <AlertCircle size={18} className="text-yellow-400 flex-shrink-0" />
          <p className="text-sm text-white/80">
            <strong className="text-yellow-400">{orders.length} orders</strong> awaiting your confirmation — respond within 15 minutes to maintain SLA
          </p>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Today's Revenue", value: '₹1.67L', trend: '+12%', color: '#f97316', icon: <TrendingUp size={18}/> },
          { label: "Orders Today", value: '25', trend: '+4', color: '#10b981', icon: <Package size={18}/> },
          { label: "Avg Rating", value: '4.8★', sub: '312 reviews', color: '#eab308', icon: <Star size={18}/> },
          { label: "Pending", value: String(orders.length), sub: 'Need response', color: '#ef4444', icon: <Clock size={18}/> },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${s.color}15`, color: s.color }}>{s.icon}</div>
              {s.trend && <span className="badge-green text-xs">{s.trend}</span>}
            </div>
            <div className="mt-2">
              <p className="font-display text-2xl font-bold text-white">{s.value}</p>
              <p className="text-xs font-semibold text-white/50 mt-0.5">{s.label}</p>
              {s.sub && <p className="text-xs text-white/25 mt-0.5">{s.sub}</p>}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-5">
        {/* Revenue chart */}
        <div className="lg:col-span-3 card p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="font-display font-bold text-white text-sm">Revenue This Week</p>
            <span className="badge-orange">₹7.93L total</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={REVENUE_DATA}>
              <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}K`}/>
              <Tooltip contentStyle={{ background: '#1a1a24', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', color: '#fff' }}
                       formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']}/>
              <Bar dataKey="revenue" fill="#f97316" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Inventory status */}
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="font-display font-bold text-white text-sm">Inventory Status</p>
            <button className="text-xs text-brand-400 hover:text-brand-300">Manage →</button>
          </div>
          <div className="space-y-3">
            {INVENTORY.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-700 flex-shrink-0">
                  {MATERIAL_IMAGES[item.id] ? (
                    <img src={MATERIAL_IMAGES[item.id]} alt={item.name}
                         className="w-full h-full object-cover"
                         onError={e => { e.target.style.display='none' }} />
                  ) : <div className="w-full h-full flex items-center justify-center text-lg">📦</div>}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{item.name}</p>
                  <p className="text-[10px] text-white/30 mt-0.5">{item.stock} {item.unit} remaining</p>
                </div>
                <span className={`badge text-[10px] ${item.status === 'good' ? 'badge-green' : item.status === 'low' ? 'badge-yellow' : 'badge-red'}`}>
                  {item.status === 'good' ? 'Good' : item.status === 'low' ? 'Low' : 'Out'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending orders */}
      <div className="card p-5 mb-5">
        <div className="flex items-center justify-between mb-4">
          <p className="font-display font-bold text-white text-sm">Pending Orders <span className="badge-yellow ml-2 text-xs">{orders.length}</span></p>
        </div>
        {orders.length === 0 ? (
          <div className="text-center py-8 text-white/30 text-sm">No pending orders — you're all caught up! ✓</div>
        ) : (
          <div className="space-y-3">
            {orders.map(order => (
              <div key={order.id} className={`rounded-xl border p-4 flex items-center gap-4 flex-wrap transition-all
                ${order.urgent ? 'border-yellow-500/25 bg-yellow-500/5' : 'border-white/8 bg-surface-700/50'}`}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-mono font-bold text-white text-sm">{order.id}</span>
                    {order.urgent && <span className="badge-yellow text-[10px]">URGENT</span>}
                    <span className="text-xs text-white/30">{order.time}</span>
                  </div>
                  <p className="text-sm text-white/80 font-medium">{order.items}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-white/30">
                    <span>👤 {order.builder}</span>
                    <span>📍 {order.site}</span>
                    <span className="font-bold text-white">{formatCurrency(order.total)}</span>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => handleOrder(order.id, 'reject')}
                          disabled={actionLoading === order.id + 'reject'}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-xs hover:bg-red-500/20 transition-colors">
                    {actionLoading === order.id + 'reject' ? <div className="spinner" style={{ width: 14, height: 14 }} /> : <><XCircle size={13}/> Reject</>}
                  </button>
                  <button onClick={() => handleOrder(order.id, 'accept')}
                          disabled={actionLoading === order.id + 'accept'}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs hover:bg-emerald-500/20 transition-colors">
                    {actionLoading === order.id + 'accept' ? <div className="spinner" style={{ width: 14, height: 14 }} /> : <><CheckCircle2 size={13}/> Accept</>}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Orders history table */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="font-display font-bold text-white text-sm">Today's Completed Orders</p>
          <a href="/supplier/orders" className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">View all <ArrowUpRight size={12}/></a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-white/8">
                {['Order ID', 'Builder', 'Material', 'Amount', 'Status', 'Delivery'].map(h => (
                  <th key={h} className="text-left py-2 px-3 text-white/30 font-semibold uppercase tracking-wider text-[10px]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'STR-2401', builder: 'Vikram Nair', material: 'OPC 53 Cement × 100', amount: 42000, status: 'delivered', driver: 'Ravi Kumar' },
                { id: 'STR-2399', builder: 'Sanjay Patil', material: 'PPC Cement × 50', amount: 19750, status: 'in-transit', driver: 'Deepak S' },
                { id: 'STR-2397', builder: 'Meera K', material: 'OPC 53 Cement × 200', amount: 84000, status: 'delivered', driver: 'Ravi Kumar' },
              ].map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-white">{row.id}</td>
                  <td className="py-3 px-3 text-white/70">{row.builder}</td>
                  <td className="py-3 px-3 text-white/70">{row.material}</td>
                  <td className="py-3 px-3 font-bold text-white">{formatCurrency(row.amount)}</td>
                  <td className="py-3 px-3">
                    <span className={`badge text-[10px] ${row.status === 'delivered' ? 'badge-green' : 'badge-blue'}`}>
                      {row.status === 'delivered' ? '✓ Delivered' : '🚚 In Transit'}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-white/40">{row.driver}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  )
}
