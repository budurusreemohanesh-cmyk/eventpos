// src/services/printService.ts

import type { Order } from '@/types'
import { APP_CONFIG } from '@/config'
import { fmt } from '@/utils'

/**
 * Open a minimal print window with a formatted 80mm thermal-style receipt.
 */
export const printReceipt = (order: Order): void => {
  const lines = order.cartItems
    ?.map(
      (i) =>
        `<tr>
           <td>${i.emoji} ${i.name}</td>
           <td style="text-align:center">${i.qty}</td>
           <td style="text-align:right">${fmt(i.price * i.qty)}</td>
         </tr>`,
    )
    .join('')

  const gstRow = order.gstEnabled
    ? `<tr style="color:#666">
         <td colspan="2">GST (18%)</td>
         <td style="text-align:right">${fmt(order.gst)}</td>
       </tr>`
    : ''

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <title>Receipt ${order.id}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Courier New', monospace; font-size: 13px; padding: 16px; width: 80mm; }
    h1 { font-size: 18px; text-align: center; margin-bottom: 4px; }
    .sub { text-align: center; font-size: 11px; color: #555; margin-bottom: 12px; }
    .divider { border: none; border-top: 1px dashed #999; margin: 10px 0; }
    table { width: 100%; border-collapse: collapse; }
    td { padding: 3px 2px; vertical-align: top; }
    .total-row td { font-weight: 700; font-size: 15px; border-top: 2px solid #000; padding-top: 6px; }
    .footer { text-align: center; margin-top: 16px; font-size: 11px; color: #555; }
    @media print { html, body { width: 80mm; } }
  </style>
</head>
<body>
  <h1>${APP_CONFIG.appName ?? 'FestPOS'}</h1>
  <div class="sub">${APP_CONFIG.eventName} · Thank you!</div>
  <hr class="divider"/>
  <table>
    <thead>
      <tr style="font-weight:bold; border-bottom:1px solid #ccc;">
        <td>Item</td><td style="text-align:center">Qty</td><td style="text-align:right">Amt</td>
      </tr>
    </thead>
    <tbody>${lines ?? ''}</tbody>
  </table>
  <hr class="divider"/>
  <table>
    <tbody>
      ${gstRow}
      <tr class="total-row">
        <td colspan="2">TOTAL</td>
        <td style="text-align:right">${fmt(order.total)}</td>
      </tr>
    </tbody>
  </table>
  <hr class="divider"/>
  <div>Order ID: <strong>${order.id}</strong></div>
  <div>Payment: ${order.payment}</div>
  <div>Date: ${order.date} ${order.time}</div>
  <div class="footer">Powered by FestPOS</div>
</body>
</html>`

  const win = window.open('', '_blank', 'width=400,height=600')
  if (!win) return
  win.document.write(html)
  win.document.close()
  win.focus()
  win.print()
  win.close()
}
