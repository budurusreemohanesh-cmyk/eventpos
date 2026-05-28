// src/components/admin/OrdersTab.tsx

import { useAppStore } from '@/store/useAppStore'
import { useRevenueStats } from '@/hooks/useRevenueStats'
import { fmt } from '@/utils'
import type { Order } from '@/types'

interface OrderTableProps {
  orders: Order[]
  revenue: number
  dayLabel: string
}

const OrderTable = ({ orders, revenue, dayLabel }: OrderTableProps) => (
  <div className="mb-10">
    <div className="flex justify-between items-center mb-4">
      <h2 className="font-display text-lg font-semibold">{dayLabel}</h2>
      <span className="text-sm font-semibold text-accent">Total: {fmt(revenue)}</span>
    </div>
    <div className="card overflow-hidden p-0">
      <table className="data-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Items</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center py-10 text-primary-200 dark:text-slate-500">
                No orders recorded yet
              </td>
            </tr>
          ) : (
            orders.map((o) => (
              <tr key={o.id}>
                <td className="font-semibold text-accent">{o.id}</td>
                <td className="text-primary-700 dark:text-slate-400 max-w-xs truncate">{o.items}</td>
                <td className="font-semibold">{fmt(o.total)}</td>
                <td>
                  <span className={o.payment === 'UPI' ? 'badge-success' : 'badge-neutral'}>
                    {o.payment}
                  </span>
                </td>
                <td className="text-primary-200 dark:text-slate-500">{o.time}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
)

export const OrdersTab = () => {
  const { day1Orders, day2Orders } = useAppStore()
  const stats = useRevenueStats()

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold mb-1">Order History</h1>
        <p className="text-sm text-primary-200 dark:text-slate-500">All orders from both event days</p>
      </div>
      <OrderTable orders={day1Orders} revenue={stats.day1} dayLabel="Day 1 Orders" />
      <OrderTable orders={day2Orders} revenue={stats.day2} dayLabel="Day 2 Orders" />
    </div>
  )
}
