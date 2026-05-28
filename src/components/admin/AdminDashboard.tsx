// src/components/admin/AdminDashboard.tsx

import { useState } from 'react'
import { useTheme } from '@/hooks/useTheme'
import { AdminSidebar } from './AdminSidebar'
import { OverviewTab } from './OverviewTab'
import { ItemsTab } from './ItemsTab'
import { OrdersTab } from './OrdersTab'
import { SettingsTab } from './SettingsTab'

type AdminTab = 'overview' | 'items' | 'orders' | 'settings'

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview')
  const { isDark } = useTheme()

  return (
    <div className={`flex h-screen overflow-hidden font-sans ${isDark ? 'dark' : ''}`}>
      <div className="flex h-screen w-full overflow-hidden bg-primary-50 dark:bg-primary-900">
        <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-8 py-10">
            {activeTab === 'overview'  && <OverviewTab />}
            {activeTab === 'items'     && <ItemsTab />}
            {activeTab === 'orders'    && <OrdersTab />}
            {activeTab === 'settings'  && <SettingsTab />}
          </div>
        </main>
      </div>
    </div>
  )
}
