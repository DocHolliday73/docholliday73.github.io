import {
  Briefcase,
  Calendar,
  MapPin,
  Cpu,
} from 'lucide-react'

import SectionHeading from '../components/SectionHeading'

import {
  experiences,
  independentITExperience,
} from '../data/experience'

function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-carbon-800 px-6 py-24"
    >

      <div className="mx-auto max-w-7xl">

        <SectionHeading
          number="03"
          title="Professional Experience"
          subtitle="Practical experience across industrial automation, automotive manufacturing, robotics, independent IT support and customer-focused operations."
        />

        <div className="relative ml-3 space-y-10 border-l border-carbon-700 pl-8 sm:ml-5 sm:pl-12">

          {experiences.map((experience) => (
            <article
              key={experience.id}
              className="relative rounded-xl border border-carbon-800 bg-carbon-900/50 p-6 transition-colors hover:border-race-500/50 sm:p-8"
            >

              <div className="absolute -left-[45px] top-8 flex h-6 w-6 items-center justify-center rounded-full border-2 border-race-400 bg-carbon-950 sm:-left-[61px]">

                <div className="h-2 w-2 rounded-full bg-race-400" />

              </div>

              <div className="mb-5 flex flex-wrap items-start justify-between gap-4">

                <div>

                  <div className="mb-2 flex items-center gap-2 text-signal-400">

                    <Briefcase size={18} />

                    <span className="text-sm font-medium">
                      {experience.company}
                    </span>

                  </div>

                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    {experience.role}
                  </h3>

                </div>

                <div className="space-y-2 text-sm text-carbon-400">

                  <div className="flex items-center gap-2">
                    <Calendar size={15} />
                    {experience.period}
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin size={15} />
                    {experience.location}
                  </div>

                </div>

              </div>

              <ul className="mb-6 space-y-3">

                {experience.description.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-carbon-400"
                  >

                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-race-400" />

                    <span>{item}</span>

                  </li>
                ))}

              </ul>

              <div className="flex flex-wrap gap-2">

                {experience.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-carbon-800 px-3 py-1 text-xs text-carbon-300"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </article>
          ))}

        </div>

                {/* Independent technical experience */}
        <article className="mt-12 border border-carbon-800 border-l-4 border-l-signal-400 bg-carbon-900/50 p-6 transition-colors hover:border-signal-400/50 sm:p-8">

          <div className="mb-4 flex items-center gap-3 text-signal-400">

            <Cpu size={23} />

            <span className="font-mono text-xs font-medium uppercase tracking-wider">
              Independent Technical Experience
            </span>

          </div>

          <h3 className="mb-2 text-xl font-bold text-white sm:text-2xl">
            {independentITExperience.title}
          </h3>

          <p className="mb-6 text-sm text-carbon-400">
            Hands-on personal technical experience
          </p>

          <ul className="mb-6 space-y-3">

            {independentITExperience.description.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-carbon-400"
              >

                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-race-400" />

                <span>{item}</span>

              </li>
            ))}

          </ul>

          <div className="flex flex-wrap gap-2">

            {independentITExperience.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-carbon-800 px-3 py-1 text-xs text-carbon-300"
              >
                {skill}
              </span>
            ))}

          </div>

        </article>

      </div>

    </section>
  )
}

export default Experience