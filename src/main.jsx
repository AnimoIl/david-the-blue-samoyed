import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/nunito'
import '@fontsource-variable/fredoka'
import '@fontsource/caveat/latin-500.css'
import App from './App'
import { LanguageProvider } from './i18n/LanguageProvider'
import './styles/globals.css'

createRoot(document.getElementById('root')).render(<React.StrictMode><LanguageProvider><App/></LanguageProvider></React.StrictMode>)
