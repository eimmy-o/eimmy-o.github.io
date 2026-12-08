import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, Sparkles } from 'lucide-react'
import Navbar from './components/Navbar'
import { useLanguage } from './context/LanguageContext'
import { PROFILE } from './data/content'

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function App() {
  const { lang, t } = useLanguage()

  return (
    <div id="top" className="min-h-screen bg-pergamino text-bosque">
      <Navbar />

      <main className="mx-auto max-w-5xl space-y-20 px-5 pt-28 pb-20 sm:px-8">
        {/* Hero Preview */}
        <motion.section
          key={`hero-${lang}`}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="rounded-2xl border border-bosque/12 bg-pergamino-light/90 p-7 shadow-xs sm:p-11"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-dorado/30 bg-pergamino px-3.5 py-1 font-mono text-xs font-medium text-bosque">
            <Sparkles className="h-3.5 w-3.5 text-dorado" aria-hidden="true" />
            <span>{t.hero.eyebrow}</span>
          </div>

          <p className="font-mono text-xs uppercase tracking-wider text-dorado">
            {t.hero.greeting}
          </p>

          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-bosque sm:text-5xl">
            {t.hero.headlineStart}
            <em className="font-normal italic text-ciruela">{t.hero.headlineAccent}</em>
            {t.hero.headlineEnd}
          </h1>

          <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-tinta">
            {t.hero.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-bosque px-5 py-2.5 font-sans text-sm font-medium text-pergamino-light transition-colors hover:bg-bosque/90"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4 text-salvia" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-bosque/25 bg-pergamino px-5 py-2.5 font-sans text-sm font-medium text-bosque transition-colors hover:border-bosque/50"
            >
              <span>{t.hero.secondaryCta}</span>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-bosque/10 pt-4 font-mono text-xs text-tinta/75">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-dorado" aria-hidden="true" />
              {PROFILE.location}
            </span>
            <span>{t.englishLevel}</span>
            <span>CV: {t.cvUrl}</span>
          </div>
        </motion.section>

        {/* #roles — Las Puertas */}
        <section id="roles" className="scroll-mt-24 space-y-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-dorado">{t.roles.eyebrow}</p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-bosque">{t.roles.title}</h2>
            <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-tinta">
              {t.roles.subtitle}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {t.roles.items.map((role) => (
              <article
                key={role.id}
                className="rounded-xl border border-bosque/12 bg-pergamino-light p-5 shadow-xs"
              >
                <span className="font-mono text-xs text-ciruela">{role.tag}</span>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-bosque">{role.title}</h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-tinta">{role.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* #work — Proyectos */}
        <section
          id="work"
          className="scroll-mt-24 rounded-2xl border border-bosque/12 bg-pergamino-light/80 p-7"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-dorado">{t.work.eyebrow}</p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-bosque">{t.work.title}</h2>
          <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-tinta">{t.work.subtitle}</p>
          <p className="mt-4 inline-block rounded-full bg-salvia/25 px-3 py-1 font-mono text-xs text-bosque">
            {t.work.comingSoon}
          </p>
        </section>

        {/* #about — Sobre Mí */}
        <section id="about" className="scroll-mt-24 space-y-4">
          <p className="font-mono text-xs uppercase tracking-wider text-dorado">{t.about.eyebrow}</p>
          <h2 className="font-display text-3xl font-semibold text-bosque">{t.about.title}</h2>
          <div className="space-y-3 max-w-2xl">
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
      </main>

      {/* #contact — Footer */}
      <footer
        id="contact"
        className="scroll-mt-24 border-t border-bosque/15 bg-pergamino-light/70 px-5 py-14 sm:px-8"
      >
        <div className="mx-auto max-w-5xl space-y-6">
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
