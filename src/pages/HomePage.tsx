import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Code2,
  GitBranch,
  Layers3,
  MapPin,
  Palette,
  Sparkles,
  Zap,
} from 'lucide-react'
import heroLaptop from '../assets/portatil-neon.png'
import HomeSkeleton from '../components/home/HomeSkeleton'

type HomePageProps = {
  isLoading?: boolean
}

const skills = [
  { name: 'React', Icon: Layers3 },
  { name: 'TypeScript', Icon: Braces },
  { name: 'JavaScript', Icon: Zap },
  { name: 'Tailwind CSS', Icon: Palette },
  { name: 'HTML & CSS', Icon: Code2 },
  { name: 'Git & GitHub', Icon: GitBranch },
]

const projects = [
  {
    number: '01',
    type: 'Projeto em destaque',
    title: 'O teu próximo projeto',
    description: 'Apresenta aqui um projeto de que te orgulhes.',
    theme: 'project-art-blue',
    tags: ['React', 'TypeScript'],
  },
  {
    number: '02',
    type: 'Aplicação web',
    title: 'Uma ideia em construção',
    description: 'Explica brevemente o problema que a aplicação resolve.',
    theme: 'project-art-purple',
    tags: ['Vite', 'Tailwind'],
  },
  {
    number: '03',
    type: 'Interface digital',
    title: 'Um projeto por descobrir',
    description: 'Adiciona uma descrição e uma ligação para o repositório.',
    theme: 'project-art-cyan',
    tags: ['UI/UX', 'Frontend'],
  },
]

export default function HomePage({ isLoading = false }: HomePageProps) {
  if (isLoading) {
    return <HomeSkeleton />
  }

  return (
    <div className="home-page">
      <section className="hero" id="home">
        <div className="hero-copy">
          <span className="availability">
            <span className="availability-dot" />
            Disponível para novas oportunidades
          </span>
          <h1>
            Olá, sou <span className="gradient-text">Danilson Sanches</span>
            <br />
            Programador Frontend Júnior
          </h1>
          <p className="hero-description">
            Desenvolvo experiências digitais modernas, responsivas e fáceis de
            usar, com atenção ao detalhe e ao código bem construído.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              <Sparkles size={17} aria-hidden="true" />
              Ver projetos
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="button button-outline" href="#contact">
              Vamos conversar
            </a>
          </div>
          <div className="hero-socials">
            <a
              href="https://github.com/dsanches06"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/danilson-sanches/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <img
            className="hero-laptop"
            src={heroLaptop}
            alt=""
            width="1536"
            height="1024"
          />
        </div>
      </section>

      <section className="about-skills" id="about">
        <div className="profile-card" aria-label="Perfil de Danilson Sanches">
          <div className="profile-monogram">DS</div>
          <span className="profile-caption">Programador Frontend Júnior</span>
        </div>

        <div className="about-copy">
          <span className="eyebrow">Um pouco sobre mim</span>
          <h2>Transformo ideias em experiências digitais.</h2>
          <p>
            Sou um programador frontend júnior com interesse em tecnologia,
            design e na criação de produtos digitais úteis. Estou sempre a
            aprender e gosto de transformar ideias em interfaces acessíveis e
            intuitivas.
          </p>
          <div className="profile-details">
            <span><MapPin size={15} aria-hidden="true" /> Portugal</span>
            <span><Code2 size={15} aria-hidden="true" /> Frontend</span>
          </div>
        </div>

        <div className="skills-panel" id="skills">
          <span className="eyebrow">Tecnologias</span>
          <h2>Competências</h2>
          <div className="skill-grid">
            {skills.map(({ name, Icon }) => (
              <div className="skill-item" key={name}>
                <Icon size={19} aria-hidden="true" />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Trabalho selecionado</span>
            <h2>Projetos</h2>
          </div>
          <a className="text-link" href="#contact">
            Explorar projetos <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-art ${project.theme}`}>
                <span className="project-number">{project.number}</span>
                <div className="project-art-window">
                  <span /><span /><span />
                  <div className="project-art-lines">
                    <i /><i /><i /><i />
                  </div>
                </div>
                <ArrowUpRight className="project-arrow" size={20} aria-hidden="true" />
              </div>
              <div className="project-info">
                <span className="project-type">{project.type}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
