import { capabilities } from '../../data/projects'

export function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-heading" className="dark section-y">
      <div className="shell">
        <h2 id="capabilities-heading">What I build with</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((group) => (
            <div key={group.label}>
              <h3 className="text-xl">{group.label}</h3>
              <ul className="m-0 mt-4 list-none space-y-3 border-t border-[var(--color-void-line)] p-0 pt-4">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
