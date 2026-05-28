import { useState } from 'react'
import QRCode from 'react-qr-code'
import { Modal } from '@/components/shared'
import { fmt } from '@/utils'
import { useAppStore } from '@/store/useAppStore'
import type { CartItem, PaymentMode } from '@/types'

interface OrderModalProps {
  open: boolean
  onClose: () => void
  cartItems: CartItem[]
  subtotal: number
  gst: number
  total: number
  gstEnabled: boolean
  onPay: (method: PaymentMode) => void
}

export const OrderModal = ({
  open, onClose, cartItems, subtotal, gst, total, gstEnabled, onPay,
}: OrderModalProps) => {
  const { upiId } = useAppStore()
  const [showQr, setShowQr] = useState(false)

  // Reset state when modal closes
  const handleClose = () => {
    setShowQr(false)
    onClose()
  }

  // UPI Link format: upi://pay?pa=UPI_ID&pn=NAME&am=AMOUNT&cu=INR
  const upiLink = `upi://pay?pa=${upiId}&pn=FestPOS&am=${total}&cu=INR`

  return (
    <Modal open={open} onClose={handleClose}>
      <div className="p-7">
        <h2 className="font-display text-xl font-bold mb-1">Confirm Order</h2>
        <p className="text-sm text-primary-200 dark:text-slate-500 mb-6">Review items and choose payment method</p>

        {showQr ? (
          <div className="flex flex-col items-center animate-fade-in">
            <div className="bg-white p-4 rounded-xl border border-border dark:border-primary-700 mb-5">
              <QRCode
                value={upiLink}
                size={200}
                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                viewBox={`0 0 256 256`}
              />
            </div>
            <div className="text-center mb-6">
              <p className="text-sm text-primary-200 dark:text-slate-400 mb-1">Scan to pay</p>
              <p className="text-2xl font-bold text-accent">{fmt(total)}</p>
              <p className="text-xs text-primary-200 dark:text-slate-500 mt-2 font-mono bg-muted dark:bg-primary-800 px-2 py-1 rounded">
                ID: {upiId}
              </p>
            </div>
            
            <div className="flex w-full gap-3">
              <button 
                onClick={() => setShowQr(false)}
                className="btn-secondary flex-1"
              >
                Back
              </button>
              <button 
                onClick={() => onPay('UPI')}
                className="btn-success flex-1"
              >
                Confirm Payment
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="space-y-2.5 mb-5 max-h-[30vh] overflow-y-auto pr-2 custom-scrollbar">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-primary-900 dark:text-surface">
                    {item.emoji} {item.name} <span className="text-primary-200 dark:text-slate-500">× {item.qty}</span>
                  </span>
                  <span className="font-medium">{fmt(item.price * item.qty)}</span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t border-border dark:border-primary-700 pt-4 space-y-1.5 mb-7">
              <div className="flex justify-between text-sm text-primary-700 dark:text-slate-400">
                <span>Subtotal</span><span>{fmt(subtotal)}</span>
              </div>
              {gstEnabled && (
                <div className="flex justify-between text-sm text-primary-700 dark:text-slate-400">
                  <span>GST (18%)</span><span>{fmt(gst)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-xl pt-1.5 border-t border-border dark:border-primary-700 mt-2">
                <span>Total</span>
                <span className="text-accent">{fmt(total)}</span>
              </div>
            </div>

            {/* Payment methods */}
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-200 dark:text-slate-500 mb-3">
              Payment Method
            </p>
            <div className="grid grid-cols-2 gap-3">
              {/* UPI */}
              <button
                onClick={() => setShowQr(true)}
                className="flex flex-col items-center justify-center gap-1.5 py-5 rounded-xl
                           bg-success text-white border-none cursor-pointer
                           hover:bg-success-dark transition-all duration-200 hover:-translate-y-px"
              >
                <span className="text-2xl">📱</span>
                <span className="font-semibold text-sm">UPI</span>
                <span className="text-xs opacity-75">Show QR</span>
              </button>

              {/* Cash */}
              <button
                onClick={() => onPay('Cash')}
                className="flex flex-col items-center justify-center gap-1.5 py-5 rounded-xl
                           bg-transparent text-primary-900 dark:text-surface
                           border border-primary-700 dark:border-primary-600 cursor-pointer
                           hover:bg-muted dark:hover:bg-primary-800
                           transition-all duration-200 hover:-translate-y-px"
              >
                <span className="text-2xl">💵</span>
                <span className="font-semibold text-sm">Cash</span>
                <span className="text-xs opacity-50">Physical payment</span>
              </button>
            </div>
          </>
        )}
      </div>
    </Modal>
  )
}
