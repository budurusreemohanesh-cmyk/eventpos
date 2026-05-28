// src/components/admin/AdminSidebar.tsx

import { useAppStore } from '@/store/useAppStore'
import { Logo, ThemeToggle } from '@/components/shared'

type AdminTab = 'overview' | 'items' | 'orders' | 'settings'

interface AdminSidebarProps {
  activeTab: AdminTab
  onTabChange: (tab: AdminTab) => void
}

const NAV_ITEMS: Array<{ id: AdminTab; icon: string; label: string }> = [
  { id: 'overview',  icon: '📊', label: 'Overview' },
  { id: 'items',     icon: '📦', label: 'Menu Items' },
  { id: 'orders',    icon: '📋', label: 'Orders' },
  { id: 'settings',  icon: '⚙️',  label: 'Settings' },
]

export const AdminSidebar = ({ activeTab, onTabChange }: AdminSidebarProps) => {
  const { logout, navigate } = useAppStore()

  return (
    <aside className="w-60 shrink-0 bg-primary-900 flex flex-col h-screen sticky top-0
                      border-r border-primary-800">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-primary-800">
        <Logo light />
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={activeTab === item.id ? 'nav-item-active' : 'nav-item-inactive'}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className="px-3 py-4 border-t border-primary-800 space-y-2">
        <div className="flex justify-center mb-1">
          <ThemeToggle />
        </div>
        <button
          onClick={() => navigate('pos')}
          className="nav-item-inactive w-full justify-center text-xs"
        >
          ⚡ POS Terminal
        </button>
        <button
          onClick={logout}
          className="btn-danger w-full justify-center text-xs"
        >
          Sign Out
        </button>
      </div>
    </aside>
  )
}
