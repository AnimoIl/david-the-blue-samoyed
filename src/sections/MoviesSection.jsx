import { Ghost, Zap, Search, Fingerprint, Heart } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageProvider'
import SectionTitle from '../components/ui/SectionTitle'
import { Popcorn, Star } from '../components/decorations/Illustrations'

const icons = { ghost: Ghost, zap: Zap, search: Search, fingerprint: Fingerprint }
export default function MoviesSection() {
  const { movies } = useLanguage()
  return <section id="movies" className="movies-section section-space" tabIndex={-1} aria-label={movies.title}><div className="container movie-grid"><div className="movie-copy"><SectionTitle {...movies} light/><p>{movies.text}</p><div className="genre-grid">{movies.genres.map(genre => { const Icon = icons[genre.icon]; return <article className="genre-item" key={genre.title}><Icon size={24}/><div><h3>{genre.title}</h3><span>{genre.note}</span></div></article> })}</div><div className="movie-extras">{movies.extras.map(extra => <span key={extra}><Heart size={13}/>{extra}</span>)}</div></div>
    <div className="cinema-scene"><div className="tv-antennas" aria-hidden="true"/><div className="retro-tv"><div className="tv-screen"><Star/><Ghost size={75} strokeWidth={1.2}/><span>{movies.screen}</span><span className="screen-stars" aria-hidden="true">✧ · ✧</span></div><div className="tv-controls" aria-hidden="true"><i/><i/><span>|||</span></div></div><div className="cinema-ticket"><span>{movies.ticket}</span><Heart size={19}/><span className="ticket-perf" aria-hidden="true"/></div><Popcorn className="cinema-popcorn"/><span className="cinema-blanket" aria-hidden="true"/><p className="handwritten cinema-note">{movies.note}</p></div>
  </div></section>
}
