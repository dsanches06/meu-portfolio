import { Code2, Download, Heart, Zap } from 'lucide-react'
import profilePhoto from '../assets/foto.png'

const highlights = [
  { label: 'Código limpo', Icon: Code2 },
  { label: 'Aprendizagem contínua', Icon: Zap },
  { label: 'Boa experiência de utilização', Icon: Heart },
]

export default function AboutPage() {
  return (
    <section className="about-page" aria-labelledby="about-page-heading">
      <div className="feature-page-hero about-page-hero">
        <div className="feature-page-copy">
          <span className="feature-page-eyebrow">Sobre mim</span>
          <h1 id="about-page-heading">Apaixonado por criar boas soluções</h1>
          <p className="feature-page-description">
            Sou programador frontend júnior, com interesse em tecnologia e
            vontade de criar soluções digitais inovadoras e úteis. Gosto de
            aprender novas ferramentas, desenvolver as minhas competências e
            transformar ideias em projetos reais.
          </p>

          <div className="about-page-highlights">
            {highlights.map(({ label, Icon }) => (
              <div className="about-page-highlight" key={label}>
                <Icon size={24} aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          <a
            className="button button-outline about-download"
            href="/danilson_cv.pdf"
            download="Danilson-Sanches-CV.pdf"
          >
            Baixar currículo
            <Download size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="feature-page-visual about-page-visual">
          <div className="about-photo-frame" aria-hidden="true" />
          <img
            className="about-page-photo"
            src={profilePhoto}
            alt="Retrato de Danilson Sanches"
          />
        </div>
      </div>
    </section>
  )
}
