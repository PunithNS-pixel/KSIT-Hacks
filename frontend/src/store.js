import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Auth Store
export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: (user, token) => set({ user, token, isAuthenticated: true }),
      logout: () => set({ user: null, token: null, isAuthenticated: false }),
      updateUser: (updates) => set({ user: { ...get().user, ...updates } }),
    }),
    { name: 'structo-auth' }
  )
)

// Cart Store
export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (item) => {
        const items = get().items
        const existing = items.find(i => i.id === item.id)
        if (existing) {
          set({ items: items.map(i => i.id === item.id ? { ...i, qty: i.qty + (item.qty || 1) } : i) })
        } else {
          set({ items: [...items, { ...item, qty: item.qty || 1 }] })
        }
      },

      removeItem: (id) => set({ items: get().items.filter(i => i.id !== id) }),

      updateQty: (id, qty) => {
        if (qty <= 0) {
          set({ items: get().items.filter(i => i.id !== id) })
        } else {
          set({ items: get().items.map(i => i.id === id ? { ...i, qty } : i) })
        }
      },

      clearCart: () => set({ items: [] }),

      // ✅ FIXED: plain functions (JS `get foo()` syntax breaks Zustand)
      getTotal: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
      getCount: () => get().items.reduce((sum, i) => sum + i.qty,           0),
    }),
    { name: 'structo-cart' }
  )
)

// Notification store
export const useNotifStore = create((set, get) => ({
  notifications: [
    { id: 1, type: 'order', message: 'Order #STR-2401 delivered successfully', time: '2m ago', read: false },
    { id: 2, type: 'price', message: 'Cement price dropped 3% near your site', time: '1h ago', read: false },
    { id: 3, type: 'supplier', message: 'New verified supplier added in Bengaluru', time: '3h ago', read: true },
  ],
  unreadCount: 2,
  markRead: (id) => set(s => ({ notifications: s.notifications.map(n => n.id === id ? { ...n, read: true } : n), unreadCount: Math.max(0, s.unreadCount - 1) })),
  markAllRead: () => set(s => ({ notifications: s.notifications.map(n => ({ ...n, read: true })), unreadCount: 0 })),
}))
