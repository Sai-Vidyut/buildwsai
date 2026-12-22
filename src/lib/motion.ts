export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export const easeOut = [0.22, 1, 0.36, 1] as const

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
}

export const stagger = {
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
}

/** Smooths scroll-linked values so stepped wheel input does not show as stepped motion. */
export const scrollSpring = { stiffness: 140, damping: 32, mass: 0.35, restDelta: 0.0005 } as const
