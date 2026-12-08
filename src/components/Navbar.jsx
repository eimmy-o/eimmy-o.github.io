import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { PROFILE } from '../data/content'

function LanguageToggle({ layoutPrefix = 'desktop' }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.navbar.switchLanguage}
      className="relative inline-flex items-center rounded-full border border-bosque/15 bg-pergamino-light/90 p-0.5 font-mono text-xs"
    >
      {(['es', 'en']).map((code) => {
        const isActive = lang === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={isActive}
            className={`relative z-10 cursor-pointer rounded-full px-2.5 py-1 font-medium uppercase transition-colors duration-200 ${
              isActive ? 'text-pergamino-light' : 'text-bosque/75 hover:text-bosque'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`lang-pill-${layoutPrefix}`}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full bg-bosque"
              />
            )}
            {code}
          </button>
        )
      })}
    </div>
  )
}

export default function Navbar() {
  const { t } = useLanguage()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-bosque/15 bg-pergamino/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        {/* Izquierda: Monograma editorial */}
        <a
          href="#top"
          onClick={handleLinkClick}
          className="font-display text-2xl font-semibold tracking-tight text-bosque transition-opacity hover:opacity-80"
        >
          {PROFILE.monogram.replace('.', '')}
          <span className="text-dorado">.</span>
        </a>

        {/* Centro: Enlaces de navegación (Desktop) */}
        <ul className="hidden items-center gap-7 md:flex">
          {t.navbar.links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="group relative py-1 font-sans text-sm font-medium text-bosque/80 transition-colors hover:text-bosque"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-dorado transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Derecha: Toggle ES|EN + Botón CV (Desktop) */}
        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle layoutPrefix="desktop" />

          <a
            href={t.cvUrl}
            download={t.cvFileName}
            className="inline-flex items-center gap-2 rounded-full border border-bosque bg-bosque px-4 py-1.5 font-sans text-xs font-medium text-pergamino-light transition-all duration-200 hover:bg-bosque/90 hover:shadow-xs"
          >
            <Download className="h-3.5 w-3.5 text-salvia" aria-hidden="true" />
            <span>{t.navbar.cvLabel}</span>
          </a>
        </div>

        {/* Controles móviles */}
        <div className="flex items-center gap-2.5 md:hidden">
          <LanguageToggle layoutPrefix="mobile" />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? t.navbar.closeMenu : t.navbar.openMenu}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-bosque/15 bg-pergamino-light/90 text-bosque transition-colors hover:border-bosque/30"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Menú desplegable móvil */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-bosque/12 bg-pergamino-light/95 backdrop-blur-md md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
              {t.navbar.links.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={handleLinkClick}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.22 }}
                  className="rounded-lg px-3 py-2.5 font-sans text-sm font-medium text-bosque transition-colors hover:bg-pergamino"
                >
                  {link.label}
                </motion.a>
              ))}

              <div className="mt-3 border-t border-bosque/10 pt-3">
                <a
                  href={t.cvUrl}
                  download={t.cvFileName}
                  onClick={handleLinkClick}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-bosque px-4 py-2.5 font-sans text-sm font-medium text-pergamino-light transition-colors hover:bg-bosque/90"
                >
                  <Download className="h-4 w-4 text-salvia" aria-hidden="true" />
                  <span>{t.navbar.cvLabel}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
