import { useEffect, useRef, useState } from 'react'
import { MotionConfig, AnimatePresence, motion } from 'motion/react'
import { Heart } from 'lucide-react'
import { useLanguage } from './i18n/LanguageProvider'
import { useTheme } from './hooks/useTheme'
import { useLocalStorage } from './hooks/useLocalStorage'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import FoodSection from './sections/FoodSection'
import MusicSection from './sections/MusicSection'
import MoviesSection from './sections/MoviesSection'
import GallerySection from './sections/GallerySection'
import ContactSection from './sections/ContactSection'

export default function App() {
  const { character, ui } = useLanguage()
  const theme = useTheme()
  const [count, setCount] = useLocalStorage('david-affection', 0, value => Number.isSafeInteger(value) && value >= 0)
  const sleepy = theme.theme === 'night'
  const [reply, setReply] = useState({ type: 'pet', index: 0 })
  const [burst, setBurst] = useState(0)
  const [toast, setToast] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    setReply(sleepy ? { type: 'sleepy' } : { type: 'pet', index: 0 })
  }, [sleepy])
  const message = reply.type === 'pet' ? character.interaction.messages[reply.index] : character.interaction[`${reply.type}Message`]
  function react(reply) { setReply(reply); setBurst(previous => previous + 1) }
  function announce() { setToast(true); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(false), 4500) }
  const onHug = () => { react({ type: 'hug' }); announce() }
  const interaction = {
    message, burst, count, sleepy,
    onPet: () => react({ type: 'pet', index: Math.floor(Math.random() * character.interaction.messages.length) }),
    onRub: () => { setCount(previous => Math.min(previous + 1, Number.MAX_SAFE_INTEGER)); react({ type: sleepy ? 'rub' : 'cheek' }) },
    onReset: () => { setCount(0); setReply({ type: 'reset' }) },
  }
  return <MotionConfig reducedMotion="user"><div className={`cozy-app ${sleepy ? 'is-sleepy' : ''}`}><a href="#main" className="skip-link">{ui.skip}</a><Navbar {...theme}/><main id="main" tabIndex={-1}><HeroSection interaction={interaction}/><AboutSection/><FoodSection/><MusicSection/><MoviesSection/><GallerySection/><ContactSection onHug={onHug}/></main><Footer/><div className="toast-region" role="status" aria-live="polite"><AnimatePresence>{toast && <motion.div className="hug-toast" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}><Heart fill="currentColor" size={22}/>{character.interaction.hugMessage}</motion.div>}</AnimatePresence></div></div></MotionConfig>
}
