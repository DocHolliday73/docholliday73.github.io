import { useRef, useState } from 'react'

import {
  Zap,
  Cross,
  Compass,
  Flame,
  X,
} from 'lucide-react'

type EggId =
  | 'racing'
  | 'faith'
  | 'one-piece'
  | 'ace'

const eggs = [
  {
    id: 'racing',
    icon: Zap,
    hint: 'A little lightning',
    label: 'Motorsport',
    title: 'KA-CHOW!',
    subtitle: 'Built with passion. Driven by curiosity.',
    description:
      'A little tribute to Lightning McQueen and my love of automobiles, engineering and racing.',
    color: '#ffc72c',
  },
  {
    id: 'faith',
    icon: Cross,
    hint: 'A little faith',
    label: 'Faith',
    title: 'Ad Maiorem Dei Gloriam',
    subtitle: 'For the greater glory of God.',
    description:
      'May everything I create, everything I learn and everything I accomplish ultimately serve a purpose greater than myself.',
    color: '#d4af37',
  },
  {
    id: 'one-piece',
    icon: Compass,
    hint: 'A little adventure',
    label: 'Adventure',
    title: 'The Grand Line Awaits',
    subtitle: 'Never stop chasing your dreams.',
    description:
      'A tribute to One Piece, the spirit of adventure, the freedom to pursue our dreams and the people we meet along the way.',
    color: '#e4b65f',
  },
  {
    id: 'ace',
    icon: Flame,
    hint: 'A little fire',
    label: 'Brotherhood',
    title: 'Fire Fist Ace',
    subtitle: 'Carry the flame forward.',
    description:
      'A tribute to Portgas D. Ace, brotherhood, loyalty and the courage to live without regrets. The crossed-out S honours Sabo.',
    color: '#fb923c',
  },
] as const

interface EggArtworkProps {
  egg: EggId
}

