import { LoaderCircle } from 'lucide-react'

function DemoLoading() {
  return (
    <div
      role="status"
      className="mt-16 flex min-h-[70vh] flex-col items-center justify-center border border-carbon-700 bg-carbon-900/40 p-8 text-center"
    >

      <LoaderCircle
        size={42}
        className="mb-6 text-signal-400 motion-safe:animate-spin"
        aria-hidden="true"
      />

      <h2 className="race-heading mb-3 text-2xl uppercase text-white">
        Loading Demonstration
      </h2>

      <p className="text-sm text-carbon-400">
        Initializing the interactive application...
      </p>

    </div>
  )
}

export default DemoLoading