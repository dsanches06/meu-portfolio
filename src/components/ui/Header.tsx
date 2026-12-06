import { ArrowUpRight } from 'lucide-react'
import { Link, NavLink } from 'react-router'
import logo from '../../assets/logo.png'
import ThemeToggle from './ThemeToggle'

const navigationItems = [
  { type: 'anchor', href: '/#home', label: 'Início' },
  { type: 'anchor', href: '/#about', label: 'Sobre' },
  { type: 'anchor', href: '/#projects', label: 'Projetos' },
  { type: 'route', to: '/competencias', label: 'Competências' },
] as const

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Danilson Sanches, início">
          <img className="brand-logo" src={logo} alt="" width="90" height="90" />
          <span className="brand-name">
            Danilson <span>Sanches</span>
          </span>
        </Link>

        <nav className="primary-navigation" aria-label="Navegação principal">
          {navigationItems.map((item) =>
            item.type === 'route' ? (
              <NavLink
                className={({ isActive }) =>
                  `navigation-link${isActive ? ' is-active' : ''}`
                }
                to={item.to}
                key={item.label}
              >
                {item.label}
              </NavLink>
            ) : (
              <a className="navigation-link" href={item.href} key={item.label}>
                {item.label}
              </a>
            ),
          )}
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
