import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const DOOR_STYLES = {
  pm: {
    leafBg: 'bg-bosque',
    fluting:
      'repeating-linear-gradient(90deg, rgba(255,255,255,0.045) 0px, rgba(255,255,255,0.045) 2px, transparent 2px, transparent 10px, rgba(0,0,0,0.12) 10px, rgba(0,0,0,0.12) 11px)',
    innerTrim: 'border-pergamino/18',
    numberText: 'text-pergamino/60',
    badgeBg: 'bg-bosque text-pergamino-light',
    bulletColor: 'bg-bosque',
    ctaBg: 'bg-bosque text-pergamino-light hover:bg-bosque/90',
  },
  ux: {
    leafBg: 'bg-ciruela',
    fluting:
      'repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 2px, transparent 2px, transparent 10px, rgba(0,0,0,0.14) 10px, rgba(0,0,0,0.14) 11px)',
    innerTrim: 'border-pergamino/18',
    numberText: 'text-pergamino/65',
    badgeBg: 'bg-ciruela text-pergamino-light',
    bulletColor: 'bg-ciruela',
    ctaBg: 'bg-ciruela text-pergamino-light hover:bg-ciruela/90',
  },
  dev: {
    leafBg: 'bg-salvia',
    fluting:
      'repeating-linear-gradient(90deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 2px, transparent 2px, transparent 10px, rgba(47,74,44,0.12) 10px, rgba(47,74,44,0.12) 11px)',
    innerTrim: 'border-bosque/22',
    numberText: 'text-bosque/75',
    badgeBg: 'bg-salvia text-bosque',
    bulletColor: 'bg-bosque',
    ctaBg: 'bg-salvia text-bosque hover:bg-salvia/85 border border-bosque/20',
  },
}

