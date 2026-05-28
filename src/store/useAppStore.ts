// src/store/useAppStore.ts
// Single Zustand store with slices for cart, items, orders, admin, ui

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { APP_CONFIG } from '@/config'
import type { MenuItem, Order, CartItem, Theme, Route, PaymentMode } from '@/types'
import {
  generateOrderId,
  detectEventDay,
  computeTotals,
  expandCart,
  nowTime,
  nowDate,
} from '@/utils'

// ── Seed data ────────────────────────────────────────────────────────────────

const SEED_ITEMS: MenuItem[] = [
  { id: '1',  name: 'Masala Chai',       price: 20, category: 'Beverages', available: true,  emoji: '☕', sold: 142 },
  { id: '2',  name: 'Cold Coffee',        price: 50, category: 'Beverages', available: true,  emoji: '🧋', sold: 98  },
  { id: '3',  name: 'Veg Burger',         price: 80, category: 'Food',      available: true,  emoji: '🍔', sold: 76  },
  { id: '4',  name: 'Paneer Roll',        price: 60, category: 'Food',      available: true,  emoji: '🌯', sold: 89  },
  { id: '5',  name: 'French Fries',       price: 40, category: 'Snacks',    available: true,  emoji: '🍟', sold: 134 },
  { id: '6',  name: 'Samosa (2pc)',       price: 25, category: 'Snacks',    available: true,  emoji: '🥟', sold: 201 },
  { id: '7',  name: 'Pasta',             price: 70, category: 'Food',      available: false, emoji: '🍝', sold: 45  },
  { id: '8',  name: 'Lemonade',          price: 30, category: 'Beverages', available: true,  emoji: '🍋', sold: 167 },
  { id: '9',  name: 'Chocolate Brownie', price: 45, category: 'Desserts',  available: true,  emoji: '🍫', sold: 93  },
  { id: '10', name: 'Ice Cream',         price: 35, category: 'Desserts',  available: true,  emoji: '🍦', sold: 71  },
  { id: '11', name: 'Maggi',            price: 30, category: 'Snacks',    available: true,  emoji: '🍜', sold: 189 },
  { id: '12', name: 'Sandwich',         price: 55, category: 'Food',      available: true,  emoji: '🥪', sold: 62  },
]

const SEED_DAY1: Order[] = [
  { id: 'ORD-0001', items: 'Chai x2, Samosa x3',         subtotal: 115, gst: 0, gstEnabled: false, total: 115, payment: 'Cash', date: '14/03/2025', time: '10:23 AM', day: 1 },
  { id: 'ORD-0002', items: 'Burger x1, Fries x2',        subtotal: 160, gst: 0, gstEnabled: false, total: 160, payment: 'UPI',  date: '14/03/2025', time: '10:45 AM', day: 1 },
  { id: 'ORD-0003', items: 'Cold Coffee x2',              subtotal: 100, gst: 0, gstEnabled: false, total: 100, payment: 'UPI',  date: '14/03/2025', time: '11:12 AM', day: 1 },
  { id: 'ORD-0004', items: 'Paneer Roll x2, Lemonade x1', subtotal: 150, gst: 0, gstEnabled: false, total: 150, payment: 'UPI',  date: '14/03/2025', time: '11:34 AM', day: 1 },
  { id: 'ORD-0005', items: 'Maggi x3, Chai x1',          subtotal: 110, gst: 0, gstEnabled: false, total: 110, payment: 'Cash', date: '14/03/2025', time: '12:01 PM', day: 1 },
]

const SEED_DAY2: Order[] = [
  { id: 'ORD-0006', items: 'Brownie x2, Ice Cream x1', subtotal: 125, gst: 0, gstEnabled: false, total: 125, payment: 'UPI',  date: '15/03/2025', time: '10:15 AM', day: 2 },
  { id: 'ORD-0007', items: 'Sandwich x2, Coffee x1',   subtotal: 160, gst: 0, gstEnabled: false, total: 160, payment: 'Cash', date: '15/03/2025', time: '10:52 AM', day: 2 },
  { id: 'ORD-0008', items: 'Samosa x5, Chai x3',       subtotal: 185, gst: 0, gstEnabled: false, total: 185, payment: 'UPI',  date: '15/03/2025', time: '11:28 AM', day: 2 },
]

// ── State shape ───────────────────────────────────────────────────────────────

interface AppState {
  // Navigation
  route: Route

  // Theme
  theme: Theme

  // Inventory
  items: MenuItem[]

  // Cart
  cart: Record<string, number>
  gstEnabled: boolean

  // Orders
  day1Orders: Order[]
  day2Orders: Order[]
  orderCounter: number

  // Admin settings
  upiId: string
  eventStartDate: string
  adminAuthenticated: boolean

  // UI
  showOrderModal: boolean
  showSuccessModal: boolean
  lastOrder: Order | null

  // ── Actions ──────────────────────────────────────────────────────────────

  // Nav
  navigate: (route: Route) => void

  // Theme
  toggleTheme: () => void

