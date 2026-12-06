import { ArrowUpRight } from 'lucide-react'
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
          <article className="project-card" key={project.title}>
            <div className="project-preview">
              {project.image && (
                <img
                  src={project.image}
                  alt={`Captura de ecrã do projeto ${project.title}`}
                  loading="lazy"
                />
              )}
            </div>
            <div className="project-info project-page-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tags" aria-label="Tecnologias utilizadas">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-actions">
                {project.liveUrl && (
                  <a
                    className="project-action project-action-demo"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    className="project-action"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="fab fa-github" aria-hidden="true" />
                    GitHub
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
