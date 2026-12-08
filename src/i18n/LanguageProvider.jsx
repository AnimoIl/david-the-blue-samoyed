import { createContext, useContext, useEffect, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { content } from './content'

const LanguageContext = createContext(null)
const isLanguage = value => value === 'vi' || value === 'en'

export function LanguageProvider({ children }) {
  const [language, saveLanguage] = useLocalStorage('david-language', 'vi', isLanguage)
  const value = useMemo(() => ({
    ...content[language], language,
    setLanguage: next => { if (isLanguage(next)) saveLanguage(next) },
  }), [language, saveLanguage])

  useEffect(() => {
    const metadata = content[language].metadata
    document.documentElement.lang = language
    document.title = metadata.title
    const values = {
      'meta[name="description"]': metadata.description,
      'meta[property="og:title"]': metadata.title,
      'meta[property="og:description"]': metadata.socialDescription,
      'meta[property="og:locale"]': metadata.locale,
      'meta[name="twitter:title"]': metadata.title,
      'meta[name="twitter:description"]': metadata.socialDescription,
    }
    for (const [selector, text] of Object.entries(values)) document.querySelector(selector)?.setAttribute('content', text)
  }, [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}
