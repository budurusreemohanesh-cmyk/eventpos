// src/components/admin/OverviewTab.tsx

import { useAppStore } from '@/store/useAppStore'
import { useRevenueStats } from '@/hooks/useRevenueStats'
import { StatCard } from '@/components/shared'
import { fmt } from '@/utils'

const HOURLY = [
  { hour: '10AM', orders: 8 },  { hour: '11AM', orders: 14 },
  { hour: '12PM', orders: 22 }, { hour: '1PM', orders: 31 },
  { hour: '2PM', orders: 18 },  { hour: '3PM', orders: 12 },
  { hour: '4PM', orders: 9 },   { hour: '5PM', orders: 6 },
]

const MAX_ORDERS = Math.max(...HOURLY.map((h) => h.orders))

export const OverviewTab = () => {
  const { items, day1Orders, day2Orders } = useAppStore()
  const stats = useRevenueStats()
  const topItems = [...items].sort((a, b) => b.sold - a.sold).slice(0, 5)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold mb-1">Dashboard</h1>
        <p className="text-sm text-primary-200 dark:text-slate-500">Analytics overview — all days combined</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard label="Total Revenue" value={fmt(stats.total)} icon="💰" delta={`${day1Orders.length + day2Orders.length} orders`} />
        <StatCard label="Day 1 Revenue" value={fmt(stats.day1)} icon="📅" delta={`${day1Orders.length} orders`} />
        <StatCard label="Day 2 Revenue" value={fmt(stats.day2)} icon="📅" delta={`${day2Orders.length} orders`} />
        <StatCard label="UPI Collected" value={fmt(stats.upi)} icon="💳" delta="Digital payments" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Hourly bar chart */}
        <div className="card p-6">
          <h3 className="font-display text-base font-semibold mb-6">Orders by Hour</h3>
          <div className="flex items-end gap-2 h-36">
            {HOURLY.map((d) => (
              <div key={d.hour} className="flex-1 flex flex-col items-center gap-1.5">
                <div className="w-full text-center text-[10px] font-medium text-primary-200 dark:text-slate-500">
                  {d.orders}
                </div>
                <div
                  className="w-full bg-accent/80 rounded-t-[3px] transition-all duration-500"
                  style={{ height: `${(d.orders / MAX_ORDERS) * 112}px` }}
                />
                <div className="text-[10px] text-primary-200 dark:text-slate-500">{d.hour}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment split + top sellers */}
        <div className="card p-6 space-y-6">
          <div>
            <h3 className="font-display text-base font-semibold mb-4">Payment Split</h3>
            <div className="space-y-4">
              {[
                { label: 'UPI', value: stats.upi, color: 'bg-success', pct: stats.total ? Math.round(stats.upi / stats.total * 100) : 0 },
                { label: 'Cash', value: stats.cash, color: 'bg-primary-700', pct: stats.total ? Math.round(stats.cash / stats.total * 100) : 0 },
              ].map((p) => (
                <div key={p.label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium">{p.label}</span>
                    <span className="text-primary-200 dark:text-slate-500">{fmt(p.value)} · {p.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted dark:bg-primary-700">
                    <div
                      className={`h-full ${p.color} rounded-full transition-all duration-700`}
                      style={{ width: `${p.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold mb-3">🏆 Top Sellers</h3>
            <div className="space-y-2.5">
              {topItems.map((item, i) => (
                <div key={item.id} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-primary-200 dark:text-slate-500 w-4 text-xs">#{i + 1}</span>
                    <span>{item.emoji}</span>
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <span className="text-primary-200 dark:text-slate-500 text-xs">{item.sold} sold</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
