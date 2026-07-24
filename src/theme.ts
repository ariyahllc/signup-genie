// Theme state: Twilight (dark, default) | Dawn (light).
// Sets data-theme on <html>; persists the choice. Mirrors README "Theming".
import { useCallback, useEffect, useState } from 'react'

export type Theme = 'twilight' | 'dawn'

const KEY = 'sg-theme'

function initial(): Theme {
  const saved =
    typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null
  return saved === 'dawn' ? 'dawn' : 'twilight'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(initial)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(KEY, theme)
    } catch {
      // ignore storage failures (private mode etc.)
    }
  }, [theme])

  const toggle = useCallback(
    () => setTheme((t) => (t === 'twilight' ? 'dawn' : 'twilight')),
    [],
  )

  return { theme, toggle }
}
