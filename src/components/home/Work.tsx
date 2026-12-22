import { featuredProjects } from '../../data/projects'
import { FeaturedProject } from './FeaturedProject'

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading">
      <div className="shell pb-10 pt-20">
        <h2 id="work-heading">Selected work</h2>
        <nav aria-label="Featured projects" className="mt-6 flex flex-wrap">
          {featuredProjects.map((project) => (
            <a key={project.id} href={`#${project.id}`} className="swatch" style={{ background: project.accent }}>
              {project.name}
            </a>
          ))}
        </nav>
      </div>
      <div>
        {featuredProjects.map((project, index) => (
          <FeaturedProject key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
