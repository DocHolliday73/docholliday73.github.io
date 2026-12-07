import {
  useEffect,
  useSyncExternalStore,
} from 'react'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import EasterEggs from './components/EasterEggs'

import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Skills from './sections/Skills'
import Contact from './sections/Contact'
import ProjectDetails from './sections/ProjectDetails'

import { projects } from './data/projects'

import {
  useSectionReveal,
} from './hooks/useSectionReveal'

function subscribe(callback: () => void) {
  window.addEventListener(
    'hashchange',
    callback
  )

  return () => {
    window.removeEventListener(
      'hashchange',
      callback
    )
  }
}

function getHash() {
  return window.location.hash
}

function App() {
  const hash = useSyncExternalStore(
    subscribe,
    getHash
  )

  const isProjectPage =
    hash.startsWith('#project/')

  const [projectId = '', projectView = ''] = isProjectPage
    ? hash.slice('#project/'.length).split('/')
    : ['', '']

  useSectionReveal(
    isProjectPage,
    projectId
  )

  // Handle navigation, browser titles and scroll position.
  useEffect(() => {
    if (isProjectPage) {
      const project = projects.find(
        (item) => item.id === projectId
      )

      document.title = project
        ? `${project.title} | Sheldon Dias`
        : 'Project Not Found | Sheldon Dias'

      if (
        projectView === 'demo' &&
        project?.hasDemo
      ) {
        const demo =
          document.getElementById('project-demo')

        demo?.scrollIntoView({
          block: 'start',
          behavior: 'instant',
        })

        demo?.focus({
          preventScroll: true,
        })

        return
      }

      window.scrollTo({
        top: 0,
        behavior: 'instant',
      })

      document
        .getElementById('project-page-title')
        ?.focus({ preventScroll: true })

    } else {
      document.title =
        'Sheldon Dias | Software Engineering & AI'

      const sectionId = hash.slice(1)

      if (sectionId) {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({
            block: 'start',
          })
      } else {
        window.scrollTo({
          top: 0,
          behavior: 'instant',
        })
      }
    }
  }, [
    hash,
    isProjectPage,
    projectId,
    projectView,
  ])

  return (
    <div className="min-h-screen bg-carbon-950 text-white">

      {/* Keyboard accessibility shortcut */}
      <a
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()

          const main =
            document.getElementById('main-content')

          main?.focus({
            preventScroll: true,
          })

          main?.scrollIntoView({
            block: 'start',
          })
        }}
        className="fixed left-4 top-4 z-[100] -translate-y-32 bg-signal-400 px-5 py-3 font-semibold text-carbon-950 focus:translate-y-0"
      >
        Skip to Main Content
      </a>

      <Navbar
        isProjectPage={isProjectPage}
        hash={hash}
      />

      <main
        id="main-content"
        tabIndex={-1}
      >

        {isProjectPage ? (
          <ProjectDetails
            key={projectId}
            projectId={projectId}
          />
        ) : (
          <>
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Education />
            <Skills />
            <Contact />
          </>
        )}

      </main>

      <EasterEggs />

      <Footer />

    </div>
  )
}

export default App