function EggArtwork({ egg }: EggArtworkProps) {
  if (egg === 'racing') {
    return (
      <svg
        viewBox="0 0 240 200"
        className="mx-auto w-full max-w-[220px]"
        aria-hidden="true"
      >

        <path
          d="M125 5 H230 L151 91 H192 L29 195 L86 102 H48 Z"
          fill="#dc2626"
        />

        <path
          d="M153 5 H183 L103 102 H132 L55 174 L86 102 H78 Z"
          fill="#ffc72c"
        />

        <text
          x="120"
          y="123"
          fontSize="37"
          fontWeight="900"
          fontStyle="italic"
          textAnchor="middle"
          fill="#ffffff"
          stroke="#101010"
          strokeWidth="1"
        >
          KA-CHOW!
        </text>

      </svg>
    )
  }

  if (egg === 'faith') {
    return (
      <svg
        viewBox="0 0 240 200"
        className="mx-auto w-full max-w-[220px]"
        aria-hidden="true"
      >

        <circle
          cx="120"
          cy="100"
          r="85"
          fill="none"
          stroke="#d4af37"
          opacity="0.25"
        />

        <circle
          cx="120"
          cy="100"
          r="73"
          fill="none"
          stroke="#d4af37"
          opacity="0.4"
        />

        {Array.from({ length: 12 }, (_, index) => (
          <line
            key={index}
            x1="120"
            y1="4"
            x2="120"
            y2="15"
            stroke="#d4af37"
            strokeWidth="2"
            transform={`rotate(${index * 30} 120 100)`}
          />
        ))}

        <path
          d="M108 30 H132 V74 H173 V98 H132 V168 H108 V98 H67 V74 H108 Z"
          fill="#d4af37"
        />

        <path
          d="M120 40 V157 M77 86 H163"
          stroke="#fde68a"
          strokeWidth="2"
          fill="none"
        />

        <text
          x="120"
          y="190"
          textAnchor="middle"
          fontSize="12"
          letterSpacing="5"
          fill="#d4af37"
        >
          A.M.D.G.
        </text>

      </svg>
    )
  }

  if (egg === 'one-piece') {
    return (
      <svg
        viewBox="0 0 240 200"
        className="mx-auto w-full max-w-[220px]"
        aria-hidden="true"
      >

        <circle
          cx="120"
          cy="100"
          r="90"
          fill="none"
          stroke="#e4b65f"
          strokeDasharray="4 8"
          opacity="0.5"
        />

        <path
          d="M70 110 L78 70 Q82 30 120 30 Q158 30 162 70 L170 110 Z"
          fill="#e4b65f"
          stroke="#a57935"
          strokeWidth="3"
        />

        <path
          d="M72 89 Q120 99 168 89 L172 109 Q120 117 68 109 Z"
          fill="#b91c1c"
        />

        <ellipse
          cx="120"
          cy="118"
          rx="105"
          ry="18"
          fill="#e4b65f"
          stroke="#a57935"
          strokeWidth="3"
        />

        <path
          d="M35 154 Q78 140 120 154 T205 154 M48 170 Q84 156 120 170 T192 170"
          stroke="#64748b"
          strokeWidth="3"
          fill="none"
        />

        <path
          d="M120 3 L115 15 H125 Z"
          fill="#e4b65f"
        />

      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 240 240"
      className="mx-auto w-full max-w-[220px]"
      aria-hidden="true"
    >

      {/* Original flame artwork */}
      <path
        d="M55 230 C10 175 75 115 62 45 C115 72 88 125 113 132 C153 89 171 40 151 5 C220 68 184 120 217 166 Q244 215 201 235 Z"
        fill="#9a3412"
        opacity="0.4"
      />

      <path
        d="M58 235 Q28 177 83 140 Q101 190 122 153 Q173 122 163 75 Q223 170 185 235 Z"
        fill="#ea580c"
        opacity="0.25"
      />

      {/* Ace's vertical ASCE tattoo */}
      {['A', 'S', 'C', 'E'].map((letter, index) => (
        <text
          key={letter}
          x="120"
          y={53 + index * 54}
          textAnchor="middle"
          fontFamily="monospace"
          fontWeight="900"
          fontSize="53"
          fill="#fed7aa"
        >
          {letter}
        </text>
      ))}

      {/* Crossed-out S */}
      <path
        d="M97 70 L143 112 M143 70 L97 112"
        stroke="#ea580c"
        strokeWidth="5"
        strokeLinecap="round"
      />

    </svg>
  )
}

function EasterEggs() {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const [selected, setSelected] =
    useState<EggId>('racing')

  const activeEgg = eggs.find(
    (egg) => egg.id === selected
  ) ?? eggs[0]

  function openEgg(id: EggId) {
    setSelected(id)

    dialogRef.current?.showModal()
  }

  function closeEgg() {
    dialogRef.current?.close()
  }

  return (
    <>

      {/* Discreet Easter egg triggers */}
      <div className="border-t border-carbon-800 bg-carbon-950 py-5">

        <div className="flex items-center justify-center gap-6">

          {eggs.map((egg) => {
            const Icon = egg.icon

            return (
              <button
                key={egg.id}
                type="button"
                title={egg.hint}
                aria-label={`Discover ${egg.label} Easter egg`}
                aria-haspopup="dialog"
                onClick={() => openEgg(egg.id)}
                className="cursor-pointer p-2 text-carbon-600 transition-colors hover:text-signal-400 focus-visible:text-signal-400"
              >
                <Icon size={18} />
              </button>
            )
          })}

        </div>

      </div>

      {/* Accessible native dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="easter-egg-title"
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto border border-carbon-700 bg-carbon-950 p-0 text-white backdrop:bg-black/80"
      >

        <div
          className="h-1.5"
          style={{
            backgroundColor: activeEgg.color,
          }}
        />

        <div className="relative p-6 text-center sm:p-8">

          <button
            type="button"
            onClick={closeEgg}
            aria-label="Close Easter egg"
            className="absolute right-4 top-4 cursor-pointer p-2 text-carbon-400 hover:text-white"
          >
            <X size={22} />
          </button>

          <p
            className="mb-5 font-mono text-xs uppercase tracking-widest"
            style={{ color: activeEgg.color }}
          >
            Easter Egg Discovered
          </p>

          <div
            key={selected}
            className="egg-artwork mb-5"
          >
            <EggArtwork egg={selected} />
          </div>

          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-carbon-400">
            {activeEgg.label}
          </p>

          <h2
            id="easter-egg-title"
            className="race-heading mb-4 text-3xl uppercase sm:text-4xl"
            style={{ color: activeEgg.color }}
          >
            {activeEgg.title}
          </h2>

          <p className="mb-5 font-medium italic text-carbon-200">
            {activeEgg.subtitle}
          </p>

          <p className="text-sm leading-relaxed text-carbon-400">
            {activeEgg.description}
          </p>

          <button
            type="button"
            onClick={closeEgg}
            className="mt-8 w-full cursor-pointer border px-5 py-3 text-sm font-semibold transition-colors hover:bg-carbon-800"
            style={{
              color: activeEgg.color,
              borderColor: activeEgg.color,
            }}
          >
            Continue Exploring
          </button>

          <p className="mt-5 font-mono text-xs text-carbon-500">
            There's more to a developer than code.
          </p>

        </div>

      </dialog>

    </>
  )
}

export default EasterEggs