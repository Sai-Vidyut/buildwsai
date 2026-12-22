import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { cn } from '../../lib/cn'
import { scrollSpring } from '../../lib/motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const steps = ['Idea', 'Judgment', 'Model', 'Schema', 'Ship']

type Props = {
  className?: string
}

export function BuildLoop({ className }: Props) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'start 0.35'] })
  const progress = useSpring(scrollYProgress, scrollSpring)
  const [reached, setReached] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setReached(Math.floor(v * steps.length + 0.001)))
  const active = reduced ? steps.length : reached

  return (
    <div ref={ref} className={cn(className)}>
      <p className="mb-4 font-semibold">One loop. The model is a step, not the system.</p>
      <div className="h-3 bg-[var(--color-paper-deep)]" aria-hidden>
        <motion.div className="h-full origin-left bg-[var(--color-signal)]" style={{ scaleX: reduced ? 1 : progress }} />
      </div>
      <ol className="m-0 grid list-none grid-cols-5 p-0">
        {steps.map((step, i) => (
          <motion.li
            key={step}
            className={cn('display pt-3 text-[clamp(0.85rem,2.6vw,2.25rem)]', i < active ? 'text-[var(--color-ink)]' : 'text-[var(--color-mute)]')}
            animate={{ y: i < active || reduced ? 0 : 10 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
          >
            {step}
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
