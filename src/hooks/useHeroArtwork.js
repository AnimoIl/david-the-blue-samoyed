import { useCallback, useEffect, useRef, useState } from 'react'
import { assetUrl } from '../lib/assets'

export function useHeroArtwork({ hero, sleepyHero, sleepy }) {
  const [artwork, setArtwork] = useState({ src: hero, mode: 'awake' })
  const [available, setAvailable] = useState({})
  const [sleepyUnavailable, setSleepyUnavailable] = useState(false)
  const loaded = useRef(new Set())

  const markLoaded = useCallback(src => {
    loaded.current.add(src)
    setAvailable(previous => previous[src] ? previous : { ...previous, [src]: true })
  }, [])

  useEffect(() => {
    let cancelled = false
    setSleepyUnavailable(false)

    if (!sleepy || !sleepyHero) {
      setArtwork({ src: hero, mode: 'awake' })
      setSleepyUnavailable(sleepy && !sleepyHero)
      return
    }

    if (loaded.current.has(sleepyHero)) {
      setArtwork({ src: sleepyHero, mode: 'sleepy' })
      return
    }

    // Keep the current artwork visible until the alternate image is decoded.
    const image = new Image()
    const fail = () => {
      if (cancelled) return
      setArtwork({ src: hero, mode: 'awake' })
      setSleepyUnavailable(true)
    }
    image.onload = async () => {
      try {
        if (image.decode) await image.decode()
      } catch { fail(); return }
      if (cancelled) return
      markLoaded(sleepyHero)
      setArtwork({ src: sleepyHero, mode: 'sleepy' })
    }
    image.onerror = fail
    image.src = assetUrl(sleepyHero)

    // A late download must not switch the image after David has woken up.
    return () => {
      cancelled = true
      image.onload = null
      image.onerror = null
    }
  }, [hero, sleepyHero, sleepy, markLoaded])

  return { artwork, hasArtwork: Boolean(available[artwork.src]), sleepyUnavailable, markLoaded }
}
