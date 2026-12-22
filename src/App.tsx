import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Header from './components/Header.tsx'
import Footer from './components/Footer.tsx'
import HomePage from './pages/HomePage.tsx'
import CaseStudyDialog from './components/CaseStudyDialog.tsx'
import { projects, site } from './content.ts'
import { projectHref, readProjectSlug } from './projectExperience.ts'
import NotFoundPage from './pages/NotFoundPage.tsx'
import { useReveal } from './useReveal.ts'

function PageEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  useReveal(pathname)
  return null
}

function LegacyStoreHatch() {
  const location = useLocation()
  return <Navigate to={projectHref(location.search, 'storehatch')} replace />
}

function ProjectOverlay() {
  const location = useLocation()
  const navigate = useNavigate()
  const slug = location.pathname === '/' ? readProjectSlug(location.search) : null
  const project = projects.find((item) => item.slug === slug) ?? null
  useEffect(() => {
    if (project) document.title = `${project.name} case study · ${site.name}`
    else if (location.pathname === '/') document.title = `${site.name} · ${site.role}`
  }, [project, location.pathname])
  const close = () => {
    if (!project) return
    const state = location.state as { projectOverlay?: boolean } | null
    if (state?.projectOverlay) void navigate(-1)
    else void navigate(projectHref(location.search, null), { replace: true })
  }
  return <CaseStudyDialog project={project} onRequestClose={close} />
}

export default function App() {
  return (
    <BrowserRouter>
      <PageEffects />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work/storehatch" element={<LegacyStoreHatch />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <ProjectOverlay />
    </BrowserRouter>
  )
}
