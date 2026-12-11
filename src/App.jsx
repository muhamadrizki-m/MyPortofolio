import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Projects from './sections/Projects.jsx'
import Contact from './sections/Contact.jsx'
import ProjectDetailPage from './pages/ProjectDetailPage.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import FloatingGear from './components/ui/FloatingGear.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { useLanguage } from './hooks/useLanguage.js'
import { translations } from './data/translations.js'

const siteUrl = 'https://rzkm.my.id'

function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

function PageMetadata() {
  const { pathname } = useLocation()
  const { language } = useLanguage()
  const pageCopy = translations[language]
  const projectSlug = pathname.match(/^\/projects\/([^/]+)$/)?.[1]
  const project = pageCopy.projects.projects.find(({ slug }) => slug === projectSlug)
  const siteLabel = language === 'id' ? 'Portofolio' : 'Portfolio'
  const title = project ? `${project.title} | ${siteLabel}` : pageCopy.pageTitle
  const description = project?.summary ?? pageCopy.metaDescription
  const canonicalUrl = new URL(pathname, siteUrl).href

  useEffect(() => {
    document.title = title
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl)
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:site_name"]')?.setAttribute('content', `Muhamad Rizki Maulana | ${siteLabel}`)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'id' ? 'id_ID' : 'en_US')
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description)
  }, [canonicalUrl, description, language, siteLabel, title])

  return null
}

function ScrollToLocation() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return undefined
    }

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <PageMetadata />
        <Navbar />
        <FloatingGear />
        <ScrollToLocation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App
