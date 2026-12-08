import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Paw } from '../decorations/Illustrations'
import ThemeToggle from '../ui/ThemeToggle'
import { useLanguage } from '../../i18n/LanguageProvider'
import LanguageToggle from '../ui/LanguageToggle'

export default function Navbar({ theme, toggleTheme }) {
  const { character, ui } = useLanguage()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const navRef = useRef(null)
  const menuRef = useRef(null)
  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section[id]')]
    const update = () => {
      // The final section may never reach the activation line on tall screens.
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const offset = Math.min(window.innerHeight * .3, 200)
      const current = atBottom ? sections.at(-1) : sections.filter(section => section.getBoundingClientRect().top <= offset).at(-1)
      setActive(current?.id || 'home')
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  useEffect(() => {
    if (!open) return
    const dismiss = event => {
      if (event.key === 'Escape') { setOpen(false); menuRef.current?.focus() }
      if (event.type === 'pointerdown' && !navRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', dismiss)
    return () => { document.removeEventListener('keydown', dismiss); document.removeEventListener('pointerdown', dismiss) }
  }, [open])
  return <header className="nav-shell" ref={navRef}><nav className="navbar" aria-label={ui.navigation}>
    <a href="#home" className="brand" onClick={() => setOpen(false)}><span className="brand-paw"><Paw/></span><span>{character.name}<small>{character.title.toUpperCase()}</small></span></a>
    <div className={`nav-links ${open ? 'is-open' : ''}`} id="section-navigation">{ui.nav.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} onClick={() => { setOpen(false); if (window.matchMedia('(max-width: 1100px)').matches) document.getElementById(id)?.focus({ preventScroll: true }) }}>{label}</a>)}</div>
    <div className="nav-actions"><LanguageToggle/><ThemeToggle theme={theme} toggleTheme={toggleTheme}/><button ref={menuRef} className="menu-toggle icon-button" aria-expanded={open} aria-controls="section-navigation" aria-label={open ? ui.closeMenu : ui.openMenu} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div>
  </nav></header>
}
