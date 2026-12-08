import { Moon, Sun } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageProvider'
export default function ThemeToggle({ theme, toggleTheme }) {
  const { ui } = useLanguage()
  return <button className="theme-toggle icon-button" onClick={toggleTheme} aria-pressed={theme === 'night'} aria-label={theme === 'day' ? ui.night : ui.day} title={theme === 'day' ? ui.night : ui.day}>{theme === 'day' ? <Moon size={19}/> : <Sun size={19}/>}</button>
}
