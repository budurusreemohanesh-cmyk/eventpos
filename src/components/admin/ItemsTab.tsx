// src/components/admin/ItemsTab.tsx

import { useState } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { Toggle } from '@/components/shared'
import { fmt } from '@/utils'
import { CATEGORIES } from '@/config'
import type { MenuItem } from '@/types'

interface EditState {
  id: string
  name: string
  price: string
}

interface AddState {
  name: string
  price: string
  category: string
  emoji: string
}

export const ItemsTab = () => {
  const { items, updateItem, addItem, deleteItem } = useAppStore()
  const [editing, setEditing] = useState<EditState | null>(null)
  const [showAdd, setShowAdd] = useState(false)
  const [newItem, setNewItem] = useState<AddState>({ name: '', price: '', category: 'Food', emoji: '🍽️' })

  const handleSaveEdit = () => {
    if (!editing) return
    updateItem(editing.id, { name: editing.name, price: Number(editing.price) })
    setEditing(null)
  }

  const handleAdd = () => {
    if (!newItem.name || !newItem.price) return
    addItem({ name: newItem.name, price: Number(newItem.price), category: newItem.category, emoji: newItem.emoji, available: true })
    setNewItem({ name: '', price: '', category: 'Food', emoji: '🍽️' })
    setShowAdd(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold mb-1">Menu Items</h1>
          <p className="text-sm text-primary-200 dark:text-slate-500">Toggle availability, edit prices inline, add new items</p>
        </div>
        <button onClick={() => setShowAdd(!showAdd)} className="btn-primary">
          + Add Item
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="card p-6 space-y-4">
          <h3 className="font-display text-base font-semibold">Add New Item</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1 text-primary-700 dark:text-slate-400">Emoji</label>
              <input value={newItem.emoji} onChange={(e) => setNewItem((n) => ({ ...n, emoji: e.target.value }))}
                className="input" placeholder="🍽️" />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1 text-primary-700 dark:text-slate-400">Name</label>
              <input value={newItem.name} onChange={(e) => setNewItem((n) => ({ ...n, name: e.target.value }))}
                className="input" placeholder="Item name" />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1 text-primary-700 dark:text-slate-400">Price (₹)</label>
              <input type="number" value={newItem.price} onChange={(e) => setNewItem((n) => ({ ...n, price: e.target.value }))}
                className="input" placeholder="50" />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1 text-primary-700 dark:text-slate-400">Category</label>
              <select value={newItem.category} onChange={(e) => setNewItem((n) => ({ ...n, category: e.target.value }))}
                className="input">
                {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleAdd} className="btn-primary">Add Item</button>
            <button onClick={() => setShowAdd(false)} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}

      {/* Items list */}
      <div className="space-y-3">
        {items.map((item: MenuItem) => (
          <div
            key={item.id}
            className={`card flex items-center gap-4 px-5 py-4 transition-opacity duration-200 ${!item.available ? 'opacity-50' : ''}`}
          >
            <span className="text-2xl w-8 text-center">{item.emoji}</span>

            {editing?.id === item.id ? (
              <div className="flex-1 flex items-center gap-2 flex-wrap">
                <input
                  value={editing.name}
                  onChange={(e) => setEditing((ed) => ed && ({ ...ed, name: e.target.value }))}
                  className="input w-40"
                />
                <input
                  type="number"
                  value={editing.price}
                  onChange={(e) => setEditing((ed) => ed && ({ ...ed, price: e.target.value }))}
                  className="input w-24"
                />
                <button onClick={handleSaveEdit} className="btn-primary py-2 px-4 text-xs">Save</button>
                <button onClick={() => setEditing(null)} className="btn-secondary py-2 px-4 text-xs">Cancel</button>
              </div>
            ) : (
              <div className="flex-1">
                <div className="font-medium text-[15px]">{item.name}</div>
                <div className="text-xs text-primary-200 dark:text-slate-500">{item.category} · {item.sold} sold</div>
              </div>
            )}

            {editing?.id !== item.id && (
              <div className="font-display font-semibold text-base">{fmt(item.price)}</div>
            )}

            {/* Controls */}
            <div className="flex items-center gap-3 ml-auto shrink-0">
              <Toggle
                checked={item.available}
                onChange={() => updateItem(item.id, { available: !item.available })}
                colorClass="bg-success"
                ariaLabel={`Toggle ${item.name} availability`}
              />
              <button
                onClick={() => setEditing({ id: item.id, name: item.name, price: String(item.price) })}
                className="btn-secondary py-1.5 px-3 text-xs"
              >
                Edit
              </button>
              <button onClick={() => deleteItem(item.id)} className="btn-danger py-1.5 px-3 text-xs">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
