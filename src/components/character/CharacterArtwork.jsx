import { motion, useIsPresent } from 'motion/react'
import SafeImage from '../ui/SafeImage'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function CharacterArtwork({ src, alt, fallback, onLoad }) {
  const present = useIsPresent()
  const reduced = useReducedMotion()

  return <motion.div
    className="character-artwork-layer"
    aria-hidden={!present}
    initial={reduced ? false : { opacity: 0, y: 8, scale: .985 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: .985 }}
    transition={{ duration: reduced ? 0 : .42, ease: 'easeInOut' }}
  >
    <SafeImage src={src} alt={alt} eager onLoad={onLoad} fallback={fallback}/>
  </motion.div>
}
