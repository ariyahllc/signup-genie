import { Outlet } from 'react-router-dom'
import { useTheme } from '../theme'
import Sidebar from './Sidebar'
import TopBar from './TopBar'

// Persistent shell: fixed 256px sidebar + fixed top bar, scrollable content.
// AI Create (fullscreen takeover) will render outside this shell in a later task.
export default function AppShell() {
  const { theme, toggle } = useTheme()
  return (
    <div className="sg-app">
      <Sidebar theme={theme} onToggleTheme={toggle} />
      <TopBar />
      <main className="sg-scr">
        <Outlet />
      </main>
    </div>
  )
}
