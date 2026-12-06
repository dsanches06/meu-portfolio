import { ArrowUpRight, BriefcaseBusiness, Code2 } from 'lucide-react'

const currentYear = new Date().getFullYear()

const socialLinks = [
  {
    href: 'https://github.com/dsanches06',
    label: 'GitHub',
    Icon: Code2,
  },
  {
    href: 'https://www.linkedin.com/in/danilson-sanches/',
    label: 'LinkedIn',
    Icon: BriefcaseBusiness,
  },
]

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
        <p>© {currentYear} Danilson Sanches</p>
        <div className="social-links" aria-label="Redes sociais">
          {socialLinks.map(({ href, label, Icon }) => (
            <a
              aria-label={label}
              href={href}
              key={label}
              target="_blank"
              rel="noreferrer"
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
