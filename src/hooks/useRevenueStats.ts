// src/hooks/useRevenueStats.ts

import { useMemo } from 'react'
import { useAppStore } from '@/store/useAppStore'
import type { RevenueStats } from '@/types'

export const useRevenueStats = (): RevenueStats => {
  const day1Orders = useAppStore((s) => s.day1Orders)
  const day2Orders = useAppStore((s) => s.day2Orders)

  return useMemo(() => {
    const all = [...day1Orders, ...day2Orders]
    const day1 = day1Orders.reduce((s, o) => s + o.total, 0)
    const day2 = day2Orders.reduce((s, o) => s + o.total, 0)
    const upi = all.filter((o) => o.payment === 'UPI').reduce((s, o) => s + o.total, 0)
    const cash = all.filter((o) => o.payment === 'Cash').reduce((s, o) => s + o.total, 0)
    return { day1, day2, total: day1 + day2, upi, cash }
  }, [day1Orders, day2Orders])
}
