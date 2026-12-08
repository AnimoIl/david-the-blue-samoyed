import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Heart, Music2 } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageProvider'
import { safeExternalUrl } from '../lib/assets'
import { useReducedMotion } from '../hooks/useReducedMotion'
import SectionTitle from '../components/ui/SectionTitle'
import VinylRecord from '../components/music/VinylRecord'
import ArtistCard from '../components/music/ArtistCard'
import BiasPhotocard from '../components/music/BiasPhotocard'

export default function MusicSection() {
  const { music } = useLanguage()
  const shelf = useRef(null)
  const [scrollState, setScrollState] = useState({ before: false, after: false, overflow: false })
  const reducedMotion = useReducedMotion()
  useEffect(() => {
    const element = shelf.current
    const update = () => setScrollState({ before: element.scrollLeft > 2, after: element.scrollLeft + element.clientWidth < element.scrollWidth - 2, overflow: element.scrollWidth > element.clientWidth + 2 })
    const observer = new ResizeObserver(update)
    observer.observe(element)
    element.addEventListener('scroll', update, { passive: true })
    update()
    return () => { observer.disconnect(); element.removeEventListener('scroll', update) }
  }, [])
  const scroll = direction => shelf.current?.scrollBy({ left: direction * shelf.current.clientWidth * .7, behavior: reducedMotion ? 'instant' : 'smooth' })
  return <section id="music" className="music-section section-space" tabIndex={-1} aria-label={music.title}><div className="container"><div className="music-heading"><div><SectionTitle {...music}/><p className="section-intro">{music.intro}</p></div><VinylRecord/></div><div className="artist-collection">{music.artists.map(artist => <ArtistCard artist={artist} key={artist.id}/>)}</div>
    <div className="bias-heading"><div><h3>{music.biasTitle}<Heart size={21} aria-hidden="true"/></h3><p>{music.biasIntro}</p></div>{scrollState.overflow && <div className="shelf-controls"><button className="icon-button" disabled={!scrollState.before} onClick={() => scroll(-1)} aria-label={music.previous}><ChevronLeft/></button><button className="icon-button" disabled={!scrollState.after} onClick={() => scroll(1)} aria-label={music.next}><ChevronRight/></button></div>}</div>
    <div className="photocard-shelf" ref={shelf} tabIndex={scrollState.overflow ? 0 : undefined} role="region" aria-label={music.collectionAria}>{music.biases.map(bias => <BiasPhotocard key={bias.id} bias={bias}/>)}</div><p className="bias-shelf-note handwritten">{music.biasNote}</p>
    <div className="swiftie-corner"><div className="bracelet" aria-hidden="true"><span className="bracelet-heart">♡</span>{music.bracelet.split('').map((letter, i) => <span className="bead" style={{ '--bead-rotation': `${(i - 3) * 4}deg` }} key={i}>{letter}</span>)}<span className="bracelet-heart">♡</span></div><div><h3><Music2 size={23}/>{music.swiftTitle}</h3><p>{music.swiftText}</p></div><Heart className="swiftie-heart" aria-hidden="true"/></div>
    {music.links.filter(link => safeExternalUrl(link.url)).length > 0 && <div className="music-links">{music.links.filter(link => safeExternalUrl(link.url)).map(link => <a key={link.url} className="btn btn-outline" href={safeExternalUrl(link.url)} target="_blank" rel="noreferrer">{link.label}</a>)}</div>}
  </div></section>
}
