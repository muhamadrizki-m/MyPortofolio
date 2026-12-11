import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/hero.css'
import SocialIcon from '../components/ui/SocialIcon.jsx'
import { socialLinks } from '../data/socialLinks.js'
import { useLanguage } from '../hooks/useLanguage.js'
import { translations } from '../data/translations.js'

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const hoverPortraits = ['/images/hero-states/about.png', '/images/hero-states/projects.png', '/images/hero-states/connect.png']
const specialtyTargets = ['about', 'projects', 'contact']

function Hero() {
  const { language } = useLanguage()
  const copy = translations[language].hero
  const [hoveredSpecialty, setHoveredSpecialty] = useState(null)
  const portraitImage = hoveredSpecialty === null ? '/images/profile.png' : hoverPortraits[hoveredSpecialty]
  const portraitAlt = hoveredSpecialty === null ? copy.profilePhoto : copy.specialties[hoveredSpecialty].title

  return (
    <div className="hero-page" id="home">
      <span className="hero-dot" aria-hidden="true" />
      <span className="hero-ring" aria-hidden="true" />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-name">Muhamad Rizki Maulana</p>
          <h1 id="hero-title">{copy.title}</h1>

          <ul
            className="hero-specialties"
            aria-label={copy.specialtiesLabel}
          >
            {copy.specialties.map(({ title, description }, index) => (
              <li key={title} onPointerEnter={() => setHoveredSpecialty(index)} onPointerLeave={() => setHoveredSpecialty(null)}>
                <Link
                  className="hero-specialty-link"
                  to={`/#${specialtyTargets[index]}`}
                  onFocus={() => setHoveredSpecialty(index)}
                  onBlur={() => setHoveredSpecialty(null)}
                >
                  <span className="hero-specialty-copy">
                    <strong>{title}</strong>
                    <span>{description}</span>
                  </span>
                  <ArrowRight />
                </Link>
              </li>
            ))}
          </ul>

          <nav
            className="hero-socials"
            aria-label={copy.socialLabel}
          >
            {socialLinks.map(({ name, href, external }) => (
              <a
                className="hero-social"
                href={href}
                aria-label={name}
                title={name}
                key={name}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
              >
                <SocialIcon name={name} />
              </a>
            ))}
          </nav>

          <a className="hero-cv-link" href="/Muhamad_Rizki_Maulana_CV.pdf" download="Muhamad_Rizki_Maulana_CV.pdf">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {copy.downloadCv}
          </a>
        </div>

        <div className="hero-portrait" aria-label={copy.profilePhoto}>
          <div className="hero-portrait-accent" aria-hidden="true" />
          <img key={portraitImage} src={portraitImage} alt={portraitAlt} fetchPriority="high" decoding="async" style={{ objectPosition: hoveredSpecialty === 1 ? 'center bottom' : undefined }} />
        </div>
      </section>

    </div>
  )
}

export default Hero
