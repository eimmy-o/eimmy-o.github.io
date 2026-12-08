import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Check, Mail } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { PROFILE } from '../data/content'

function LeftShelfPlant() {
  return (
    <svg
      viewBox="0 0 84 110"
      fill="none"
      aria-hidden="true"
      className="h-20 w-14 shrink-0 sm:h-28 sm:w-20"
    >
      {/* Leaves */}
      <path
        d="M42 74C38 52 24 38 14 28"
        stroke="#2F4A2C"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="22" cy="36" rx="11" ry="5" transform="rotate(34 22 36)" fill="#A9BC94" />
      <path
        d="M42 74C42 48 44 28 46 12"
        stroke="#2F4A2C"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="46" cy="22" rx="6" ry="12" fill="#2F4A2C" opacity="0.88" />
      <path
        d="M42 74C48 54 60 40 70 30"
        stroke="#2F4A2C"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="62" cy="38" rx="11" ry="5" transform="rotate(-35 62 38)" fill="#A9BC94" />
      <ellipse cx="33" cy="52" rx="8" ry="4" transform="rotate(24 33 52)" fill="#2F4A2C" opacity="0.7" />
      <ellipse cx="54" cy="54" rx="8" ry="4" transform="rotate(-22 54 54)" fill="#2F4A2C" opacity="0.7" />

      {/* Ceramic pot */}
      <path d="M22 72H62L57 104H27L22 72Z" fill="#B8914A" opacity="0.88" />
      <rect x="19" y="68" width="46" height="7" rx="3" fill="#9E7936" />
      <path d="M27 84H57" stroke="#FAF6EE" strokeWidth="1.2" strokeOpacity="0.45" />
    </svg>
  )
}

function RightShelfPlant() {
  return (
    <svg
      viewBox="0 0 84 110"
      fill="none"
      aria-hidden="true"
      className="h-20 w-14 shrink-0 sm:h-28 sm:w-20"
    >
      {/* Trailing botanical stems */}
      <path
        d="M40 72C34 52 24 38 18 22"
        stroke="#2F4A2C"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <ellipse cx="22" cy="32" rx="9" ry="4.5" transform="rotate(42 22 32)" fill="#A9BC94" />
      <path
        d="M42 72C48 50 56 36 66 24"
        stroke="#2F4A2C"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <ellipse cx="60" cy="34" rx="9" ry="4.5" transform="rotate(-38 60 34)" fill="#2F4A2C" opacity="0.82" />
      <path
        d="M41 72C40 54 44 40 48 24"
        stroke="#2F4A2C"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="48" cy="22" r="4.5" fill="#B9A3D6" />
      <circle cx="34" cy="46" r="3.5" fill="#B9A3D6" opacity="0.8" />

      {/* Small terracotta / plum pot */}
      <path d="M25 74H59L54 104H30L25 74Z" fill="#6E2A4C" opacity="0.85" />
      <rect x="22" y="70" width="40" height="6.5" rx="3" fill="#5A213E" />
      <circle cx="42" cy="89" r="3" fill="#B8914A" opacity="0.75" />
    </svg>
  )
}

