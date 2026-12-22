import { buildPrinciples } from '../../data/projects'
import { BuildLoop } from './BuildLoop'

export function Manifesto() {
  return (
    <section id="build" aria-labelledby="build-heading" className="section-y">
      <div className="shell">
        <h2 id="build-heading" className="max-w-4xl">Ambiguous problem in. Working system out.</h2>
        <p className="lead mt-6">
          Models are useful when they propose a draft, a structure or an interpretation. I keep authority in the system
          around them: schema, policy, tests, and the decision to ship.
        </p>
        <BuildLoop className="mt-12" />
        <ul className="m-0 mt-12 grid list-none gap-5 p-0 md:grid-cols-3">
          {buildPrinciples.map((item) => (
            <li key={item.title} className="card">
              <h3 className="text-2xl">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-[var(--color-ink-soft)]">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
