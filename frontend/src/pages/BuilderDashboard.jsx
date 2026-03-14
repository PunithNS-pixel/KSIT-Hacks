import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, Package, Truck, Star, ArrowUpRight, Clock, CheckCircle2, AlertCircle, Zap } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import AppLayout from '../components/AppLayout'
import { useAuthStore, useCartStore } from '../store'
import { ORDERS, MATERIALS, formatCurrency, STATUS_CONFIG, MATERIAL_IMAGES, fetchBuilderDash } from '../utils/data'

const SPEND_DATA = [
  { month: 'Sep', spend: 145000 },
  { month: 'Oct', spend: 210000 },
  { month: 'Nov', spend: 187000 },
  { month: 'Dec', spend: 320000 },
  { month: 'Jan', spend: 275000 },
]

const MATERIAL_SPEND = [
  { name: 'Cement', value: 38 },
  { name: 'Steel', value: 29 },
  { name: 'Bricks', value: 16 },
  { name: 'Aggregates', value: 11 },
  { name: 'Others', value: 6 },
]

// quick reorder items — use real images from MATERIAL_IMAGES
const QUICK_ITEMS = [
  { id: 'm1', name: 'OPC 53 Cement',    qty: '100 bags', price: 42000, unit: 'bag (50 kg)'  },
  { id: 'm3', name: 'TMT Steel Fe500D', qty: '1 ton',    price: 68500, unit: 'metric ton'   },
  { id: 'm5', name: 'Red Clay Bricks',  qty: '5000 pcs', price: 42500, unit: '1000 units'   },
]

const PRICE_ALERTS = [
  { material: 'OPC 53 Cement', change: -3.2, direction: 'down', current: '₹420/bag' },
  { material: 'TMT Steel Fe500', change: +1.8, direction: 'up', current: '₹68,500/ton' },
  { material: 'River Sand', change: -6.5, direction: 'down', current: '₹3,200/100cft' },
]

