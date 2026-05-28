// src/services/sheetsService.ts
// Thin service layer for Google Apps Script integration.
// Swap the implementation here without touching any UI component.

import { APP_CONFIG } from '@/config'
import type { Order } from '@/types'

interface SheetPayload {
  orderId: string
  items: string
  quantities: string
  total: number
  payment: string
  date: string
  time: string
  day: 1 | 2
}

const buildPayload = (order: Order, day: 1 | 2): SheetPayload => ({
  orderId: order.id,
  items: order.cartItems?.map((i) => i.name).join(', ') ?? order.items,
  quantities: order.cartItems?.map((i) => i.qty).join(', ') ?? '',
  total: order.total,
  payment: order.payment,
  date: order.date,
  time: order.time,
  day,
})

/**
 * Push a completed order to the Google Apps Script endpoint.
 * Silently fails if no URL is configured (offline / dev mode).
 */
export const syncOrderToSheet = async (
  order: Order,
  day: 1 | 2,
): Promise<void> => {
  if (!APP_CONFIG.googleScriptUrl) {
    console.info('[SheetsService] No script URL configured — skipping sync.')
    return
  }

  try {
    const payload = buildPayload(order, day)
    const response = await fetch(APP_CONFIG.googleScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      console.error('[SheetsService] Sync failed:', response.statusText)
    } else {
      console.info('[SheetsService] Order synced:', order.id)
    }
  } catch (err) {
    console.error('[SheetsService] Network error — order queued offline:', err)
    // TODO: persist to localStorage offline queue & retry on reconnect
    queueOfflineOrder(order, day)
  }
}

// ── Offline queue ────────────────────────────────────────────────────────────

const OFFLINE_QUEUE_KEY = 'festpos_offline_queue'

const queueOfflineOrder = (order: Order, day: 1 | 2) => {
  const existing = getOfflineQueue()
  existing.push({ order, day })
  localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(existing))
}

export const getOfflineQueue = (): Array<{ order: Order; day: 1 | 2 }> => {
  try {
    return JSON.parse(localStorage.getItem(OFFLINE_QUEUE_KEY) ?? '[]')
  } catch {
    return []
  }
}

export const flushOfflineQueue = async (): Promise<void> => {
  const queue = getOfflineQueue()
  if (!queue.length || !APP_CONFIG.googleScriptUrl) return

  const remaining: typeof queue = []

  for (const entry of queue) {
    try {
      await syncOrderToSheet(entry.order, entry.day)
    } catch {
      remaining.push(entry)
    }
  }

  localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(remaining))
}
