// src/components/pos/SuccessModal.tsx

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Modal } from '@/components/shared'
import { fmt } from '@/utils'
import { useConfetti } from '@/hooks/useConfetti'
import { printReceipt } from '@/services/printService'
import type { Order } from '@/types'

interface SuccessModalProps {
  open: boolean
  onClose: () => void
  order: Order | null
}

export const SuccessModal = ({ open, onClose, order }: SuccessModalProps) => {
  const { fire } = useConfetti()

  useEffect(() => {
    if (open) {
      fire()
    }
  }, [open, fire])

  if (!order) return null

  return (
    <Modal open={open} onClose={onClose}>
      <div className="p-7 text-center">
        <motion.div
          className="text-6xl mb-4"
          initial={{ scale: 0.4, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12 }}
        >
          ✅
        </motion.div>

        <h2 className="font-display text-xl font-bold mb-1">Order Placed!</h2>
        <p className="text-sm text-primary-200 dark:text-slate-500 mb-6">
          {order.id} · Paid via {order.payment}
        </p>

        {/* Receipt preview */}
        <div className="card text-left p-5 mb-6">
          <div className="flex justify-between items-center pb-3 mb-3 border-b border-border dark:border-primary-700">
            <span className="font-bold text-accent text-sm">{order.id}</span>
            <span className="text-xs text-primary-200 dark:text-slate-500">{order.time}</span>
          </div>
          <div className="space-y-2 mb-4">
            {order.cartItems?.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.emoji} {item.name} × {item.qty}</span>
                <span className="font-medium">{fmt(item.price * item.qty)}</span>
              </div>
            ))}
          </div>
          {order.gstEnabled && (
            <div className="flex justify-between text-xs text-primary-200 dark:text-slate-500 mb-1.5">
              <span>GST (18%)</span><span>{fmt(order.gst)}</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-lg pt-2.5 border-t border-border dark:border-primary-700">
            <span>Total</span><span className="text-accent">{fmt(order.total)}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => printReceipt(order)}
            className="btn-secondary flex-1 justify-center"
          >
            🖨️ Print Receipt
          </button>
          <button onClick={onClose} className="btn-primary flex-1 justify-center">
            New Order
          </button>
        </div>
      </div>
    </Modal>
  )
}
