import SectionTitle from '../ui/SectionTitle.jsx'
import ProjectCard from '../ui/ProjectCard.jsx'
import { projects } from '../../data/profile.js'

export default function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="section-container">
        <SectionTitle
          eyebrow="Projets"
          title="Mes réalisations"
          subtitle="Quelques projets qui reflètent ma façon de penser, de concevoir et de développer."
        />

        <div className="grid sm:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
