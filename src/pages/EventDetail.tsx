import { Link, useParams } from 'react-router-dom'
import { getEventDetail } from '../data'
import {
  CalendarIcon,
  ChevronLeftIcon,
  MapPinIcon,
} from '../icons'

// View 3 — Event detail (/e/:slug). 2-col grid (1.5fr 1fr): hero + copy on the
// left, sticky glass action card on the right. Mock data keyed by slug.
export default function EventDetail() {
  const { slug } = useParams()
  const ev = getEventDetail(slug)

  return (
    <div className="sg-view sg-detail">
      <Link to="/events" className="sg-back">
        <ChevronLeftIcon size={17} stroke={2} />
        Back
      </Link>

      <div className="sg-detail-grid">
        {/* left column */}
        <div>
          <div className="sg-detail-hero">
            <span className="sg-detail-sun" />
          </div>

          <div className="sg-detail-tags">
            {ev.tags.map((t) => (
              <span key={t} className="sg-detail-tag">
                {t}
              </span>
            ))}
          </div>

          <h1 className="sg-detail-title">{ev.title}</h1>
          <p className="sg-detail-desc">{ev.description}</p>

          <div className="sg-detail-ways-label">Ways to help</div>
          <div className="sg-detail-ways">
            {ev.waysToHelp.map((w) => (
              <div key={w.label} className="sg-detail-way">
                <span
                  className="sg-detail-way-dot"
                  style={{ background: w.dot }}
                />
                {w.label}
              </div>
            ))}
          </div>
        </div>

        {/* right column — sticky action card */}
        <aside className="sg-action-card">
          <div className="sg-action-row">
            <CalendarIcon size={18} style={{ color: 'var(--deep)' }} />
            {ev.when}
          </div>
          <div className="sg-action-row">
            <MapPinIcon size={18} style={{ color: 'var(--deep)' }} />
            {ev.location}
          </div>

          <div className="sg-action-bar">
            <i style={{ width: `${ev.progress}%` }} />
          </div>
          <div className="sg-action-amounts">
            <span className="raised">{ev.raisedLabel}</span>
            <span className="goal">{ev.goalLabel}</span>
          </div>

          <Link to="/shift" className="sg-btn-primary">
            Sign up to help
          </Link>
          <Link to="/sponsor" className="sg-btn-secondary">
            Sponsor a child
          </Link>
        </aside>
      </div>
    </div>
  )
}
