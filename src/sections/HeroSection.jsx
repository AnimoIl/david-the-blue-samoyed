import { ChevronDown, Heart } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageProvider'
import { Paw, Star } from '../components/decorations/Illustrations'
import FloatingClouds from '../components/decorations/FloatingClouds'
import PawPrints from '../components/decorations/PawPrints'
import CloudDivider from '../components/decorations/CloudDivider'
import DavidCharacter from '../components/character/DavidCharacter'
import CharacterInteraction from '../components/character/CharacterInteraction'

export default function HeroSection({ interaction }) {
  const { character } = useLanguage()
  return <section id="home" className="hero-section" tabIndex={-1} aria-labelledby="hero-heading"><FloatingClouds/>
    <div className="container hero-grid"><div className="hero-copy"><p className="welcome-label"><span aria-hidden="true">✦</span>{character.hero.eyebrow}</p><h1 id="hero-heading">{character.hero.greeting[0]}<br/><span>{character.hero.greeting[1]}</span><Star className="greeting-star"/></h1><p className="character-heading">{character.name} <span>— {character.title}</span></p><p className="hero-intro">{character.hero.intro}</p><p className="hero-tagline handwritten">{character.tagline}<Heart size={23} aria-hidden="true"/></p><div className="hero-ctas"><a href="#about" className="btn btn-blue"><Paw/>{character.hero.ctas[0]}</a><a href="#music" className="btn btn-outline">{character.hero.ctas[1]}</a></div><p className="hero-vietnamese-tagline">{character.vietnameseTagline}</p></div>
    <div className="hero-character"><DavidCharacter {...interaction}/><CharacterInteraction {...interaction}/></div></div>
    <PawPrints/><a className="scroll-cue" href="#about"><span>{character.hero.scroll}</span><ChevronDown size={18}/></a><CloudDivider/>
  </section>
}
