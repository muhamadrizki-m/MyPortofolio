import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/projects.css'
import { useLanguage } from '../hooks/useLanguage.js'
import { translations } from '../data/translations.js'

function ProjectCard({ project, labels, isActive, isNeighbor, index }) {
  const cardRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting)
    }, { threshold: 0.14 })

    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  return (
    <Link
      to={`/projects/${project.slug}`}
      ref={cardRef}
      aria-label={`${project.title}: ${labels.detailLinkLabel}`}
      className={`projects-card${isVisible ? ' is-visible' : ''}${isActive ? ' is-active' : ''}${isNeighbor ? ' is-neighbor' : ''}`}
      data-project-index={index}
    >
      <div className="projects-card-visual">
        <div className="projects-card-image">
          <img src={project.image} alt={project.imageAlt} loading="lazy" />
        </div>
        <span className="projects-card-role">{project.role}</span>
      </div>

      <div className="projects-card-content">
        <h3>{project.title}</h3>
        <p className="projects-card-description">{project.description}</p>
        {project.status && (
          <p className="projects-card-status">{project.status}</p>
        )}

        <div className="projects-card-technologies">
          <p>{labels.technologyLabel}</p>
          <ul>
            {project.technologies.slice(0, 3).map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
            {project.technologies.length > 3 && (
              <li className="projects-card-more">+{project.technologies.length - 3}</li>
            )}
          </ul>
        </div>

        <span className="projects-card-link" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  )
}

function Projects() {
  const { language } = useLanguage()
  const copy = translations[language].projects
  const orderedProjects = [...copy.projects]
  const amaIndex = orderedProjects.findIndex(({ slug }) => slug === 'ama-platform')
  if (amaIndex !== -1 && orderedProjects.length > 2) {
    const [amaProject] = orderedProjects.splice(amaIndex, 1)
    orderedProjects.splice(Math.floor(orderedProjects.length / 2), 0, amaProject)
  }
  const initialActiveIndex = Math.max(0, orderedProjects.findIndex(({ slug }) => slug === 'ama-platform'))
  const projectsListRef = useRef(null)
  const [activeProjectIndex, setActiveProjectIndex] = useState(initialActiveIndex)
  const headingRef = useRef(null)
  const [isHeadingVisible, setIsHeadingVisible] = useState(false)

  useEffect(() => {
    const heading = headingRef.current
    if (!heading) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      setIsHeadingVisible(entry.isIntersecting)
    }, { threshold: 0.3 })

    observer.observe(heading)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const list = projectsListRef.current
    if (!list) return undefined

    const frame = window.requestAnimationFrame(() => {
      const card = list.querySelector(`[data-project-index="${initialActiveIndex}"]`)
      if (!card) return

      const listRect = list.getBoundingClientRect()
      const cardRect = card.getBoundingClientRect()
      list.scrollLeft += cardRect.left + cardRect.width / 2 - (listRect.left + list.clientWidth / 2)
    })

    return () => window.cancelAnimationFrame(frame)
  }, [initialActiveIndex])

  function handleProjectsScroll() {
    const list = projectsListRef.current
    if (!list) return

    const listRect = list.getBoundingClientRect()
    const center = listRect.left + list.clientWidth / 2
    let nearestIndex = 0
    let nearestDistance = Infinity

    list.querySelectorAll('[data-project-index]').forEach((card) => {
      const rect = card.getBoundingClientRect()
      const distance = Math.abs(rect.left + rect.width / 2 - center)
      if (distance < nearestDistance) {
        nearestDistance = distance
        nearestIndex = Number(card.dataset.projectIndex)
      }
    })

    setActiveProjectIndex((current) => current === nearestIndex ? current : nearestIndex)
  }
  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <div className={`projects-shell${isHeadingVisible ? ' is-visible' : ''}`}>
        <header className="projects-heading" ref={headingRef}>
          <div>
            <h2 id="projects-title">{copy.title}<span>.</span></h2>
          </div>
          <p className="projects-intro">{copy.intro}</p>
        </header>

        <div
          className="projects-list"
          ref={projectsListRef}
          onScroll={handleProjectsScroll}
          role="region"
          aria-label={copy.title}
          tabIndex={0}
        >
          {orderedProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              labels={copy}
              index={index}
              isActive={index === activeProjectIndex}
              isNeighbor={Math.abs(index - activeProjectIndex) === 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
