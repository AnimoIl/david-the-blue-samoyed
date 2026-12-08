import { useLanguage } from '../../i18n/LanguageProvider'

export default function LanguageToggle() {
  const { language, setLanguage, ui } = useLanguage()
  return <div className="language-toggle" role="group" aria-label={ui.language}>
    <button type="button" lang="vi" aria-label="Tiếng Việt" title="Tiếng Việt" aria-pressed={language === 'vi'} onClick={() => setLanguage('vi')}>VI</button>
    <button type="button" lang="en" aria-label="English" title="English" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
  </div>
}
