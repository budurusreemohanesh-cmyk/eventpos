// src/config/index.ts
// Central config — all values pulled from .env so nothing is hardcoded

export const APP_CONFIG = {
  appName: 'FestPOS',
  eventName: import.meta.env.VITE_EVENT_NAME ?? 'TechFest 2025',
  eventDays: [
    import.meta.env.VITE_EVENT_DAY1 ?? '2025-03-15',
    import.meta.env.VITE_EVENT_DAY2 ?? '2025-03-16',
  ] as [string, string],
  currency: '₹',
  gstRate: Number(import.meta.env.VITE_GST_RATE ?? 0.18),
  adminPassword: import.meta.env.VITE_ADMIN_PASSWORD ?? 'admin123',
  googleScriptUrl: import.meta.env.VITE_GOOGLE_SCRIPT_URL ?? '',
  defaultUpiId: import.meta.env.VITE_DEFAULT_UPI_ID ?? 'festpos@upi',
} as const

export const CATEGORIES = ['All', 'Food', 'Beverages', 'Snacks', 'Desserts'] as const
export type Category = (typeof CATEGORIES)[number]

export const PAYMENT_MODES = ['UPI', 'Cash'] as const
export type PaymentMode = (typeof PAYMENT_MODES)[number]
