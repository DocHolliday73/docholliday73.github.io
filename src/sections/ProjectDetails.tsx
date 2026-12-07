import { lazy, Suspense } from 'react'
import DemoLoading from '../components/DemoLoading'

import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle,
  Target,
  Code2,
  ListChecks,
  TrendingUp,
  Play,
} from 'lucide-react'

import { FaGithub } from 'react-icons/fa'

import { projects } from '../data/projects'
import { caseStudies } from '../data/caseStudies'

const LinkedListDemo = lazy(
  () => import('../demos/LinkedListDemo')
)

const FocusBuddyDemo = lazy(
  () => import('../demos/FocusBuddyDemo')
)

const SentimentDemo = lazy(
  () => import('../demos/SentimentDemo')
)

const VehicleSimulatorDemo = lazy(
  () => import('../demos/VehicleSimulatorDemo')
)

interface ProjectDetailsProps {
  projectId: string
}

function ProjectDetails({ projectId }: ProjectDetailsProps) {
  const project = projects.find(
    (item) => item.id === projectId
  )

  const study = caseStudies[projectId]

  if (!project || !study) {
    return (
      <section className="mx-auto min-h-screen max-w-7xl px-6 pb-24 pt-40">

        <h1
          id="project-page-title"
          tabIndex={-1}
          className="race-heading mb-6 text-4xl text-white"
        >
          Project Not Found
        </h1>

        <a
          href="#projects"
          className="text-signal-400 hover:text-white"
        >
          Return to Projects
        </a>

      </section>
    )
  }

  const sections = [
    {
      icon: Code2,
      title: 'Methodology & Implementation',
      items: study.methodology,
    },
    {
      icon: ListChecks,
      title: 'Technical Challenges',
      items: study.challenges,
    },
    {
      icon: CheckCircle,
      title: 'Results & Outcomes',
      items: study.results,
    },
    {
      icon: TrendingUp,
      title: 'Future Improvements',
      items: study.futureWork,
    },
  ]

  return (
    <section className="relative min-h-screen px-6 pb-24 pt-32">

      <div className="mx-auto max-w-7xl">

        {/* Back navigation */}
        <a
          href="#projects"
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-carbon-400 transition-colors hover:text-signal-400"
        >
          <ArrowLeft size={18} />
          Back to Projects
        </a>

        {/* Project introduction */}
        <header className="mb-12 border-l-4 border-race-500 pl-6">

          <p className="mb-4 font-mono text-sm uppercase tracking-widest text-signal-400">
            Project Case Study / {project.category}
          </p>

          <h1
            id="project-page-title"
            tabIndex={-1}
            className="race-heading mb-5 text-4xl uppercase leading-tight text-white sm:text-6xl"
          >
            {project.title}
          </h1>

          <p className="max-w-3xl text-lg leading-relaxed text-carbon-400">
            {study.overview}
          </p>

          <div className="mt-6 flex items-center gap-2 text-sm text-carbon-300">

            <span
              className={`h-2 w-2 rounded-full ${
                project.status === 'Completed'
                  ? 'bg-emerald-400'
                  : 'bg-signal-400'
              }`}
            />

            {project.status}

          </div>

        </header>

        {/* Project visual and overview */}
        <div
          data-reveal
          className="grid gap-8 lg:grid-cols-[1.6fr_1fr]"
        >

          {project.image && (
            <figure className="overflow-hidden border border-carbon-800 bg-carbon-900">

              <img
                src={project.image}
                alt={project.imageAlt || project.title}
                className="max-h-[500px] w-full object-contain"
              />

              <div className="race-stripe" />

              <figcaption className="p-4 text-sm text-carbon-400">
                {project.imageAlt || project.title}
              </figcaption>

            </figure>
          )}

          <aside className="border border-carbon-800 bg-carbon-900/60 p-6 sm:p-8">

            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-signal-400">
              Project Overview
            </p>

            {project.highlight && (
              <div className="mb-6 border-l-2 border-signal-400 bg-signal-400/5 p-4">

                <p className="text-xs uppercase text-carbon-400">
                  Key Highlight
                </p>

                <p className="mt-2 text-lg font-bold text-signal-400">
                  {project.highlight}
                </p>

              </div>
            )}

            <h2 className="mb-4 font-bold text-white">
              Technologies
            </h2>

            <div className="mb-8 flex flex-wrap gap-2">

              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="border border-carbon-700 bg-carbon-950 px-3 py-2 text-xs text-carbon-300"
                >
                  {technology}
                </span>
              ))}

            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-race-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-race-500"
            >
              <FaGithub size={22} />
              View on GitHub
              <ArrowUpRight size={17} />
            </a>

            {project.hasDemo && (
                <a
                    href={`#project/${project.id}/demo`}
                    onClick={() => {
                    if (
                        window.location.hash ===
                        `#project/${project.id}/demo`
                    ) {
                        const demo =
                        document.getElementById('project-demo')

                        demo?.focus({ preventScroll: true })

                        demo?.scrollIntoView({
                        block: 'start',
                        })
                    }
                    }}
                    className="mt-4 inline-flex w-full items-center justify-center gap-3 border border-signal-400 px-5 py-3 font-semibold text-signal-400 transition-colors hover:bg-signal-400/10"
                >
                    <Play size={18} />
                    Try Live Demo
                </a>
                )}

          </aside>

        </div>

        {/* Project objective */}
        <div className="mt-12 border border-carbon-800 bg-carbon-900/40 p-6 sm:p-8">

          <div className="mb-4 flex items-center gap-3">

            <Target
              size={26}
              className="text-signal-400"
            />

            <h2 className="text-xl font-bold text-white">
              Project Objective
            </h2>

          </div>

          <p className="leading-relaxed text-carbon-400">
            {study.objective}
          </p>

        </div>

        {/* Detailed case study sections */}
        <div
          data-reveal
          className="mt-8 grid gap-6 lg:grid-cols-2"
        >

          {sections.map((section, index) => {
            const Icon = section.icon

            return (
              <article
                key={section.title}
                className="relative border border-carbon-800 bg-carbon-900/40 p-6 sm:p-8"
              >

                <span
                  aria-hidden="true"
                  className="absolute right-5 top-4 font-mono text-3xl font-bold text-carbon-700"
                >
                  0{index + 1}
                </span>

                <Icon
                  size={28}
                  className="mb-5 text-signal-400"
                />

                <h2 className="mb-5 text-xl font-bold text-white">
                  {section.title}
                </h2>

                <ul className="space-y-4">

                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-carbon-400"
                    >

                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-race-500" />

                      <span>{item}</span>

                    </li>
                  ))}

                </ul>

              </article>
            )
          })}

        </div>

        {/* Additional project visuals */}
        {study.gallery && study.gallery.length > 0 && (
          <div className="mt-16">

            <h2 className="race-heading mb-8 text-3xl uppercase text-white">
              Additional Visuals
            </h2>

            <div className="grid gap-6 lg:grid-cols-2">

              {study.gallery.map((image) => (
                <figure
                  key={image.src}
                  className="overflow-hidden border border-carbon-800 bg-carbon-900"
                >

                  <a
                    href={image.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open full-size image: ${image.caption}`}
                  >

                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="w-full object-contain"
                    />

                  </a>

                  <figcaption className="p-5 text-sm text-carbon-400">
                    {image.caption}
                  </figcaption>

                </figure>
              ))}

            </div>

          </div>
        )}

        {/* Interactive project demonstrations */}
        {project.hasDemo && (
          <section
            id="project-demo"
            tabIndex={-1}
            aria-label={`${project.title} interactive demonstration`}
          >

            <Suspense fallback={<DemoLoading />}>

              {project.id === 'imdb' && (
                <SentimentDemo />
              )}

              {project.id === 'data-structures' && (
                <LinkedListDemo />
              )}

              {project.id === 'focus-buddy' && (
                <FocusBuddyDemo />
              )}

              {project.id === 'automotive' && (
                <VehicleSimulatorDemo />
              )}

            </Suspense>

          </section>
        )}

        {/* Bottom navigation */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-carbon-800 pt-8">

          <a
            href="#projects"
            className="inline-flex items-center gap-2 font-semibold text-carbon-300 transition-colors hover:text-signal-400"
          >
            <ArrowLeft size={20} />
            Back to All Projects
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-signal-400 hover:text-white"
          >
            <FaGithub size={20} />
            Explore Repository
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>

    </section>
  )
}

export default ProjectDetails