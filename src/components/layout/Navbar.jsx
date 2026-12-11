import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../../styles/navbar.css'
import { useLanguage } from '../../hooks/useLanguage.js'
import { translations } from '../../data/translations.js'

function Navbar() {
  const [isVisible, setIsVisible] = useState(false)
  const [isOpen, setIsOpen] = useState(true)
  const { language } = useLanguage()
  const location = useLocation()
  const copy = translations[language].navigation
  const links = [
    { label: copy.home, to: '/#home' },
    { label: copy.about, to: '/#about' },
    { label: copy.projects, to: '/#projects' },
    { label: copy.contact, to: '/#contact' },
  ]

  useEffect(() => {
    const hero = document.querySelector('.hero-page')
    if (!hero) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(!entry.isIntersecting)
    }, { threshold: 0 })

    observer.observe(hero)
    return () => observer.disconnect()
  }, [location.pathname])

  const shouldShow = location.pathname !== '/' || isVisible
  const isHidden = !shouldShow

  return (
    <header
      className={`site-navbar${shouldShow ? ' is-visible' : ''}`}
      aria-hidden={isHidden}
      inert={isHidden}
    >
      <nav
        className={`site-navbar-links${isOpen ? '' : ' is-collapsed'}`}
        aria-label={copy.mainLabel}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        {links.map(({ label, to }) => (
          <Link to={to} key={to}>
            {label}
          </Link>
        ))}
      </nav>

      <button
        className="site-navbar-toggle"
        type="button"
        aria-label={isOpen ? copy.close : copy.open}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        )}
      </button>
    </header>
  )
}

export default Navbar
