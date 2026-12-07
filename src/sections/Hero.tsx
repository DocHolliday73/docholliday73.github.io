import {
  ArrowRight,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react'

import { FaGithub, FaLinkedin } from 'react-icons/fa'

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden px-6 pb-28 pt-32"
    >

      {/* Background */}
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 -z-10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-0 -z-10 h-[650px] w-[650px] rounded-full bg-race-600/10 blur-[140px]"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.4fr_1fr]">

        {/* Main introduction */}
        <div>

          <div className="mb-8 flex items-center gap-2 text-sm text-emerald-400">

            <span className="h-2 w-2 rounded-full bg-emerald-400" />

            Available for Winter 2027 Co-op

          </div>

          <p className="mb-5 font-mono text-xs font-medium tracking-[0.2em] text-signal-400 sm:text-sm">
            SOFTWARE / AI / ENGINEERING
          </p>

          <h1 className="race-heading mb-6 text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] uppercase text-white">

            Sheldon

            <span className="block">
              Dias<span className="text-signal-400">.</span>
            </span>

          </h1>

          <div className="mb-7 h-1 w-24 bg-race-500" />

          <h2 className="mb-6 text-2xl font-bold tracking-tight text-carbon-100 sm:text-4xl">
            Software Engineering & AI
          </h2>

          <p className="max-w-xl text-lg leading-relaxed text-carbon-400">
            Software Engineering Co-op student at the
            University of Guelph, pursuing artificial
            intelligence with a background in
            electromechanical engineering, industrial
            robotics and automotive manufacturing.
          </p>

          <p className="mt-4 max-w-xl text-lg leading-relaxed text-carbon-400">
            Building intelligent software and connecting
            technology with real-world engineering systems.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-sm bg-race-600 px-6 py-4 font-semibold text-white transition-colors hover:bg-race-500"
            >
              View My Projects
              <ArrowRight size={19} />
            </a>

            <a
              href="#contact"
              className="rounded-sm border border-carbon-700 px-6 py-4 font-semibold text-carbon-200 transition-colors hover:border-signal-400 hover:text-signal-400"
            >
              Get In Touch
            </a>

          </div>

          <div className="mt-8 flex items-center gap-6">

            <a
              href="https://github.com/DocHolliday73"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-carbon-400 transition-colors hover:text-signal-400"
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

        {/* Signature graphic and technical highlights */}
        <div className="relative">

          {/* Original lightning graphic */}
          <svg
            viewBox="0 0 420 290"
            aria-hidden="true"
            className="mx-auto mb-6 w-full max-w-sm"
          >

            <path
              d="M215 5 H395 L250 145 H320 L45 285 L155 155 H65 Z"
              fill="#b91c1c"
            />

            <path
              d="M250 5 H280 L135 155 H175 L70 250 L155 155 H105 Z"
              fill="#ffc72c"
            />

            <path
              d="M337 5 H352 L210 145 H195 Z"
              fill="#f5f5f5"
              opacity="0.8"
            />

          </svg>

          {/* Featured software project */}
          <article className="border border-carbon-800 border-l-4 border-l-race-500 bg-carbon-900/80 p-6 sm:p-8">

            <div className="mb-5 flex items-center justify-between gap-4">

              <span className="font-mono text-xs tracking-wider text-signal-400">
                FEATURED PROJECT / NLP
              </span>

              <a
                href="#project/imdb"
                aria-label="View IMDb sentiment classification case study"
                className="text-carbon-400 hover:text-signal-400"
              >
                <ArrowUpRight size={22} />
              </a>

            </div>

            <p className="race-heading text-5xl text-white sm:text-6xl">
              89.47<span className="text-signal-400">%</span>
            </p>

            <h3 className="mt-2 font-semibold text-carbon-200">
              Sentiment Classification Accuracy
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-carbon-400">
              TF-IDF and Logistic Regression baseline
              evaluated on 25,000 independent IMDb test reviews.
            </p>

            <div
              role="meter"
              aria-label="Sentiment classification test accuracy"
              aria-valuenow={89.47}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-6 h-2 overflow-hidden bg-carbon-800"
            >

              <div className="h-full w-[89.47%] bg-race-500" />

            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-carbon-800 pt-5">

              <div>
                <p className="text-xl font-bold text-white">
                  25,000
                </p>

                <p className="text-xs text-carbon-400">
                  Test reviews
                </p>
              </div>

              <div>
                <p className="text-xl font-bold text-white">
                  89.51%
                </p>

                <p className="text-xs text-carbon-400">
                  F1 Score
                </p>
              </div>

            </div>

          </article>

        </div>

      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-carbon-500 transition-colors hover:text-signal-400"
      >
        <ChevronDown size={28} />
      </a>

      <div className="race-stripe absolute inset-x-0 bottom-0" />

    </section>
  )
}

export default Hero