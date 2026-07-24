import { Link } from 'react-router-dom'
import { SAMPLE_EVENTS } from '../data'
import EventCard from '../components/EventCard'
import { ArrowRightIcon, HeartIcon, SparkleIcon } from '../icons'

export default function Home() {
  return (
    <div className="sg-view">
      <div className="sg-greeting">Good evening, Maya</div>
      <h1 className="sg-h1">Find a way to help.</h1>

      <Link to="/ai" className="sg-ai-banner">
        <span className="sg-spark-tile-lg">
          <SparkleIcon size={22} />
        </span>
        <span style={{ flex: 1 }}>
          <b>Create an event with AI</b>
          <p>
            Just describe it in a sentence — Genie asks the rest and builds a
            shareable sign-up page.
          </p>
        </span>
        <span className="sg-try-chip">
          Try it <ArrowRightIcon size={14} style={{ verticalAlign: '-2px' }} />
        </span>
      </Link>

      <div className="sg-home-grid">
        <Link
          to="/e/sonshine-cove-vbs"
          className="sg-featured"
          style={{ textDecoration: 'none' }}
        >
          <span className="sg-sun" />
          <span className="sg-featured-scrim" />
          <span className="sg-pill">✦ FEATURED FUNDRAISER</span>
          <div className="sg-featured-eyebrow">JULY 22–26 · BAYSHORE</div>
          <div className="sg-featured-title">Sonshine Cove VBS</div>
          <div className="sg-progress">
            <i style={{ width: '66%' }} />
          </div>
          <div className="sg-featured-raise">
            <b>$5,240</b> raised · of $8,000 goal
          </div>
        </Link>

        <div className="sg-right-col">
          <div className="sg-tile">
            <div className="sg-tile-label">YOUR IMPACT</div>
            <div className="sg-impact-stats">
              <div>
                <div className="num">42</div>
                <div className="lbl">Hours</div>
              </div>
              <div>
                <div className="num">8</div>
                <div className="lbl">Events</div>
              </div>
              <div>
                <div className="num">$640</div>
                <div className="lbl">Raised</div>
              </div>
            </div>
          </div>

          <Link
            to="/sponsor"
            className="sg-tile sg-sponsor-tile"
            style={{ textDecoration: 'none', color: 'var(--text)' }}
          >
            <div
              style={{ display: 'flex', alignItems: 'center', gap: 12 }}
            >
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  display: 'grid',
                  placeItems: 'center',
                  color: 'var(--deep)',
                  background: 'rgba(30,77,58,.12)',
                }}
              >
                <HeartIcon size={20} />
              </span>
              <div>
                <b>Sponsor a child</b>
                <p>Choose the amount that feels right →</p>
              </div>
            </div>
          </Link>
        </div>
      </div>

      <div className="sg-section-head">
        <h2>Near you</h2>
        <Link to="/events" className="sg-seeall">
          See all events →
        </Link>
      </div>
      <div className="sg-event-grid">
        {SAMPLE_EVENTS.map((e) => (
          <EventCard key={e.slug} event={e} />
        ))}
      </div>
    </div>
  )
}
