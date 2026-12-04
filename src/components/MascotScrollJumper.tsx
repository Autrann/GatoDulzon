import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Mascot } from './Mascot'

const JUMP_VELOCITY_THRESHOLD = 140
const LANDING_DELAY_MS = 220

export function MascotScrollJumper() {
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 32,
    stiffness: 280,
    mass: 0.6,
  })

  // Map scroll speed into subtle squash-and-stretch + hop arc on GPU transforms only
  const jumpY = useTransform(smoothVelocity, [-1200, 0, 1200], [-14, 0, -14])
  const scaleY = useTransform(
    smoothVelocity,
    [-1200, -150, 0, 150, 1200],
    [1.08, 1.03, 0.98, 1.03, 1.08],
  )
  const scaleX = useTransform(
    smoothVelocity,
    [-1200, -150, 0, 150, 1200],
    [0.94, 0.98, 1.02, 0.98, 0.94],
  )
  const tilt = useTransform(smoothVelocity, [-1200, 0, 1200], [-7, 0, 7])

  const [isJumping, setIsJumping] = useState(false)
  const settleTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current)
      }
    }
  }, [])

  useMotionValueEvent(smoothVelocity, 'change', (latest) => {
    if (Math.abs(latest) > JUMP_VELOCITY_THRESHOLD) {
      if (!isJumping) {
        setIsJumping(true)
      }
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current)
      }
      settleTimerRef.current = window.setTimeout(() => {
        setIsJumping(false)
        settleTimerRef.current = null
      }, LANDING_DELAY_MS)
    }
  })

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none mx-auto flex w-full max-w-lg items-center justify-center gap-3 px-4 py-1 sm:px-6 md:max-w-4xl"
    >
      <span className="h-px flex-1 bg-chocolate/12" />

      <motion.div
        style={{ y: jumpY, scaleX, scaleY, rotate: tilt }}
        className="relative flex items-center justify-center will-change-transform"
      >
        <Mascot
          pose={isJumping ? 'salto' : 'impulso'}
          sizeClassName="size-16 sm:size-20"
        />
      </motion.div>

      <span className="h-px flex-1 bg-chocolate/12" />
    </div>
  )
}
