import { useEffect, useReducer } from 'react'

import {
  Gauge,
  Power,
  RotateCcw,
  Thermometer,
  Battery,
  Settings,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react'

import {
  createVehicle,
  vehicleReducer,
  getVoltage,
  getWarnings,
  gears,
  faultOptions,
} from '../lib/vehicleSimulator'

interface InstrumentGaugeProps {
  label: string
  value: number
  maximum: number
  unit: string
  divisions: number
  redline?: number
}

function InstrumentGauge({
  label,
  value,
  maximum,
  unit,
  divisions,
  redline,
}: InstrumentGaugeProps) {
  const needleAngle =
    -135 + (value / maximum) * 270

  const tickCount = divisions * 5

  return (
    <div
      role="meter"
      aria-label={`${label} in ${unit}`}
      aria-valuemin={0}
      aria-valuemax={maximum}
      aria-valuenow={Math.round(value)}
      className="mx-auto w-full max-w-sm"
    >

      <svg
        viewBox="0 0 260 260"
        className="w-full"
        aria-hidden="true"
      >

        {/* Instrument housing */}
        <circle
          cx="130"
          cy="130"
          r="120"
          fill="#171717"
          stroke="#404040"
          strokeWidth="2"
        />

        <circle
          cx="130"
          cy="130"
          r="114"
          fill="none"
          stroke="#303030"
          strokeWidth="2"
        />

        {/* Tick marks */}
        {Array.from(
          { length: tickCount + 1 },
          (_, index) => {
            const angle =
              -135 + (index / tickCount) * 270

            const tickValue =
              (index / tickCount) * maximum

            const major = index % 5 === 0

            const isRedline =
              redline !== undefined &&
              tickValue >= redline

            return (
              <line
                key={index}
                x1="130"
                y1="22"
                x2="130"
                y2={major ? 38 : 30}
                transform={`rotate(${angle} 130 130)`}
                stroke={
                  isRedline
                    ? '#dc2626'
                    : '#a3a3a3'
                }
                strokeWidth={major ? 2.5 : 1}
              />
            )
          }
        )}

        {/* Numbered scale */}
        {Array.from(
          { length: divisions + 1 },
          (_, index) => {
            const angle =
              (-135 + index / divisions * 270) *
              Math.PI / 180

            const x = 130 + Math.sin(angle) * 80
            const y = 130 - Math.cos(angle) * 80

            const scaleValue =
              index * maximum / divisions

            return (
              <text
                key={index}
                x={x}
                y={y + 4}
                textAnchor="middle"
                fontSize="12"
                fill="#d4d4d4"
              >
                {unit === 'RPM'
                  ? scaleValue / 1000
                  : scaleValue}
              </text>
            )
          }
        )}

        {/* Instrument label */}
        <text
          x="130"
          y="103"
          textAnchor="middle"
          fontSize="10"
          fontWeight="600"
          letterSpacing="1.5"
          fill="#ffc72c"
        >
          {label.toUpperCase()}
        </text>

        {/* Moving needle */}
        <g
          transform={`rotate(${needleAngle} 130 130)`}
        >

          <path
            d="M126 143 L130 31 L134 143 Z"
            fill="#dc2626"
          />

        </g>

        <circle
          cx="130"
          cy="130"
          r="8"
          fill="#ffc72c"
        />

        <circle
          cx="130"
          cy="130"
          r="4"
          fill="#171717"
        />

        {/* Numerical display */}
        <rect
          x="75"
          y="171"
          width="110"
          height="52"
          rx="3"
          fill="#101010"
          stroke="#303030"
        />

        <text
          x="130"
          y="195"
          textAnchor="middle"
          fontSize="25"
          fontWeight="800"
          fill="#ffffff"
        >
          {Math.round(value).toLocaleString()}
        </text>

        <text
          x="130"
          y="213"
          textAnchor="middle"
          fontSize="10"
          fill="#a3a3a3"
        >
          {unit}
        </text>

      </svg>

    </div>
  )
}

function VehicleSimulatorDemo() {
  const [vehicle, dispatch] = useReducer(
    vehicleReducer,
    undefined,
    createVehicle
  )

  const voltage = getVoltage(vehicle)
  const warnings = getWarnings(vehicle)

  const activeFault = faultOptions.find(
    (option) => option.id === vehicle.fault
  )

  const engineStatus = vehicle.engineRunning
    ? 'Engine Running'
    : vehicle.ignition
      ? 'Engine Stopped'
      : 'Ignition Off'

  // Advance the simulation approximately ten times per second.
  useEffect(() => {
    let previousTime = performance.now()

    const interval = window.setInterval(() => {
      const currentTime = performance.now()

      const dt =
        (currentTime - previousTime) / 1000

      previousTime = currentTime

      dispatch({
        type: 'tick',
        dt,
      })
    }, 100)

    return () => {
      window.clearInterval(interval)
    }
  }, [])

  const telemetry = [
    {
      label: 'Coolant Temperature',
      value: `${Math.round(vehicle.coolant)}°C`,
      icon: Thermometer,
      warning: vehicle.coolant >= 110,
    },
    {
      label: 'System Voltage',
      value: `${voltage.toFixed(1)} V`,
      icon: Battery,
      warning:
        vehicle.engineRunning && voltage < 12,
    },
    {
      label: 'Selected Gear',
      value: vehicle.gear === 0
        ? 'N'
        : String(vehicle.gear),
      icon: Settings,
      warning: false,
    },
  ]

  return (
    <section className="mt-16 overflow-hidden border border-carbon-700 bg-carbon-900/40">

      <div className="race-stripe" />

      <div className="p-5 sm:p-8">

        {/* Simulator header */}
        <div className="mb-8">

          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">

            <div className="flex items-center gap-2 text-signal-400">

              <Gauge size={22} />

              <span className="font-mono text-xs uppercase tracking-widest">
                Interactive Engineering Simulation
              </span>

            </div>

            <span className="border border-carbon-700 px-3 py-1 font-mono text-xs text-carbon-400">
              Simulation Mode
            </span>

          </div>

          <h2 className="race-heading mb-4 text-3xl uppercase text-white sm:text-4xl">
            Vehicle Instrumentation
          </h2>

          <p className="max-w-3xl leading-relaxed text-carbon-400">
            Explore vehicle instrumentation, simplified
            driving dynamics and diagnostic fault scenarios
            through an interactive software simulation.
          </p>

        </div>

        {/* Instrument cluster */}
        <div className="border border-carbon-800 bg-carbon-950 p-4 sm:p-8">

          <div className="mb-6 flex items-center justify-center gap-2">

            <span
              className={`h-2 w-2 rounded-full ${
                vehicle.engineRunning
                  ? 'bg-emerald-400'
                  : vehicle.ignition
                    ? 'bg-race-500'
                    : 'bg-carbon-600'
              }`}
            />

            <span
              role="status"
              className="font-mono text-xs uppercase tracking-widest text-carbon-300"
            >
              {engineStatus}
            </span>

          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            <InstrumentGauge
              label="Engine Speed"
              value={vehicle.rpm}
              maximum={7000}
              unit="RPM"
              divisions={7}
              redline={6000}
            />

            <InstrumentGauge
              label="Vehicle Speed"
              value={vehicle.speed}
              maximum={240}
              unit="km/h"
              divisions={6}
            />

          </div>

          {/* Additional instrumentation */}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">

            {telemetry.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.label}
                  className="border border-carbon-800 bg-carbon-900/60 p-4 text-center"
                >

                  <Icon
                    size={23}
                    className={`mx-auto mb-3 ${
                      item.warning
                        ? 'text-race-400'
                        : 'text-signal-400'
                    }`}
                  />

                  <p
                    className={`race-heading text-3xl ${
                      item.warning
                        ? 'text-race-400'
                        : 'text-white'
                    }`}
                  >
                    {item.value}
                  </p>

                  <p className="mt-2 text-xs text-carbon-400">
                    {item.label}
                  </p>

                </div>
              )
            })}

          </div>

        </div>

        {/* Simulator controls */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          <div className="border border-carbon-800 bg-carbon-950 p-5 sm:p-6">

            <h3 className="mb-6 text-xl font-bold text-white">
              Driving Controls
            </h3>

            {/* Ignition */}
            <div className="mb-8 flex flex-wrap gap-3">

              <button
                type="button"
                onClick={() =>
                  dispatch({ type: 'ignition' })
                }
                className="inline-flex cursor-pointer items-center gap-2 bg-race-600 px-5 py-3 text-sm font-semibold text-white hover:bg-race-500"
              >
                <Power size={18} />

                {vehicle.ignition
                  ? 'Stop Engine'
                  : 'Start Engine'}
              </button>

              <button
                type="button"
                onClick={() =>
                  dispatch({ type: 'reset' })
                }
                className="inline-flex cursor-pointer items-center gap-2 border border-carbon-700 px-5 py-3 text-sm font-semibold text-carbon-300 hover:border-signal-400 hover:text-signal-400"
              >
                <RotateCcw size={18} />
                Reset
              </button>

            </div>

            {/* Throttle */}
            <div className="mb-7">

              <div className="mb-3 flex items-center justify-between">

                <label
                  htmlFor="vehicle-throttle"
                  className="text-sm font-semibold text-carbon-200"
                >
                  Throttle
                </label>

                <span className="font-mono text-sm text-signal-400">
                  {vehicle.throttle}%
                </span>

              </div>

              <input
                id="vehicle-throttle"
                type="range"
                min="0"
                max="100"
                value={vehicle.throttle}
                onChange={(event) =>
                  dispatch({
                    type: 'throttle',
                    value: Number(event.target.value),
                  })
                }
                className="w-full cursor-pointer accent-race-500"
              />

            </div>

            {/* Brake */}
            <div className="mb-7">

              <div className="mb-3 flex items-center justify-between">

                <label
                  htmlFor="vehicle-brake"
                  className="text-sm font-semibold text-carbon-200"
                >
                  Brake
                </label>

                <span className="font-mono text-sm text-signal-400">
                  {vehicle.brake}%
                </span>

              </div>

              <input
                id="vehicle-brake"
                type="range"
                min="0"
                max="100"
                value={vehicle.brake}
                onChange={(event) =>
                  dispatch({
                    type: 'brake',
                    value: Number(event.target.value),
                  })
                }
                className="w-full cursor-pointer accent-signal-400"
              />

            </div>

            {/* Manual gear selection */}
            <p className="mb-3 text-sm font-semibold text-carbon-200">
              Gear Selection
            </p>

            <div className="grid grid-cols-6 gap-2">

              {gears.map((gear) => (
                <button
                  key={gear}
                  type="button"
                  aria-label={
                    gear === 0
                      ? 'Neutral'
                      : `Gear ${gear}`
                  }
                  aria-pressed={vehicle.gear === gear}
                  onClick={() =>
                    dispatch({
                      type: 'gear',
                      value: gear,
                    })
                  }
                  className={`cursor-pointer border py-3 font-mono font-bold transition-colors ${
                    vehicle.gear === gear
                      ? 'border-race-600 bg-race-600 text-white'
                      : 'border-carbon-700 bg-carbon-900 text-carbon-300 hover:border-signal-400'
                  }`}
                >
                  {gear === 0 ? 'N' : gear}
                </button>
              ))}

            </div>

          </div>

          {/* Diagnostic fault injection */}
          <div className="border border-carbon-800 bg-carbon-950 p-5 sm:p-6">

            <h3 className="mb-3 text-xl font-bold text-white">
              Diagnostic Scenarios
            </h3>

            <p className="mb-6 text-sm leading-relaxed text-carbon-400">
              Inject a simulated system fault and observe
              how the instrumentation responds.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">

              {faultOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={
                    vehicle.fault === option.id
                  }
                  onClick={() =>
                    dispatch({
                      type: 'fault',
                      value: option.id,
                    })
                  }
                  className={`cursor-pointer border px-4 py-3 text-left text-sm font-medium transition-colors ${
                    vehicle.fault === option.id
                      ? 'border-signal-400 bg-signal-400/10 text-signal-400'
                      : 'border-carbon-700 bg-carbon-900 text-carbon-300 hover:border-signal-400'
                  }`}
                >
                  {option.label}
                </button>
              ))}

            </div>

            <div className="mt-6 border-l-2 border-signal-400 bg-carbon-900/70 p-4">

              <p className="mb-2 font-mono text-xs uppercase tracking-wider text-signal-400">
                Scenario Description
              </p>

              <p className="text-sm leading-relaxed text-carbon-300">
                {activeFault?.description}
              </p>

            </div>

          </div>

        </div>

        {/* Dynamic diagnostic output */}
        <div
          role="status"
          className="mt-6 border border-carbon-800 bg-carbon-950 p-5 sm:p-6"
        >

          <h3 className="mb-5 text-lg font-bold text-white">
            System Diagnostics
          </h3>

          {warnings.length === 0 ? (
            <div className="flex items-center gap-3 text-emerald-400">

              <CheckCircle size={22} />

              <p className="text-sm font-medium">
                No active simulated faults
              </p>

            </div>
          ) : (
            <div className="space-y-3">

              {warnings.map((warning) => (
                <div
                  key={warning}
                  className="flex items-start gap-3 border border-race-500/30 bg-race-500/10 p-4 text-race-300"
                >

                  <AlertTriangle
                    size={21}
                    className="shrink-0"
                  />

                  <p className="text-sm">
                    {warning}
                  </p>

                </div>
              ))}

            </div>
          )}

        </div>

        {/* Technical implementation notes */}
        <div className="mt-8 border-t border-carbon-800 pt-5">

          <p className="mb-3 font-mono text-xs uppercase tracking-wider text-signal-400">
            React / TypeScript / SVG / State Simulation
          </p>

          <p className="text-xs leading-relaxed text-carbon-400">
            An educational simulation using centralized
            reducer-based state management, time-step
            calculations and SVG instrumentation. Vehicle
            dynamics, gear ratios, temperatures and electrical
            behaviour are simplified for demonstration purposes.
            Clutch operation and battery discharge are not
            modelled. No live vehicle data is collected.
            This application is not a real diagnostic tool.
          </p>

        </div>

      </div>

    </section>
  )
}

export default VehicleSimulatorDemo