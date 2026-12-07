import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

const categories = [
  'All',
  ...new Set(projects.map((project) => project.category)),
]

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        )

  const featuredProject =
    activeCategory === 'All'
      ? filteredProjects.find(
          (project) => project.id === 'imdb'
        )
      : undefined

  const remainingProjects = filteredProjects.filter(
    (project) => project.id !== featuredProject?.id
  )

  return (
    <section
      id="projects"
      className="border-t border-carbon-800 bg-carbon-900/20 px-6 py-24"
    >

      <div className="mx-auto max-w-7xl">

        <SectionHeading
          number="02"
          title="Featured Projects"
          subtitle="A selection of my work across software engineering, artificial intelligence, data analytics and engineering systems."
        />

        {/* Project filters */}
        <div className="mb-10 flex flex-wrap gap-3">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`cursor-pointer border px-4 py-2.5 text-sm font-medium transition-colors ${
                activeCategory === category
                  ? 'border-race-600 bg-race-600 text-white'
                  : 'border-carbon-800 bg-carbon-900/50 text-carbon-400 hover:border-signal-400 hover:text-signal-400'
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Featured project */}
        {featuredProject && (
          <div className="mb-8">

            <ProjectCard
              project={featuredProject}
              featured
            />

          </div>
        )}

        {/* Remaining projects */}
        <div className="grid gap-6 md:grid-cols-2">

          {remainingProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>

        <div className="mt-12 text-center">

          <a
            href="https://github.com/DocHolliday73"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-carbon-700 px-6 py-4 text-sm font-semibold text-carbon-200 transition-colors hover:border-signal-400 hover:text-signal-400"
          >
            View All GitHub Repositories
            <ArrowRight size={18} />
          </a>

        </div>

      </div>

    </section>
  )
}

export default Projects