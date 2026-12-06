import { ArrowUpRight } from 'lucide-react'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-cta">
        <div>
          <span className="eyebrow">Próximo passo</span>
          <h2>Vamos criar algo com impacto.</h2>
          <p>Estou disponível para novas oportunidades e projetos.</p>
        </div>
        <a
          className="button button-primary"
          href="https://www.linkedin.com/in/danilson-sanches/"
          target="_blank"
          rel="noreferrer"
        >
          Contactar no LinkedIn
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>

      <div className="footer-bottom">
        <p>Portfólio Danilson Sanches © {currentYear}. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