  // Cart
  addToCart: (itemId: string) => void
  removeFromCart: (itemId: string) => void
  clearCart: () => void
  toggleGst: () => void

  // Computed helpers (returned inline)
  getCartItems: () => CartItem[]
  getCartTotals: () => { subtotal: number; gst: number; total: number }

  // Orders
  placeOrder: (payment: PaymentMode) => Order

  // Admin
  authenticate: (password: string) => boolean
  logout: () => void
  updateItem: (id: string, updates: Partial<MenuItem>) => void
  addItem: (item: Omit<MenuItem, 'id' | 'sold'>) => void
  deleteItem: (id: string) => void
  setUpiId: (upiId: string) => void
  setEventStartDate: (date: string) => void

  // UI
  setShowOrderModal: (v: boolean) => void
  setShowSuccessModal: (v: boolean) => void
}

// ── Store ─────────────────────────────────────────────────────────────────────

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      route: 'landing',
      theme: 'light',
      items: SEED_ITEMS,
      cart: {},
      gstEnabled: false,
      day1Orders: SEED_DAY1,
      day2Orders: SEED_DAY2,
      orderCounter: 9,
      upiId: APP_CONFIG.defaultUpiId,
      eventStartDate: APP_CONFIG.eventDays[0],
      adminAuthenticated: false,
      showOrderModal: false,
      showSuccessModal: false,
      lastOrder: null,

      // ── Navigation ──────────────────────────────────────────────────────
      navigate: (route) => set({ route }),

      // ── Theme ────────────────────────────────────────────────────────────
      toggleTheme: () => {
        const next = get().theme === 'light' ? 'dark' : 'light'
        set({ theme: next })
        // Apply to DOM for Tailwind dark mode
        document.documentElement.classList.toggle('dark', next === 'dark')
      },

      // ── Cart ─────────────────────────────────────────────────────────────
      addToCart: (itemId) =>
        set((s) => ({ cart: { ...s.cart, [itemId]: (s.cart[itemId] ?? 0) + 1 } })),

      removeFromCart: (itemId) =>
        set((s) => {
          const cart = { ...s.cart }
          if ((cart[itemId] ?? 0) > 1) cart[itemId]--
          else delete cart[itemId]
          return { cart }
        }),

      clearCart: () => set({ cart: {} }),

      toggleGst: () => set((s) => ({ gstEnabled: !s.gstEnabled })),

      getCartItems: () => expandCart(get().cart, get().items),

      getCartTotals: () => computeTotals(get().cart, get().items, get().gstEnabled),

      // ── Orders ───────────────────────────────────────────────────────────
      placeOrder: (payment) => {
        const { cart, items, gstEnabled, orderCounter } = get()
        const cartItems = expandCart(cart, items)
        const { subtotal, gst, total } = computeTotals(cart, items, gstEnabled)
        const orderId = generateOrderId(orderCounter)
        const day = detectEventDay()

        const order: Order = {
          id: orderId,
          items: cartItems.map((i) => `${i.name} x${i.qty}`).join(', '),
          cartItems,
          subtotal,
          gst,
          gstEnabled,
          total,
          payment,
          date: nowDate(),
          time: nowTime(),
          day: day ?? 1,
        }

        set((s) => ({
          orderCounter: s.orderCounter + 1,
          day1Orders: day === 2 ? s.day1Orders : [...s.day1Orders, order],
          day2Orders: day === 2 ? [...s.day2Orders, order] : s.day2Orders,
          cart: {},
          showOrderModal: false,
          showSuccessModal: true,
          lastOrder: order,
          // Increment sold counts
          items: s.items.map((item) => {
            const ci = cartItems.find((c) => c.id === item.id)
            return ci ? { ...item, sold: item.sold + ci.qty } : item
          }),
        }))

        return order
      },

      // ── Admin ────────────────────────────────────────────────────────────
      authenticate: (password) => {
        if (password === APP_CONFIG.adminPassword) {
          set({ adminAuthenticated: true, route: 'admin' })
          return true
        }
        return false
      },

      logout: () => set({ adminAuthenticated: false, route: 'landing' }),

      updateItem: (id, updates) =>
        set((s) => ({ items: s.items.map((i) => (i.id === id ? { ...i, ...updates } : i)) })),

      addItem: (item) =>
        set((s) => ({
          items: [...s.items, { ...item, id: String(Date.now()), sold: 0 }],
        })),

      deleteItem: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),

      setUpiId: (upiId) => set({ upiId }),

      setEventStartDate: (date) => set({ eventStartDate: date }),

      // ── UI ───────────────────────────────────────────────────────────────
      setShowOrderModal: (v) => set({ showOrderModal: v }),
      setShowSuccessModal: (v) => set({ showSuccessModal: v }),
    }),
    {
      name: 'festpos-storage',
      // Only persist non-sensitive state
      partialize: (s) => ({
        theme: s.theme,
        items: s.items,
        day1Orders: s.day1Orders,
        day2Orders: s.day2Orders,
        orderCounter: s.orderCounter,
        upiId: s.upiId,
        eventStartDate: s.eventStartDate,
      }),
    },
  ),
)
