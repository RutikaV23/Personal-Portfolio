import { useEffect, useState } from 'react'
import resume from '../assets/resume/Rutika-Vaidya-Resume.pdf'
import './Navbar.css'

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

const RESUME_PATH = resume

function DownloadIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  )
}

function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8)

      const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean)
      if (sections.length === 0) return

      const offset = window.scrollY + window.innerHeight / 3
      let current = sections[0].id

      for (const section of sections) {
        if (section.offsetTop <= offset) {
          current = section.id
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1].id
      }

      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <nav className="navbar__container" aria-label="Primary">
        <a href="#home" className="navbar__brand" onClick={closeMenu}>
          <span className="navbar__brand-name">
            <span className="navbar__brand-first">Rutika</span>
            <span className="navbar__brand-last"> Vaidya</span>
          </span>
          <span className="navbar__brand-code">{'</>'}</span>
        </a>

        <ul className="navbar__links">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`navbar__link${activeSection === link.id ? ' navbar__link--active' : ''}`}
                aria-current={activeSection === link.id ? 'true' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={RESUME_PATH}
          className="navbar__resume"
          download="Rutika-Vaidya-Resume.pdf"
          aria-label="Download resume"
        >
          <DownloadIcon />
          <span>Resume</span>
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="navbar-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      <div
        id="navbar-menu"
        className={`navbar__menu${menuOpen ? ' navbar__menu--open' : ''}`}
      >
        <ul className="navbar__menu-list">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`navbar__menu-link${activeSection === link.id ? ' navbar__menu-link--active' : ''}`}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={RESUME_PATH}
          className="navbar__resume"
          download="Rutika-Vaidya-Resume.pdf"
          onClick={closeMenu}
          aria-label="Download resume"
        >
          <DownloadIcon />
          <span>Resume</span>
        </a>
      </div>
    </header>
  )
}

export default Navbar
