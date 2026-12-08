import { motion } from 'framer-motion'
import { ArrowDownRight, Download } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import LanyardBadge from './LanyardBadge'

const editorialContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const editorialItem = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero() {
  const { t } = useLanguage()
  const { hero } = t

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative pt-24 pb-12 sm:pt-28 md:pt-32 md:pb-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Columna izquierda: Contenido editorial */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={editorialContainer}
          className="space-y-6 lg:col-span-7"
        >
          {/* Etiqueta de disponibilidad con punto verde pulsante */}
          <motion.div variants={editorialItem}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-bosque/15 bg-pergamino-light/90 px-3.5 py-1.5 font-mono text-xs font-medium text-bosque shadow-2xs">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
              </span>
              <span>{hero.availability}</span>
            </span>
          </motion.div>

          {/* Titular principal en Fraunces */}
          <motion.h1
            id="hero-heading"
            variants={editorialItem}
            className="font-display text-4xl leading-[1.12] font-semibold tracking-tight text-bosque sm:text-5xl lg:text-[3.35rem]"
          >
            {hero.headlineStart}
            <em className="font-normal italic text-ciruela">{hero.headlineAccent}</em>
            {hero.headlineEnd}
          </motion.h1>

          {/* Subtítulo breve */}
          <motion.p
            variants={editorialItem}
            className="max-w-xl font-sans text-base leading-relaxed text-tinta sm:text-[1.05rem]"
          >
            {hero.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={editorialItem}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-bosque px-6 py-3 font-sans text-sm font-medium text-pergamino-light shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-bosque/92 hover:shadow-md"
            >
              <span>{hero.primaryCta}</span>
              <ArrowDownRight
                className="h-4 w-4 text-salvia transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={t.cvUrl}
              download={t.cvFileName}
              className="inline-flex items-center gap-2 rounded-full border border-dorado/75 bg-pergamino-light/70 px-6 py-3 font-sans text-sm font-medium text-bosque transition-all duration-200 hover:-translate-y-0.5 hover:border-bosque hover:bg-pergamino-light"
            >
              <Download className="h-4 w-4 text-dorado" aria-hidden="true" />
              <span>{hero.secondaryCta}</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Columna derecha: Gafete interactivo 3D */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <LanyardBadge />
        </div>
      </div>
    </section>
  )
}
