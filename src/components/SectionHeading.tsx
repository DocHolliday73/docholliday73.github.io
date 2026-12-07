interface SectionHeadingProps {
  number: string
  title: string
  subtitle?: string
}

function SectionHeading({
  number,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div
      data-reveal
      className="mb-12"
    >
      <div className="mb-4 flex items-center gap-4">

        <span className="font-mono text-sm font-semibold text-signal-400">
          {number} /
        </span>

        <h2 className="race-heading text-3xl uppercase text-white sm:text-4xl">
          {title}
        </h2>

        <div className="flex max-w-xs flex-1 items-center gap-1">

          <div className="h-0.5 flex-1 bg-carbon-800" />

          <span
            aria-hidden="true"
            className="h-4 w-1 -skew-x-12 bg-race-500"
          />

          <span
            aria-hidden="true"
            className="h-4 w-1 -skew-x-12 bg-signal-400"
          />

        </div>

      </div>

      {subtitle && (
        <p className="max-w-2xl leading-relaxed text-carbon-400">
          {subtitle}
        </p>
      )}

    </div>
  )
}

export default SectionHeading