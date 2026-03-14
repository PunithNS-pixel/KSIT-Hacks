import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ShoppingCart, Bell, ChevronDown, LogOut, User, Package, Settings, Menu, X } from 'lucide-react'
import { useAuthStore, useCartStore, useNotifStore } from '../store'

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuthStore()
  const { getCount } = useCartStore()
  const count = getCount()
  const { notifications, unreadCount, markAllRead } = useNotifStore()
  const [showProfile, setShowProfile] = useState(false)
  const [showNotifs, setShowNotifs] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const isOnApp = isAuthenticated && (location.pathname.startsWith('/app') || location.pathname.startsWith('/supplier') || location.pathname.startsWith('/admin'))

  if (isOnApp) return null // App pages have their own sidebar nav

  const handleLogout = () => {
    logout()
    navigate('/')
    setShowProfile(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/8 backdrop-blur-xl"
         style={{ background: 'rgba(10,10,15,0.92)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-base group-hover:bg-brand-400 transition-colors">🧱</div>
          <span className="font-display font-bold text-xl text-white tracking-tight">STRUCTO</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {['Features', 'How it Works', 'Pricing', 'About'].map(item => (
            <Link key={item} to={`/#${item.toLowerCase().replace(' ','-')}`}
                  className="px-4 py-2 text-sm text-white/60 hover:text-white rounded-lg hover:bg-white/5 transition-all">
              {item}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              {/* Cart */}
              <Link to="/app/catalog" className="relative p-2 rounded-xl hover:bg-white/5 transition-colors">
                <ShoppingCart size={20} className="text-white/70" />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">{count > 9 ? '9+' : count}</span>
                )}
              </Link>

              {/* Notifications */}
              <div className="relative">
                <button onClick={() => { setShowNotifs(!showNotifs); setShowProfile(false) }}
                        className="relative p-2 rounded-xl hover:bg-white/5 transition-colors">
                  <Bell size={20} className="text-white/70" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">{unreadCount}</span>
                  )}
                </button>
                {showNotifs && (
                  <div className="absolute right-0 mt-2 w-80 card shadow-2xl shadow-black/50 overflow-hidden">
                    <div className="flex items-center justify-between p-4 border-b border-white/8">
                      <span className="font-display font-semibold text-white text-sm">Notifications</span>
                      <button onClick={markAllRead} className="text-xs text-brand-400 hover:text-brand-300">Mark all read</button>
                    </div>
                    <div className="max-h-72 overflow-y-auto">
                      {notifications.map(n => (
                        <div key={n.id} className={`p-4 border-b border-white/5 hover:bg-white/3 transition-colors ${!n.read ? 'bg-brand-500/5' : ''}`}>
                          <div className="flex items-start gap-3">
                            <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${!n.read ? 'bg-brand-500' : 'bg-white/20'}`} />
                            <div>
                              <p className="text-xs text-white/80">{n.message}</p>
                              <p className="text-xs text-white/30 mt-1">{n.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile */}
              <div className="relative">
                <button onClick={() => { setShowProfile(!showProfile); setShowNotifs(false) }}
                        className="flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-xl hover:bg-white/5 border border-white/8 transition-all">
                  <div className="w-6 h-6 rounded-full bg-brand-500 flex items-center justify-center text-xs font-bold text-white">
                    {user?.name?.[0]?.toUpperCase() || 'B'}
                  </div>
                  <span className="text-sm text-white/80 font-medium hidden sm:block">{user?.name?.split(' ')[0] || 'Builder'}</span>
                  <ChevronDown size={14} className="text-white/40" />
                </button>
                {showProfile && (
                  <div className="absolute right-0 mt-2 w-52 card shadow-2xl shadow-black/50 overflow-hidden">
                    <div className="p-3 border-b border-white/8">
                      <p className="text-sm font-semibold text-white">{user?.name}</p>
                      <p className="text-xs text-white/40 mt-0.5">{user?.email}</p>
                      <span className="badge-orange mt-1.5 inline-block">{user?.plan || 'Free Plan'}</span>
                    </div>
                    {[
                      { icon: <User size={14}/>, label: 'My Profile', to: '/app/profile' },
                      { icon: <Package size={14}/>, label: 'My Orders', to: '/app/orders' },
                      { icon: <Settings size={14}/>, label: 'Settings', to: '/app/settings' },
                    ].map(item => (
                      <Link key={item.label} to={item.to} onClick={() => setShowProfile(false)}
                            className="flex items-center gap-2.5 px-4 py-3 text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors">
                        {item.icon}{item.label}
                      </Link>
                    ))}
                    <button onClick={handleLogout}
                            className="w-full flex items-center gap-2.5 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors border-t border-white/8">
                      <LogOut size={14}/> Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="btn-ghost py-2 text-sm hidden sm:block">Sign in</Link>
              <Link to="/signup" className="btn-primary py-2 text-sm">Get Started</Link>
            </div>
          )}
          {/* Mobile menu toggle */}
          <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} className="text-white" /> : <Menu size={20} className="text-white/70" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/8 bg-surface-800 px-4 py-3 space-y-1">
          {['Features', 'How it Works', 'Pricing'].map(item => (
            <Link key={item} to={`/#${item.toLowerCase().replace(' ','-')}`}
                  className="block px-4 py-2.5 text-sm text-white/60 hover:text-white rounded-lg hover:bg-white/5" onClick={() => setMobileOpen(false)}>
              {item}
            </Link>
          ))}
          {!isAuthenticated && (
            <div className="pt-2 flex gap-2">
              <Link to="/login" className="btn-ghost py-2 text-sm flex-1 text-center" onClick={() => setMobileOpen(false)}>Sign in</Link>
              <Link to="/signup" className="btn-primary py-2 text-sm flex-1 text-center" onClick={() => setMobileOpen(false)}>Get Started</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}
