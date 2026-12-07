import {
  Code2,
  BrainCircuit,
  Cog,
  GraduationCap,
  MapPin,
} from 'lucide-react'

import SectionHeading from '../components/SectionHeading'
import profilePhoto from '../assets/profile.jpeg'

const interests = [
  {
    icon: Code2,
    title: 'Software Engineering',
    description:
      'Software development, data structures, algorithms and software design.',
  },
  {
    icon: BrainCircuit,
    title: 'Artificial Intelligence',
    description:
      'Machine learning, natural language processing and intelligent systems.',
  },
  {
    icon: Cog,
    title: 'Engineering & Automation',
    description:
      'Industrial robotics, electromechanical systems and embedded technologies.',
  },
  {
    icon: GraduationCap,
    title: 'Continuous Learning',
    description:
      'Building independent projects and developing practical technical skills.',
  },
]

function About() {
  return (
    <section
      id="about"
      className="border-t border-carbon-800 px-6 py-24"
    >

      <div className="mx-auto max-w-7xl">

        <SectionHeading
          number="01"
          title="About Me"
          subtitle="Combining software engineering with real-world engineering experience."
        />

        <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">

          {/* Biography */}
          <div className="space-y-5 text-lg leading-relaxed text-carbon-400">

            <p>
              I'm a Software Engineering Co-op student at the
              <span className="font-medium text-white">
                {' '}University of Guelph
              </span>
              , pursuing an Honours Bachelor of Computing with an
              Area of Emphasis in Artificial Intelligence.
            </p>

            <p>
              Before transitioning into software engineering,
              I studied electromechanical engineering at Fanshawe
              College and gained professional experience in
              automotive manufacturing, industrial robotics and
              automated production systems.
            </p>

            <p>
              My background has given me a practical understanding
              of how software, hardware and mechanical systems
              interact. I'm particularly interested in developing
              intelligent software that solves real-world problems.
            </p>

            <p>
              Outside of my academic work, I enjoy building
              independent software projects, exploring machine
              learning and diagnosing mechanical and electrical
              systems on my personal vehicle.
            </p>

          </div>

          {/* Profile photograph */}
          <div className="mx-auto w-full max-w-sm">

            <div className="group relative">

              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-2xl bg-race-500/10 blur-xl transition-colors group-hover:bg-race-500/20"
              />

              <figure className="relative overflow-hidden rounded-2xl border border-carbon-700 bg-carbon-900">

                <div className="overflow-hidden">

                  <img
                    src={profilePhoto}
                    alt="Sheldon Dias smiling beside the lake"
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                  />

                </div>

                <figcaption className="p-5">

                  <h3 className="text-xl font-bold text-white">
                    Sheldon Dias
                  </h3>

                  <p className="mt-1 text-sm text-signal-400">
                    Software Engineering & AI
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-sm text-carbon-400">

                    <MapPin size={15} />

                    Guelph, Ontario, Canada

                  </div>

                </figcaption>

              </figure>

            </div>

          </div>

        </div>

        {/* Areas of interest */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {interests.map((interest) => {
            const Icon = interest.icon

            return (
              <article
                key={interest.title}
                className="rounded-xl border border-carbon-800 bg-carbon-900/50 p-6 transition-colors hover:border-race-500/50"
              >

                <Icon
                  size={28}
                  className="mb-4 text-signal-400"
                />

                <h3 className="mb-2 font-semibold text-white">
                  {interest.title}
                </h3>

                <p className="text-sm leading-relaxed text-carbon-400">
                  {interest.description}
                </p>

              </article>
            )
          })}

        </div>

        {/* Highlights */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-carbon-800 p-6 text-center">
            <p className="text-3xl font-bold text-signal-400">
              2+
            </p>
            <p className="mt-2 text-sm text-carbon-400">
              Years of industrial experience
            </p>
          </div>

          <div className="rounded-xl border border-carbon-800 p-6 text-center">
            <p className="text-3xl font-bold text-signal-400">
              2×
            </p>
            <p className="mt-2 text-sm text-carbon-400">
              Dean's Honours List
            </p>
          </div>

          <div className="rounded-xl border border-carbon-800 p-6 text-center">
            <p className="text-3xl font-bold text-signal-400">
              2027
            </p>
            <p className="mt-2 text-sm text-carbon-400">
              CUSEC Head Delegate
            </p>
          </div>

        </div>

      </div>

    </section>
  )
}

export default About