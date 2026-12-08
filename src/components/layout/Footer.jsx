import { ChevronUp, Heart } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageProvider'
import { Paw } from '../decorations/Illustrations'
export default function Footer() {
  const { character, ui } = useLanguage()
  return <footer className="footer"><div className="container footer-inner"><div className="footer-brand"><Paw/><span>{character.name}<small>{character.title}</small></span></div><div className="footer-middle"><p>{ui.footer} <Heart size={13} aria-hidden="true"/></p><small>© {new Date().getFullYear()} {character.name} — {character.title}</small></div><a href="#home" className="back-to-top" aria-label={ui.top}><span className="handwritten">{ui.farewell}</span><span className="icon-button"><ChevronUp size={20}/></span></a></div></footer>
}
