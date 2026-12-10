import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  GraduationCap,
  MapPin,
  RotateCw,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { PROFILE } from '../data/content'

function GoldSealStar({ className = '' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="24"
        cy="24"
        r="21"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="2.5 3"
        opacity="0.7"
      />
      <circle
        cx="24"
        cy="24"
        r="16.5"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.45"
      />
      <path
        d="M24 10L26.5 21.5L38 24L26.5 26.5L24 38L21.5 26.5L10 24L21.5 21.5L24 10Z"
        fill="currentColor"
      />
      <circle cx="24" cy="24" r="2.2" fill="#FAF6EE" />
    </svg>
  )
}

function PortraitFallback() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-pergamino via-salvia/20 to-lavanda/20 p-5 text-bosque">
      {/* Subtle botanical arch SVG */}
      <svg
        viewBox="0 0 180 180"
        fill="none"
        aria-hidden="true"
        className="h-full w-full max-w-[156px]"
      >
        <rect
          x="14"
          y="14"
          width="152"
          height="152"
          rx="22"
          stroke="#B8914A"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          opacity="0.55"
        />
        {/* Botanical sprigs */}
        <path
          d="M38 134C48 112 62 100 84 96"
          stroke="#A9BC94"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M142 134C132 112 118 100 96 96"
          stroke="#A9BC94"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <ellipse cx="52" cy="112" rx="7" ry="3.5" transform="rotate(-35 52 112)" fill="#A9BC94" opacity="0.65" />
        <ellipse cx="128" cy="112" rx="7" ry="3.5" transform="rotate(35 128 112)" fill="#A9BC94" opacity="0.65" />
        {/* Monogram medallion */}
        <circle cx="90" cy="78" r="34" fill="#FAF6EE" stroke="#2F4A2C" strokeWidth="1.5" strokeOpacity="0.22" />
        <text
          x="90"
          y="87"
          textAnchor="middle"
          fill="#2F4A2C"
          fontFamily="Fraunces, Georgia, serif"
          fontSize="30"
          fontWeight="600"
          fontStyle="italic"
        >
          EO
        </text>
        {/* Small gold sparkle */}
        <path
          d="M128 42L130 48L136 50L130 52L128 58L126 52L120 50L126 48L128 42Z"
          fill="#B8914A"
        />
        <text
          x="90"
          y="144"
          textAnchor="middle"
          fill="#2F4A2C"
          opacity="0.55"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.4"
        >
          MINI-ME-BADGE.PNG
        </text>
      </svg>
    </div>
  )
}

