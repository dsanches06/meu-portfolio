import { ArrowUpRight } from 'lucide-react'
import { Link, NavLink } from 'react-router'
import logo from '../../assets/logo.png'
import navigationItems from './navigationItems'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/inicio" aria-label="Danilson Sanches, início">
          <img className="brand-logo" src={logo} alt="" width="90" height="90" />
          <span className="brand-name">
            Danilson <span>Sanches</span>
          </span>
        </Link>

        <nav className="primary-navigation" aria-label="Navegação principal">
          {navigationItems.map(({ to, label, Icon }) => (
            <NavLink
              className={({ isActive }) =>
                `navigation-link${isActive ? ' is-active' : ''}`
              }
              to={to}
              end={to === '/inicio'}
              key={label}
            >
              <Icon size={16} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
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
