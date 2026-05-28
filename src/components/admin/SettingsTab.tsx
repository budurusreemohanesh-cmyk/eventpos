// src/components/admin/SettingsTab.tsx

import { useState } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { APP_CONFIG } from '@/config'

export const SettingsTab = () => {
  const { upiId, setUpiId } = useAppStore()
  const [upiInput, setUpiInput] = useState(upiId)
  const [scriptUrl, setScriptUrl] = useState(APP_CONFIG.googleScriptUrl)
  const [saved, setSaved] = useState(false)

  const saveUpi = () => {
    setUpiId(upiInput)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <h1 className="font-display text-3xl font-bold mb-1">Settings</h1>
        <p className="text-sm text-primary-200 dark:text-slate-500">Configure UPI, Google Sheets, and event details</p>
      </div>

      {/* UPI */}
      <div className="card p-6">
        <h3 className="font-display text-base font-semibold mb-4">💳 UPI Configuration</h3>
        <label className="block text-xs font-medium mb-2 text-primary-700 dark:text-slate-400">UPI ID</label>
        <div className="flex gap-2">
          <input value={upiInput} onChange={(e) => setUpiInput(e.target.value)} className="input flex-1" placeholder="yourname@upi" />
          <button onClick={saveUpi} className="btn-primary whitespace-nowrap">
            {saved ? '✓ Saved' : 'Save'}
          </button>
        </div>
        <p className="text-xs text-primary-200 dark:text-slate-500 mt-2">Current: {upiId}</p>
      </div>

      {/* Google Sheets */}
      <div className="card p-6">
        <h3 className="font-display text-base font-semibold mb-2">📊 Google Sheets Integration</h3>
        <p className="text-sm text-primary-700 dark:text-slate-400 mb-4 leading-relaxed">
          Deploy a Google Apps Script and paste the URL here. Orders will sync automatically to{' '}
          <code className="text-accent text-xs">Day1_Orders</code> and{' '}
          <code className="text-accent text-xs">Day2_Orders</code> sheets.
        </p>
        <label className="block text-xs font-medium mb-2 text-primary-700 dark:text-slate-400">Apps Script URL</label>
        <input
          value={scriptUrl}
          onChange={(e) => setScriptUrl(e.target.value)}
          className="input mb-3"
          placeholder="https://script.google.com/macros/s/.../exec"
        />
        <div className="rounded-lg bg-accent-light dark:bg-primary-800 border border-yellow-200 dark:border-primary-700 p-4 text-sm space-y-1">
          <div><strong>Sheets created:</strong> Day1_Orders, Day2_Orders</div>
          <div><strong>Fields stored:</strong> OrderID, Items, Quantities, Total, Payment, Date, Time</div>
          <div><strong>Offline:</strong> Orders are queued locally if sync fails</div>
        </div>
      </div>

      {/* Event config */}
      <div className="card p-6">
        <h3 className="font-display text-base font-semibold mb-4">📅 Event Configuration</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium mb-2 text-primary-700 dark:text-slate-400">Event Name</label>
            <input className="input" defaultValue={APP_CONFIG.eventName} placeholder="My College Fest 2025" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-2 text-primary-700 dark:text-slate-400">Day 1 Date</label>
              <input type="date" className="input" defaultValue={APP_CONFIG.eventDays[0]} />
            </div>
            <div>
              <label className="block text-xs font-medium mb-2 text-primary-700 dark:text-slate-400">Day 2 Date</label>
              <input type="date" className="input" defaultValue={APP_CONFIG.eventDays[1]} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium mb-2 text-primary-700 dark:text-slate-400">GST Rate</label>
            <input className="input w-32" defaultValue={`${APP_CONFIG.gstRate * 100}%`} />
          </div>
        </div>
        <div className="mt-4">
          <button className="btn-primary">Save Configuration</button>
        </div>
        <p className="text-xs text-primary-200 dark:text-slate-500 mt-3">
          ℹ️ For permanent changes, update your <code className="text-accent">.env</code> file and redeploy.
        </p>
      </div>

      {/* Google Apps Script code snippet */}
      <div className="card p-6">
        <h3 className="font-display text-base font-semibold mb-3">🛠 Apps Script Template</h3>
        <p className="text-sm text-primary-700 dark:text-slate-400 mb-3">Copy this into your Google Apps Script editor:</p>
        <pre className="bg-primary-900 text-green-400 text-xs rounded-lg p-4 overflow-x-auto leading-relaxed whitespace-pre-wrap">
{`function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheetName = data.day === 2
    ? 'Day2_Orders' : 'Day1_Orders';

  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow([
      'OrderID','Items','Quantities',
      'Total','Payment','Date','Time'
    ]);
  }

  sheet.appendRow([
    data.orderId, data.items, data.quantities,
    data.total, data.payment, data.date, data.time
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}`}
        </pre>
      </div>
    </div>
  )
}
