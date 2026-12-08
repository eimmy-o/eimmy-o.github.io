import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects'
import ProjectModal from './ProjectModal'

const ACCENT_TOP_BAR = {
  bosque: 'bg-bosque',
  ciruela: 'bg-ciruela',
  salvia: 'bg-salvia',
}

export default function ProjectsSection({ activeFilter, onFilterChange }) {
  const { lang, t } = useLanguage()
  const { work } = t
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter))

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-24 space-y-8">
      {/* Encabezado + Tabs de filtro */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-dorado">{work.eyebrow}</p>
          <h2
            id="work-heading"
            className="font-display text-3xl font-semibold tracking-tight text-bosque sm:text-4xl"
          >
            {work.title}
          </h2>
          <p className="font-sans text-sm leading-relaxed text-tinta sm:text-base">
            {work.subtitle}
          </p>
        </div>

        {/* Tabs de filtro con indicador animado (layoutId) */}
        <div
          role="tablist"
          aria-label={work.title}
          className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-bosque/15 bg-pergamino-light/90 p-1.5"
        >
          {work.filters.map((filter) => {
            const isSelected = activeFilter === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onFilterChange(filter.id)}
                className={`relative z-10 cursor-pointer rounded-xl px-3.5 py-1.5 font-mono text-xs font-medium transition-colors duration-200 ${
                  isSelected ? 'text-pergamino-light' : 'text-bosque/75 hover:text-bosque'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-bosque"
                  />
                )}
                {filter.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Cuadrícula editorial de proyectos (2 columnas en desktop) */}
      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const localized = project[lang]
            const topBar = ACCENT_TOP_BAR[project.accentColor] ?? 'bg-bosque'

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setSelectedProject(project)
                  }
                }}
                role="button"
                tabIndex={0}
                className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-bosque/20 bg-pergamino-light p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-bosque/40 hover:shadow-[0_18px_36px_-20px_rgba(47,74,44,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dorado sm:p-7"
              >
                {/* Franja editorial superior sutil */}
                <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${topBar}`} />

                <div className="space-y-4">
                  {/* Número + Fecha */}
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-medium text-dorado">CASE {project.number}</span>
                    <span className="text-tinta/65">{localized.date}</span>
                  </div>

                  {/* Título + Rol */}
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-bosque transition-colors group-hover:text-ciruela">
                      {localized.title}
                    </h3>
                    <p className="mt-1 font-sans text-xs font-medium text-bosque/75">
                      {localized.role}
                    </p>
                  </div>

                  {/* Etiquetas de categoría */}
                  <div className="flex flex-wrap gap-2">
                    {project.categories.map((catId) => {
                      const cat = PROJECT_CATEGORIES[catId]
                      if (!cat) return null
                      return (
                        <span
                          key={catId}
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${cat.badgeClass}`}
                        >
                          {cat.label[lang]}
                        </span>
                      )
                    })}
                  </div>

                  {/* Resumen corto */}
                  <p className="font-sans text-sm leading-relaxed text-tinta">
                    {localized.summary}
                  </p>
                </div>

                {/* Pie de tarjeta: herramientas + CTA */}
                <div className="mt-6 space-y-4 border-t border-bosque/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.slice(0, 4).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-pergamino px-2 py-0.5 font-mono text-[11px] text-bosque/80"
                      >
                        {tool}
                      </span>
                    ))}
                    {project.tools.length > 4 && (
                      <span className="rounded-md bg-pergamino px-2 py-0.5 font-mono text-[11px] text-dorado">
                        +{project.tools.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between font-mono text-xs font-medium text-bosque">
                    <span className="transition-colors group-hover:text-ciruela">
                      {work.viewCase}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-dorado transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.article>
            )
          })}
        </AnimatePresence>
      </motion.div>

      {/* Modal de caso de estudio */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
