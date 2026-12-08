import { BookOpen, Heart, Music2, Coffee } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageProvider'
import SectionTitle from '../components/ui/SectionTitle'
import SafeImage from '../components/ui/SafeImage'
import { Paw, Star } from '../components/decorations/Illustrations'

export default function AboutSection() {
  const { character } = useLanguage()
  const copy = character.about
  return <section id="about" className="about-section section-space" tabIndex={-1} aria-label={copy.title}><div className="container">
    <div className="personality-strip" aria-label={character.tagline}>{character.hero.strip.map((item, index) => <span key={item}>{index % 2 ? <Heart size={17}/> : <Star/>}{item}</span>)}</div>
    <SectionTitle {...copy}/>
    <div className="about-grid"><div className="profile-paper"><span className="tape tape-pink" aria-hidden="true"/><div className="profile-paper-header"><div className="tiny-profile"><SafeImage src={character.images.profile} alt={character.imageAlt} fallback={<Paw/>}/></div><span className="handwritten">{copy.profileTitle}</span><Heart aria-hidden="true" size={22}/></div><dl>{copy.fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><div className="profile-sticker"><Paw/><span>{character.hero.note}</span></div></div>
    <div className="about-story"><h3>{copy.intro}</h3><p>{copy.text}</p><div className="owner-note"><span className="note-pin" aria-hidden="true"/><h3><BookOpen size={21}/>{copy.ownerTitle}</h3><p>{copy.owner}</p><span className="handwritten owner-signoff">{copy.ownerNote}</span><div className="note-doodles" aria-hidden="true"><Music2/><Coffee/><Heart/></div></div></div></div>
  </div></section>
}
