import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router'
import profilePhoto from '../assets/foto.png'
import HomeSkeleton from '../components/home/HomeSkeleton'
import HeroSlideshow from '../components/home/HeroSlideshow'
import { skills } from '../data/skills'

type HomePageProps = {
  isLoading?: boolean
}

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
      <section
        className="hero relative isolate overflow-hidden border-white/[0.04] bg-[#080f1f]"
        id="home"
      >
        <div className="hero-neon-background" aria-hidden="true">
          <span className="hero-neon-grid" />
          <span className="hero-neon-glow hero-neon-glow-blue" />
          <span className="hero-neon-glow hero-neon-glow-purple" />

          <svg
            className="hero-wave absolute right-0 bottom-[-1px] left-1/2 h-[90%] w-1/2"
            viewBox="0 0 1200 300"
            preserveAspectRatio="none"
            fill="none"
          >
            <defs>
              <linearGradient id="hero-wave-blue" x1="0" y1="0" x2="1200" y2="0">
                <stop offset="0" stopColor="#1d4ed8" stopOpacity="0.18" />
                <stop offset="0.48" stopColor="#2563eb" stopOpacity="0.72" />
                <stop offset="0.72" stopColor="#0ea5e9" stopOpacity="0.62" />
                <stop offset="1" stopColor="#7c3aed" stopOpacity="0.92" />
              </linearGradient>
              <linearGradient id="hero-wave-purple" x1="0" y1="0" x2="1200" y2="0">
                <stop offset="0" stopColor="#2563eb" stopOpacity="0" />
                <stop offset="0.68" stopColor="#2563eb" stopOpacity="0.58" />
                <stop offset="1" stopColor="#d946ef" stopOpacity="0.9" />
              </linearGradient>
              <filter id="hero-wave-glow" x="-20%" y="-40%" width="140%" height="180%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              d="M0 300 C110 295 130 225 270 210 C390 198 435 258 560 205 C690 150 760 166 890 144 C1020 122 1110 48 1200 38 L1200 300 Z"
              fill="url(#hero-wave-blue)"
              opacity="0.9"
            />
            <path
              d="M0 300 C150 300 190 260 330 248 C470 236 520 286 680 250 C835 215 925 234 1045 205 C1120 186 1165 145 1200 120 L1200 300 Z"
              fill="url(#hero-wave-purple)"
              opacity="0.86"
            />
            <path
              d="M0 300 C110 295 130 225 270 210 C390 198 435 258 560 205 C690 150 760 166 890 144 C1020 122 1110 48 1200 38"
              stroke="#38bdf8"
              strokeOpacity="0.74"
              strokeWidth="2"
              filter="url(#hero-wave-glow)"
            />
            <path
              d="M0 300 C150 300 190 260 330 248 C470 236 520 286 680 250 C835 215 925 234 1045 205 C1120 186 1165 145 1200 120"
              stroke="#c026d3"
              strokeOpacity="0.56"
              strokeWidth="2"
              filter="url(#hero-wave-glow)"
            />
          </svg>
        </div>

        <div className="hero-copy">
          <h1>
            Olá, sou <span className="gradient-text">Danilson Sanches</span>
            <br />
            <span className="hero-role">Programador Frontend Júnior</span>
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
        </div>

        <div className="hero-art">
          <HeroSlideshow />
        </div>
      </section>

      <section className="about-skills" id="about">
        <div className="profile-card">
          <img
            className="profile-photo"
            src={profilePhoto}
            alt="Danilson Sanches"
          />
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
          <Link className="button button-outline about-more-link" to="/sobre">
            Saber mais
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="skills-panel" id="skills">
          <div className="section-heading skills-panel-heading">
            <div>
              <span className="eyebrow">Tecnologias</span>
              <h2>Competências</h2>
            </div>
            <Link className="text-link" to="/competencias">
              Ver todas as competências
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="skill-grid">
            {skills.slice(0, 6).map(({ name, icons, mark, color }) => (
              <div className="skill-item" key={name}>
                <span className={`skill-icon skill-icon--${color}`} aria-hidden="true">
                  {mark ??
                    icons.map((icon) => <i className={icon} key={icon} />)}
                </span>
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
