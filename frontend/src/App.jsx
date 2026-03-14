import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import { LoginPage, SignupPage } from './pages/Auth'
import BuilderDashboard from './pages/BuilderDashboard'
import Catalog from './pages/Catalog'
import Orders from './pages/Orders'
import TrackDelivery from './pages/TrackDelivery'
import Subscription from './pages/Subscription'
import Checkout from './pages/Checkout'
import SupplierDashboard from './pages/SupplierDashboard'
import { useAuthStore } from './store'

function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, user } = useAuthStore()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (allowedRoles && !allowedRoles.includes(user?.role)) return <Navigate to="/app/dashboard" replace />
  return children
}

function PlaceholderPage({ title }) {
  return (
    <div className="min-h-screen bg-surface-900 flex items-center justify-center">
      <div className="text-center">
        <div className="text-5xl mb-4">🧱</div>
        <h2 className="font-display text-2xl font-bold text-white mb-2">{title}</h2>
        <p className="text-white/40 text-sm">This section is under construction</p>
      </div>
    </div>
  )
}

export default function App() {
  const { isAuthenticated, user } = useAuthStore()

  return (
    <BrowserRouter>
      <Navbar />
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#1a1a24', color: '#fff', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', fontSize: '13px' },
          success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
        }}
      />
      <Routes>
        {/* Public */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={isAuthenticated ? <Navigate to={user?.role === 'supplier' ? '/supplier/dashboard' : '/app/dashboard'} /> : <LoginPage />} />
        <Route path="/signup" element={isAuthenticated ? <Navigate to="/app/dashboard" /> : <SignupPage />} />

        {/* Builder routes */}
        <Route path="/app/dashboard" element={<ProtectedRoute><BuilderDashboard /></ProtectedRoute>} />
        <Route path="/app/catalog" element={<ProtectedRoute><Catalog /></ProtectedRoute>} />
        <Route path="/app/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
        <Route path="/app/track" element={<ProtectedRoute><TrackDelivery /></ProtectedRoute>} />
        <Route path="/app/subscription" element={<ProtectedRoute><Subscription /></ProtectedRoute>} />
        <Route path="/app/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="/app/profile" element={<ProtectedRoute><PlaceholderPage title="My Profile" /></ProtectedRoute>} />
        <Route path="/app/settings" element={<ProtectedRoute><PlaceholderPage title="Settings" /></ProtectedRoute>} />

        {/* Supplier routes */}
        <Route path="/supplier/dashboard" element={<ProtectedRoute allowedRoles={['supplier']}><SupplierDashboard /></ProtectedRoute>} />
        <Route path="/supplier/inventory" element={<ProtectedRoute allowedRoles={['supplier']}><PlaceholderPage title="Inventory Management" /></ProtectedRoute>} />
        <Route path="/supplier/orders" element={<ProtectedRoute allowedRoles={['supplier']}><PlaceholderPage title="All Orders" /></ProtectedRoute>} />
        <Route path="/supplier/analytics" element={<ProtectedRoute allowedRoles={['supplier']}><PlaceholderPage title="Analytics" /></ProtectedRoute>} />
        <Route path="/supplier/settings" element={<ProtectedRoute allowedRoles={['supplier']}><PlaceholderPage title="Supplier Settings" /></ProtectedRoute>} />
        <Route path="/supplier/register" element={<SignupPage />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
