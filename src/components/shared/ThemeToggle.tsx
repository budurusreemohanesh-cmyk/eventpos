// src/components/shared/ThemeToggle.tsx

import { useTheme } from '@/hooks/useTheme'

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="p-2 rounded-btn text-xl transition-all duration-200 hover:bg-primary-100 dark:hover:bg-primary-800"
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  )
}
