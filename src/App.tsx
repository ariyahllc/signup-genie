import { Route, Routes } from 'react-router-dom'
import './app.css'
import AppShell from './components/AppShell'
import Home from './pages/Home'
import Pricing from './pages/Pricing'
import EventDetail from './pages/EventDetail'
import PickShift from './pages/PickShift'
import Share from './pages/Share'
import AICreate from './pages/AICreate'

// Stub pages — real screens come from the design handoff in later tasks.
function Stub({ title }: { title: string }) {
  return (
    <div className="sg-view">
      <h1 className="sg-h1">{title}</h1>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      {/* Shell-wrapped routes (persistent sidebar + top bar) */}
      <Route element={<AppShell />}>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Stub title="Discover events" />} />
        <Route path="/e/:slug" element={<EventDetail />} />
        <Route path="/shift" element={<PickShift />} />
        <Route path="/sponsor" element={<Stub title="Sponsor" />} />
        <Route path="/signups" element={<Stub title="My signups" />} />
        <Route path="/create" element={<Stub title="Create an event" />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/profile" element={<Stub title="Profile" />} />
        <Route path="/share" element={<Share />} />
        <Route path="*" element={<Stub title="Not found" />} />
      </Route>
      {/* AI Create is a fullscreen takeover — replaces the shell entirely. */}
      <Route path="/ai" element={<AICreate />} />
    </Routes>
  )
}
