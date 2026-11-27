import { useState } from 'react'
import logoImg from '../assets/Logo.png'
import { NAV_LINKS, SITE_BRAND } from '../data/siteData'
import { NavLink } from '../router'

function Navbar({ onOpenEnquiry }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <header className="site-header site-header-white">
      <nav className="navbar navbar-white" aria-label="Primary navigation">
        <div className="container navbar-inner">
          <NavLink to="/" className="brand-logo brand-logo-white" activeClassName="" onClick={handleLinkClick}>
            <img
              src={logoImg}
              alt={`${SITE_BRAND.fullName} logo`}
              className="brand-logo-img"
            />
            <span className="brand-text-stack">
              <span className="brand-primary-dark">{SITE_BRAND.primary}</span>
              <span className="brand-secondary-sub">{SITE_BRAND.secondary}</span>
            </span>
          </NavLink>

          <button
            type="button"
            className="mobile-menu-toggle mobile-menu-toggle-dark"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <div className={`nav-links-wrap nav-links-wrap-white ${menuOpen ? 'is-open' : ''}`}>
            <ul className="nav-links nav-links-dark">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <NavLink to={item.to} onClick={handleLinkClick}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="btn-enquire-navy"
              onClick={() => {
                setMenuOpen(false)
                onOpenEnquiry('General Enquiry')
              }}
            >
              Enquire Now
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
