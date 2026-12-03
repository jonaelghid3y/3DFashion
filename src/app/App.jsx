import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { LookProvider } from '../state/LookContext'
import Stage from '../scene/Stage'
import Loader from '../ui/Loader'
import Nav from '../ui/Nav'
import SectionDots from '../ui/SectionDots'
import Landing from '../ui/Landing'
import Atelier from '../ui/Atelier'
import Collection from '../ui/Collection'
import About from '../ui/About'
import useIsMobile from '../hooks/useIsMobile'
import useSectionNavigation from '../hooks/useSectionNavigation'
import { SECTIONS, sectionIndex } from './sections'
import './App.css'

export default function App() {
  const [section, setSection] = useState(0)
  const mobile = useIsMobile()
  const current = SECTIONS[section].id
  // On touch screens the atelier uses swipes to rotate the model, not to change section.
  const go = useSectionNavigation(section, setSection, SECTIONS.length, { swipe: current !== 'atelier' })
  const enterAtelier = () => go(sectionIndex('atelier'))

  return (
    <LookProvider>
      <div className="app" data-section={current}>
        <Stage section={current} mobile={mobile} />
        <Nav section={section} onNavigate={go} />
        <main className="overlay">
          <AnimatePresence mode="wait">
            {current === 'landing' && <Landing key="landing" onEnter={enterAtelier} />}
            {current === 'atelier' && <Atelier key="atelier" />}
            {current === 'collection' && <Collection key="collection" onEnter={enterAtelier} />}
            {current === 'about' && <About key="about" />}
          </AnimatePresence>
        </main>
        <SectionDots section={section} onNavigate={go} />
        <Loader />
      </div>
    </LookProvider>
  )
}
