import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, CheckCircle2, Compass, Layers, Target, Wrench, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { PROJECT_CATEGORIES } from '../data/projects'

export default function ProjectModal({ project, onClose }) {
  const { lang, t } = useLanguage()
  const modalCopy = t.work.modal

  useEffect(() => {
    if (!project) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  const localized = project ? project[lang] : null

  return (
    <AnimatePresence>
      {project && localized && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-tinta/45 p-4 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-bosque/18 bg-pergamino-light p-6 shadow-2xl sm:p-9"
          >
            {/* Botón cerrar */}
            <button
              type="button"
              onClick={onClose}
              aria-label={modalCopy.closeLabel}
              className="absolute top-5 right-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-bosque/15 bg-pergamino text-bosque transition-colors hover:border-bosque/35 hover:bg-bosque hover:text-pergamino-light"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Encabezado del caso de estudio */}
            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-medium text-dorado">
                  CASE {project.number}
                </span>
                <span className="text-bosque/30" aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-tinta/75">
                  <Calendar className="h-3.5 w-3.5 text-dorado" aria-hidden="true" />
                  {localized.date}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-bosque sm:text-4xl"
              >
                {localized.title}
              </h3>

              {/* Etiquetas de categoría */}
              <div className="mt-3 flex flex-wrap gap-2">
                {project.categories.map((catId) => {
                  const cat = PROJECT_CATEGORIES[catId]
                  if (!cat) return null
                  return (
                    <span
                      key={catId}
                      className={`inline-flex items-center rounded-full border px-3 py-0.5 font-mono text-[11px] font-medium ${cat.badgeClass}`}
                    >
                      {cat.label[lang]}
                    </span>
                  )
                })}
              </div>

              {/* Rol */}
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-bosque/10 bg-pergamino/70 px-4 py-3">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-ciruela" aria-hidden="true" />
                <p className="font-sans text-sm text-tinta">
                  <span className="font-semibold text-bosque">{modalCopy.roleLabel}: </span>
                  {localized.role}
                </p>
              </div>
            </div>

            {/* Cuerpo del caso de estudio */}
            <div className="mt-7 space-y-6">
              {/* Problema */}
              <section className="space-y-1.5">
                <h4 className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-dorado">
                  <Target className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{modalCopy.problemLabel}</span>
                </h4>
                <p className="font-sans text-sm leading-relaxed text-tinta sm:text-base">
                  {localized.problem}
                </p>
              </section>

              {/* Mi Rol y Proceso */}
              <section className="space-y-1.5">
                <h4 className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-dorado">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{modalCopy.processLabel}</span>
                </h4>
                <p className="font-sans text-sm leading-relaxed text-tinta sm:text-base">
                  {localized.process}
                </p>
              </section>

              {/* Resultado destacado */}
              <section className="rounded-2xl border border-salvia/50 bg-salvia/18 p-5">
                <h4 className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-bosque">
                  <CheckCircle2 className="h-4 w-4 text-bosque" aria-hidden="true" />
                  <span>{modalCopy.resultLabel}</span>
                </h4>
                <p className="mt-2 font-sans text-sm leading-relaxed font-medium text-bosque sm:text-base">
                  {localized.result}
                </p>
              </section>

              {/* Herramientas */}
              <section className="space-y-2.5 border-t border-bosque/12 pt-5">
                <h4 className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-dorado">
                  <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{modalCopy.toolsLabel}</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-bosque/15 bg-pergamino px-3 py-1 font-mono text-xs text-bosque"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
