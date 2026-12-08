import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import RoleDoors from './components/RoleDoors'
import ProjectsSection from './components/ProjectsSection'
import AboutAndExperience from './components/AboutAndExperience'
import BookshelfFooter from './components/BookshelfFooter'

export default function App() {
  const [activeWorkFilter, setActiveWorkFilter] = useState('all')

  const handleEnterRole = (roleId) => {
    setActiveWorkFilter(roleId)
    const workSection = document.getElementById('work')
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-pergamino text-bosque">
      <Navbar />

      <main>
        <Hero />

        <div className="mx-auto max-w-6xl space-y-24 px-5 pt-12 pb-20 sm:px-8">
          {/* #roles — Las 3 Puertas interactivas */}
          <RoleDoors onEnterRole={handleEnterRole} />

          {/* #work — Casos de estudio con filtros animados y modal */}
          <ProjectsSection
            activeFilter={activeWorkFilter}
            onFilterChange={setActiveWorkFilter}
          />

          {/* #about y #experience — Sobre Mí y Trayectoria */}
          <AboutAndExperience />
        </div>
      </main>

      {/* #contact — Estantería interactiva de libros */}
      <BookshelfFooter />
    </div>
  )
}
