// src/components/landing/LoginPage.tsx

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'
import { useTheme } from '@/hooks/useTheme'
import { Logo, ThemeToggle } from '@/components/shared'

export const LoginPage = () => {
  const { authenticate, navigate } = useAppStore()
  const { isDark } = useTheme()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = () => {
    if (!password) { setError('Please enter your password'); return }
    setLoading(true)
    // Slight artificial delay for UX
    setTimeout(() => {
      const ok = authenticate(password)
      if (!ok) {
        setError('Incorrect password. Hint: admin123')
        setLoading(false)
      }
    }, 500)
  }

  return (
    <div className={`min-h-screen flex items-center justify-center
                     bg-surface dark:bg-primary-900 font-sans p-6 ${isDark ? 'dark' : ''}`}>

      {/* Top-right controls */}
      <div className="absolute top-5 right-6 flex items-center gap-2">
        <ThemeToggle />
        <button onClick={() => navigate('landing')} className="btn-secondary text-sm">
          ← Home
        </button>
      </div>

      <motion.div
        className="w-full max-w-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="card p-10">
          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            <Logo size="lg" />
            <div className="mt-5 text-center">
              <h2 className="font-display text-2xl font-semibold mb-1">Admin Login</h2>
              <p className="text-sm text-primary-200 dark:text-slate-500">
                Enter your password to access the dashboard
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="mb-4">
            <label className="block text-xs font-semibold uppercase tracking-wider
                              text-primary-700 dark:text-slate-400 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError('') }}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              placeholder="Enter admin password"
              className={`input ${error ? 'border-danger' : ''}`}
              autoFocus
            />
            {error && (
              <p className="text-danger text-xs mt-1.5">{error}</p>
            )}
          </div>

          <button
            onClick={handleLogin}
            disabled={loading}
            className="btn-primary w-full justify-center py-3"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Authenticating...
              </span>
            ) : 'Sign In'}
          </button>

          <div className="mt-6 pt-6 border-t border-border dark:border-primary-700 text-center">
            <button onClick={() => navigate('pos')} className="text-sm text-accent hover:underline">
              Go to POS Terminal →
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
