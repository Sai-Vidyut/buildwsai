import type { MouseEvent } from 'react'
import { MotionConfig } from 'motion/react'
import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import { Nav } from './components/layout/Nav'
import { ScrollProgress } from './components/interactive/ScrollProgress'
import { Hero } from './components/home/Hero'
import { Manifesto } from './components/home/Manifesto'
import { Work } from './components/home/Work'
import { Capabilities } from './components/home/Capabilities'
import { Experience } from './components/home/Experience'
import { Lab } from './components/home/Lab'
import { Contact } from './components/home/Contact'
import './portfolio.css'

function handleSkipToContent(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault()
  const main = document.getElementById('main')
  if (!main) return
  main.focus({ preventScroll: true })
  main.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  })
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Portfolio only: Invoice Pack keeps native scrolling. Honors prefers-reduced-motion by default. */}
      <ReactLenis root options={{ lerp: 0.1, anchors: true, allowNestedScroll: true, stopInertiaOnNavigate: true }} />
      <div className="pf">
        <a
          href="#main"
          onClick={handleSkipToContent}
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-[var(--color-ink)] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <Work />
          <Manifesto />
          <Capabilities />
          <Experience />
          <Lab />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  )
}
