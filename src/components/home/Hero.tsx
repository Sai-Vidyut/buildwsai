import { useState, type MouseEvent } from 'react'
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
  const [origin, setOrigin] = useState({ x: 0, y: 0, r: 0 })
  const [broken, setBroken] = useState(false)

  const project = clicks > 0 ? featuredProjects[(clicks - 1) % featuredProjects.length] : null
  const shown = project ?? featuredProjects[0]

  function handleClickIt(event: MouseEvent<HTMLButtonElement>) {
    const box = event.currentTarget.closest('section')!.getBoundingClientRect()
    const own = event.currentTarget.getBoundingClientRect()
    // Keyboard clicks carry no pointer position, so wipe from the button itself.
    const x = event.detail === 0 ? own.left + own.width / 2 : event.clientX
    const y = event.detail === 0 ? own.top + own.height / 2 : event.clientY
    const left = x - box.left
    const top = y - box.top
    // Radius that reaches the farthest corner from the click.
    const r = Math.hypot(Math.max(left, box.width - left), Math.max(top, box.height - top))
    setOrigin({ x: left, y: top, r })
    setClicks((n) => n + 1)
  }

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
      {/* Scaling a circle stays on the GPU; animating clip-path repaints the whole screen. */}
      <AnimatePresence>
        {project ? (
          <motion.div
            key={clicks}
            aria-hidden
            className="wipe"
            style={{
              background: project.accent,
              left: origin.x - origin.r,
              top: origin.y - origin.r,
              width: origin.r * 2,
              height: origin.r * 2,
            }}
            initial={reduced ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ opacity: 0, transition: { delay: 0.5, duration: 0.3 } }}
            transition={{ duration: 0.8, ease: easeOut }}
          />
        ) : null}
      </AnimatePresence>

      <div className="shell relative z-10 flex min-h-[100svh] flex-col justify-center pb-12 pt-24">
        <p className="text-lg font-semibold">
          {site.name}, {site.location}. {site.availability}.
        </p>

        <h1 className="mega mt-4">
          <span className="line">
            <motion.span className="block" {...line(0)}>
              <motion.button type="button" className="verb" onClick={handleClickIt} whileTap={{ scale: 0.9 }}>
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
              <motion.button type="button" className="verb" onClick={ship} whileHover={reduced ? undefined : { x: 24 }} whileTap={{ scale: 0.95 }}>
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
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={shown.id}
                src={shown.image?.src}
                alt=""
                width={shown.image?.width}
                height={shown.image?.height}
                initial={reduced ? false : { y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.55, ease: easeOut }}
              />
            </AnimatePresence>
            <span aria-live="polite">{shown.name}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
