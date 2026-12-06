import { ArrowUpRight } from 'lucide-react'
import logo from '../../assets/logo.png'
import ThemeToggle from './ThemeToggle'

const navigationItems = [
  { href: '#home', label: 'Início' },
  { href: '#about', label: 'Sobre' },
  { href: '#projects', label: 'Projetos' },
  { href: '#skills', label: 'Competências' },
]

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="Danilson Sanches, início">
          <img className="brand-logo" src={logo} alt="" width="90" height="90" />
          <span className="brand-name">
            Danilson <span>Sanches</span>
          </span>
        </a>

        <nav className="primary-navigation" aria-label="Navegação principal">
          {navigationItems.map(({ href, label }) => (
            <a className="navigation-link" href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <a className="header-contact" href="#contact">
            Contacto <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  )
}
