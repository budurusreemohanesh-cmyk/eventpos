// src/utils/index.ts

import { APP_CONFIG } from '@/config'
import type { CartItem, MenuItem } from '@/types'

/** Format currency */
export const fmt = (n: number): string =>
  `${APP_CONFIG.currency}${Number(n).toLocaleString('en-IN')}`

/** Generate zero-padded order ID */
export const generateOrderId = (counter: number): string =>
  `ORD-${String(counter).padStart(4, '0')}`

/** Detect which event day today is (1 | 2 | null) */
export const detectEventDay = (): 1 | 2 | null => {
  const today = new Date().toISOString().split('T')[0]
  if (today === APP_CONFIG.eventDays[0]) return 1
  if (today === APP_CONFIG.eventDays[1]) return 2
  return null
}

/** Compute cart totals */
export const computeTotals = (
  cart: Record<string, number>,
  items: MenuItem[],
  gstEnabled: boolean,
) => {
  const subtotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = items.find((i) => i.id === id)
    return sum + (item ? item.price * qty : 0)
  }, 0)
  const gst = gstEnabled ? subtotal * APP_CONFIG.gstRate : 0
  return {
    subtotal,
    gst: Math.round(gst),
    total: Math.round(subtotal + gst),
  }
}

/** Expand cart record → CartItem[] */
export const expandCart = (
  cart: Record<string, number>,
  items: MenuItem[],
): CartItem[] =>
  Object.entries(cart)
    .map(([id, qty]) => {
      const item = items.find((i) => i.id === id)
      return item ? { ...item, qty } : null
    })
    .filter(Boolean) as CartItem[]

/** Total items in cart */
export const cartCount = (cart: Record<string, number>): number =>
  Object.values(cart).reduce((s, q) => s + q, 0)

/** Format current time */
export const nowTime = (): string =>
  new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })

/** Format current date */
export const nowDate = (): string => new Date().toLocaleDateString('en-IN')

/** Clamp a value between min and max */
export const clamp = (val: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, val))
