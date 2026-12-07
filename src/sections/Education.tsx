import {
  GraduationCap,
  Award,
  Calendar,
  MapPin,
  Users,
} from 'lucide-react'

import SectionHeading from '../components/SectionHeading'

const universityTopics = [
  'Software Engineering',
  'Artificial Intelligence',
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Computer Architecture',
  'Software Design',
]

const collegeTopics = [
  'Industrial Robotics',
  'PLC Programming',
  'Electrical Systems',
  'Industrial Automation',
  'CAD & Engineering Graphics',
  'CNC & Machining',
  'Instrumentation',
]

function Education() {
  return (
    <section
      id="education"
      className="border-t border-carbon-800 bg-carbon-900/20 px-6 py-24"
    >

      <div className="mx-auto max-w-7xl">

        <SectionHeading
          number="04"
          title="Education & Achievements"
          subtitle="An interdisciplinary academic background in computing, artificial intelligence and electromechanical engineering."
        />

        <div className="grid gap-6 lg:grid-cols-2">

          <article className="rounded-xl border border-carbon-800 bg-carbon-900/50 p-8">

            <GraduationCap
              size={36}
              className="mb-5 text-signal-400"
            />

            <p className="mb-2 text-sm font-medium text-signal-400">
              University of Guelph
            </p>

            <h3 className="mb-2 text-2xl font-bold text-white">
              Bachelor of Computing (Honours)
            </h3>

            <p className="text-carbon-300">
              Software Engineering (Co-op)
            </p>

            <p className="mt-2 text-sm text-carbon-400">
              Area of Emphasis: Artificial Intelligence
            </p>

            <div className="my-6 space-y-2 text-sm text-carbon-400">

              <div className="flex items-center gap-2">
                <Calendar size={16} />
                September 2025 – April 2030 (Expected)
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={16} />
                Guelph, Ontario
              </div>

            </div>

            <div className="mb-6 grid grid-cols-2 gap-4">

              <div className="rounded-lg border border-carbon-800 p-4">

                <p className="text-2xl font-bold text-signal-400">
                  82%
                </p>

                <p className="mt-1 text-xs text-carbon-400">
                  First-year average
                </p>

              </div>

              <div className="rounded-lg border border-carbon-800 p-4">

                <p className="text-2xl font-bold text-signal-400">
                  2×
                </p>

                <p className="mt-1 text-xs text-carbon-400">
                  Dean's Honours List
                </p>

              </div>

            </div>

            <h4 className="mb-3 font-medium text-white">
              Areas of Study
            </h4>

            <div className="flex flex-wrap gap-2">

              {universityTopics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full bg-carbon-800 px-3 py-1 text-xs text-carbon-300"
                >
                  {topic}
                </span>
              ))}

            </div>

          </article>

          <article className="rounded-xl border border-carbon-800 bg-carbon-900/50 p-8">

            <GraduationCap
              size={36}
              className="mb-5 text-signal-400"
            />

            <p className="mb-2 text-sm font-medium text-signal-400">
              Fanshawe College
            </p>

            <h3 className="mb-2 text-2xl font-bold text-white">
              Electro-Mechanical Engineering
            </h3>

            <p className="text-carbon-300">
              Co-op Studies
            </p>

            <p className="mt-2 text-sm text-carbon-400">
              Industrial automation, robotics and engineering systems
            </p>

            <div className="my-6 space-y-2 text-sm text-carbon-400">

              <div className="flex items-center gap-2">
                <Calendar size={16} />
                May 2021 – December 2022
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={16} />
                London, Ontario
              </div>

            </div>

            <p className="mb-6 text-sm leading-relaxed text-carbon-400">
              Developed practical skills in mechanical,
              electrical and automated systems through
              laboratory work, engineering projects and
              industrial experience.
            </p>

            <h4 className="mb-3 font-medium text-white">
              Areas of Study
            </h4>

            <div className="flex flex-wrap gap-2">

              {collegeTopics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full bg-carbon-800 px-3 py-1 text-xs text-carbon-300"
                >
                  {topic}
                </span>
              ))}

            </div>

          </article>

        </div>

        <h3 className="mb-6 mt-12 text-2xl font-bold text-white">
          Achievements & Leadership
        </h3>

        <div className="grid gap-6 md:grid-cols-2">

          <article className="rounded-xl border border-carbon-800 bg-carbon-900/50 p-6">

            <Award
              size={30}
              className="mb-4 text-signal-400"
            />

            <h4 className="mb-2 text-lg font-semibold text-white">
              Dean's Honours List
            </h4>

            <p className="mb-3 text-sm text-signal-400">
              Fall 2025 & Winter 2026
            </p>

            <p className="text-sm leading-relaxed text-carbon-400">
              Recognized for academic achievement during
              both semesters of my first year at the
              University of Guelph.
            </p>

          </article>

          <article className="rounded-xl border border-carbon-800 bg-carbon-900/50 p-6">

            <Users
              size={30}
              className="mb-4 text-signal-400"
            />

            <h4 className="mb-2 text-lg font-semibold text-white">
              CUSEC 2027 — Head Delegate
            </h4>

            <p className="mb-3 text-sm text-signal-400">
              University of Guelph
            </p>

            <p className="text-sm leading-relaxed text-carbon-400">
              Representing the University of Guelph as
              Head Delegate for the 2027 Canadian University
              Software Engineering Conference.
            </p>

          </article>

        </div>

      </div>

    </section>
  )
}

export default Education