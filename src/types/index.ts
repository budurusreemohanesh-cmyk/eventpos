// src/types/index.ts

import type { PaymentMode } from '@/config'

export interface MenuItem {
  id: string
  name: string
  price: number
  category: string
  available: boolean
  emoji: string
  sold: number
}

export interface CartItem extends MenuItem {
  qty: number
}

export interface Order {
  id: string
  items: string           // display string: "Chai x2, Samosa x3"
  cartItems?: CartItem[]  // full cart snapshot
  subtotal: number
  gst: number
  gstEnabled: boolean
  total: number
  payment: PaymentMode
  date: string
  time: string
  day?: 1 | 2
}

export interface RevenueStats {
  day1: number
  day2: number
  total: number
  upi: number
  cash: number
}

export type Theme = 'light' | 'dark'

export type Route = 'landing' | 'pos' | 'admin' | 'login'

export type { PaymentMode }

