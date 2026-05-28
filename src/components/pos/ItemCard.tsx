// src/components/pos/ItemCard.tsx

import { motion } from 'framer-motion'
import { fmt } from '@/utils'
import type { MenuItem } from '@/types'

interface ItemCardProps {
  item: MenuItem
  qty: number
  onAdd: () => void
  onRemove: () => void
}

export const ItemCard = ({ item, qty, onAdd, onRemove }: ItemCardProps) => {
  const inCart = qty > 0

  return (
    <motion.div
      layout
      className={`card p-4 cursor-pointer select-none transition-all duration-200 relative
                  ${!item.available ? 'opacity-40 cursor-not-allowed' : 'hover:-translate-y-0.5 hover:shadow-lg'}
                  ${inCart ? 'border-accent border-2 ring-1 ring-accent/20' : ''}`}
      onClick={() => item.available && onAdd()}
      whileTap={item.available ? { scale: 0.98 } : undefined}
    >
      {/* Qty badge */}
      {inCart && (
        <motion.div
          key={qty}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-accent
                     flex items-center justify-center text-white text-xs font-bold z-10"
        >
          {qty}
        </motion.div>
      )}

      <div className="text-3xl mb-3 leading-none">{item.emoji}</div>
      <div className="font-medium text-sm leading-snug mb-2 pr-6">{item.name}</div>
      <div className="font-display text-base font-bold text-accent">{fmt(item.price)}</div>

      {!item.available && (
        <div className="text-[11px] font-semibold text-danger mt-1">Unavailable</div>
      )}

      {/* Inline qty controls when in cart */}
      {inCart && item.available && (
        <div
          className="flex items-center gap-2 mt-3"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={(e) => { e.stopPropagation(); onRemove() }}
            className="w-7 h-7 rounded-md border border-border dark:border-primary-700
                       bg-muted dark:bg-primary-700 text-sm font-bold
                       flex items-center justify-center hover:bg-primary-100 dark:hover:bg-primary-600
                       transition-colors duration-150"
          >
            −
          </button>
          <span className="text-sm font-bold w-4 text-center">{qty}</span>
          <button
            onClick={(e) => { e.stopPropagation(); onAdd() }}
            className="w-7 h-7 rounded-md bg-accent text-white text-sm font-bold
                       flex items-center justify-center hover:bg-accent-dark
                       transition-colors duration-150"
          >
            +
          </button>
        </div>
      )}
    </motion.div>
  )
}
