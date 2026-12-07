import {
  ArrowRight,
  ChevronDown,
  Code2,
  BrainCircuit,
  Cog,
} from 'lucide-react'

import { FaGithub, FaLinkedin } from 'react-icons/fa'

const focusAreas = [
  {
    icon: Code2,
    title: 'Software Engineering',
    description: 'Building reliable and maintainable software.',
  },
  {
    icon: BrainCircuit,
    title: 'Artificial Intelligence',
    description: 'Exploring machine learning and intelligent systems.',
  },
  {
    icon: Cog,
    title: 'Engineering & Automation',
    description: 'Connecting software with physical systems.',
  },
]

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden px-6 pb-24 pt-32"
    >

      {/* Background grid */}
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 -z-10"
      />

      {/* Ambient background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[600px] w-[600px] rounded-full bg-race-600/10 blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[400px] w-[400px] rounded-full bg-race-600/10 blur-[120px]"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.5fr_1fr]">

        {/* Main introduction */}
        <div>

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2">

            <span className="relative flex h-2 w-2">

              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />

              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />

            </span>

            <span className="text-sm text-emerald-400">
              Available for Winter 2027 Co-op
            </span>

          </div>

          <p className="mb-4 font-mono text-lg text-signal-400">
            Hello, I'm
          </p>

          <h1 className="mb-5 text-5xl font-bold tracking-tight text-white sm:text-7xl lg:text-8xl">
            Sheldon Dias<span className="text-signal-400">.</span>
          </h1>

          <h2 className="mb-6 text-2xl font-semibold tracking-tight text-carbon-400 sm:text-4xl">
            Software Engineering & AI
          </h2>

          <p className="max-w-2xl text-lg leading-relaxed text-carbon-400">
            Software Engineering Co-op student at the
            University of Guelph, pursuing artificial
            intelligence with a background in
            electromechanical engineering, industrial
            robotics and automotive manufacturing.
          </p>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-carbon-400">
            Building intelligent software and connecting
            technology with real-world engineering systems.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-race-600 px-6 py-3 font-medium text-white transition-colors hover:bg-race-500"
            >
              View My Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-carbon-700 px-6 py-3 font-medium text-carbon-300 transition-colors hover:border-race-400 hover:text-signal-400"
            >
              Get In Touch
            </a>

          </div>

          <div className="mt-10 flex items-center gap-6">

            <a
              href="https://github.com/DocHolliday73"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-carbon-400 transition-colors hover:text-white"
            >
              <FaGithub size={25} />
            </a>

            <a
              href="https://www.linkedin.com/in/sheldondias73/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-carbon-400 transition-colors hover:text-signal-400"
            >
              <FaLinkedin size={25} />
            </a>

          </div>

        </div>

        {/* Technical focus panel */}
        <div className="rounded-2xl border border-carbon-800 bg-carbon-900/60 p-6 backdrop-blur-sm sm:p-8">

          <div className="mb-8 flex items-center gap-2 border-b border-carbon-800 pb-5">

            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />

            <span className="ml-auto font-mono text-xs text-carbon-500">
              about_me.ts
            </span>

          </div>

          <p className="mb-6 font-mono text-sm text-signal-400">
            // My areas of focus
          </p>

          <div className="space-y-6">

            {focusAreas.map((area) => {
              const Icon = area.icon

              return (
                <div
                  key={area.title}
                  className="flex items-start gap-4"
                >

                  <div className="rounded-lg bg-race-500/10 p-3">

                    <Icon
                      size={25}
                      className="text-signal-400"
                    />

                  </div>

                  <div>

                    <h3 className="mb-1 font-semibold text-white">
                      {area.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-carbon-400">
                      {area.description}
                    </p>

                  </div>

                </div>
              )
            })}

          </div>

          <div className="mt-8 border-t border-carbon-800 pt-5">

            <p className="font-mono text-xs text-carbon-500">
              status: learning, building, improving
            </p>

          </div>

        </div>

      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 -trancarbon-x-1/2 text-carbon-500 transition-colors hover:text-signal-400"
      >
        <ChevronDown size={28} />
      </a>

    </section>
  )
}

export default Hero