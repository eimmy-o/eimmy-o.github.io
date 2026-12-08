import { useState } from 'react'
import { ArrowUpRight, Mail } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import RoleDoors from './components/RoleDoors'
import ProjectsSection from './components/ProjectsSection'
import AboutAndExperience from './components/AboutAndExperience'
import { useLanguage } from './context/LanguageContext'
import { PROFILE } from './data/content'

export default function App() {
  const { t } = useLanguage()
  const [activeWorkFilter, setActiveWorkFilter] = useState('all')

  const handleEnterRole = (roleId) => {
    setActiveWorkFilter(roleId)
    const workSection = document.getElementById('work')
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div id="top" className="min-h-screen bg-pergamino text-bosque">
      <Navbar />

      <main>
        <Hero />

        <div className="mx-auto max-w-6xl space-y-24 px-5 pt-12 pb-20 sm:px-8">
          {/* #roles — Las 3 Puertas interactivas */}
          <RoleDoors onEnterRole={handleEnterRole} />

          {/* #work — Casos de estudio con filtros animados y modal */}
          <ProjectsSection
            activeFilter={activeWorkFilter}
            onFilterChange={setActiveWorkFilter}
          />

          {/* #about y #experience — Sobre Mí y Trayectoria */}
          <AboutAndExperience />
        </div>
      </main>

      {/* #contact — Footer */}
      <footer
        id="contact"
        className="scroll-mt-24 border-t border-bosque/15 bg-pergamino-light/70 px-5 py-14 sm:px-8"
      >
        <div className="mx-auto max-w-6xl space-y-6">
          <p className="font-mono text-xs uppercase tracking-wider text-dorado">{t.footer.eyebrow}</p>
          <h2 className="font-display text-3xl font-semibold text-bosque">{t.footer.title}</h2>
          <p className="max-w-xl font-sans text-sm leading-relaxed text-tinta">{t.footer.subtitle}</p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-bosque px-5 py-2.5 font-sans text-sm font-medium text-pergamino-light transition-colors hover:bg-bosque/90"
            >
              <Mail className="h-4 w-4 text-salvia" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-bosque underline decoration-dorado/60 underline-offset-4 hover:text-ciruela"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-bosque underline decoration-dorado/60 underline-offset-4 hover:text-ciruela"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-col justify-between gap-2 border-t border-bosque/10 pt-6 font-mono text-xs text-tinta/70 sm:flex-row">
            <span>{t.footer.locationNote}</span>
            <span>
              © {new Date().getFullYear()} {PROFILE.name}. {t.footer.rights}
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
