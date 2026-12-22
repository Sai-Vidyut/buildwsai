import { useState } from 'react'
import { site } from '../../data/site'

export function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="dark section-y">
      <div className="shell">
        <h2 id="contact-heading" className="max-w-4xl">Building something ambitious? Talk to me.</h2>
        <p className="mt-6 max-w-xl text-lg text-[var(--color-void-mute)]">
          Internships, collaborations, product experiments, or a sharp problem that needs someone who ships.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${site.email}`} className="btn-alt">Email me</a>
          <button type="button" className="btn-alt" onClick={copyEmail}>
            <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
          </button>
          <a href={site.github} target="_blank" rel="noreferrer" className="btn-alt">GitHub</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="btn-alt">LinkedIn</a>
          <a href={site.resume} className="btn-alt">Resume</a>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-[var(--color-void-line)] pt-6 text-sm text-[var(--color-void-mute)] sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p>Updated {site.lastUpdated}</p>
        </div>
      </div>
    </section>
  )
}