function ArchDoor({ door, isActive, isDimmed, onHover, onSelect }) {
  const style = DOOR_STYLES[door.id]

  return (
    <motion.div
      onMouseEnter={onHover}
      animate={{
        opacity: isDimmed ? 0.3 : 1,
        scale: isActive ? 1.02 : 1,
      }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center"
    >
      {/* Marco arquitectónico pergamino claro con arco */}
      <button
        type="button"
        onClick={onSelect}
        onFocus={onHover}
        aria-pressed={isActive}
        className="group relative w-full max-w-[205px] cursor-pointer rounded-t-[115px] rounded-b-xl border border-bosque/15 bg-pergamino-light p-2.5 text-left shadow-[0_14px_30px_-18px_rgba(47,74,44,0.28)] transition-shadow hover:shadow-[0_18px_36px_-14px_rgba(47,74,44,0.34)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dorado"
      >
        {/* Marco interior + profundidad luminosa */}
        <div
          style={{ perspective: 950 }}
          className="relative h-[300px] w-full rounded-t-[105px] rounded-b-lg bg-gradient-to-br from-dorado/28 via-pergamino to-pergamino-light shadow-inner"
        >
          {/* Destello cálido interior al entreabrirse */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute inset-0 rounded-t-[105px] rounded-b-lg bg-[radial-gradient(circle_at_75%_45%,rgba(184,145,74,0.32),transparent_70%)]"
          />

          {/* Hoja de la puerta con apertura 3D sobre bisagra izquierda */}
          <motion.div
            animate={{
              rotateY: isActive ? -28 : 0,
            }}
            transition={{ type: 'spring', stiffness: 210, damping: 22, mass: 0.9 }}
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
            }}
            className={`relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-t-[105px] rounded-b-lg px-3.5 pt-8 pb-5 shadow-md ${style.leafBg}`}
          >
            {/* Textura vertical acanalada sutil */}
            <div
              aria-hidden="true"
              style={{ backgroundImage: style.fluting }}
              className="pointer-events-none absolute inset-0"
            />

            {/* Moldura interior en arco */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-2.5 rounded-t-[96px] rounded-b-md border ${style.innerTrim}`}
            />

            {/* Número editorial superior */}
            <span className={`relative z-10 font-mono text-[10px] tracking-[0.22em] ${style.numberText}`}>
              {door.doorNumber}
            </span>

            {/* Placa metálica en dorado (#B8914A) */}
            <div className="relative z-10 w-full rounded-md border border-[#8D6C2F]/60 bg-gradient-to-b from-[#DFC07D] via-dorado to-[#9E7936] px-2.5 py-2 text-center shadow-sm">
              {/* Remaches sutiles */}
              <span
                aria-hidden="true"
                className="absolute top-1 left-1 h-1 w-1 rounded-full bg-bosque/45"
              />
              <span
                aria-hidden="true"
                className="absolute top-1 right-1 h-1 w-1 rounded-full bg-bosque/45"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-1 h-1 w-1 rounded-full bg-bosque/45"
              />
              <span
                aria-hidden="true"
                className="absolute right-1 bottom-1 h-1 w-1 rounded-full bg-bosque/45"
              />
              <span className="block font-mono text-[10px] font-semibold tracking-[0.14em] text-tinta">
                {door.plaque}
              </span>
            </div>

            {/* Manija dorada en el costado derecho */}
            <div
              aria-hidden="true"
              className="absolute top-[58%] right-3 z-10 flex flex-col items-center"
            >
              <div className="h-7 w-2.5 rounded-full border border-[#85642A]/50 bg-gradient-to-b from-[#E4C684] via-dorado to-[#8E6B2E] shadow-xs" />
              <div className="-mt-4.5 h-3.5 w-3.5 rounded-full border border-[#7E5E26]/60 bg-gradient-to-br from-[#F2DBA3] via-dorado to-[#8C682B] shadow-sm" />
            </div>

            {/* Zócalo inferior decorativo */}
            <div
              aria-hidden="true"
              className={`relative z-10 h-8 w-full rounded-sm border ${style.innerTrim} opacity-70`}
            />
          </motion.div>
        </div>

        {/* Base / umbral de la puerta */}
        <div
          aria-hidden="true"
          className="mx-auto mt-2 h-1.5 w-[94%] rounded-full bg-bosque/12"
        />
      </button>
    </motion.div>
  )
}

export default function RoleDoors({ onEnterRole }) {
  const { t } = useLanguage()
  const { roles } = t

  const [hoveredDoorId, setHoveredDoorId] = useState(null)
  const [selectedDoorId, setSelectedDoorId] = useState(null)
  const [mobileOpenId, setMobileOpenId] = useState('pm')

  const activeDoorId = hoveredDoorId ?? selectedDoorId
  const activeDoor = roles.items.find((item) => item.id === activeDoorId) ?? null
  const activeStyle = activeDoor ? DOOR_STYLES[activeDoor.id] : null

  const handleDesktopSelect = (doorId) => {
    setSelectedDoorId((prev) => (prev === doorId ? null : doorId))
  }

  return (
    <section id="roles" aria-labelledby="roles-heading" className="scroll-mt-24 space-y-10">
      {/* Encabezado editorial */}
      <div className="max-w-2xl space-y-2.5">
        <p className="font-mono text-xs uppercase tracking-wider text-dorado">
          {roles.eyebrow}
        </p>
        <h2
          id="roles-heading"
          className="font-display text-3xl font-semibold tracking-tight text-bosque sm:text-4xl"
        >
          {roles.title}
        </h2>
        <p className="font-sans text-sm leading-relaxed text-tinta sm:text-base">
          {roles.subtitle}
        </p>
      </div>

      {/* ==================== DESKTOP (lg+): 3 Puertas 3D + Panel lateral ==================== */}
      <div
        onMouseLeave={() => setHoveredDoorId(null)}
        className="hidden items-center gap-8 lg:grid lg:grid-cols-12"
      >
        {/* 3 Puertas arquitectónicas */}
        <div className="grid grid-cols-3 gap-5 lg:col-span-7">
          {roles.items.map((door) => {
            const isActive = activeDoorId === door.id
            const isDimmed = activeDoorId !== null && !isActive

            return (
              <ArchDoor
                key={door.id}
                door={door}
                isActive={isActive}
                isDimmed={isDimmed}
                onHover={() => setHoveredDoorId(door.id)}
                onSelect={() => handleDesktopSelect(door.id)}
              />
            )
          })}
        </div>

        {/* Panel lateral de entregables + CTA */}
        <div className="lg:col-span-5">
          <div className="relative min-h-[340px] rounded-2xl border border-bosque/12 bg-pergamino-light/95 p-7 shadow-xs">
            <AnimatePresence mode="wait">
              {activeDoor && activeStyle ? (
                <motion.div
                  key={activeDoor.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-medium tracking-wider ${activeStyle.badgeBg}`}
                      >
                        {activeDoor.plaque}
                      </span>
                      <span className="font-mono text-xs text-dorado">
                        {activeDoor.doorNumber} / 03
                      </span>
                    </div>

                    <p className="font-display text-xl font-semibold text-bosque">
                      {activeDoor.tagline}
                    </p>

                    <div className="space-y-2.5 pt-1">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-dorado">
                        {roles.deliverablesLabel}
                      </p>
                      <ul className="space-y-2">
                        {activeDoor.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 font-sans text-sm leading-snug text-tinta"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${activeStyle.bulletColor}`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onEnterRole?.(activeDoor.id)}
                      className={`group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 font-sans text-sm font-medium transition-all duration-200 ${activeStyle.ctaBg}`}
                    >
                      <span>{roles.enterCta}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex min-h-[284px] flex-col items-center justify-center space-y-3 text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-dorado/40 bg-pergamino text-dorado">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-bosque">
                    {roles.idleTitle}
                  </h3>
                  <p className="max-w-xs font-sans text-sm leading-relaxed text-tinta/80">
                    {roles.idleHint}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ==================== MÓVIL & TABLET (< lg): Acordeón táctil limpio ==================== */}
      <div className="space-y-3.5 lg:hidden">
        {roles.items.map((door) => {
          const isOpen = mobileOpenId === door.id
          const style = DOOR_STYLES[door.id]

          return (
            <div
              key={door.id}
              className="overflow-hidden rounded-2xl border border-bosque/14 bg-pergamino-light shadow-2xs"
            >
              <button
                type="button"
                onClick={() => setMobileOpenId((prev) => (prev === door.id ? null : door.id))}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-4 text-left"
              >
                <div className="flex items-center gap-3.5">
                  {/* Mini puerta con arco */}
                  <div
                    aria-hidden="true"
                    className={`relative flex h-14 w-10 shrink-0 items-center justify-center rounded-t-full rounded-b-sm border border-bosque/15 shadow-xs ${style.leafBg}`}
                  >
                    <div
                      style={{ backgroundImage: style.fluting }}
                      className="absolute inset-0 rounded-t-full rounded-b-sm"
                    />
                    <span className="relative z-10 h-1.5 w-5 rounded-xs bg-dorado" />
                  </div>

                  <div>
                    <span className="inline-block rounded-sm bg-gradient-to-r from-[#DFC07D] via-dorado to-[#A7823B] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-tinta">
                      {door.plaque}
                    </span>
                    <p className="mt-1 font-display text-base font-semibold text-bosque">
                      {door.tagline}
                    </p>
                  </div>
                </div>

                <ChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 text-bosque/70 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-dorado' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-4 border-t border-bosque/10 px-4 pt-4 pb-5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-dorado">
                        {roles.deliverablesLabel}
                      </p>

                      <ul className="space-y-2">
                        {door.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 font-sans text-sm text-tinta"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${style.bulletColor}`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => onEnterRole?.(door.id)}
                        className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 font-sans text-sm font-medium transition-colors ${style.ctaBg}`}
                      >
                        <span>{roles.enterCta}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
