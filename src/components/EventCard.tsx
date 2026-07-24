import { Link } from 'react-router-dom'
import type { SampleEvent } from '../data'
import { MapPinIcon } from '../icons'

export default function EventCard({ event }: { event: SampleEvent }) {
  return (
    <Link to={`/e/${event.slug}`} className="sg-card">
      <div className="sg-card-thumb" style={{ background: event.thumb }}>
        <span className="sg-cat-pill">{event.category}</span>
      </div>
      <div className="sg-card-body">
        <h3 className="sg-card-title">{event.title}</h3>
        <div className="sg-card-row">
          <MapPinIcon size={15} />
          {event.where}
        </div>
        <div className="sg-card-when">
          <span>{event.when}</span>
          <span className="spots">{event.spots}</span>
        </div>
      </div>
    </Link>
  )
}
