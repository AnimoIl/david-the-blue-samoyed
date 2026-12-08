import { useEffect, useState } from 'react'

const savedTheme = () => {
  try { const value = localStorage.getItem('david-theme'); return ['day', 'night'].includes(value) ? value : null } catch { return null }
}

export function useTheme() {
  const [preference, setPreference] = useState(savedTheme)
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)
  const theme = preference || (systemDark ? 'night' : 'day')
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = event => setSystemDark(event.matches)
    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme === 'night' ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'night' ? '#232744' : '#AFE2F8')
  }, [theme])
  function toggleTheme() {
    const next = theme === 'day' ? 'night' : 'day'
    setPreference(next)
    try { localStorage.setItem('david-theme', next) } catch { /* Theme still works without persistence. */ }
  }
  return { theme, toggleTheme }
}
