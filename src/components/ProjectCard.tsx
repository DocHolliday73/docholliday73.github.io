import {
  ArrowUpRight,
  FolderCode,
  Play,
} from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import type { Project } from '../types/project'

interface ProjectCardProps {
  project: Project
  featured?: boolean
}

function ProjectCard({
  project,
  featured = false,
}: ProjectCardProps) {
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden border border-carbon-800 bg-carbon-900/60 transition-all duration-300 hover:border-race-500/70 motion-safe:hover:-translate-y-1 ${
        featured ? 'lg:flex-row' : ''
      }`}
    >

      {/* Project image */}
      <div
        className={`relative overflow-hidden border-carbon-800 bg-carbon-950 ${
          featured
            ? 'aspect-[16/10] lg:aspect-auto lg:w-1/2 lg:shrink-0 lg:border-r'
            : 'aspect-[16/10] border-b'
        }`}
      >

        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            loading="lazy"
            decoding="async"
            className={`h-full w-full transition-transform duration-500 motion-safe:group-hover:scale-105 ${
              project.id === 'automotive'
                ? 'object-cover'
                : 'object-contain'
            }`}
          />
        ) : (
          <div className="flex h-full items-center justify-center">

            <FolderCode
              size={64}
              className="text-signal-400"
            />

          </div>
        )}

        {/* Racing-inspired corner accent */}
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 h-16 w-16 bg-race-600"
          style={{
            clipPath: 'polygon(35% 0, 100% 0, 100% 100%)',
          }}
        />

        {featured && (
          <span className="absolute left-4 top-4 bg-race-600 px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white">
            Featured
          </span>
        )}

      </div>

      {/* Project content */}
      <div
        className={`flex min-w-0 flex-1 flex-col ${
          featured ? 'p-6 sm:p-10' : 'p-6'
        }`}
      >

        <div className="mb-4 flex items-center justify-between gap-3">

          <p className="font-mono text-xs uppercase tracking-wider text-signal-400">
            {project.category}
          </p>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="shrink-0 text-carbon-400 transition-colors hover:text-signal-400"
          >
            <FaGithub size={23} />
          </a>

        </div>

        <h3
          className={`mb-4 font-bold tracking-tight text-white ${
            featured ? 'text-3xl sm:text-4xl' : 'text-xl'
          }`}
        >
          {project.title}
        </h3>

        {project.hasDemo && (
          <div className="mb-4 flex items-center gap-2">

            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-emerald-400"
            />

            <span className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-400">
              Live Demo Available
            </span>

          </div>
        )}

        <div className="mb-5 h-0.5 w-12 bg-race-500" />

        <p className="mb-6 flex-1 leading-relaxed text-carbon-400">
          {project.description}
        </p>

        {project.highlight && (
          <div className="mb-6 border-l-2 border-signal-400 bg-signal-400/5 px-4 py-3">

            <p className="font-mono text-xs uppercase tracking-wider text-carbon-400">
              Key Highlight
            </p>

            <p className="mt-2 text-sm font-semibold text-signal-400">
              {project.highlight}
            </p>

          </div>
        )}

        <div className="mb-6 flex flex-wrap gap-2">

          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="border border-carbon-700 bg-carbon-950/50 px-3 py-1.5 text-xs text-carbon-300"
            >
              {technology}
            </span>
          ))}

        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-carbon-800 pt-5">

          <span className="flex items-center gap-2 text-xs text-carbon-400">

            <span
              className={`h-2 w-2 rounded-full ${
                project.status === 'Completed'
                  ? 'bg-emerald-400'
                  : 'bg-signal-400'
              }`}
            />

            {project.status}

          </span>

          <a
            href={`#project/${project.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-signal-400 transition-colors hover:text-white"
          >
            View Project
            <ArrowUpRight size={17} />
          </a>

        </div>

        {project.hasDemo && (
          <a
            href={`#project/${project.id}/demo`}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-race-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-race-500"
          >
            <Play size={17} />
            Try Live Demo
          </a>
        )}
        
      </div>

      {/* Bottom accent */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-race-500 transition-transform duration-300 group-hover:scale-x-100"
      />

    </article>
  )
}

export default ProjectCard