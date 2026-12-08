import { useEffect } from 'react'
import { AnimatePresence, motion, useAnimationControls } from 'motion/react'
import { Heart } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageProvider'
import { Paw, Star, Tea } from '../decorations/Illustrations'
import CharacterArtwork from './CharacterArtwork'
import FloatingHearts from '../decorations/FloatingHearts'
import SpeechBubble from './SpeechBubble'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useHeroArtwork } from '../../hooks/useHeroArtwork'

export default function DavidCharacter({ message, burst, onPet, sleepy }) {
  const { character } = useLanguage()
  const { artwork, hasArtwork, sleepyUnavailable, markLoaded } = useHeroArtwork({
    hero: character.images.hero,
    sleepyHero: character.images.sleepyHero,
    sleepy,
  })
  const controls = useAnimationControls()
  const reduced = useReducedMotion()
  useEffect(() => {
    if (burst > 0 && !reduced) controls.start({ y: [0, -13, 0], transition: { duration: .4 } })
  }, [burst, controls, reduced])
  return <div className="character-scene">
    <div className="character-aura" aria-hidden="true"/>
    <div className="scene-note handwritten">{character.hero.note}<svg viewBox="0 0 80 40" aria-hidden="true"><path d="M3 5q29 34 64 14m-3-9 8 7-2 11"/></svg></div>
    <Star className="scene-star star-a"/><Star className="scene-star star-b"/>
    <Heart className="scene-heart" fill="currentColor" aria-hidden="true"/>
    <motion.div className="character-polaroid" animate={controls}>
      <span className="tape tape-blue" aria-hidden="true"/>
      <button className="character-pet" data-artwork-mode={artwork.mode} aria-label={character.interaction.petLabel} onClick={onPet}>
        <AnimatePresence initial={false}>
          <CharacterArtwork
            key={artwork.src}
            src={artwork.src}
            alt={artwork.mode === 'sleepy' ? character.sleepyImageAlt : character.imageAlt}
            onLoad={() => markLoaded(artwork.src)}
            fallback={<div className="artwork-placeholder"><span className="handwritten placeholder-note">{character.artwork.label}</span><span className="placeholder-paw"><Paw/></span><strong>{character.artwork.title}</strong><span className="placeholder-description">{character.artwork.pending}</span><span className="little-stamp">{character.artwork.stamp}</span></div>}
          />
        </AnimatePresence>
      </button>
      <p className="polaroid-caption handwritten">{sleepy && sleepyUnavailable ? character.artwork.sleepyPending : artwork.mode === 'sleepy' ? character.artwork.sleepyCaption : hasArtwork ? character.artwork.suppliedCaption : character.artwork.caption}<Heart size={17} fill="currentColor" aria-hidden="true"/></p>
    </motion.div>
    <div className="certified-sticker"><Paw/><span>{character.hero.badgeLabel}<br/><strong>{character.hero.badgeTitle}</strong></span><Star/></div>
    <div className="scene-tea"><Tea/><span className="handwritten">{character.hero.strip[3]}</span></div>
    <SpeechBubble message={message}/>
    <FloatingHearts burst={burst}/>
    {sleepy && <span className="sleeping-zzz" aria-hidden="true">Z<span>z</span><small>z</small></span>}
  </div>
}
