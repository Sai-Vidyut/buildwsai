import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { capabilities } from '../../data/projects'
import { scrollSpring } from '../../lib/motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/** A row that travels exactly its own overflow while the section scrolls, so every item gets seen. */
function Row({ items, progress, reverse }: { items: string[]; progress: MotionValue<number>; reverse: boolean }) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLUListElement>(null)
  const [overflow, setOverflow] = useState(0)

  useLayoutEffect(() => {
    const measure = () => setOverflow(Math.max(0, inner.current!.scrollWidth - outer.current!.clientWidth))
    const observer = new ResizeObserver(measure)
    observer.observe(outer.current!)
    observer.observe(inner.current!)
    return () => observer.disconnect()
  }, [])

  const x = useTransform(progress, (v) => -overflow * (reverse ? 1 - v : v))

  return (
    <div ref={outer} className="overflow-hidden">
      <motion.ul ref={inner} className="reel" style={{ x }}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </motion.ul>
    </div>
  )
}

export function Capabilities() {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.6', 'end 0.7'] })

  const progress = useSpring(scrollYProgress, scrollSpring)

  return (
    <section ref={ref} id="capabilities" aria-labelledby="capabilities-heading" className="dark section-y">
      <div className="shell">
        <h2 id="capabilities-heading">What I build with</h2>
      </div>
      <div className="mt-10">
        {capabilities.map((group, i) => (
          <div key={group.label} className="border-t border-[var(--color-void-line)] py-5">
            <h3 className="shell text-lg text-[var(--color-signal)]">{group.label}</h3>
            {reduced ? (
              <p className="shell mt-2 text-xl">{group.items.join(', ')}</p>
            ) : (
              <Row items={group.items} progress={progress} reverse={i % 2 === 1} />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
