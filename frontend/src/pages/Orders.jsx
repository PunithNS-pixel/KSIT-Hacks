import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Package, ChevronRight, Download, RefreshCw } from 'lucide-react'
import AppLayout from '../components/AppLayout'
import { ORDERS, STATUS_CONFIG, formatCurrency, fetchOrders } from '../utils/data'
import toast from 'react-hot-toast'

const ALL_STATUSES = ['all', 'processing', 'confirmed', 'in-transit', 'delivered', 'cancelled']

export default function Orders() {
  const [search, setSearch]           = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [orders, setOrders]           = useState(null) // null = loading
  const [refreshing, setRefreshing]   = useState(false)

  const loadOrders = async (showSpinner = false) => {
    if (showSpinner) setRefreshing(true)
    try {
      const data = await fetchOrders()
      // normalise API shape to match static shape
      const normalised = data.map(o => ({
        id:       o.id,
        date:     o.createdAt || o.date,
        status:   o.status,
        supplier: o.supplier?.name || o.supplier || 'Unknown',
        site:     o.site || o.siteNote || '—',
        driver:   o.driverName || o.driver || null,
        total:    o.total,
        items:    Array.isArray(o.items)
          ? o.items.map(i => ({
              name: i.material?.name || i.name || 'Material',
              qty:  i.qty,
              unit: i.material?.unit || i.unit || 'unit',
            }))
          : [],
      }))
      setOrders(normalised)
    } catch {
      setOrders(ORDERS) // fallback to static data
    }
    if (showSpinner) setRefreshing(false)
  }

  useEffect(() => { loadOrders() }, [])

  const source   = orders ?? ORDERS
  const loading  = orders === null

  const filtered = source.filter(o => {
    const q = search.toLowerCase()
    const matchSearch =
      o.id.toLowerCase().includes(q) ||
      (o.supplier || '').toLowerCase().includes(q) ||
      (o.items[0]?.name || '').toLowerCase().includes(q)
    const matchStatus = statusFilter === 'all' || o.status === statusFilter
    return matchSearch && matchStatus
  })

  const downloadInvoice = (orderId) => {
    toast.success(`Downloading GST invoice for ${orderId}`)
  }

  return (
    <AppLayout role="builder">
      <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="section-title">My Orders</h1>
          <p className="section-subtitle">Track and manage all your material orders</p>
        </div>
        <button onClick={() => loadOrders(true)} disabled={refreshing}
                className="btn-ghost text-sm flex items-center gap-2 py-2">
          <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''}/> Refresh
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Orders',  value: source.length,                                              color: '#f97316' },
          { label: 'Delivered',     value: source.filter(o => o.status === 'delivered').length,        color: '#10b981' },
          { label: 'In Transit',    value: source.filter(o => o.status === 'in-transit').length,       color: '#3b82f6' },
          { label: 'Processing',    value: source.filter(o => o.status === 'processing').length,       color: '#eab308' },
        ].map((s, i) => (
          <div key={i} className="card p-4 text-center hover:border-white/15 transition-colors">
            <p className="font-display text-2xl font-extrabold" style={{ color: s.color }}>
              {loading ? <span className="inline-block w-8 h-6 shimmer rounded align-middle" /> : s.value}
            </p>
            <p className="text-xs text-white/40 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-5 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
          <input value={search} onChange={e => setSearch(e.target.value)}
                 placeholder="Search by ID, supplier, material…" className="input pl-10" />
        </div>
        <div className="flex gap-2 overflow-x-auto" style={{ scrollbarWidth:'none' }}>
          {ALL_STATUSES.map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold border whitespace-nowrap transition-all capitalize
                      ${statusFilter === s
                        ? 'border-brand-500/60 bg-brand-500/10 text-brand-400'
                        : 'border-white/8 text-white/40 hover:border-white/20 hover:text-white/60'}`}>
              {s === 'all' ? 'All' : STATUS_CONFIG[s]?.label || s}
            </button>
          ))}
        </div>
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="space-y-3">
          {Array(4).fill(0).map((_, i) => (
            <div key={i} className="card p-5 flex gap-4">
              <div className="w-10 h-10 shimmer rounded-xl flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 shimmer rounded w-1/3" />
                <div className="h-3 shimmer rounded w-2/3" />
                <div className="h-3 shimmer rounded w-1/2" />
              </div>
              <div className="space-y-2 flex-shrink-0">
                <div className="h-4 shimmer rounded w-20" />
                <div className="h-6 shimmer rounded w-16" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Orders list */}
      {!loading && (
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="card p-16 text-center text-white/30">
              <Package size={40} className="mx-auto mb-3 opacity-20"/>
              <p className="text-sm">No orders found</p>
              {(search || statusFilter !== 'all') && (
                <button onClick={() => { setSearch(''); setStatusFilter('all') }}
                        className="text-brand-400 text-sm mt-2">Clear filters</button>
              )}
            </div>
          ) : filtered.map(order => {
            const sc = STATUS_CONFIG[order.status] || STATUS_CONFIG['processing']
            return (
              <div key={order.id} className="card p-5 hover:border-white/15 transition-all">
                <div className="flex items-start gap-4 flex-wrap">
                  {/* Status icon */}
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm flex-shrink-0 badge-${sc.color}`}>
                    {sc.icon}
                  </div>

                  {/* Order info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap mb-1">
                      <span className="font-mono font-bold text-white">{order.id}</span>
                      <span className={`badge badge-${sc.color}`}>{sc.label}</span>
                    </div>
                    <p className="text-sm text-white/70 font-medium">
                      {order.items.map(i => `${i.qty} ${i.unit} ${i.name}`).join(', ')}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-white/30 flex-wrap">
                      <span>📦 {order.supplier}</span>
                      {order.site && order.site !== '—' && <span>📍 {order.site}</span>}
                      <span>🗓 {order.date}</span>
                      {order.driver && <span>🚚 {order.driver}</span>}
                    </div>
                  </div>

                  {/* Amount + actions */}
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <span className="font-display font-bold text-white">{formatCurrency(order.total)}</span>
                    <div className="flex gap-2">
                      {order.status === 'in-transit' && (
                        <Link to="/app/track"
                              className="badge-blue text-xs px-3 py-1.5 hover:bg-blue-500/25 transition-colors flex items-center gap-1">
                          Track <ChevronRight size={11}/>
                        </Link>
                      )}
                      {order.status === 'delivered' && (
                        <button onClick={() => downloadInvoice(order.id)}
                                className="badge-green text-xs px-3 py-1.5 hover:bg-emerald-500/25 transition-colors flex items-center gap-1">
                          <Download size={11}/> Invoice
                        </button>
                      )}
                      {order.status === 'processing' && (
                        <span className="badge-yellow text-xs px-3 py-1.5">Awaiting supplier…</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </AppLayout>
  )
}
