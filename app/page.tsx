'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { Activity, BarChart3, TrendingUp, Zap, ArrowUpRight, Flag } from 'lucide-react'

// Update this list as the calendar changes. Past races are hidden automatically.
const RACE_CALENDAR = [
  { name: 'Chinese Grand Prix', location: 'Shanghai', date: '2026-03-15' },
  { name: 'Japanese Grand Prix', location: 'Suzuka', date: '2026-03-29' },
  { name: 'Bahrain Grand Prix', location: 'Sakhir', date: '2026-04-12' },
]

const MS_PER_DAY = 86_400_000

function daysUntil(isoDate: string, now: Date) {
  const target = new Date(`${isoDate}T00:00:00`)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.round((target.getTime() - today.getTime()) / MS_PER_DAY)
}

function countdownLabel(days: number) {
  if (days === 0) return 'Today'
  if (days === 1) return 'Tomorrow'
  return `${days} days`
}

export default function HomePage() {
  // Computed after mount so server and client markup never disagree about the time
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => setNow(new Date()), [])

  const greeting = useMemo(() => {
    if (!now) return 'Welcome back'
    const h = now.getHours()
    if (h < 5) return 'Burning the midnight oil'
    if (h < 12) return 'Good morning'
    if (h < 18) return 'Good afternoon'
    return 'Good evening'
  }, [now])

  const dateLabel = now
    ? now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
    : ''

  const upcoming = useMemo(() => {
    if (!now) return []
    return RACE_CALENDAR.map((r) => ({ ...r, days: daysUntil(r.date, now) }))
      .filter((r) => r.days >= 0)
      .slice(0, 3)
  }, [now])

  return (
    <div className="space-y-14">
      {/* Header */}
      <header className="rise-in">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-faint h-4">{dateLabel}</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight">
          {greeting}.
        </h1>
        <p className="mt-3 max-w-xl text-base text-ink-muted leading-relaxed">
          Dig into a race, watch the cars live, or just ask the race engineer what you should have done differently.
        </p>
      </header>

      {/* Where to start */}
      <section className="rise-in" style={{ animationDelay: '80ms' }}>
        <h2 className="sr-only">Where to start</h2>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* The signature feature gets room to breathe */}
          <Link
            href="/ai-coach"
            className="group lg:col-span-3 rounded-2xl border border-line bg-panel p-7 flex flex-col justify-between min-h-[260px] hover:border-signal/50 transition-colors"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-medium text-signal">
                <Zap className="w-4 h-4" /> AI Coach
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">
                Ask the race engineer
              </h3>
              <p className="mt-2 max-w-md text-ink-muted leading-relaxed">
                Describe a situation in your own words and get a strategy call back, with the reasoning behind it.
              </p>
            </div>
            <div className="mt-8 flex items-end justify-between gap-6">
              <p className="text-sm italic text-ink-faint leading-relaxed">
                “Would a one-stop have held up at Suzuka if the safety car came out on lap 18?”
              </p>
              <ArrowUpRight className="w-6 h-6 shrink-0 text-ink-faint transition-all group-hover:text-signal group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </Link>

          {/* Everything else, quieter */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {[
              { href: '/f1', icon: BarChart3, title: 'Race analysis', text: 'Pick a race and see how it was won.' },
              { href: '/telemetry', icon: Activity, title: 'Live telemetry', text: 'Speed, throttle and braking as it happens.' },
              { href: '/performance', icon: TrendingUp, title: 'Performance', text: 'Compare drivers and teams over a season.' },
            ].map(({ href, icon: Icon, title, text }) => (
              <Link
                key={href}
                href={href}
                className="group flex-1 flex items-center gap-4 rounded-2xl border border-line bg-panel px-5 py-4 hover:border-ink-faint/60 transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-panel2 flex items-center justify-center text-ink-muted group-hover:text-signal transition-colors">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{title}</span>
                  <span className="block text-sm text-ink-muted truncate">{text}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-ink-faint transition-colors group-hover:text-signal" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Next on the calendar */}
      <section className="rise-in" style={{ animationDelay: '160ms' }}>
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-xl font-semibold tracking-tight">Next on the calendar</h2>
          {upcoming.length > 0 && (
            <Link href="/f1" className="text-sm text-ink-muted hover:text-signal transition-colors">
              Full calendar →
            </Link>
          )}
        </div>

        {now && upcoming.length === 0 ? (
          <div className="mt-5 flex items-start gap-4 rounded-2xl border border-dashed border-line px-6 py-7">
            <Flag className="w-5 h-5 mt-0.5 text-ink-faint shrink-0" />
            <div>
              <p className="font-medium">That’s a wrap on the season.</p>
              <p className="mt-1 text-sm text-ink-muted">
                Nothing left on the calendar. In the meantime, the archive is a good place to replay a race you remember.
              </p>
            </div>
          </div>
        ) : (
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {upcoming.map((race) => (
              <li key={race.name} className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="font-medium truncate">{race.name}</p>
                  <p className="text-sm text-ink-muted">
                    {race.location} ·{' '}
                    {new Date(`${race.date}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
                <p className={`font-mono text-sm tabular shrink-0 ${race.days <= 2 ? 'text-signal' : 'text-ink-muted'}`}>
                  {countdownLabel(race.days)}
                </p>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  )
}
