// src/hooks/useTheme.ts

import { useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'

/**
 * Syncs the Zustand theme state with the DOM `dark` class
 * and handles initial hydration from localStorage.
 */
export const useTheme = () => {
  const { theme, toggleTheme } = useAppStore()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return { theme, toggleTheme, isDark: theme === 'dark' }
}
