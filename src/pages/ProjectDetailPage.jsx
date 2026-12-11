import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Navigate, Link, useParams } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage.js'
import { translations } from '../data/translations.js'
import Footer from '../components/layout/Footer.jsx'
import '../styles/project-detail.css'

function ProjectDetailPage() {
  const { slug } = useParams()
  const { language } = useLanguage()
  const copy = translations[language].projects
  const project = copy.projects.find((item) => item.slug === slug)
  const [activeImage, setActiveImage] = useState(0)
  const [slideDirection, setSlideDirection] = useState('next')
  const [footerLift, setFooterLift] = useState(0)
  const workRef = useRef(null)
  const sidebarRef = useRef(null)
  const savedScrollPosition = useRef(null)

  useEffect(() => {
    const updateSidebarPosition = () => {
      const sidebar = sidebarRef.current
      const footer = document.querySelector('.site-footer')
      if (!sidebar || !footer || window.innerWidth < 981) {
        setFooterLift(0)
        return
      }

      const sidebarTop = Number.parseFloat(window.getComputedStyle(sidebar).top) || 0
      const sidebarBottom = sidebarTop + sidebar.offsetHeight
      const footerTop = footer.getBoundingClientRect().top
      const nextLift = Math.max(0, sidebarBottom + 20 - footerTop)
      setFooterLift((current) => Math.abs(current - nextLift) > 1 ? nextLift : current)
    }

    updateSidebarPosition()
    window.addEventListener('scroll', updateSidebarPosition, { passive: true })
    window.addEventListener('resize', updateSidebarPosition)
    return () => {
      window.removeEventListener('scroll', updateSidebarPosition)
      window.removeEventListener('resize', updateSidebarPosition)
    }
  }, [])

  useLayoutEffect(() => {
    if (!savedScrollPosition.current) return

    const { panelTop, pageTop } = savedScrollPosition.current
    if (workRef.current) workRef.current.scrollTop = panelTop
    window.scrollTo(0, pageTop)
    savedScrollPosition.current = null
  }, [activeImage])

  if (!project) return <Navigate to="/#projects" replace />

  const images = [
    { image: project.image, alt: project.imageAlt },
    ...project.gallery,
  ]
  const showImage = (direction) => {
    savedScrollPosition.current = {
      panelTop: workRef.current?.scrollTop ?? 0,
      pageTop: window.scrollY,
    }
    setSlideDirection(direction > 0 ? 'next' : 'previous')
    setActiveImage((current) => (current + direction + images.length) % images.length)
  }

  return (
    <>
      <main className="project-detail-page">
        <div className="project-detail-shell">
        <Link className="project-detail-back" to="/#projects">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M19 12H5m6 7-7-7 7-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {copy.detailBackLabel}
        </Link>

        <div className="project-detail-layout">
          <aside
            className="project-detail-sidebar"
            ref={sidebarRef}
            style={{ '--footer-lift': `${footerLift}px` }}
          >
            <p className="project-detail-label">PROJECT</p>
            <h1 className="project-detail-title">{project.title}</h1>
            <p className="project-detail-role-label">{copy.roleLabel}</p>
            <p className="project-detail-role">{project.role}</p>
            <p className="project-detail-description">{project.summary}</p>
            {project.status && (
              <p className="project-detail-status">{project.status}</p>
            )}

            <div className="project-detail-technologies">
              <p>{copy.technologyLabel}</p>
              <ul>
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>

            <a
              className="project-detail-link"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.linkLabel}
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </aside>

          <div className="project-detail-work" ref={workRef}>
            {project.detailDescription ? (
            <p className="project-detail-project-copy">{project.detailDescription}</p>
            ) : (
            <section className="project-detail-highlights" aria-labelledby="project-highlights-title">
              <h2 id="project-highlights-title">{copy.highlightsLabel}</h2>
              <ul>
                {project.highlights.map((highlight) => {
                  const detail = project.highlightDetails?.[highlight]

                  return (
                    <li key={highlight} className={detail ? 'is-expandable' : undefined}>
                      {detail ? (
                        <details className="project-highlight-details">
                          <summary>
                            <span>{highlight}</span>
                            <svg viewBox="0 0 20 20" aria-hidden="true">
                              <path d="m5 7.5 5 5 5-5" />
                            </svg>
                          </summary>
                          <div className="project-highlight-details-content">
                            <p>{detail.context}</p>
                            <p>{detail.contributionIntro} <strong>{detail.featureLabel}</strong>.</p>
                            <p>{detail.description}</p>
                            <p className="project-highlight-details-workflow">{detail.workflowLabel}</p>
                            <ol>
                              {detail.workflow.map((step) => (
                                <li key={step}>{step}</li>
                              ))}
                            </ol>
                          </div>
                        </details>
                      ) : highlight}
                    </li>
                  )
                })}
              </ul>
            </section>
            )}

            <div className="project-detail-carousel">
              <img
                className={`project-detail-image is-${slideDirection}`}
                key={images[activeImage].image}
                src={images[activeImage].image}
                alt={images[activeImage].alt}
              />
              {images.length > 1 && (
                <>
                  <button
                    className="project-detail-arrow is-previous"
                    type="button"
                    aria-label={copy.previousImage}
                    onClick={() => showImage(-1)}
                  >
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="m15 18-6-6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button
                    className="project-detail-arrow is-next"
                    type="button"
                    aria-label={copy.nextImage}
                    onClick={() => showImage(1)}
                  >
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <span className="project-detail-counter" aria-live="polite">
                    {activeImage + 1} / {images.length}
                  </span>
                </>
              )}
            </div>
          </div>

        </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default ProjectDetailPage
