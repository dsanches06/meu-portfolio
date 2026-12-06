import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Code2,
  Download,
  GraduationCap,
  MapPin,
  Rocket,
  Utensils,
} from 'lucide-react'
import profilePhoto from '../assets/foto.png'

const journeyItems = [
  {
    period: '2005–2006',
    category: 'Ensino secundário',
    title: '12.º ano completo',
    organization: 'Escola Secundária Abrolhos',
    location: 'Praia, Cabo Verde',
    details: ['Conclusão do ensino secundário.'],
    tags: [],
    Icon: GraduationCap,
    tone: 'blue',
  },
  {
    period: '2012–2017',
    category: 'Ensino superior',
    title: 'Engenharia Informática de Gestão',
    organization: 'Instituto Politécnico de Setúbal',
    location: 'Setúbal, Portugal',
    details: ['Frequência do curso até ao 2.º ano.'],
    tags: [],
    Icon: Code2,
    tone: 'purple',
  },
  {
    period: '09/2017–04/2022',
    category: 'Experiência profissional',
    title: 'Ajudante de cozinha / Copeiro',
    organization: 'FLEXIPAN TT',
    location: 'Lisboa, Portugal',
    details: [
      'Experiência em cantinas, restaurantes e hotéis.',
      'Apoio de cozinha, lavagem de loiça, limpeza, organização e gestão de resíduos.',
    ],
    tags: [],
    Icon: Utensils,
    tone: 'blue',
  },
  {
    period: '07/2022–01/2025',
    category: 'Experiência profissional',
    title: 'Ajudante de cozinha / copa',
    organization: 'Brito Rocha e Henriques, Lda. · Restaurante O Ferro Velho',
    location: 'Amora, Portugal',
    details: [
      'Apoio à preparação de alimentos e saladas, com higienização de utensílios, equipamentos e área de trabalho.',
    ],
    tags: [],
    Icon: Utensils,
    tone: 'purple',
  },
  {
    period: '03/11/2025–09/07/2026',
    category: 'Formação profissional',
    title: 'Frontend JavaScript · Programa UPskill',
    organization: 'Faculdade de Ciências da Universidade de Lisboa',
    location: 'Lisboa, Portugal',
    details: [
      'Formação de 1.635 horas, incluindo 480 horas de Formação em Contexto de Trabalho.',
      'Classificação final: 18 valores.',
    ],
    tags: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'IA Generativa'],
    Icon: Rocket,
    tone: 'blue',
  },
  {
    period: '16/07/2026–15/10/2026',
    category: 'Estágio',
    title: 'Consultor IT',
    organization: 'Inetum Tech Portugal, S.A.',
    location: 'Lisboa, Portugal',
    details: [
      'Criação e gestão de conteúdos e configuração de páginas na plataforma Liferay No-Code.',
      'Participação na reestruturação e estilização da página do IMV.',
      'Estágio de três meses integrado no Programa UPskill.',
    ],
    tags: ['Liferay No-Code', 'Gestão de conteúdos'],
    Icon: BriefcaseBusiness,
    tone: 'purple',
  },
]

const recentFirstJourneyItems = [...journeyItems].reverse()

export default function JourneyPage() {
  return (
    <section className="journey-page" aria-labelledby="journey-heading">
      <div className="feature-page-hero journey-hero">
        <div className="feature-page-copy">
          <span className="journey-hero-badge">
            <span aria-hidden="true" />
            Percurso académico e profissional
          </span>
          <h1 id="journey-heading">O meu percurso</h1>
          <p className="feature-page-description">
            Uma linha temporal da minha formação, experiência profissional e
            transição para a tecnologia — até ao estágio como Consultor IT.
          </p>

          <div className="journey-hero-facts">
            <span>
              <MapPin size={15} aria-hidden="true" />
              Cabo Verde → Portugal
            </span>
            <span>
              <Code2 size={15} aria-hidden="true" />
              Formação em desenvolvimento web
            </span>
          </div>

          <a
            className="button button-outline journey-cv-link"
            href="/danilson_cv.pdf"
            download="Danilson-Sanches-CV.pdf"
          >
            Descarregar currículo
            <Download size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="feature-page-visual journey-hero-visual">
          <img
            src={profilePhoto}
            alt="Retrato de Danilson Sanches"
          />
        </div>
      </div>

      <header className="journey-section-heading">
        <span className="eyebrow">Marcos da minha evolução</span>
        <h2>Da formação ao estágio</h2>
        <p>
          Cada etapa contribuiu para a minha transição profissional e para o
          desenvolvimento das minhas competências.
        </p>
      </header>

      <ol className="journey-timeline" aria-label="Linha temporal do percurso">
        {recentFirstJourneyItems.map(
          ({
            period,
            category,
            title,
            organization,
            location,
            details,
            tags,
            Icon,
            tone,
          }) => (
            <li
              className={`journey-item journey-item--${tone}`}
              key={`${period}-${title}`}
            >
              <span className="journey-marker" aria-hidden="true" />
              <article className="journey-card">
                <div className="journey-card-top">
                  <span className={`journey-icon journey-icon--${tone}`}>
                    <Icon size={23} aria-hidden="true" />
                  </span>
                  <div className="journey-card-title">
                    <span className="journey-category">{category}</span>
                    <h3>{title}</h3>
                    <p className="journey-organization">{organization}</p>
                  </div>
                  <span className="journey-date">{period}</span>
                </div>

                <p className="journey-location">
                  <MapPin size={14} aria-hidden="true" />
                  {location}
                </p>

                <ul className="journey-details">
                  {details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>

                {tags.length > 0 && (
                  <div
                    className="journey-tags"
                    aria-label="Tecnologias e áreas"
                  >
                    {tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                )}
              </article>
            </li>
          ),
        )}
      </ol>

      <aside className="journey-summary">
        <span className="journey-summary-icon">
          <Award size={34} aria-hidden="true" />
        </span>
        <div className="journey-summary-copy">
          <span className="journey-category">Próximo capítulo</span>
          <h2>Uma transição construída passo a passo.</h2>
          <p>
            Da experiência em restauração à formação em desenvolvimento web e
            ao estágio em tecnologia.
          </p>
        </div>
        <a className="button button-primary" href="#contact">
          Vamos conversar
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </aside>
    </section>
  )
}
