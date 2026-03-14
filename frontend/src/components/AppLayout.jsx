import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Package, ShoppingCart, Truck, Star, BarChart3, Settings, LogOut, Bell, Menu, X, ChevronDown, Zap } from 'lucide-react'
import { useAuthStore, useCartStore, useNotifStore } from '../store'
import { formatCurrency, MATERIAL_IMAGES } from '../utils/data'

const builderLinks = [
  { icon: <LayoutDashboard size={18}/>, label: 'Dashboard', to: '/app/dashboard' },
  { icon: <Package size={18}/>, label: 'Catalog', to: '/app/catalog' },
  { icon: <ShoppingCart size={18}/>, label: 'My Orders', to: '/app/orders' },
  { icon: <Truck size={18}/>, label: 'Track Delivery', to: '/app/track' },
  { icon: <Star size={18}/>, label: 'Subscription', to: '/app/subscription' },
  { icon: <Settings size={18}/>, label: 'Settings', to: '/app/settings' },
]

const supplierLinks = [
  { icon: <LayoutDashboard size={18}/>, label: 'Dashboard', to: '/supplier/dashboard' },
  { icon: <Package size={18}/>, label: 'My Inventory', to: '/supplier/inventory' },
  { icon: <ShoppingCart size={18}/>, label: 'Orders', to: '/supplier/orders' },
  { icon: <BarChart3 size={18}/>, label: 'Analytics', to: '/supplier/analytics' },
  { icon: <Settings size={18}/>, label: 'Settings', to: '/supplier/settings' },
]

export default function AppLayout({ children, role = 'builder' }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const { items, getCount, getTotal, removeItem } = useCartStore()
  const count = getCount()
  const cartTotal = getTotal()
  const { unreadCount } = useNotifStore()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  const links = role === 'supplier' ? supplierLinks : builderLinks

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-surface-900 flex">
      {/* Mobile Overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-60 bg-surface-800 border-r border-white/8 z-40 transition-transform duration-300 flex flex-col
                        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:flex`}>
        {/* Logo */}
        <div className="h-16 flex items-center gap-2.5 px-5 border-b border-white/8 flex-shrink-0">
          <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-base">🧱</div>
          <span className="font-display font-bold text-lg text-white">STRUCTO</span>
          {role === 'supplier' && <span className="badge-orange ml-auto text-[10px]">Supplier</span>}
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-white/8 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center font-bold text-white">
              {user?.name?.[0]?.toUpperCase() || 'B'}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.name || 'Builder'}</p>
              <span className="badge-orange text-[10px] mt-0.5 inline-flex items-center gap-1">
                <Zap size={10}/>{user?.plan || 'Free'}
              </span>
            </div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {links.map(link => (
            <Link key={link.to} to={link.to} onClick={() => setSidebarOpen(false)}
                  className={`sidebar-link ${location.pathname === link.to ? 'active' : ''}`}>
              {link.icon}
              <span className="text-sm">{link.label}</span>
            </Link>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-white/8 flex-shrink-0">
          <button onClick={handleLogout}
                  className="sidebar-link w-full text-red-400 hover:text-red-300 hover:bg-red-500/10">
            <LogOut size={18}/><span className="text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-surface-800 border-b border-white/8 flex items-center gap-4 px-4 sm:px-6 flex-shrink-0">
          <button className="lg:hidden p-2 hover:bg-white/5 rounded-lg" onClick={() => setSidebarOpen(true)}>
            <Menu size={20} className="text-white/70" />
          </button>

          {/* Breadcrumb */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white capitalize">
              {location.pathname.split('/').pop().replace(/-/g, ' ') || 'Dashboard'}
            </p>
            <p className="text-xs text-white/30 hidden sm:block">Bengaluru, Karnataka</p>
          </div>

          <div className="flex items-center gap-2">
            {/* Cart (builder only) */}
            {role === 'builder' && (
              <button onClick={() => setCartOpen(!cartOpen)}
                      className="relative p-2 rounded-xl hover:bg-white/5 transition-colors">
                <ShoppingCart size={18} className="text-white/70" />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">{count > 9 ? '9+' : count}</span>
                )}
              </button>
            )}

            {/* Notifications */}
            <button className="relative p-2 rounded-xl hover:bg-white/5 transition-colors">
              <Bell size={18} className="text-white/70" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">{unreadCount}</span>
              )}
            </button>
          </div>
        </header>

        {/* Cart Drawer */}
        {cartOpen && role === 'builder' && (
          <div className="fixed right-0 top-16 h-[calc(100vh-4rem)] w-80 bg-surface-800 border-l border-white/8 z-30 flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-white/8">
              <span className="font-display font-bold text-white">Cart ({count})</span>
              <button onClick={() => setCartOpen(false)}><X size={18} className="text-white/40 hover:text-white" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="text-center text-white/30 py-12 text-sm">Your cart is empty</div>
              ) : items.map(item => (
                <div key={item.id} className="card p-3 flex gap-3">
                  <div className="w-11 h-11 rounded-lg overflow-hidden bg-surface-700 flex-shrink-0">
                    {MATERIAL_IMAGES[item.id] ? (
                      <img src={MATERIAL_IMAGES[item.id]} alt={item.name}
                           className="w-full h-full object-cover"
                           onError={e => { e.target.style.display='none' }} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xl">📦</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{item.name}</p>
                    <p className="text-xs text-white/40 mt-0.5">{item.unit}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs font-bold text-brand-400">{formatCurrency(item.price * item.qty)}</span>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-white/30">×{item.qty}</span>
                        <button onClick={() => removeItem(item.id)} className="text-red-400 text-xs hover:text-red-300 ml-1">✕</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {items.length > 0 && (
              <div className="p-4 border-t border-white/8">
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-white/50">Subtotal</span>
                  <span className="font-bold text-white">{formatCurrency(cartTotal)}</span>
                </div>
                <Link to="/app/checkout" onClick={() => setCartOpen(false)}
                      className="btn-primary w-full text-center block text-sm">
                  Proceed to Checkout
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
