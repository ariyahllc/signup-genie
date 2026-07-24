import { Route, Routes, useParams } from 'react-router-dom'
import './app.css'
import AppShell from './components/AppShell'
import Home from './pages/Home'
import Pricing from './pages/Pricing'

// Stub pages — real screens come from the design handoff in later tasks.
function Stub({ title }: { title: string }) {
  return (
    <div className="sg-view">
      <h1 className="sg-h1">{title}</h1>
    </div>
  )
}

function EventStub() {
  const { slug } = useParams()
  return <Stub title={`Event: ${slug}`} />
}

export default function App() {
  return (
    <Routes>
      {/* Shell-wrapped routes (persistent sidebar + top bar) */}
      <Route element={<AppShell />}>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Stub title="Discover events" />} />
        <Route path="/e/:slug" element={<EventStub />} />
        <Route path="/sponsor" element={<Stub title="Sponsor" />} />
        <Route path="/signups" element={<Stub title="My signups" />} />
        <Route path="/create" element={<Stub title="Create an event" />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/profile" element={<Stub title="Profile" />} />
        <Route path="/share" element={<Stub title="Share" />} />
        <Route path="*" element={<Stub title="Not found" />} />
      </Route>
      {/* AI Create is a fullscreen takeover (no shell) — built in a later task. */}
      <Route path="/ai" element={<Stub title="AI Create" />} />
    </Routes>
  )
}