export default function LanyardBadge() {
  const { t } = useLanguage()
  const badgeCopy = t.hero.badge
  const [isFlipped, setIsFlipped] = useState(false)
  const [imgError, setImgError] = useState(false)
  const [copied, setCopied] = useState(false)
  const cardRef = useRef(null)

  // 3D hover tilt values (desktop)
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const tiltX = useSpring(rawRotateX, { stiffness: 220, damping: 20, mass: 0.5 })
  const tiltY = useSpring(rawRotateY, { stiffness: 220, damping: 20, mass: 0.5 })

  const handleMouseMove = (event) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    rawRotateY.set(x * 14)
    rawRotateX.set(-y * 14)
  }

  const handleMouseLeave = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  const handleToggleFlip = () => {
    setIsFlipped((prev) => !prev)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleToggleFlip()
    }
  }

  const handleCopyEmail = async (event) => {
    event.stopPropagation()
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
    window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <div className="relative mx-auto flex w-full max-w-[310px] flex-col items-center select-none sm:max-w-[325px]">
      {/* Pendulum drop + sway wrapper anchored at top */}
      <motion.div
        initial={{ y: -44, opacity: 0, rotate: 5.5 }}
        animate={{
          y: 0,
          opacity: 1,
          rotate: [5.5, -3.5, 1.8, -0.7, 0],
        }}
        transition={{
          y: { type: 'spring', stiffness: 130, damping: 14, mass: 0.95 },
          opacity: { duration: 0.4 },
          rotate: { duration: 1.55, ease: [0.22, 1, 0.36, 1], delay: 0.08 },
        }}
        style={{ transformOrigin: 'top center' }}
        className="flex w-full flex-col items-center"
      >
        {/* Cordón (Lanyard) en tono bosque */}
        <div className="relative flex flex-col items-center" aria-hidden="true">
          <div className="relative h-16 w-8 overflow-hidden rounded-b-sm bg-bosque shadow-xs sm:h-20">
            {/* Línea tejida editorial sutil */}
            <div className="absolute inset-y-0 left-1.5 w-px bg-salvia/30" />
            <div className="absolute inset-y-0 right-1.5 w-px bg-salvia/30" />
            <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-t from-black/20 to-transparent" />
          </div>

          {/* Argolla + Clip metálico en dorado */}
          <div className="-mt-1 flex flex-col items-center">
            <div className="h-3.5 w-6 rounded-sm border border-[#8E6D32]/50 bg-gradient-to-b from-[#DFC07C] via-dorado to-[#967233] shadow-xs" />
            <div className="-mt-0.5 h-4 w-3 rounded-b-full border-2 border-dorado bg-pergamino shadow-inner" />
            <div className="-mt-1.5 z-10 h-5 w-10 rounded-md border border-[#8E6D32]/50 bg-gradient-to-b from-[#E5C989] via-dorado to-[#926E30] shadow-sm">
              <div className="mx-auto mt-1.5 h-1.5 w-5 rounded-full bg-pergamino-light/60" />
            </div>
          </div>
        </div>

        {/* Contenedor con perspectiva 3D (sin overflow-hidden para compatibilidad Safari) */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ perspective: 1100 }}
          className="-mt-9 w-full"
        >
          {/* Capa de inclinación 3D por cursor */}
          <motion.div
            style={{
              rotateX: tiltX,
              rotateY: tiltY,
              transformStyle: 'preserve-3d',
            }}
            className="w-full"
          >
            {/* Tarjeta interactiva con flip 180° */}
            <motion.div
              role="button"
              tabIndex={0}
              aria-pressed={isFlipped}
              aria-label={badgeCopy.ariaLabel}
              onClick={handleToggleFlip}
              onKeyDown={handleKeyDown}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 240, damping: 24, mass: 0.9 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative h-[428px] w-full cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dorado"
            >
              {/* ==================== FRENTE ==================== */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(0deg) translateZ(1px)',
                }}
                className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-bosque/15 bg-pergamino-light p-5 shadow-[0_18px_40px_-18px_rgba(47,74,44,0.28)]"
              >
                {/* Ranura superior + encabezado */}
                <div>
                  <div className="mx-auto mb-3.5 h-2 w-10 rounded-full border border-bosque/15 bg-pergamino shadow-inner" />

                  <div className="flex items-center justify-between font-mono text-[10px] font-medium tracking-widest text-bosque/65">
                    <span>{badgeCopy.idLabel}</span>
                    <span className="text-dorado">✦</span>
                  </div>
                </div>

                {/* Marco cuadrado/redondeado para mini-me-badge.png */}
                <div className="relative mx-auto my-3 aspect-square w-full max-w-[310px] overflow-hidden rounded-2xl border border-bosque/12 bg-pergamino shadow-inner">
                  {!imgError ? (
                    <img
                      src={PROFILE.assets.badge}
                      alt={PROFILE.name}
                      onError={() => setImgError(true)}
                      className="h-auto w-full object-cover"
                    />
                  ) : (
                    <PortraitFallback />
                  )}

                  {/* Sello dorado minimalista en esquina */}
                  <GoldSealStar className="pointer-events-none absolute right-2 bottom-2 h-9 w-9 text-dorado drop-shadow-xs" />
                </div>

                {/* Nombre, rol y micro-indicación */}
                <div className="space-y-2 text-center">
                  <div>
                    <h2 className="font-display text-2xl font-semibold tracking-tight text-bosque">
                      {PROFILE.name}
                    </h2>
                    <p className="mt-0.5 font-mono text-[11px] font-medium text-ciruela">
                      {badgeCopy.role}
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 pt-1 font-mono text-[11px] text-tinta/60">
                    <RotateCw className="h-3 w-3 text-dorado" aria-hidden="true" />
                    <span>{badgeCopy.flipHint}</span>
                  </div>
                </div>
              </div>

              {/* ==================== REVERSO ==================== */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg) translateZ(1px)',
                }}
                className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-bosque/20 bg-bosque p-6 text-pergamino-light shadow-[0_18px_40px_-18px_rgba(47,74,44,0.35)]"
              >
                {/* Ranura superior + encabezado */}
                <div>
                  <div className="mx-auto mb-4 h-2 w-10 rounded-full border border-pergamino/20 bg-tinta/60" />

                  <div className="flex items-center justify-between border-b border-pergamino/15 pb-3">
                    <div>
                      <p className="font-display text-xl font-semibold text-pergamino-light">
                        {PROFILE.name}
                      </p>
                      <p className="font-mono text-[10px] tracking-widest text-salvia">
                        {badgeCopy.idLabel}
                      </p>
                    </div>
                    <GoldSealStar className="h-9 w-9 text-dorado" />
                  </div>
                </div>

                {/* Datos clave */}
                <ul className="space-y-3 font-sans text-sm text-pergamino/90">
                  <li className="flex items-center gap-3 rounded-xl bg-pergamino/8 px-3.5 py-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-dorado" aria-hidden="true" />
                    <span>{PROFILE.location}</span>
                  </li>
                  <li className="flex items-center gap-3 rounded-xl bg-pergamino/8 px-3.5 py-2.5">
                    <Globe className="h-4 w-4 shrink-0 text-salvia" aria-hidden="true" />
                    <span>{badgeCopy.english}</span>
                  </li>
                  <li className="flex items-center gap-3 rounded-xl bg-pergamino/8 px-3.5 py-2.5">
                    <GraduationCap className="h-4 w-4 shrink-0 text-lavanda" aria-hidden="true" />
                    <span>{badgeCopy.education}</span>
                  </li>
                </ul>

                {/* Botón copiar correo + links rápidos */}
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dorado/60 bg-dorado/15 px-4 py-2.5 font-mono text-xs font-medium text-pergamino-light transition-colors hover:bg-dorado/25"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-salvia" aria-hidden="true" />
                        <span>{badgeCopy.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-dorado" aria-hidden="true" />
                        <span>{badgeCopy.copyEmail}</span>
                      </>
                    )}
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-pergamino/15 bg-pergamino/8 px-3 py-2 font-mono text-xs text-pergamino-light transition-colors hover:border-salvia/50 hover:bg-pergamino/15"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink className="h-3 w-3 text-salvia" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-pergamino/15 bg-pergamino/8 px-3 py-2 font-mono text-xs text-pergamino-light transition-colors hover:border-salvia/50 hover:bg-pergamino/15"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="h-3 w-3 text-salvia" aria-hidden="true" />
                    </a>
                  </div>

                  <p className="flex items-center justify-center gap-1.5 pt-0.5 font-mono text-[10px] text-pergamino/55">
                    <RotateCw className="h-3 w-3 text-dorado" aria-hidden="true" />
                    <span>{badgeCopy.flipBackHint}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
