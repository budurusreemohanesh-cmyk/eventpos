// src/components/landing/LandingPage.tsx

import { motion } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'
import { useRevenueStats } from '@/hooks/useRevenueStats'
import { useTheme } from '@/hooks/useTheme'
import { Logo, ThemeToggle } from '@/components/shared'
import { fmt } from '@/utils'

const FEATURES = [
  { icon: '⚡', title: 'Instant Orders', desc: 'Grid-based item selection with real-time cart updates and GST toggle.' },
  { icon: '📊', title: 'Live Analytics', desc: 'Revenue charts, top sellers, day-wise breakdown powered by Google Sheets.' },
  { icon: '💳', title: 'UPI + Cash', desc: 'Accept UPI or cash payments with automatic tracking in the database.' },
  { icon: '🖨️', title: 'Print Receipts', desc: 'Professional 80mm thermal receipts with order ID and itemized breakdown.' },
  { icon: '📱', title: 'Mobile Ready', desc: 'Fully responsive POS interface optimized for tablets and mobile cashiers.' },
  { icon: '🌙', title: 'Dark Mode', desc: 'Eye-friendly dark theme for late-night fest operations.' },
]

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
}

export const LandingPage = () => {
  const { navigate } = useAppStore()
  const { isDark } = useTheme()
  const stats = useRevenueStats()
  const items = useAppStore((s) => s.items)
  const allOrders = useAppStore((s) => [...s.day1Orders, ...s.day2Orders])

  const avgOrderValue = allOrders.length
    ? Math.round(stats.total / allOrders.length)
    : 0

  return (
    <div className={`min-h-screen font-sans ${isDark ? 'dark' : ''}`}>
      <div className="min-h-screen bg-surface dark:bg-primary-900 text-primary-900 dark:text-surface">

        {/* ── Nav ── */}
        <nav className="sticky top-0 z-50 flex items-center justify-between px-12 py-5
                        border-b border-border dark:border-primary-800
                        bg-surface/95 dark:bg-primary-900/95 backdrop-blur-[8px]">
          <Logo />
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button onClick={() => navigate('login')} className="btn-secondary text-sm">
              Admin
            </button>
            <button onClick={() => navigate('pos')} className="btn-primary text-sm">
              Open POS →
            </button>
          </div>
        </nav>

        <div className="max-w-layout mx-auto px-8 md:px-12">

          {/* ── Hero ── */}
          <motion.div
            className="pt-20 pb-16 max-w-2xl"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 mb-7
              bg-accent-light dark:bg-primary-800 border border-yellow-200 dark:border-primary-700
              rounded-full px-4 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-dot" />
              <span className="text-xs text-accent font-medium">Production-Grade POS System</span>
            </motion.div>

            <motion.h1 variants={fadeUp}
              className="font-display text-5xl font-bold leading-tight mb-5 tracking-tight">
              Point of Sale<br />
              <span className="text-accent">Built for College Fests</span>
            </motion.h1>

            <motion.p variants={fadeUp}
              className="text-lg leading-relaxed text-primary-700 dark:text-slate-400 mb-10 max-w-lg">
              Manage orders, accept UPI & cash payments, track revenue across
              two event days — all synced to Google Sheets. Zero backend setup.
            </motion.p>

            <motion.div variants={fadeUp} className="flex gap-3 flex-wrap">
              <button onClick={() => navigate('pos')} className="btn-primary px-7 py-3.5 text-base">
                Launch POS Terminal
              </button>
              <button onClick={() => navigate('login')} className="btn-secondary px-7 py-3.5 text-base">
                Admin Dashboard
              </button>
            </motion.div>
          </motion.div>

          {/* ── Stats ── */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-20"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            {[
              { label: 'Total Orders', value: String(allOrders.length), delta: 'Both days' },
              { label: 'Revenue Day 1', value: fmt(stats.day1), delta: `${useAppStore.getState().day1Orders.length} orders` },
              { label: 'Avg Order Value', value: fmt(avgOrderValue), delta: 'Per order' },
              { label: 'Items Available', value: String(items.filter(i => i.available).length), delta: 'On menu' },
            ].map((s) => (
              <motion.div key={s.label} variants={fadeUp} className="card p-6">
                <div className="text-xs text-primary-200 dark:text-slate-500 mb-2 uppercase tracking-wider font-medium">{s.label}</div>
                <div className="font-display text-2xl font-bold mb-1">{s.value}</div>
                <div className="text-xs text-success font-medium">{s.delta}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* ── Features ── */}
          <div className="mb-24">
            <h2 className="font-display text-2xl font-semibold mb-8">Everything you need</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {FEATURES.map((f, i) => (
                <motion.div
                  key={f.title}
                  className="card p-6 flex gap-4 items-start"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="text-3xl leading-none mt-0.5">{f.icon}</span>
                  <div>
                    <div className="font-semibold text-[15px] mb-1.5">{f.title}</div>
                    <div className="text-sm leading-relaxed text-primary-700 dark:text-slate-400">{f.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── CTA strip ── */}
          <div className="mb-16 rounded-card bg-primary-900 dark:bg-primary-800 p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="font-display text-xl font-semibold text-surface mb-1">Ready to run your fest?</div>
              <div className="text-sm text-slate-400">Set up takes under 5 minutes. No backend required.</div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => navigate('pos')} className="btn-primary whitespace-nowrap">
                Open POS Terminal →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
