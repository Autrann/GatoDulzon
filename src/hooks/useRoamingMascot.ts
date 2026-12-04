import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

export interface RoamingMascotContextValue {
  activeAnchorId: string
  isJumping: boolean
  jumpCount: number
  registerAnchor: (id: string, element: HTMLElement | null) => void
  refreshAnchors: () => void
}

const DEFAULT_ANCHOR_ID = 'hero'
const FALLBACK_ANCHOR_ID = 'filter-dock'
const SCROLL_DEBOUNCE_MS = 250
const JUMP_DURATION_MS = 400
const OBSERVER_ROOT_MARGIN = '-25% 0px -35% 0px'

export const RoamingMascotContext =
  createContext<RoamingMascotContextValue | null>(null)

export function useRoamingMascotController(): RoamingMascotContextValue {
  const [activeAnchorId, setActiveAnchorId] = useState(DEFAULT_ANCHOR_ID)
  const [isJumping, setIsJumping] = useState(false)
  const [jumpCount, setJumpCount] = useState(0)

  const activeAnchorRef = useRef(DEFAULT_ANCHOR_ID)
  const anchorsRef = useRef<Map<string, HTMLElement>>(new Map())
  const visibleIdsRef = useRef<Set<string>>(new Set())
  const observerRef = useRef<IntersectionObserver | null>(null)
  const debounceTimerRef = useRef<number | null>(null)
  const jumpTimerRef = useRef<number | null>(null)

  const commitAnchorChange = useCallback((nextId: string) => {
    if (nextId === activeAnchorRef.current) return

    activeAnchorRef.current = nextId
    setActiveAnchorId(nextId)
    setIsJumping(true)
    setJumpCount((prev) => prev + 1)

    if (jumpTimerRef.current !== null) {
      window.clearTimeout(jumpTimerRef.current)
    }

    jumpTimerRef.current = window.setTimeout(() => {
      setIsJumping(false)
      jumpTimerRef.current = null
    }, JUMP_DURATION_MS)
  }, [])

  const pickBestVisibleAnchor = useCallback((): string | null => {
    if (window.scrollY < 48 && anchorsRef.current.has(DEFAULT_ANCHOR_ID)) {
      return DEFAULT_ANCHOR_ID
    }

    const focalY = window.innerHeight * 0.38
    let bestId: string | null = null
    let bestDistance = Number.POSITIVE_INFINITY

    for (const id of visibleIdsRef.current) {
      const el = anchorsRef.current.get(id)
      if (!el) continue

      const rect = el.getBoundingClientRect()
      const centerY = rect.top + rect.height / 2
      const distance = Math.abs(centerY - focalY)

      if (distance < bestDistance) {
        bestDistance = distance
        bestId = id
      }
    }

    return bestId
  }, [])

  const scheduleEvaluation = useCallback(() => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current)
    }

    debounceTimerRef.current = window.setTimeout(() => {
      debounceTimerRef.current = null
      const candidate = pickBestVisibleAnchor()
      if (candidate) {
        commitAnchorChange(candidate)
      }
    }, SCROLL_DEBOUNCE_MS)
  }, [commitAnchorChange, pickBestVisibleAnchor])

  const getObserver = useCallback(() => {
    if (observerRef.current) return observerRef.current

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.mascotAnchorId
          if (!id) continue

          if (entry.isIntersecting) {
            visibleIdsRef.current.add(id)
          } else {
            visibleIdsRef.current.delete(id)
          }
        }

        scheduleEvaluation()
      },
      {
        rootMargin: OBSERVER_ROOT_MARGIN,
        threshold: 0,
      },
    )

    return observerRef.current
  }, [scheduleEvaluation])

  const registerAnchor = useCallback(
    (id: string, element: HTMLElement | null) => {
      const observer = getObserver()
      const previous = anchorsRef.current.get(id)

      if (previous && previous !== element) {
        observer.unobserve(previous)
        anchorsRef.current.delete(id)
        visibleIdsRef.current.delete(id)
      }

      if (element) {
        element.dataset.mascotAnchorId = id
        anchorsRef.current.set(id, element)
        observer.observe(element)
      } else if (activeAnchorRef.current === id) {
        // Recover cleanly when a filtered card unmounts while hosting the cat
        const fallback =
          window.scrollY < 48 && anchorsRef.current.has(DEFAULT_ANCHOR_ID)
            ? DEFAULT_ANCHOR_ID
            : anchorsRef.current.has(FALLBACK_ANCHOR_ID)
              ? FALLBACK_ANCHOR_ID
              : DEFAULT_ANCHOR_ID

        commitAnchorChange(fallback)
      }
    },
    [commitAnchorChange, getObserver],
  )

  const refreshAnchors = useCallback(() => {
    const observer = getObserver()
    observer.disconnect()
    visibleIdsRef.current.clear()

    for (const [id, el] of anchorsRef.current.entries()) {
      if (!el.isConnected) {
        anchorsRef.current.delete(id)
        continue
      }
      observer.observe(el)
    }

    if (!anchorsRef.current.has(activeAnchorRef.current)) {
      const fallback =
        window.scrollY < 48 && anchorsRef.current.has(DEFAULT_ANCHOR_ID)
          ? DEFAULT_ANCHOR_ID
          : anchorsRef.current.has(FALLBACK_ANCHOR_ID)
            ? FALLBACK_ANCHOR_ID
            : DEFAULT_ANCHOR_ID
      commitAnchorChange(fallback)
    }

    scheduleEvaluation()
  }, [commitAnchorChange, getObserver, scheduleEvaluation])

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 48 && activeAnchorRef.current !== DEFAULT_ANCHOR_ID) {
        scheduleEvaluation()
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observerRef.current?.disconnect()
      observerRef.current = null
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current)
      }
      if (jumpTimerRef.current !== null) {
        window.clearTimeout(jumpTimerRef.current)
      }
    }
  }, [scheduleEvaluation])

  return useMemo<RoamingMascotContextValue>(
    () => ({
      activeAnchorId,
      isJumping,
      jumpCount,
      registerAnchor,
      refreshAnchors,
    }),
    [activeAnchorId, isJumping, jumpCount, registerAnchor, refreshAnchors],
  )
}

export function useRoamingMascot(): RoamingMascotContextValue {
  const ctx = useContext(RoamingMascotContext)
  if (!ctx) {
    throw new Error(
      'useRoamingMascot must be used inside a RoamingMascotProvider',
    )
  }
  return ctx
}
