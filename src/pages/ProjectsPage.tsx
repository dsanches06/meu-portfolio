import ProjectCard from '../components/ui/ProjectCard'
import { projects } from '../data/projects'

export default function ProjectsPage() {
  return (
    <section className="projects-page" aria-labelledby="projects-page-heading">
      <header className="projects-page-heading">
        <span className="eyebrow">Trabalho selecionado</span>
        <h1 id="projects-page-heading">Projetos</h1>
        <p>
          Alguns dos projetos que desenvolvi, com as tecnologias e soluções que
          tenho explorado.
        </p>
      </header>

      <div className="projects-page-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  )
}
