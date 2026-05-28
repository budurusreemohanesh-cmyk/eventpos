// src/components/pos/CartPanel.tsx

import { useAppStore } from '@/store/useAppStore'
import { Toggle } from '@/components/shared'
import { fmt, cartCount } from '@/utils'
import type { CartItem } from '@/types'

interface CartPanelProps {
  cartItems: CartItem[]
  subtotal: number
  gst: number
  total: number
  onConfirm: () => void
}

export const CartPanel = ({ cartItems, subtotal, gst, total, onConfirm }: CartPanelProps) => {
  const { cart, gstEnabled, addToCart, removeFromCart, clearCart, toggleGst } = useAppStore()
  const count = cartCount(cart)

  return (
    <aside className="w-80 shrink-0 flex flex-col bg-white dark:bg-primary-900
                      border-l border-border dark:border-primary-800 h-full">

      {/* Header */}
      <div className="px-5 py-4 border-b border-border dark:border-primary-800 flex items-center justify-between">
        <h2 className="font-display font-semibold text-base">
          Cart{count > 0 && <span className="text-accent ml-1.5">({count})</span>}
        </h2>
        {count > 0 && (
          <button onClick={clearCart} className="text-xs text-danger hover:underline">Clear</button>
        )}
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto px-5 py-3 space-y-0">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-16">
            <div className="text-5xl mb-4">🛒</div>
            <div className="text-sm text-primary-200 dark:text-slate-500 leading-relaxed">
              Tap any item on the menu<br />to add it to the cart
            </div>
          </div>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 py-3 border-b border-muted dark:border-primary-800 last:border-0"
            >
              <span className="text-xl w-7 text-center">{item.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{item.name}</div>
                <div className="text-xs text-primary-200 dark:text-slate-500">
                  {fmt(item.price)} × {item.qty}
                </div>
              </div>
              {/* Qty controls */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="w-6 h-6 rounded-md border border-border dark:border-primary-700
                             bg-muted dark:bg-primary-800 text-sm font-bold leading-none
                             flex items-center justify-center transition-colors"
                >
                  −
                </button>
                <span className="text-xs font-bold w-4 text-center">{item.qty}</span>
                <button
                  onClick={() => addToCart(item.id)}
                  className="w-6 h-6 rounded-md bg-accent text-white text-sm font-bold
                             flex items-center justify-center hover:bg-accent-dark transition-colors"
                >
                  +
                </button>
              </div>
              <div className="text-sm font-semibold min-w-[48px] text-right">
                {fmt(item.price * item.qty)}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-border dark:border-primary-800 space-y-4">

        {/* GST toggle */}
        <div className="flex justify-between items-center">
          <div>
            <div className="text-sm font-medium">Include GST</div>
            <div className="text-xs text-primary-200 dark:text-slate-500">18% on subtotal</div>
          </div>
          <Toggle checked={gstEnabled} onChange={toggleGst} ariaLabel="Toggle GST" />
        </div>

        {/* Totals */}
        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between text-primary-700 dark:text-slate-400">
            <span>Subtotal</span><span>{fmt(subtotal)}</span>
          </div>
          {gstEnabled && (
            <div className="flex justify-between text-primary-700 dark:text-slate-400">
              <span>GST (18%)</span><span>{fmt(gst)}</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-lg pt-2 border-t border-border dark:border-primary-800">
            <span>Total</span>
            <span className="text-accent">{fmt(total)}</span>
          </div>
        </div>

        <button
          onClick={onConfirm}
          disabled={cartItems.length === 0}
          className="btn-primary w-full justify-center py-3.5 text-base disabled:opacity-40"
        >
          Confirm Order
        </button>
      </div>
    </aside>
  )
}
