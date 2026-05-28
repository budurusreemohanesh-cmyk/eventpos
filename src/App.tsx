// src/App.tsx
// Route switcher — driven by Zustand `route` state.
// React Router is available for future URL-based routing if needed.

import { useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { useTheme } from '@/hooks/useTheme'
import { LandingPage } from '@/components/landing/LandingPage'
import { LoginPage } from '@/components/landing/LoginPage'
import { AdminDashboard } from '@/components/admin/AdminDashboard'
import { POSTerminal } from '@/components/pos/POSTerminal'

export default function App() {
  const { route, adminAuthenticated } = useAppStore()
  const { theme } = useTheme()

  // Sync dark class on initial mount
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  // Guard: if navigated to admin without auth, show login
  if (route === 'admin' && !adminAuthenticated) {
    return <LoginPage />
  }

  switch (route) {
    case 'landing':  return <LandingPage />
    case 'login':    return <LoginPage />
    case 'admin':    return <AdminDashboard />
    case 'pos':      return <POSTerminal />
    default:         return <LandingPage />
  }
}
