import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import type { Theme } from '../theme'
import {
  CalendarIcon,
  HomeIcon,
  MoonIcon,
  PlusIcon,
  SparkleIcon,
  SunIcon,
  TagIcon,
  TicketIcon,
  UserIcon,
} from '../icons'

const NAV = [
  { to: '/', label: 'Home', Icon: HomeIcon, end: true },
  { to: '/events', label: 'Discover events', Icon: CalendarIcon },
  { to: '/signups', label: 'My signups', Icon: TicketIcon },
  { to: '/profile', label: 'Profile', Icon: UserIcon },
  { to: '/pricing', label: 'Pricing', Icon: TagIcon },
]

export default function Sidebar({
  theme,
  onToggleTheme,
}: {
  theme: Theme
  onToggleTheme: () => void
}) {
  const [mode, setMode] = useState<'volunteer' | 'organize'>('volunteer')

  return (
    <aside className="sg-sidebar">
      <div className="sg-brand">
        <div className="sg-logo">
          <SparkleIcon size={18} stroke={1.9} />
        </div>
        <div>
          <div className="sg-brand-name">Signup Genie</div>
          <div className="sg-brand-sub">Volunteer &amp; fundraise</div>
        </div>
      </div>

      <div className="sg-menu-label">MENU</div>
      <nav className="sg-nav">
        {NAV.map(({ to, label, Icon, end }) => (
          <NavLink key={to} to={to} end={end}>
            <Icon size={19} />
            {label}
          </NavLink>
        ))}
      </nav>

      <NavLink to="/ai" className="sg-cta-ai">
        <span className="sg-spark-tile">
          <SparkleIcon size={18} />
        </span>
        <span>
          <b>Create with AI</b>
          <span>Describe it — Genie builds it</span>
        </span>
      </NavLink>
      <NavLink to="/create" className="sg-cta-manual">
        <PlusIcon size={16} />
        New event manually
      </NavLink>

      <div className="sg-spacer" />

      <div className="sg-side-label">MODE</div>
      <div className="sg-seg" role="tablist" aria-label="Mode">
        <button
          className={mode === 'volunteer' ? 'on' : ''}
          onClick={() => setMode('volunteer')}
        >
          Volunteer
        </button>
        <button
          className={mode === 'organize' ? 'on' : ''}
          onClick={() => setMode('organize')}
        >
          Organize
        </button>
      </div>

      <button className="sg-theme-row" onClick={onToggleTheme}>
        <span className="sg-theme-tile">
          {theme === 'twilight' ? <MoonIcon size={18} /> : <SunIcon size={18} />}
        </span>
        <span>
          <b>{theme === 'twilight' ? 'Twilight' : 'Dawn'}</b>
          <span>Tap to switch</span>
        </span>
      </button>
    </aside>
  )
}