function StatCard({ icon, label, value, sub, color, trend }) {
  return (
    <div className="stat-card hover:border-white/12 transition-colors">
      <div className="flex items-center justify-between">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${color}15`, color }}>
          {icon}
        </div>
        {trend && (
          <span className={`badge text-xs ${trend > 0 ? 'badge-green' : 'badge-red'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="mt-2">
        <p className="font-display text-2xl font-bold text-white">{value}</p>
        <p className="text-xs font-semibold text-white/50 mt-0.5">{label}</p>
        {sub && <p className="text-xs text-white/25 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}

export default function BuilderDashboard() {
  const { user } = useAuthStore()

  const recentOrders = ORDERS.slice(0, 4)

  return (
    <AppLayout role="builder">
      {/* Header */}
      <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
        <div>
          <h1 className="section-title">Good morning, {user?.name?.split(' ')[0] || 'Builder'} 👋</h1>
          <p className="section-subtitle">Here's what's happening with your construction projects.</p>
        </div>
        <Link to="/app/catalog" className="btn-primary flex items-center gap-2 text-sm">
          <Package size={16}/> Order Materials
        </Link>
      </div>

      {/* Active delivery banner */}
      <div className="card p-4 mb-6 border-blue-500/30 bg-blue-500/5 flex items-center gap-4 flex-wrap">
        <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center text-blue-400 flex-shrink-0">
          <Truck size={20}/>
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-white">🚚 Order #STR-2398 is on its way!</p>
          <p className="text-xs text-white/50 mt-0.5">2 tons TMT Steel — Suresh Babu is 18 km away · ETA 45 mins</p>
        </div>
        <Link to="/app/track" className="badge-blue text-xs px-3 py-1.5 hover:bg-blue-500/25 transition-colors">
          Track Live
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={<Package size={18}/>} label="Total Orders" value="47" sub="This month" color="#f97316" trend={12} />
        <StatCard icon={<TrendingUp size={18}/>} label="Total Spend" value="₹13.7L" sub="FY 2024-25" color="#3b82f6" trend={8} />
        <StatCard icon={<Truck size={18}/>} label="Delivered" value="44" sub="44/47 completed" color="#10b981" />
        <StatCard icon={<Star size={18}/>} label="Cashback" value="₹6,850" sub="5% Pro cashback" color="#a855f7" trend={15} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        {/* Spend Chart */}
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-display font-bold text-white text-sm">Monthly Spend</p>
              <p className="text-xs text-white/30 mt-0.5">Last 5 months</p>
            </div>
            <span className="badge-orange">+18% vs last month</span>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={SPEND_DATA}>
              <defs>
                <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}K`}/>
              <Tooltip contentStyle={{ background: '#1a1a24', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', color: '#fff' }}
                       formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Spend']}/>
              <Area type="monotone" dataKey="spend" stroke="#f97316" fill="url(#spendGrad)" strokeWidth={2}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Material breakdown */}
        <div className="card p-5">
          <p className="font-display font-bold text-white text-sm mb-4">Spend by Category</p>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={MATERIAL_SPEND} layout="vertical">
              <XAxis type="number" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`}/>
              <YAxis type="category" dataKey="name" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} axisLine={false} tickLine={false} width={68}/>
              <Tooltip contentStyle={{ background: '#1a1a24', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', color: '#fff' }}
                       formatter={v => [`${v}%`, 'Share']}/>
              <Bar dataKey="value" fill="#f97316" radius={[0,4,4,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        {/* Recent Orders */}
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="font-display font-bold text-white text-sm">Recent Orders</p>
            <Link to="/app/orders" className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">
              View all <ArrowUpRight size={12}/>
            </Link>
          </div>
          <div className="space-y-3">
            {recentOrders.map(order => {
              const sc = STATUS_CONFIG[order.status]
              return (
                <div key={order.id} className="flex items-center gap-3 p-3 rounded-xl bg-surface-700/50 hover:bg-surface-700 transition-colors">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0 badge-${sc.color}`}>
                    {sc.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-white">{order.id}</span>
                      <span className={`badge-${sc.color} text-[10px]`}>{sc.label}</span>
                    </div>
                    <p className="text-xs text-white/40 mt-0.5 truncate">{order.items[0].name} · {order.supplier}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs font-bold text-white">{formatCurrency(order.total)}</p>
                    <p className="text-[10px] text-white/30 mt-0.5">{order.date}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Price alerts + Quick reorder */}
        <div className="space-y-5">
          {/* Price Alerts */}
          <div className="card p-5">
            <p className="font-display font-bold text-white text-sm mb-3">Live Price Alerts</p>
            <div className="space-y-3">
              {PRICE_ALERTS.map((a, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-white">{a.material}</p>
                    <p className="text-xs text-white/30 mt-0.5 font-mono">{a.current}</p>
                  </div>
                  <span className={`badge text-xs ${a.direction === 'down' ? 'badge-green' : 'badge-red'}`}>
                    {a.direction === 'down' ? '↓' : '↑'} {Math.abs(a.change)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pro Plan CTA */}
          {user?.plan === 'Free' && (
            <div className="card p-5 border-brand-500/25 bg-brand-500/5">
              <div className="flex items-center gap-2 mb-2">
                <Zap size={16} className="text-brand-400"/>
                <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">Upgrade to Pro</span>
              </div>
              <p className="text-xs text-white/60 leading-relaxed mb-3">Get 5% cashback, priority delivery, and unlimited orders for ₹2,999/month.</p>
              <Link to="/app/subscription" className="btn-primary text-xs py-2 w-full text-center block">
                View Plans
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Quick reorder */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="font-display font-bold text-white text-sm">Quick Reorder</p>
          <Link to="/app/catalog" className="text-xs text-brand-400 hover:text-brand-300">Browse all →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {QUICK_ITEMS.map(item => (
            <Link to="/app/catalog" key={item.id}
                  className="flex items-center gap-3 p-3 rounded-xl border border-white/8 hover:border-brand-500/30 hover:bg-brand-500/4 transition-all group">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-surface-700 flex-shrink-0">
                <img
                  src={MATERIAL_IMAGES[item.id]}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={e => { e.target.style.display='none'; e.target.parentNode.innerHTML = '<span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-size:22px">📦</span>' }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white truncate">{item.name}</p>
                <p className="text-xs text-white/30 mt-0.5">{item.qty}</p>
                <p className="text-xs font-bold text-brand-400 mt-1">{formatCurrency(item.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
