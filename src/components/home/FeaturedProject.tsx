import { useLayoutEffect, useRef, useState, type FocusEvent } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react'
import type { FeaturedProject as Project } from '../../data/projects'
import { cn } from '../../lib/cn'
import { scrollSpring } from '../../lib/motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ProjectSystem } from './systems'

type Props = {
  project: Project
  index: number
}

export function FeaturedProject({ project, index }: Props) {
  const flip = index % 2 === 1
  const [mode, setMode] = useState<'system' | 'site'>('site')
  const reduced = useReducedMotion()
  // The anchor stays in normal flow, so it measures scroll and hash links correctly while the panel is sticky.
  const anchor = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: anchor, offset: ['start end', 'start start'] })
  const panel = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = panel.current!
    const observer = new ResizeObserver(() => el.style.setProperty('--panel-h', `${el.offsetHeight}px`))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Shift+Tab can land in a panel that a later one is covering; bring it back into view.
  function revealFocused(event: FocusEvent<HTMLElement>) {
    const box = event.target.getBoundingClientRect()
    const top = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)
    if (top && !event.currentTarget.contains(top)) anchor.current?.scrollIntoView({ behavior: 'instant' })
  }

  const progress = useSpring(scrollYProgress, scrollSpring)
  const side = flip ? -1 : 1
  const nameX = useTransform(progress, [0, 1], [reduced ? '0%' : `${side * -18}%`, '0%'])
  const shotY = useTransform(progress, [0, 1], [reduced ? 0 : 110, 0])
  const shotTilt = useTransform(progress, [0, 1], [reduced ? 0 : side * 4, 0])

  return (
    <>
    <div id={project.id} ref={anchor} className="anchor" />
    <article ref={panel} onFocus={revealFocused} aria-labelledby={`${project.id}-title`} className="panel" style={{ background: project.accent }}>
      <div className="shell">
        <motion.h3 id={`${project.id}-title`} className={cn('name', flip && 'text-right')} style={{ x: nameX }}>
          {project.name}
        </motion.h3>
      <div className="mt-8 grid min-w-0 items-start gap-8 lg:grid-cols-2 lg:gap-16">
        <div className={cn(flip && 'lg:order-2')}>
          <p className="font-semibold">{project.category}. {project.role}.</p>
          <p className="mt-5 text-xl font-semibold leading-snug">{project.problem}</p>
          <p className="mt-4 max-w-xl leading-relaxed">{project.summary}</p>
          <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0" aria-label="Stack">
            {project.stack.map((tech) => (
              <li key={tech} className="tag">{tech}</li>
            ))}
          </ul>
          {project.status ? <p className="mt-4 text-sm font-medium">{project.status}</p> : null}
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                className="btn"
                {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <motion.div className={cn('min-w-0', flip && 'lg:order-1')} style={{ y: shotY, rotate: shotTilt }}>
          <div className="mb-3 flex gap-2" role="group" aria-label={`${project.name} preview`}>
            {(['site', 'system'] as const).map((item) => (
              <button key={item} type="button" className="seg" aria-pressed={mode === item} onClick={() => setMode(item)}>
                {item === 'site' ? 'Screenshot' : 'Try it'}
              </button>
            ))}
          </div>
          <div className="media">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mode}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {mode === 'site' && project.image ? (
                  <img
                    src={project.image.src}
                    srcSet={project.image.srcSet}
                    sizes="(max-width: 1024px) 100vw, 560px"
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full"
                  />
                ) : (
                  <div className="h-[26rem]">
                    <ProjectSystem id={project.id} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
      </div>
    </article>
    </>
  )
}
