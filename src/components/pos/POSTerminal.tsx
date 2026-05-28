// src/components/pos/POSTerminal.tsx

import { useState } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { useTheme } from '@/hooks/useTheme'
import { cartCount } from '@/utils'
import { syncOrderToSheet } from '@/services/sheetsService'
import { detectEventDay } from '@/utils'
import { Logo, ThemeToggle } from '@/components/shared'
import { ItemCard } from './ItemCard'
import { CartPanel } from './CartPanel'
import { OrderModal } from './OrderModal'
import { SuccessModal } from './SuccessModal'
import { CATEGORIES } from '@/config'
import type { PaymentMode } from '@/types'

export const POSTerminal = () => {
  const {
    items, cart, gstEnabled, addToCart, removeFromCart,
    getCartItems, getCartTotals,
    showOrderModal, setShowOrderModal,
    showSuccessModal, setShowSuccessModal,
    lastOrder, placeOrder, navigate,
  } = useAppStore()
  const { isDark } = useTheme()

  const [category, setCategory] = useState<string>('All')
  const [search, setSearch] = useState('')

  const cartItems = getCartItems()
  const { subtotal, gst, total } = getCartTotals()
  const count = cartCount(cart)

  const filtered = items.filter(
    (item) =>
      (category === 'All' || item.category === category) &&
      item.name.toLowerCase().includes(search.toLowerCase()),
  )

  const handlePay = (method: PaymentMode) => {
    const order = placeOrder(method)
    const day = detectEventDay() ?? 1
    syncOrderToSheet(order, day)
  }

  return (
    <div className={`flex flex-col h-screen font-sans ${isDark ? 'dark' : ''}`}>
      <div className="flex flex-col h-screen bg-surface dark:bg-primary-900 text-primary-900 dark:text-surface">

        {/* Top bar */}
        <header className="flex items-center justify-between px-6 py-3.5
                           bg-primary-900 border-b border-primary-800 shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('landing')}
              className="text-slate-500 hover:text-slate-300 transition-colors text-lg mr-1"
            >
              ←
            </button>
            <Logo light size="sm" />
            <span className="text-slate-500 text-sm">· POS Terminal</span>
          </div>
          <div className="flex items-center gap-2">
            {count > 0 && (
              <div className="bg-accent text-white text-xs font-bold px-2.5 py-1 rounded-full">
                {count} items
              </div>
            )}
            <ThemeToggle />
            <button onClick={() => navigate('login')} className="text-slate-400 text-sm hover:text-slate-200 transition-colors px-3">
              Admin
            </button>
          </div>
        </header>

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">

          {/* Items panel */}
          <main className="flex-1 flex flex-col overflow-hidden">

            {/* Search + filters */}
            <div className="px-5 py-3 border-b border-border dark:border-primary-800 flex items-center gap-3 flex-wrap shrink-0">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="🔍 Search items..."
                className="input flex-1 min-w-[160px] max-w-xs"
              />
              <div className="flex gap-2 flex-wrap">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-150
                      ${category === cat
                        ? 'bg-accent text-white'
                        : 'bg-muted dark:bg-primary-800 text-primary-700 dark:text-slate-400 border border-border dark:border-primary-700 hover:bg-primary-100 dark:hover:bg-primary-700'
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid */}
            <div className="flex-1 overflow-y-auto p-5">
              {filtered.length === 0 ? (
                <div className="flex items-center justify-center h-full text-primary-200 dark:text-slate-500 text-sm">
                  No items found
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                  {filtered.map((item) => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      qty={cart[item.id] ?? 0}
                      onAdd={() => addToCart(item.id)}
                      onRemove={() => removeFromCart(item.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </main>

          {/* Cart */}
          <CartPanel
            cartItems={cartItems}
            subtotal={subtotal}
            gst={gst}
            total={total}
            onConfirm={() => cartItems.length > 0 && setShowOrderModal(true)}
          />
        </div>
      </div>

      {/* Modals */}
      <OrderModal
        open={showOrderModal}
        onClose={() => setShowOrderModal(false)}
        cartItems={cartItems}
        subtotal={subtotal}
        gst={gst}
        total={total}
        gstEnabled={gstEnabled}
        onPay={handlePay}
      />

      <SuccessModal
        open={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        order={lastOrder}
      />
    </div>
  )
}
