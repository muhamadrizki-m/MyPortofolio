import { useEffect, useRef, useState } from 'react'
import '../styles/about.css'
import { useLanguage } from '../hooks/useLanguage.js'
import { translations } from '../data/translations.js'
import RichText from '../components/ui/RichText.jsx'
import SkillIcon from '../components/ui/SkillIcon.jsx'

const skillCategories = [
  { id: 'frontend', label: 'Front End', areas: ['Frontend'] },
  { id: 'backend', label: 'Back End', areas: ['Backend'] },
  { id: 'tools', label: 'Tools', areas: ['Database', 'Tools & Workflow'] },
]

function About() {
  const { language } = useLanguage()
  const copy = translations[language].about
  const [jakartaTime, setJakartaTime] = useState(() => new Date())
  const formattedTime = new Intl.DateTimeFormat(language === 'id' ? 'id-ID' : 'en-US', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: language !== 'id',
  }).format(jakartaTime)
  const skillCopy = translations[language].skills
  const allSkills = skillCopy.areas.flatMap(({ tags }) => tags)
  const [selectedSkillCategory, setSelectedSkillCategory] = useState('frontend')
  const selectedSkills = skillCategories
    .find(({ id }) => id === selectedSkillCategory)
    .areas.flatMap((areaName) => skillCopy.areas.find(({ name }) => name === areaName)?.tags ?? [])
  const splitIndex = Math.ceil(selectedSkills.length / 2)
  const skillRows = [selectedSkills.slice(0, splitIndex), selectedSkills.slice(splitIndex)]
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => setJakartaTime(new Date()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting)
    }, { threshold: 0.18 })

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`about${isVisible ? ' is-visible' : ''}`}
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about-shell">
        <header className="about-heading">
          <h2 id="about-title">
            <span className="about-title-line">Building ideas</span>
            <span className="about-title-line">into real</span>
            <span className="about-title-line about-title-accent">System<span className="about-title-period">.</span></span>
          </h2>
          <p className="about-heading-note">{copy.student}</p>
          <dl className="about-profile-facts">
            {copy.facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div key="jakarta-time">
              <dt>{copy.timeLabel}</dt>
              <dd><time dateTime={jakartaTime.toISOString()}>{formattedTime} {language === 'id' ? 'WIB' : 'GMT+7'}</time></dd>
            </div>
          </dl>
        </header>

        <div className="about-content">
          <p className="about-description">
            <RichText parts={copy.description} />
          </p>
          <section className="about-skill-strip" aria-labelledby="about-skill-title">
            <h3 className="about-skill-label" id="about-skill-title">Tech Stack</h3>
            <ul className="about-skill-list about-skill-list--desktop">
              {allSkills.map((skill) => (
                <li key={skill}>
                  <SkillIcon name={skill} />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
            <div className="about-skill-mobile">
              <div className="about-skill-filters" role="group" aria-label="Filter tech stack">
                {skillCategories.map(({ id, label }) => (
                  <button
                    className={`about-skill-filter${selectedSkillCategory === id ? ' is-active' : ''}`}
                    type="button"
                    key={id}
                    aria-pressed={selectedSkillCategory === id}
                    onClick={() => setSelectedSkillCategory(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="about-skill-marquees" role="group" aria-label="Tech Stack">
              {skillRows.map((row, rowIndex) => (
                <div className={`about-skill-marquee${rowIndex === 1 ? ' is-reversed' : ''}`} key={`skill-row-${rowIndex}`}>
                  <div className="about-skill-marquee-track" style={{ '--skill-marquee-duration': `${row.length * 3.5}s` }}>
                    {[0, 1].map((copyIndex) => (
                      <ul className="about-skill-list" key={`skill-copy-${copyIndex}`} aria-hidden={copyIndex === 1 ? 'true' : undefined}>
                        {row.map((skill) => (
                          <li key={skill}>
                            <SkillIcon name={skill} />
                            <span>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </div>
              ))}
              </div>
            </div>
          </section>
        </div>

      </div>
    </section>
  )
}

export default About
