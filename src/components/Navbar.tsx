import { useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

import {
  useScrollTracking,
} from '../hooks/useScrollTracking'

import type {
  SectionId,
} from '../hooks/useScrollTracking'

interface NavbarProps {
  isProjectPage: boolean
  hash: string
}

const navLinks: {
  name: string
  id: SectionId
}[] = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Projects', id: 'projects' },
  { name: 'Experience', id: 'experience' },
  { name: 'Education', id: 'education' },
  { name: 'Skills', id: 'skills' },
  { name: 'Contact', id: 'contact' },
]

function Navbar({
  isProjectPage,
  hash,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const menuButtonRef =
    useRef<HTMLButtonElement>(null)

  const { activeSection, progress } =
    useScrollTracking(isProjectPage, hash)

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 top-0 z-50 bg-carbon-950/95 backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButtonRef.current?.focus()
        }
      }}
    >

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">

        {/* Personal emblem */}
        <a
          href="#home"
          aria-label="Sheldon Dias — Home"
          className="flex items-center transition-transform motion-safe:hover:scale-105"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={`${import.meta.env.BASE_URL}brand.svg`}
            alt=""
            width={48}
            height={48}
            className="h-12 w-12"
          />
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 lg:flex">

          {navLinks.map((link) => {
            const active =
              activeSection === link.id

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={
                  active && !isProjectPage
                    ? 'location'
                    : undefined
                }
                className={`group relative py-3 text-sm font-semibold transition-colors ${
                  active
                    ? 'text-signal-400'
                    : 'text-carbon-300 hover:text-signal-400'
                }`}
              >

                {link.name}

                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-1 h-0.5 origin-left bg-race-500 motion-safe:transition-transform motion-safe:duration-300 ${
                    active
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />

              </a>
            )
          })}

        </div>

        {/* Mobile menu button */}
        <button
          ref={menuButtonRef}
          type="button"
          className="cursor-pointer p-2 text-white hover:text-signal-400 lg:hidden"
          onClick={() =>
            setMenuOpen((previous) => !previous)
          }
          aria-label={
            menuOpen ? 'Close menu' : 'Open menu'
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen
            ? <X size={26} />
            : <Menu size={26} />}
        </button>

      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="max-h-[calc(100dvh-82px)] overflow-y-auto border-t border-carbon-800 px-6 py-5 lg:hidden"
      >

        <div className="flex flex-col gap-2">

          {navLinks.map((link) => {
            const active =
              activeSection === link.id

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={
                  active && !isProjectPage
                    ? 'location'
                    : undefined
                }
                onClick={() => setMenuOpen(false)}
                className={`border-l-2 px-4 py-3 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-race-500 bg-race-500/10 text-signal-400'
                    : 'border-transparent text-carbon-300 hover:text-signal-400'
                }`}
              >
                {link.name}
              </a>
            )
          })}

        </div>

      </div>

      {/* Signature racing stripe */}
      <div
        aria-hidden="true"
        className="race-stripe"
      />

      {/* Page scroll progress */}
      <div
        aria-hidden="true"
        className="h-[3px] overflow-hidden bg-carbon-800"
      >

        <div
          className="h-full origin-left bg-signal-400"
          style={{
            transform: `scaleX(${progress / 100})`,
          }}
        />

      </div>

    </nav>
  )
}

export default Navbar