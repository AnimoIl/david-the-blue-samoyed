import { Heart, Mail } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageProvider'
import { socials } from '../data/socials'
import { safeExternalUrl } from '../lib/assets'
import SectionTitle from '../components/ui/SectionTitle'
import SocialCard from '../components/ui/SocialCard'
import { Paw } from '../components/decorations/Illustrations'

export default function ContactSection({ onHug }) {
  const { character } = useLanguage()
  const copy = character.contact
  const configured = socials.filter(item => safeExternalUrl(item.url) || (item.id === 'discord' && item.username))
  return <section id="contact" className="contact-section section-space" tabIndex={-1} aria-label={copy.title}><div className="container"><div className="contact-grid"><div className="contact-copy"><div className="envelope-sticker" aria-hidden="true"><Mail/><Heart fill="currentColor"/></div><SectionTitle {...copy}/><p>{copy.text}</p>{configured.length ? <div className="social-links">{configured.map(social => <SocialCard social={social} key={social.id}/>)}</div> : <p className="social-empty">{copy.empty}</p>}<button className="btn btn-pink" onClick={onHug}><Heart size={19}/>{character.interaction.hug}</button></div><aside className="little-notes"><span className="tape tape-blue" aria-hidden="true"/><h3 className="handwritten">{copy.notesTitle}<Heart size={24}/></h3><ul>{copy.notes.map(note => <li key={note}><Heart size={14} aria-hidden="true"/>{note}</li>)}</ul><Paw className="notes-paw"/></aside></div><p className="closing-note">{copy.closing}</p></div></section>
}
