import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import {
  RoamingMascotContext,
  useRoamingMascot,
  useRoamingMascotController,
} from '../hooks/useRoamingMascot'
import { Mascot, type MascotPose } from './Mascot'

export function RoamingMascotProvider({ children }: { children: ReactNode }) {
  const value = useRoamingMascotController()

  return (
    <RoamingMascotContext.Provider value={value}>
      <LayoutGroup id="roaming-mascot-group">{children}</LayoutGroup>
    </RoamingMascotContext.Provider>
  )
}

interface MascotAnchorProps {
  id: string
  pose: MascotPose
  dialogue?: string
  sizeClassName?: string
  className?: string
  priority?: boolean
  floatIdle?: boolean
  observeRef?: RefObject<HTMLElement | null>
}

const ROAMING_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 22,
  mass: 0.85,
}

const DIALOGUE_SPRING = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 25,
}

export function MascotAnchor({
  id,
  pose,
  dialogue,
  sizeClassName = 'size-20',
  className = '',
  priority = false,
  floatIdle = false,
  observeRef,
}: MascotAnchorProps) {
  const { activeAnchorId, isJumping, jumpCount, registerAnchor } =
    useRoamingMascot()
  const localRef = useRef<HTMLDivElement | null>(null)
  const [easterEggPhrase, setEasterEggPhrase] = useState<string | null>(null)

  useEffect(() => {
    const target = observeRef?.current ?? localRef.current
    if (!target) return

    registerAnchor(id, target)
    return () => registerAnchor(id, null)
  }, [id, observeRef, registerAnchor])

  const isHere = activeAnchorId === id
  const displayPose: MascotPose = isJumping ? 'salto' : pose
  const activeSurprise = isHere ? easterEggPhrase : null
  const activeDialogue = activeSurprise ?? dialogue
  const showDialogue = isHere && !isJumping && Boolean(activeDialogue)
  const isSurprise = Boolean(activeSurprise)

  return (
    <div
      ref={localRef}
      className={`inline-flex items-center justify-center ${className}`}
    >
      <AnimatePresence mode="wait">
        {showDialogue && (
          <motion.div
            key={`${id}-${activeDialogue}`}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, scale: 0.84, x: 8 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.88, x: 6 }}
            transition={DIALOGUE_SPRING}
            className={`pointer-events-none absolute top-1/2 right-full z-30 mr-2 w-max max-w-[145px] -translate-y-1/2 rounded-2xl border px-2.5 py-1.5 text-[11px] leading-tight font-semibold text-chocolate shadow-sm ${
              isSurprise
                ? 'border-chocolate bg-vanilla'
                : 'border-chocolate/15 bg-white'
            }`}
          >
            <span className="relative z-10 block">{activeDialogue}</span>
            <span
              aria-hidden="true"
              className={`absolute top-1/2 -right-1 size-2 -translate-y-1/2 rotate-45 border-t border-r ${
                isSurprise
                  ? 'border-chocolate bg-vanilla'
                  : 'border-chocolate/15 bg-white'
              }`}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {isHere && (
        <motion.div
          layoutId="roaming-cat"
          transition={ROAMING_SPRING}
          className="pointer-events-auto will-change-transform"
        >
          <motion.div
            key={isJumping ? `jump-${jumpCount}` : `land-${jumpCount}`}
            animate={
              isJumping
                ? {
                    y: -10,
                    rotate: -8,
                    scaleX: 0.93,
                    scaleY: 1.09,
                  }
                : jumpCount > 0
                  ? {
                      y: [3, -2, 0],
                      rotate: [2, -1, 0],
                      scaleX: [1.1, 0.96, 1],
                      scaleY: [0.9, 1.04, 1],
                    }
                  : floatIdle
                    ? { y: [0, -5, 0], rotate: 0, scaleX: 1, scaleY: 1 }
                    : { y: 0, rotate: 0, scaleX: 1, scaleY: 1 }
            }
            transition={
              isJumping
                ? { duration: 0.22, ease: 'easeOut' }
                : jumpCount > 0
                  ? { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
                  : floatIdle
                    ? { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.2 }
            }
          >
            <Mascot
              pose={displayPose}
              interactive
              suppressBubble={Boolean(dialogue)}
              onHappyPhraseChange={setEasterEggPhrase}
              priority={priority}
              sizeClassName={sizeClassName}
            />
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
