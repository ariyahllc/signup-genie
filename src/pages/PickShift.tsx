import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckIcon, ChevronLeftIcon, ClockIcon } from '../icons'

// View 5 — Pick a Shift (/shift). Day selector + selectable shift cards, both
// driven by local React state; sticky Confirm CTA → My signups.

const DAYS = [
  { dow: 'MON', num: '22' },
  { dow: 'TUE', num: '23' },
  { dow: 'WED', num: '24' },
  { dow: 'THU', num: '25' },
  { dow: 'FRI', num: '26' },
]

type ShiftId = 'craft' | 'snack'

export default function PickShift() {
  const [day, setDay] = useState('22')
  const [shift, setShift] = useState<ShiftId>('craft')

  const cta = `${shift === 'craft' ? 'Craft' : 'Snack'} · Mon ${day}`

  return (
    <div className="sg-view sg-shift">
      <Link to="/e/sonshine-cove-vbs" className="sg-back">
        <ChevronLeftIcon size={17} stroke={2} />
        Back
      </Link>

      <div className="sg-shift-sub">Sonshine Cove VBS</div>
      <h1 className="sg-shift-title">Pick your shift</h1>

      {/* day selector */}
      <div className="sg-days">
        {DAYS.map((d) => (
          <button
            key={d.num}
            type="button"
            className={`sg-day${day === d.num ? ' on' : ''}`}
            onClick={() => setDay(d.num)}
          >
            <span className="dow">{d.dow}</span>
            <span className="num">{d.num}</span>
          </button>
        ))}
      </div>

      {/* shift cards */}
      <div className="sg-shift-cards">
        <button
          type="button"
          className={`sg-shift-card${shift === 'craft' ? ' on' : ''}`}
          onClick={() => setShift('craft')}
        >
          <div className="sg-shift-head">
            <div className="sg-shift-name">Craft station helper</div>
            <span className="sg-radio">
              {shift === 'craft' && <CheckIcon size={14} stroke={3} />}
            </span>
          </div>
          <div className="sg-shift-meta">
            <ClockIcon size={15} />
            9:00 – 10:30 AM · 3 spots left
          </div>
          <div className="sg-cap-bar">
            <i style={{ width: '70%', background: 'var(--deep)' }} />
          </div>
        </button>

        <button
          type="button"
          className={`sg-shift-card${shift === 'snack' ? ' on' : ''}`}
          onClick={() => setShift('snack')}
        >
          <div className="sg-shift-head">
            <div className="sg-shift-name">Snack &amp; hospitality</div>
            <span className="sg-radio">
              {shift === 'snack' && <CheckIcon size={14} stroke={3} />}
            </span>
          </div>
          <div className="sg-shift-meta">
            <ClockIcon size={15} />
            10:00 – 11:30 AM · 8 spots left
          </div>
          <div className="sg-cap-bar">
            <i style={{ width: '35%', background: '#9A6A2F' }} />
          </div>
        </button>

        <div className="sg-shift-card is-full">
          <div className="sg-shift-head">
            <div className="sg-shift-name">Closing cleanup</div>
            <span className="sg-full-tag">FULL</span>
          </div>
          <div className="sg-shift-meta">
            <ClockIcon size={15} />
            11:30 AM – 12:30 PM
          </div>
        </div>
      </div>

      <Link to="/signups" className="sg-btn-primary sg-shift-cta">
        Confirm shift · {cta}
      </Link>
    </div>
  )
}