export default function BookshelfFooter() {
  const { t } = useLanguage()
  const { footer } = t
  const [copied, setCopied] = useState(false)

  const handleCopyGmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = PROFILE.email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 3200)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const books = [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      subtitle: '01',
      href: PROFILE.linkedin,
      external: true,
      heightClass: 'h-44 sm:h-52',
      widthClass: 'w-14 sm:w-16',
      bgClass: 'bg-bosque text-pergamino-light border-tinta/40',
      bandClass: 'bg-dorado/75',
      hoverTilt: -3.5,
    },
    {
      id: 'github',
      label: 'GitHub',
      subtitle: '02',
      href: PROFILE.github,
      external: true,
      heightClass: 'h-40 sm:h-48',
      widthClass: 'w-14 sm:w-16',
      bgClass: 'bg-ciruela text-pergamino-light border-[#4E1C36]/50',
      bandClass: 'bg-dorado/70',
      hoverTilt: -1.8,
    },
    {
      id: 'gmail',
      label: 'Gmail',
      subtitle: '03',
      onClick: handleCopyGmail,
      heightClass: 'h-48 sm:h-56',
      widthClass: 'w-14 sm:w-16',
      bgClass: 'bg-dorado text-tinta border-[#8E6C2E]/45',
      bandClass: 'bg-pergamino-light/65',
      hoverTilt: 2,
    },
    {
      id: 'cv',
      label: footer.cvBookLabel,
      subtitle: '04',
      href: t.cvUrl,
      download: t.cvFileName,
      heightClass: 'h-42 sm:h-50',
      widthClass: 'w-14 sm:w-16',
      bgClass: 'bg-lavanda text-bosque border-[#8E77AF]/45',
      bandClass: 'bg-bosque/30',
      hoverTilt: 3.5,
    },
  ]

  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-bosque/15 bg-pergamino-light/75 pt-16 pb-10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Encabezado cercano */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-wider text-dorado">
            {footer.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-bosque sm:text-5xl">
            {footer.title}
          </h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-tinta sm:text-base">
            {footer.subtitle}
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-dorado/90">
            {footer.shelfHint}
          </p>
        </div>

        {/* Toast flotante al copiar Gmail */}
        <div className="mt-6 flex min-h-10 items-center justify-center">
          <AnimatePresence>
            {copied && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-bosque/20 bg-bosque px-4 py-1.5 font-mono text-xs text-pergamino-light shadow-md"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-salvia" aria-hidden="true" />
                  {footer.copiedToast}
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="underline decoration-dorado underline-offset-4 transition-colors hover:text-salvia"
                >
                  {footer.openMail} ↗
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Estantería interactiva de libros */}
        <div className="mx-auto mt-4 max-w-3xl">
          {/* Fila de plantitas + 4 libros verticales apoyados */}
          <div className="flex items-end justify-center gap-2 px-2 sm:justify-between sm:px-8">
            <div className="hidden sm:block">
              <LeftShelfPlant />
            </div>

            {/* 4 Libros verticales */}
            <div className="flex items-end justify-center gap-2.5 sm:gap-4">
              {books.map((book) => {
                const bookClasses = `group relative flex ${book.heightClass} ${book.widthClass} cursor-pointer flex-col items-center justify-between rounded-t-md rounded-b-[2px] border px-2 py-3.5 shadow-[inset_-4px_0_8px_rgba(0,0,0,0.12),4px_0_12px_-4px_rgba(36,48,35,0.22)] transition-shadow hover:shadow-[inset_-4px_0_8px_rgba(0,0,0,0.12),8px_10px_20px_-6px_rgba(36,48,35,0.32)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dorado ${book.bgClass}`

                const innerContent = (
                  <>
                    {/* Borde superior sutil tipo hojas del libro */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-1 top-0 h-1 rounded-t-sm bg-pergamino-light/35"
                    />
                    {/* Banda decorativa superior del lomo */}
                    <span
                      aria-hidden="true"
                      className={`h-0.5 w-7 rounded-full ${book.bandClass}`}
                    />
                    {/* Título vertical en el lomo */}
                    <span className="[writing-mode:vertical-rl] rotate-180 font-display text-sm font-semibold tracking-wide sm:text-base">
                      {book.label}
                    </span>
                    {/* Numeración editorial + banda inferior */}
                    <div className="flex flex-col items-center gap-1.5">
                      <span className="font-mono text-[9px] opacity-75">{book.subtitle}</span>
                      <span
                        aria-hidden="true"
                        className={`h-0.5 w-7 rounded-full ${book.bandClass}`}
                      />
                    </div>
                  </>
                )

                const motionProps = {
                  whileHover: { y: -18, rotate: book.hoverTilt },
                  whileFocus: { y: -14, rotate: book.hoverTilt },
                  whileTap: { y: -8, scale: 0.98 },
                  transition: { type: 'spring', stiffness: 320, damping: 22 },
                  style: { transformOrigin: 'bottom center' },
                }

                if (book.onClick) {
                  return (
                    <motion.button
                      key={book.id}
                      type="button"
                      onClick={book.onClick}
                      aria-label={`${book.label} — ${PROFILE.email}`}
                      className={bookClasses}
                      {...motionProps}
                    >
                      {innerContent}
                    </motion.button>
                  )
                }

                return (
                  <motion.a
                    key={book.id}
                    href={book.href}
                    download={book.download}
                    target={book.external ? '_blank' : undefined}
                    rel={book.external ? 'noreferrer' : undefined}
                    className={bookClasses}
                    {...motionProps}
                  >
                    {innerContent}
                  </motion.a>
                )
              })}
            </div>

            <div className="hidden sm:block">
              <RightShelfPlant />
            </div>
          </div>

          {/* Repisa de madera estilizada */}
          <div className="relative" aria-hidden="true">
            {/* Superficie superior de la repisa */}
            <div className="h-4 w-full rounded-md border border-[#7C5B38]/40 bg-gradient-to-b from-[#C79F6E] via-[#AE8353] to-[#8C653C] shadow-md" />
            {/* Sombra proyectada debajo de la repisa */}
            <div className="mx-auto h-3 w-[94%] rounded-b-xl bg-gradient-to-b from-bosque/18 to-transparent" />
            {/* Soportes discretos de la repisa */}
            <div className="mx-auto -mt-2 flex w-[78%] justify-between">
              <div className="h-5 w-3 rounded-b-sm bg-gradient-to-b from-[#8C653C] to-[#6E4D2C] shadow-xs" />
              <div className="h-5 w-3 rounded-b-sm bg-gradient-to-b from-[#8C653C] to-[#6E4D2C] shadow-xs" />
            </div>
          </div>

          {/* Enlace directo mailto discreto debajo de la repisa */}
          <div className="mt-5 flex justify-center">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-bosque/15 bg-pergamino px-4 py-1.5 font-mono text-xs text-bosque transition-colors hover:border-dorado hover:text-ciruela"
            >
              <Mail className="h-3.5 w-3.5 text-dorado" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>

        {/* Pie de página discreto */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-bosque/12 pt-6 font-mono text-xs text-tinta/70 sm:flex-row">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {PROFILE.name} · {footer.locationNote} · {footer.rights}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-bosque/15 bg-pergamino px-3.5 py-1.5 font-mono text-xs font-medium text-bosque transition-colors hover:border-bosque/40 hover:bg-bosque hover:text-pergamino-light"
          >
            <span>{footer.backToTop}</span>
            <ArrowUp
              className="h-3.5 w-3.5 text-dorado transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-salvia"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  )
}
