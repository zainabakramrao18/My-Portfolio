import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Journey from './components/Journey'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Artifacts, { visibleArtifacts } from './components/Artifacts'
import ArtifactViewer from './components/ArtifactViewer'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'

const HASH = '#artifact/'

export default function App() {
  const [artifact, setArtifact] = useState(null)

  const openArtifact = useCallback((aOrId) => {
    const a = typeof aOrId === 'string' ? visibleArtifacts.find((x) => x.id === aOrId) : aOrId
    if (!a) return
    setArtifact(a)
    history.replaceState(null, '', HASH + a.id) // shareable deep link
  }, [])

  const closeArtifact = useCallback(() => {
    setArtifact(null)
    history.replaceState(null, '', '#artifacts')
  }, [])

  // Open an artifact straight from a link like …/My-Portfolio/#artifact/gbm-simulator
  useEffect(() => {
    const fromHash = () => {
      if (location.hash.startsWith(HASH)) {
        const a = visibleArtifacts.find((x) => x.id === decodeURIComponent(location.hash.slice(HASH.length)))
        if (a) {
          document.getElementById('artifacts')?.scrollIntoView()
          setArtifact(a)
        }
      }
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Journey />
        <Skills />
        <Projects onOpenArtifact={openArtifact} />
        <Artifacts onOpen={openArtifact} />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>{artifact && <ArtifactViewer key={artifact.id} artifact={artifact} onClose={closeArtifact} />}</AnimatePresence>
    </MotionConfig>
  )
}
