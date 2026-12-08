import { createContext, useContext, useEffect, useState } from 'react'
import { CONTENT } from '../data/content'

const STORAGE_KEY = 'eimmy-portfolio-lang'
const SUPPORTED_LANGS = ['es', 'en']

const LanguageContext = createContext(null)

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved && SUPPORTED_LANGS.includes(saved)) {
      return saved
    }
  } catch {
    // Fallback safely if localStorage is unavailable
  }
  return 'es'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage write errors in restricted contexts
    }
  }, [lang])

  const setLang = (nextLang) => {
    if (SUPPORTED_LANGS.includes(nextLang)) {
      setLangState(nextLang)
    }
  }

  const toggleLanguage = () => {
    setLangState((prev) => (prev === 'es' ? 'en' : 'es'))
  }

  const value = {
    lang,
    setLang,
    toggleLanguage,
    t: CONTENT[lang],
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
