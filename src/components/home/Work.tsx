import { featuredProjects } from '../../data/projects'
import { FeaturedProject } from './FeaturedProject'

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading">
      <div className="shell pb-10 pt-20">
        <h2 id="work-heading">Selected work</h2>
        <nav aria-label="Featured projects" className="mt-4 flex flex-wrap gap-x-6">
          {featuredProjects.map((project) => (
            <a key={project.id} href={`#${project.id}`} className="jump">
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
