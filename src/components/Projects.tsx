import MockupGrid from "./MockupGrid"
import ProjectSpotlight from "./ProjectSpotlight"
import { projects } from "../data/projects"
import { projectMockups } from "../data/projectMockups"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

function ProjectList() {
  return (
    <div className="px-6 pb-6 pt-24">
      <ul className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.id}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <div className="aspect-video overflow-hidden rounded-2xl bg-ink/5 ring-1 ring-black/5">
                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 text-lg font-medium">{project.name} ↗</p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Projects() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="projects" className="bg-paper text-ink py-6 sm:py-12">
      {/* Zero-height sticky wrapper: the heading stays at the top of the
          viewport while the whole projects section scrolls past */}
      <div className="sticky top-0 z-40 h-0">
        <h2 className="bg-paper/80 py-6 text-center font-display text-3xl font-medium uppercase tracking-[0.02em] backdrop-blur-sm">
          Projects
        </h2>
      </div>

      {reduced ? <ProjectList /> : <ProjectSpotlight />}

      <MockupGrid
        images={projectMockups}
        variant="tall"
        className="pb-16 pt-4 sm:pb-24"
      />
    </section>
  )
}

export default Projects