import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { PROFILE } from '../data/content'

const TOOL_GROUP_ACCENTS = {
  pm: 'border-salvia/55 bg-salvia/15 text-bosque',
  ux: 'border-lavanda/60 bg-lavanda/20 text-ciruela',
  dev: 'border-bosque/20 bg-pergamino text-bosque',
  ai: 'border-dorado/45 bg-dorado/12 text-bosque',
}

function BotanicalCorner({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 56C10 34 26 14 54 10"
        stroke="#A9BC94"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse
        cx="22"
        cy="34"
        rx="7"
        ry="3.2"
        transform="rotate(-38 22 34)"
        fill="#A9BC94"
        opacity="0.55"
      />
      <ellipse
        cx="35"
        cy="20"
        rx="6.5"
        ry="3"
        transform="rotate(-20 35 20)"
        fill="#A9BC94"
        opacity="0.45"
      />
      <path
        d="M46 28L47.5 32.5L52 34L47.5 35.5L46 40L44.5 35.5L40 34L44.5 32.5L46 28Z"
        fill="#B8914A"
        opacity="0.85"
      />
    </svg>
  )
}

function AboutPortraitFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-pergamino via-salvia/20 to-lavanda/18 p-8 text-center">
      <svg viewBox="0 0 200 220" fill="none" aria-hidden="true" className="w-full max-w-[190px]">
        <path
          d="M32 196V96C32 58.4446 62.4446 28 100 28C137.555 28 168 58.4446 168 96V196"
          stroke="#B8914A"
          strokeWidth="1.3"
          strokeDasharray="4 4"
          opacity="0.6"
        />
        <circle cx="100" cy="100" r="42" fill="#FAF6EE" stroke="#2F4A2C" strokeWidth="1.4" strokeOpacity="0.22" />
        <text
          x="100"
          y="112"
          textAnchor="middle"
          fill="#2F4A2C"
          fontFamily="Fraunces, Georgia, serif"
          fontSize="36"
          fontWeight="600"
          fontStyle="italic"
        >
          eimmy.
        </text>
        <path
          d="M52 172C66 154 80 146 100 146C120 146 134 154 148 172"
          stroke="#A9BC94"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <text
          x="100"
          y="194"
          textAnchor="middle"
          fill="#2F4A2C"
          opacity="0.55"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.3"
        >
          MINI-ME-ABOUT.PNG
        </text>
      </svg>
    </div>
  )
}

export default function AboutAndExperience() {
  const { t } = useLanguage()
  const { about, experience } = t
  const [imgError, setImgError] = useState(false)

  return (
    <div className="space-y-24">
      {/* ==================== #about — SOBRE MÍ ==================== */}
      <section id="about" aria-labelledby="about-heading" className="scroll-mt-24">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Columna izquierda: Marco editorial con retrato + detalles botánicos */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
          >
            <div className="relative rounded-3xl border border-bosque/15 bg-pergamino-light p-4 shadow-xs">
              <BotanicalCorner className="pointer-events-none absolute -top-3 -left-3 h-16 w-16" />
              <BotanicalCorner className="pointer-events-none absolute -right-3 -bottom-3 h-16 w-16 rotate-180" />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-bosque/12 bg-pergamino">
                {!imgError ? (
                  <img
                    src={PROFILE.assets.about}
                    alt={PROFILE.name}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <AboutPortraitFallback />
                )}
              </div>

              <div className="mt-3.5 flex items-center justify-between px-1 font-mono text-[11px] text-bosque/75">
                <span>{PROFILE.location}</span>
                <span className="text-dorado">{t.englishLevel}</span>
              </div>
            </div>
          </motion.div>

          {/* Columna derecha: Biografía + Chips de herramientas agrupadas */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-7 lg:col-span-7"
          >
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-dorado">
                {about.eyebrow}
              </p>
              <h2
                id="about-heading"
                className="font-display text-3xl font-semibold tracking-tight text-bosque sm:text-4xl"
              >
                {about.title}
              </h2>
              <div className="space-y-3.5 pt-1">
                {about.bio.map((paragraph, index) => (
                  <p key={index} className="font-sans text-sm leading-relaxed text-tinta sm:text-base">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Herramientas agrupadas */}
            <div className="space-y-4 border-t border-bosque/12 pt-6">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-dorado">
                {about.toolsHeading}
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                {about.toolGroups.map((group) => {
                  const chipStyle =
                    TOOL_GROUP_ACCENTS[group.id] ?? 'border-bosque/15 bg-pergamino text-bosque'
                  return (
                    <div
                      key={group.id}
                      className="rounded-2xl border border-bosque/12 bg-pergamino-light/90 p-4"
                    >
                      <p className="font-display text-base font-semibold text-bosque">
                        {group.label}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {group.items.map((tool) => (
                          <span
                            key={tool}
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${chipStyle}`}
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== #experience — TRAYECTORIA ==================== */}
      <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-24 space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-dorado">
            {experience.eyebrow}
          </p>
          <h2
            id="experience-heading"
            className="font-display text-3xl font-semibold tracking-tight text-bosque sm:text-4xl"
          >
            {experience.title}
          </h2>
          <p className="font-sans text-sm leading-relaxed text-tinta sm:text-base">
            {experience.subtitle}
          </p>
        </div>

        {/* Línea de tiempo vertical minimalista en dorado / bosque */}
        <ol className="relative space-y-8 border-l-2 border-dorado/45 pl-6 sm:pl-9">
          {experience.items.map((item, index) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Nodo dorado / bosque sobre la línea vertical */}
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-dorado bg-pergamino-light sm:-left-[45px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-bosque" />
              </span>

              <article className="rounded-2xl border border-bosque/14 bg-pergamino-light/95 p-5 shadow-2xs sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-dorado">
                    {item.period}
                  </span>
                  <span className="font-mono text-xs text-bosque/70">
                    {item.organization}
                  </span>
                </div>

                <h3 className="mt-1.5 font-display text-xl font-semibold text-bosque sm:text-2xl">
                  {item.role}
                </h3>

                <p className="mt-2 font-sans text-sm leading-relaxed text-tinta">
                  {item.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-bosque/12 bg-pergamino px-2.5 py-0.5 font-mono text-[11px] text-bosque/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </motion.li>
          ))}
        </ol>
      </section>
    </div>
  )
}
