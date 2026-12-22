import { labProjects } from '../../data/projects'

export function Lab() {
  return (
    <section id="lab" aria-labelledby="lab-heading" className="section-y pt-0">
      <div className="shell">
        <h2 id="lab-heading">Lab</h2>
        <p className="lead mt-4">Side builds and supporting systems, shipped when useful and parked when the lesson is enough.</p>
        <ul className="m-0 mt-10 grid list-none gap-5 p-0 md:grid-cols-3">
          {labProjects.map((project) => (
            <li key={project.id} className="card flex flex-col">
              <h3 className="text-2xl">{project.name}</h3>
              <p className="mt-3 leading-relaxed">{project.description}</p>
              <p className="mt-3 text-sm text-[var(--color-mute)]">
                Status: {project.status}
                {project.links.length === 0 ? ', private' : ''}
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-4">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} className="btn-alt" {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    {link.label}
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
