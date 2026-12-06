import { skills } from '../data/skills'
import portatilNeon from '../assets/portatil-neon.png'

export default function SkillsPage() {
  return (
    <section className="skills-page" aria-labelledby="skills-heading">
      <div className="feature-page-hero">
        <div className="feature-page-copy">
          <span className="feature-page-eyebrow">As minhas competências</span>
          <h1 id="skills-heading">Ferramentas e Tecnologias</h1>
          <p className="feature-page-description">
            Utilizo tecnologias modernas para criar aplicações web rápidas,
            responsivas e fáceis de usar.
          </p>

          <div className="skills-page-grid" aria-label="Tecnologias que utilizo">
            {skills.map(({ name, icons, mark, color }) => (
              <div className="skill-item" key={name}>
                <span
                  className={`skill-icon skill-icon--${color}`}
                  aria-hidden="true"
                >
                  {mark ?? icons.map((icon) => <i className={icon} key={icon} />)}
                </span>
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="feature-page-visual">
          <img
            src={portatilNeon}
            alt="Ilustração de um portátil com código e tecnologias frontend"
          />
        </div>
      </div>
    </section>
  )
}
