import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { featuredProjects } from '../../data/projects'
import { site } from '../../data/site'
import { easeOut } from '../../lib/motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/** Where each letter of "Break it." lands: [x, y] in em, and rotation in degrees. */
const scatter: [number, number, number][] = [
  [-0.05, 0.9, -38], [0.1, 1.25, 24], [-0.1, 0.55, -14], [0.15, 1.1, 52],
  [0.3, 0.75, -61], [0, 0, 0], [0.35, 1.3, 33], [0.5, 0.6, -27], [0.75, 1.05, 88],
]

export function Hero() {
  const reduced = useReducedMotion()
  const [clicks, setClicks] = useState(0)
  const [broken, setBroken] = useState(false)

  const shown = featuredProjects[clicks % featuredProjects.length]

  function ship() {
    setBroken(false)
    setClicks(0)
  }

  const line = (delay: number) => ({
    initial: reduced ? false : { y: '105%' },
    animate: { y: '0%' },
    transition: { duration: 0.9, delay, ease: easeOut },
  })

  return (
    <section id="top" aria-label="Introduction" className="hero">
      <div className="shell flex min-h-[100svh] flex-col justify-center pb-12 pt-24">
        <p className="text-lg font-semibold">
          {site.name}, {site.location}. {site.availability}.
        </p>

        <h1 className="mega mt-4">
          <span className="line">
            <motion.span className="block" {...line(0)}>
              <motion.button type="button" className="verb" onClick={() => setClicks((n) => n + 1)} whileTap={{ scale: 0.97 }}>
                Click it.
              </motion.button>
            </motion.span>
          </span>
          <span className={broken ? 'line is-open' : 'line'}>
            <motion.span className="block" {...line(0.1)}>
              <button type="button" className="verb" aria-pressed={broken} aria-label="Break it." onClick={() => setBroken((v) => !v)}>
                {Array.from('Break it.').map((char, i) => {
                  const [x, y, rotate] = scatter[i]
                  return (
                    <motion.span
                      key={i}
                      aria-hidden
                      className="inline-block whitespace-pre"
                      animate={broken && !reduced ? { x: `${x}em`, y: `${y}em`, rotate } : { x: '0em', y: '0em', rotate: 0 }}
                      transition={{ type: 'spring', stiffness: broken ? 90 : 170, damping: broken ? 14 : 24, delay: i * 0.025 }}
                    >
                      {char}
                    </motion.span>
                  )
                })}
              </button>
            </motion.span>
          </span>
          <span className="line">
            <motion.span className="block" {...line(0.2)}>
              <motion.button type="button" className="verb" onClick={ship} whileTap={{ scale: 0.97 }}>
                Ship it again.
              </motion.button>
            </motion.span>
          </span>
        </h1>

        <div className="mt-8 grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <p className="max-w-xl text-lg leading-relaxed">
              I build products from the constraint through the interface. The model proposes. The system decides what
              ships. Try the three lines above.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#work" className="btn">See the work</a>
              <a href="#contact" className="btn-alt">Get in touch</a>
            </div>
          </div>
          <a href={`#${shown.id}`} className="peek">
            {/* The frame keeps both images stacked inside the box while they crossfade. */}
            <div className="frame">
              <AnimatePresence initial={false}>
                <motion.img
                  key={shown.id}
                  src={shown.image?.src}
                  alt=""
                  width={shown.image?.width}
                  height={shown.image?.height}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.3 }}
                />
              </AnimatePresence>
            </div>
            <span aria-live="polite">{shown.name}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
