import { useCallback, useState } from 'react'

export function useLocalStorage(key, initialValue, validate = () => true) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      const parsed = stored === null ? initialValue : JSON.parse(stored)
      return validate(parsed) ? parsed : initialValue
    } catch { return initialValue }
  })
  const update = useCallback((next) => {
    setValue(previous => {
      const resolved = typeof next === 'function' ? next(previous) : next
      try { localStorage.setItem(key, JSON.stringify(resolved)) } catch { /* Private browsing can block storage. */ }
      return resolved
    })
  }, [key])
  return [value, update]
}
