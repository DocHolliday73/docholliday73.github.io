import {
  ArrowUpRight,
  MapPin,
  Calendar,
} from 'lucide-react'

import { FaGithub, FaLinkedin } from 'react-icons/fa'
import SectionHeading from '../components/SectionHeading'

function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-carbon-800 bg-carbon-900/20 px-6 py-24"
    >

      <div className="mx-auto max-w-7xl">

        <SectionHeading
          number="06"
          title="Get In Touch"
          subtitle="I'm always interested in connecting with people who share a passion for technology, engineering and innovation."
        />

        <div className="grid gap-12 lg:grid-cols-2">

          <div>

            <h3 className="mb-5 text-3xl font-bold text-white sm:text-4xl">
              Let's build something
              <span className="text-signal-400">
                {' '}meaningful.
              </span>
            </h3>

            <p className="mb-5 text-lg leading-relaxed text-carbon-400">
              I'm currently seeking a four-month Winter 2027
              co-op opportunity in software development,
              artificial intelligence, data analytics,
              IT or engineering technology.
            </p>

            <p className="mb-8 leading-relaxed text-carbon-400">
              Whether you have an opportunity, a project idea
              or simply want to connect, I'd be happy to
              hear from you.
            </p>

            <div className="space-y-4">

              <div className="flex items-center gap-3 text-carbon-300">
                <MapPin size={20} className="text-signal-400" />
                Guelph, Ontario, Canada
              </div>

              <div className="flex items-center gap-3 text-carbon-300">
                <Calendar size={20} className="text-signal-400" />
                January – April 2027
              </div>

              <div className="flex items-center gap-3 text-emerald-400">

                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />

                Open to co-op opportunities

              </div>

            </div>

          </div>

          <div className="space-y-4">

            <a
              href="https://www.linkedin.com/in/sheldondias73/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-carbon-800 bg-carbon-900/50 p-6 transition-colors hover:border-race-500/50"
            >

              <div className="rounded-lg bg-race-500/10 p-4">
                <FaLinkedin size={28} className="text-signal-400" />
              </div>

              <div className="min-w-0 flex-1">

                <h4 className="font-semibold text-white">
                  LinkedIn
                </h4>

                <p className="mt-1 text-sm text-carbon-400">
                  Connect with me professionally
                </p>

              </div>

              <ArrowUpRight
                size={20}
                className="shrink-0 text-carbon-500 group-hover:text-signal-400"
              />

            </a>

            <a
              href="https://github.com/DocHolliday73"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-carbon-800 bg-carbon-900/50 p-6 transition-colors hover:border-race-500/50"
            >

              <div className="rounded-lg bg-race-500/10 p-4">
                <FaGithub size={28} className="text-signal-400" />
              </div>

              <div className="min-w-0 flex-1">

                <h4 className="font-semibold text-white">
                  GitHub
                </h4>

                <p className="mt-1 text-sm text-carbon-400">
                  Explore my projects and repositories
                </p>

              </div>

              <ArrowUpRight
                size={20}
                className="shrink-0 text-carbon-500 group-hover:text-signal-400"
              />

            </a>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Contact