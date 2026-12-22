import { useLayoutEffect, useRef, useState, type FocusEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { FeaturedProject as Project } from '../../data/projects'
import { cn } from '../../lib/cn'
import { ProjectSystem } from './systems'

type Props = {
  project: Project
  index: number
}

export function FeaturedProject({ project, index }: Props) {
  const flip = index % 2 === 1
  const [mode, setMode] = useState<'system' | 'site'>('site')
  // The anchor stays in normal flow, so hash links land correctly while the panel is sticky.
  const anchor = useRef<HTMLDivElement>(null)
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

  return (
    <>
    <div id={project.id} ref={anchor} className="anchor" />
    <article ref={panel} onFocus={revealFocused} aria-labelledby={`${project.id}-title`} className={cn('panel', flip && 'is-alt')}>
      <div className="shell">
        <h3 id={`${project.id}-title`} className="name">
          {project.name}
        </h3>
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

        <div className={cn('min-w-0', flip && 'lg:order-1')}>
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
        </div>
      </div>
      </div>
    </article>
    </>
  )
}
