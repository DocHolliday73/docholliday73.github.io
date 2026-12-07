import {
  Code2,
  Layers,
  BrainCircuit,
  Globe,
  Monitor,
  Cog,
} from 'lucide-react'

import SectionHeading from '../components/SectionHeading'
import { skillCategories } from '../data/skills'

const icons = {
  programming: Code2,
  software: Layers,
  ai: BrainCircuit,
  web: Globe,
  systems: Monitor,
  engineering: Cog,
}

function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-carbon-800 px-6 py-24"
    >

      <div className="mx-auto max-w-7xl">

        <SectionHeading
          number="05"
          title="Technical Skills"
          subtitle="Technologies, tools and engineering concepts developed through academic studies, professional experience and independent projects."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {skillCategories.map((category) => {
            const Icon = icons[category.id as keyof typeof icons]

            return (
              <article
                key={category.id}
                className="rounded-xl border border-carbon-800 bg-carbon-900/50 p-6 transition-colors hover:border-race-500/50"
              >

                <div className="mb-6 flex items-center gap-3">

                  <div className="rounded-lg bg-race-500/10 p-3">

                    <Icon
                      size={25}
                      className="text-signal-400"
                    />

                  </div>

                  <h3 className="text-lg font-semibold text-white">
                    {category.title}
                  </h3>

                </div>

                <div className="flex flex-wrap gap-2">

                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-carbon-700 bg-carbon-800/50 px-3 py-2 text-sm text-carbon-300 transition-colors hover:border-race-500/50 hover:text-signal-300"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </article>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default Skills