import { Route, Routes, useParams } from 'react-router-dom'

// Stub pages only — real screens come from the design handoff in later tasks.
function Stub({ title }: { title: string }) {
  return <h1 style={{ padding: '40px 44px' }}>{title}</h1>
}

function EventStub() {
  const { slug } = useParams()
  return <Stub title={`Event: ${slug}`} />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Stub title="Home" />} />
      <Route path="/events" element={<Stub title="Discover events" />} />
      <Route path="/e/:slug" element={<EventStub />} />
      <Route path="/sponsor" element={<Stub title="Sponsor" />} />
      <Route path="/signups" element={<Stub title="My signups" />} />
      <Route path="/create" element={<Stub title="Create an event" />} />
      <Route path="/pricing" element={<Stub title="Pricing" />} />
      <Route path="/profile" element={<Stub title="Profile" />} />
      <Route path="/ai" element={<Stub title="AI Create" />} />
      <Route path="/share" element={<Stub title="Share" />} />
      <Route path="*" element={<Stub title="Not found" />} />
    </Routes>
  )
}
