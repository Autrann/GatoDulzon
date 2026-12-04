import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export type MascotPose =
  | 'saludo'
  | 'impulso'
  | 'salto'
  | 'asomado'
  | 'senala'
  | 'feliz'

interface MascotProps {
  pose: MascotPose
  interactive?: boolean
  suppressBubble?: boolean
  onHappyPhraseChange?: (phrase: string | null) => void
  sizeClassName?: string
  className?: string
  alt?: string
  priority?: boolean
}

const POSE_SOURCES: Record<MascotPose, readonly string[]> = {
  saludo: ['/assets/mascot/saludo.png'],
  impulso: ['/assets/mascot/impulso.png'],
  salto: ['/assets/mascot/salto.png'],
  asomado: ['/assets/mascot/asomado.png'],
  senala: ['/assets/mascot/señala.png', '/assets/mascot/senala.png'],
  feliz: ['/assets/mascot/feliz.png'],
}

const POSE_LABELS: Record<MascotPose, string> = {
  saludo: 'Saludo',
  impulso: 'Impulso',
  salto: 'Salto',
  asomado: 'Asomado',
  senala: 'Señala',
  feliz: 'Feliz',
}

const EASTER_EGG_PHRASES = [
  '¡Hacemos tu idea realidad!',
  '¡Cotiza sin compromiso!',
  'Recién horneado ✨',
  'Hecho a mano con cariño',
] as const

const EASTER_EGG_DURATION_MS = 1400

export function Mascot({
  pose,
  interactive = false,
  suppressBubble = false,
  onHappyPhraseChange,
  sizeClassName = 'size-28',
  className = '',
  alt,
  priority = false,
}: MascotProps) {
  const [isHappy, setIsHappy] = useState(false)
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [tapCount, setTapCount] = useState(0)
  const [sourceAttemptByPose, setSourceAttemptByPose] = useState<
    Partial<Record<MascotPose, number>>
  >({})
  const timerRef = useRef<number | null>(null)
  const phraseIndexRef = useRef(0)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const activePose: MascotPose = interactive && isHappy ? 'feliz' : pose
  const candidates = POSE_SOURCES[activePose]
  const attemptIndex = sourceAttemptByPose[activePose] ?? 0
  const currentSrc = candidates[attemptIndex]
  const showFallback = !currentSrc

  const handleImageError = () => {
    setSourceAttemptByPose((prev) => ({
      ...prev,
      [activePose]: (prev[activePose] ?? 0) + 1,
    }))
  }

  const handleTap = () => {
    if (!interactive) return

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }

    const nextIndex = (phraseIndexRef.current + 1) % EASTER_EGG_PHRASES.length
    phraseIndexRef.current = nextIndex

    setIsHappy(true)
    setTapCount((prev) => prev + 1)
    setPhraseIndex(nextIndex)
    onHappyPhraseChange?.(EASTER_EGG_PHRASES[nextIndex])

    timerRef.current = window.setTimeout(() => {
      setIsHappy(false)
      onHappyPhraseChange?.(null)
      timerRef.current = null
    }, EASTER_EGG_DURATION_MS)
  }

  const visual = showFallback ? (
    <span
      className={`inline-flex flex-col items-center justify-center rounded-full border-2 border-chocolate bg-vanilla px-2 text-center text-chocolate shadow-[3px_3px_0_0_#2A1610] ${sizeClassName}`}
    >
      <span className="font-display text-xs font-extrabold leading-tight">
        Dulzón
      </span>
      <span className="mt-0.5 rounded-full bg-rose/70 px-1.5 py-0.5 text-[0.625rem] font-bold leading-none">
        {POSE_LABELS[activePose]}
      </span>
    </span>
  ) : (
    <img
      src={currentSrc}
      alt={alt ?? `El Gato Dulzón — ${POSE_LABELS[activePose]}`}
      fetchPriority={priority ? 'high' : undefined}
      loading={priority ? undefined : 'lazy'}
      decoding="async"
      draggable={false}
      onError={handleImageError}
      className={`pointer-events-none select-none object-contain drop-shadow-[0_10px_18px_rgba(42,22,16,0.16)] ${sizeClassName}`}
    />
  )

  if (!interactive) {
    return (
      <span className={`relative inline-flex items-center justify-center ${className}`}>
        {visual}
      </span>
    )
  }

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {!suppressBubble && (
        <AnimatePresence>
          {isHappy && (
            <motion.div
              key={`bubble-${tapCount}`}
              initial={{ opacity: 0, y: 8, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: -2 }}
              exit={{ opacity: 0, y: -6, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 460, damping: 24 }}
              role="status"
              aria-live="polite"
              className="pointer-events-none absolute -top-11 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-chocolate bg-vanilla px-3 py-1 text-xs font-bold text-chocolate shadow-[2px_2px_0_0_#2A1610]"
            >
              {EASTER_EGG_PHRASES[phraseIndex]}
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-1/2 size-2.5 -translate-x-1/2 rotate-45 border-r border-b border-chocolate bg-vanilla"
              />
            </motion.div>
          )}
        </AnimatePresence>
      )}

      <motion.button
        type="button"
        onClick={handleTap}
        aria-label="Saludar a El Gato Dulzón"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.94 }}
        animate={
          isHappy
            ? { y: [0, -14, 0], scale: [1, 1.08, 0.97, 1], rotate: [0, -6, 4, 0] }
            : { y: 0, scale: 1, rotate: 0 }
        }
        transition={{
          type: 'spring',
          stiffness: 440,
          damping: 18,
        }}
        className="relative inline-flex cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chocolate"
      >
        {visual}
      </motion.button>
    </div>
  )
}
