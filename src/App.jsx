import { useState } from 'react'
import { ArrowUpRight, Mail } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import RoleDoors from './components/RoleDoors'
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

          {/* #work — Proyectos (conectado al filtro compartido) */}
          <section
            id="work"
            className="scroll-mt-24 rounded-2xl border border-bosque/12 bg-pergamino-light/85 p-7 sm:p-9"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-dorado">{t.work.eyebrow}</p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-bosque">{t.work.title}</h2>
            <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-tinta">
              {t.work.subtitle}
            </p>

            {/* Barra de filtros sincronizada con RoleDoors */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {t.work.filters.map((filter) => {
                const isSelected = activeWorkFilter === filter.id
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveWorkFilter(filter.id)}
                    aria-pressed={isSelected}
                    className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors ${
                      isSelected
                        ? 'bg-bosque text-pergamino-light'
                        : 'border border-bosque/15 bg-pergamino text-bosque/80 hover:border-bosque/40 hover:text-bosque'
                    }`}
                  >
                    {filter.label}
                  </button>
                )
              })}
            </div>

            <p className="mt-5 inline-block rounded-full bg-salvia/25 px-3 py-1 font-mono text-xs text-bosque">
              {t.work.comingSoon}
            </p>
          </section>

          {/* #about — Sobre Mí */}
          <section id="about" className="scroll-mt-24 space-y-4">
            <p className="font-mono text-xs uppercase tracking-wider text-dorado">{t.about.eyebrow}</p>
            <h2 className="font-display text-3xl font-semibold text-bosque">{t.about.title}</h2>
            <div className="max-w-2xl space-y-3">
              {t.about.bio.map((paragraph, idx) => (
                <p key={idx} className="font-sans text-base leading-relaxed text-tinta">
                  {paragraph}
                </p>
              ))}
            </div>
            <dl className="grid gap-3 pt-2 sm:grid-cols-3">
              {t.about.details.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-bosque/12 bg-pergamino-light p-4"
                >
                  <dt className="font-mono text-xs uppercase tracking-wider text-dorado">{item.label}</dt>
                  <dd className="mt-1 font-sans text-sm font-medium text-bosque">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* #experience — Experiencia */}
          <section
            id="experience"
            className="scroll-mt-24 rounded-2xl border border-bosque/12 bg-pergamino-light/80 p-7"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-dorado">{t.experience.eyebrow}</p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-bosque">{t.experience.title}</h2>
            <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-tinta">
              {t.experience.subtitle}
            </p>
            <p className="mt-4 font-mono text-xs text-tinta/70">{t.experience.placeholderNote}</p>
          </section>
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
