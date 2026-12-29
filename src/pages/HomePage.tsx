import { useEffect } from 'react'
import Hero from '../components/Hero.tsx'
import SelectedWork from '../components/SelectedWork.tsx'
import EngineeringLab from '../components/EngineeringLab.tsx'
import Services from '../components/Services.tsx'
import DevelopmentWorkshop from '../components/DevelopmentWorkshop.tsx'
import About from '../components/About.tsx'
import Contact from '../components/Contact.tsx'
import { site } from '../content.ts'
import '../homeSections.css'

export default function HomePage() {
  useEffect(() => {
    document.title = `${site.name} · ${site.role}`
  }, [])

  return (
    <>
      <Hero />

      <SelectedWork />

      <Services />
      <DevelopmentWorkshop />
      <About />

      <div className="section container lab-section">
        <EngineeringLab />
      </div>

      <Contact />
    </>
  )
}
