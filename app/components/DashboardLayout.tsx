'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home,
  BarChart3,
  Settings,
  Activity,
  Zap,
  Target,
  TrendingUp,
  Menu,
  X,
  Database,
  RefreshCw,
  Search,
  Sun,
  Moon,
} from 'lucide-react'
import { useF1Standings, getTopDrivers, getTopConstructors } from '../../hooks/useF1Standings'
import { useTheme } from './ThemeProvider'

interface DashboardLayoutProps {
  children: React.ReactNode
}

const navigationItems = [
  {
    category: 'Main',
    items: [
      { name: 'Dashboard', href: '/', icon: Home, description: 'Overview and quick links' },
      { name: 'F1 Analytics', href: '/f1', icon: BarChart3, description: 'Race analysis' },
    ],
  },
  {
    category: 'Analyse',
    items: [
      { name: 'Performance', href: '/performance', icon: TrendingUp, description: 'Driver and team performance' },
      { name: 'Telemetry', href: '/telemetry', icon: Activity, description: 'Live telemetry' },
      { name: 'Strategy', href: '/strategy', icon: Target, description: 'Race strategy' },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'AI Coach', href: '/ai-coach', icon: Zap, description: 'Ask the AI race engineer' },
      { name: 'Data Sources', href: '/data', icon: Database, description: 'Manage data' },
      { name: 'Settings', href: '/settings', icon: Settings, description: 'Preferences' },
    ],
  },
]

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()

  const {
    driverStandings,
    constructorStandings,
    loading,
    lastUpdated,
    actualSeason,
    dataNote,
    isLiveData,
    refetch,
  } = useF1Standings('2026')

  const topDrivers = getTopDrivers(driverStandings, 5)
  const topConstructors = getTopConstructors(constructorStandings, 5)
  const hasData = driverStandings.length > 0

  useEffect(() => {
    // Close sidebar on route change on mobile
    if (window.innerWidth < 1024) {
      setSidebarOpen(false)
    }
  }, [pathname])

  const isActiveRoute = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  const isDark = theme !== 'light'

  return (
    <div className="min-h-screen bg-canvas text-ink flex">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden bg-black/50 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-panel border-r border-line
          transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Brand */}
          <div className="flex items-center justify-between px-5 pt-6 pb-5">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-signal flex items-center justify-center font-display font-bold text-white text-lg leading-none">
                K
              </div>
              <div className="leading-tight">
                <p className="font-display text-lg font-semibold tracking-tight">
                  Kobayashi<span className="text-signal">AI</span>
                </p>
                <p className="text-xs text-ink-faint">Racing analytics · by Shi66ie</p>
              </div>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              aria-label="Close menu"
              className="compact lg:hidden p-2 rounded-lg hover:bg-panel2"
            >
              <X className="w-5 h-5 text-ink-muted" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 pb-4 space-y-6 overflow-y-auto" aria-label="Main">
            {navigationItems.map((group) => (
              <div key={group.category}>
                <p className="px-3 mb-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint">
                  {group.category}
                </p>
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon
                    const active = isActiveRoute(item.href)
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        title={item.description}
                        aria-current={active ? 'page' : undefined}
                        className={`
                          relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors
                          ${active
                            ? 'bg-panel2 text-ink font-medium'
                            : 'text-ink-muted hover:bg-panel2/60 hover:text-ink'}
                        `}
                      >
                        {active && (
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r bg-signal" />
                        )}
                        <Icon className={`w-[18px] h-[18px] ${active ? 'text-signal' : ''}`} />
                        {item.name}
                      </Link>
                    )
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* Footer: honest data status instead of an upsell */}
          <div className="px-5 py-4 border-t border-line text-xs text-ink-muted">
            <div className="flex items-center gap-2">
              <span
                className={`inline-block w-2 h-2 rounded-full ${
                  isLiveData ? 'bg-moss' : 'bg-amber'
                }`}
              />
              {loading && !hasData
                ? 'Connecting to the timing feed…'
                : isLiveData
                  ? 'Live standings connected'
                  : 'Showing saved standings'}
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 bg-canvas/85 backdrop-blur border-b border-line">
          <div className="flex items-center gap-3 px-4 sm:px-6 lg:px-8 h-16">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="compact lg:hidden p-2 rounded-lg hover:bg-panel2"
            >
              <Menu className="w-5 h-5 text-ink-muted" />
            </button>

            <div className="flex-1 max-w-md">
              <label className="relative block">
                <span className="sr-only">Search</span>
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-faint pointer-events-none" />
                <input
                  type="search"
                  placeholder="Search a driver, a race, a lap…"
                  className="compact w-full h-10 pl-9 pr-3 text-sm bg-panel border border-line rounded-full placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-signal/50 focus:border-signal/60"
                />
              </label>
            </div>

            <div className="ml-auto flex items-center">
              <button
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="compact p-2.5 rounded-full text-ink-muted hover:text-ink hover:bg-panel2 transition-colors"
              >
                {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
              </button>
            </div>
          </div>
        </header>

        <div className="flex">
          <main className="flex-1 min-w-0">
            <div className="p-4 sm:p-6 lg:p-8 max-w-5xl">{children}</div>
          </main>

          {/* Standings rail, styled like a timing tower */}
          <aside className="hidden xl:block w-80 shrink-0 border-l border-line">
            <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto p-6">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-lg font-semibold">Standings</h2>
                <button
                  onClick={() => refetch()}
                  disabled={loading}
                  title="Refresh standings"
                  aria-label="Refresh standings"
                  className="compact -mr-1 p-1.5 rounded-md text-ink-faint hover:text-ink hover:bg-panel2 transition-colors"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
              <p className="text-xs text-ink-faint mt-0.5">{actualSeason} season</p>

              {dataNote && (
                <p className="mt-3 text-xs leading-relaxed text-amber">{dataNote}</p>
              )}

              {!hasData && loading && (
                <div className="mt-6 space-y-2" aria-hidden>
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-9 rounded-md bg-panel2 animate-pulse" />
                  ))}
                </div>
              )}

              {!hasData && !loading && (
                <div className="mt-6 rounded-xl border border-line bg-panel p-4 text-sm text-ink-muted">
                  The timing feed isn’t answering right now.{' '}
                  <button onClick={() => refetch()} className="compact underline underline-offset-2 text-ink hover:text-signal">
                    Try again
                  </button>
                </div>
              )}

              {hasData && (
                <>
                  <h3 className="mt-6 mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint">
                    Drivers
                  </h3>
                  <ol className="divide-y divide-line/70">
                    {topDrivers.map((s) => (
                      <li key={`${s.position}-${s.driverCode}`} className="flex items-center gap-3 py-2.5">
                        <span className="w-5 text-right font-mono text-xs text-ink-faint tabular">{s.position}</span>
                        <span
                          className="w-[3px] h-7 rounded-full shrink-0"
                          style={{ backgroundColor: s.teamColor || 'rgb(var(--ink-faint))' }}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium truncate">{s.driver}</p>
                          <p className="text-xs text-ink-faint truncate">{s.team}</p>
                        </div>
                        <span className="font-mono text-sm tabular">{s.points}</span>
                      </li>
                    ))}
                  </ol>

                  <h3 className="mt-7 mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint">
                    Constructors
                  </h3>
                  <ol className="divide-y divide-line/70">
                    {topConstructors.map((s) => (
                      <li key={`${s.position}-${s.team}`} className="flex items-center gap-3 py-2.5">
                        <span className="w-5 text-right font-mono text-xs text-ink-faint tabular">{s.position}</span>
                        <span
                          className="w-[3px] h-5 rounded-full shrink-0"
                          style={{ backgroundColor: s.teamColor || 'rgb(var(--ink-faint))' }}
                        />
                        <p className="min-w-0 flex-1 text-sm font-medium truncate">{s.team}</p>
                        <span className="font-mono text-sm tabular">{s.points}</span>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-6 flex items-center justify-between text-xs text-ink-faint">
                    <span>
                      {lastUpdated
                        ? `Updated ${new Date(lastUpdated).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`
                        : ''}
                    </span>
                    <Link href="/standings" className="text-ink-muted hover:text-signal transition-colors">
                      Full standings →
                    </Link>
                  </div>
                </>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
