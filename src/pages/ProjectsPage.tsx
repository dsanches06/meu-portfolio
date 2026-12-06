import { useRef, useState } from 'react'
import ProjectCard from '../components/ui/ProjectCard'
import Pagination from '../components/ui/Pagination'
import { projects } from '../data/projects'

const PROJECTS_PER_PAGE = 9

export default function ProjectsPage() {
  const [page, setPage] = useState(1)
  const gridRef = useRef<HTMLDivElement>(null)
  const visibleProjects = projects.slice(
    (page - 1) * PROJECTS_PER_PAGE,
    page * PROJECTS_PER_PAGE,
  )

  function changePage(nextPage: number) {
    setPage(nextPage)
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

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

      <div className="projects-page-grid" ref={gridRef}>
        {visibleProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
      <Pagination
        ariaLabel="Paginação dos projetos"
        page={page}
        pageSize={PROJECTS_PER_PAGE}
        total={projects.length}
        onChange={changePage}
      />
    </section>
  )
}
