import { motion } from 'framer-motion'
import { Sparkles, Leaf, Feather, CheckCircle2 } from 'lucide-react'

const PALETTE = [
  { name: 'Pergamino', token: 'pergamino', hex: '#F3EBDD', role: 'Fondo principal', bgClass: 'bg-pergamino', darkText: true },
  { name: 'Pergamino Light', token: 'pergamino-light', hex: '#FAF6EE', role: 'Tarjetas / Superficies', bgClass: 'bg-pergamino-light', darkText: true },
  { name: 'Salvia', token: 'salvia', hex: '#A9BC94', role: 'Acento botánico suave', bgClass: 'bg-salvia', darkText: true },
  { name: 'Bosque', token: 'bosque', hex: '#2F4A2C', role: 'Texto principal y acento primario', bgClass: 'bg-bosque', darkText: false },
  { name: 'Tinta', token: 'tinta', hex: '#243023', role: 'Párrafos largos', bgClass: 'bg-tinta', darkText: false },
  { name: 'Ciruela', token: 'ciruela', hex: '#6E2A4C', role: 'Acento editorial profundo', bgClass: 'bg-ciruela', darkText: false },
  { name: 'Lavanda', token: 'lavanda', hex: '#B9A3D6', role: 'Detalle fantasía sutil', bgClass: 'bg-lavanda', darkText: true },
  { name: 'Dorado', token: 'dorado', hex: '#B8914A', role: 'Resaltado cálido / foco', bgClass: 'bg-dorado', darkText: false },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function App() {
  return (
    <div className="min-h-screen px-5 py-10 sm:px-8 md:py-16">
      <motion.main
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="mx-auto max-w-4xl space-y-12"
      >
        {/* Header / Hero de prueba */}
        <motion.header
          variants={itemVariants}
          className="rounded-2xl border border-bosque/12 bg-pergamino-light/90 p-7 shadow-sm sm:p-10"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-dorado/30 bg-pergamino px-3.5 py-1 font-mono text-xs font-medium text-bosque">
            <Sparkles className="h-3.5 w-3.5 text-dorado" aria-hidden="true" />
            <span>ETAPA 1 · DESIGN SYSTEM READY</span>
          </div>

          <h1 className="font-display text-4xl font-semibold tracking-tight text-bosque sm:text-5xl">
            Cozy Fantasy <span className="italic font-normal text-ciruela">Editorial</span>
          </h1>

          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-tinta">
            Base visual y técnica configurada para <strong className="font-semibold text-bosque">eimmy-o.github.io</strong>.
            Estructura clara y escaneable para reclutadores de Producto y UX, con calidez de pergamino,
            acentos botánicos y micro-interacciones suaves.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-bosque/80">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-salvia/25 px-2.5 py-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-bosque" aria-hidden="true" />
              Vite + React + Tailwind CSS
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-lavanda/25 px-2.5 py-1">
              <Feather className="h-3.5 w-3.5 text-ciruela" aria-hidden="true" />
              Framer Motion + Lucide
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-dorado/15 px-2.5 py-1">
              <Leaf className="h-3.5 w-3.5 text-dorado" aria-hidden="true" />
              SVG Paper Grain (3.5%)
            </span>
          </div>
        </motion.header>

        {/* Paleta de Colores */}
        <motion.section variants={itemVariants} aria-labelledby="palette-heading">
          <div className="mb-4 flex items-baseline justify-between">
            <h2 id="palette-heading" className="font-display text-2xl font-semibold text-bosque">
              Paleta de Colores
            </h2>
            <span className="font-mono text-xs text-tinta/70">8 tokens definidos</span>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            {PALETTE.map((swatch) => (
              <motion.div
                key={swatch.token}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden rounded-xl border border-bosque/12 bg-pergamino-light shadow-xs"
              >
                <div className={`h-20 w-full ${swatch.bgClass} border-b border-bosque/10`} />
                <div className="p-3">
                  <p className="font-sans text-sm font-semibold text-bosque">{swatch.name}</p>
                  <p className="font-mono text-xs text-dorado">{swatch.hex}</p>
                  <p className="mt-1 font-sans text-xs leading-snug text-tinta/80">{swatch.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Espécimen Tipográfico */}
        <motion.section
          variants={itemVariants}
          aria-labelledby="typography-heading"
          className="rounded-2xl border border-bosque/12 bg-pergamino-light p-6 shadow-xs sm:p-8"
        >
          <div className="mb-6 flex items-baseline justify-between border-b border-bosque/10 pb-3">
            <h2 id="typography-heading" className="font-display text-2xl font-semibold text-bosque">
              Tipografía Editorial
            </h2>
            <span className="font-mono text-xs text-tinta/70">Fraunces · Poppins · JetBrains Mono</span>
          </div>

          <div className="space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-dorado">
                Display / Títulos — Fraunces (400, 600, 700, italic)
              </span>
              <p className="mt-1.5 font-display text-3xl font-bold text-bosque sm:text-4xl">
                Diseñando productos digitales con <em className="font-normal italic text-ciruela">claridad y alma</em>.
              </p>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-dorado">
                Cuerpo / UI — Poppins (300, 400, 500, 600)
              </span>
              <p className="mt-1.5 font-sans text-base font-normal leading-relaxed text-tinta">
                La jerarquía visual prioriza la lectura rápida para reclutadores y líderes de producto:
                márgenes generosos, alto contraste sobre pergamino y <span className="font-semibold text-bosque">elementos interactivos nítidos</span>.
              </p>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-dorado">
                Detalles técnicos / Fechas — JetBrains Mono (400, 500)
              </span>
              <p className="mt-1.5 font-mono text-sm font-medium text-bosque">
                2024 — 2026 · UX / PRODUCT DESIGN · CASE STUDY 01 · v1.0.0
              </p>
            </div>
          </div>
        </motion.section>
      </motion.main>
    </div>
  )
}
