export type Gear = 0 | 1 | 2 | 3 | 4 | 5

export type VehicleFault =
  | 'none'
  | 'fuel-delivery'
  | 'charging'
  | 'overheating'

export interface VehicleState {
  ignition: boolean
  engineRunning: boolean

  speed: number
  rpm: number
  coolant: number

  gear: Gear
  throttle: number
  brake: number

  fault: VehicleFault
}

export type VehicleAction =
  | { type: 'tick'; dt: number }
  | { type: 'ignition' }
  | { type: 'gear'; value: Gear }
  | { type: 'throttle'; value: number }
  | { type: 'brake'; value: number }
  | { type: 'fault'; value: VehicleFault }
  | { type: 'reset' }

export const gears: Gear[] = [0, 1, 2, 3, 4, 5]

export const faultOptions: {
  id: VehicleFault
  label: string
  description: string
}[] = [
  {
    id: 'none',
    label: 'Normal Operation',
    description:
      'No injected faults. Vehicle systems operate normally.',
  },
  {
    id: 'fuel-delivery',
    label: 'Fuel Delivery Fault',
    description:
      'Simulated interruption of fuel delivery causes the engine to stall and prevents restarting until the fault is cleared.',
  },
  {
    id: 'charging',
    label: 'Charging Fault',
    description:
      'Simulated charging system failure reduces electrical system voltage while the engine is running.',
  },
  {
    id: 'overheating',
    label: 'Overheating',
    description:
      'Simulated cooling system failure causes engine temperature to increase beyond its normal operating range.',
  },
]

// Illustrative simulation parameters.
// These are not manufacturer specifications.

const gearAcceleration = [0, 15, 11, 8, 6, 4.5]

const rpmPerSpeed = [0, 120, 75, 52, 39, 31]

const IDLE_RPM = 750
const MAX_RPM = 7000
const MAX_SPEED = 240

function clamp(
  value: number,
  minimum: number,
  maximum: number
): number {
  return Math.min(
    maximum,
    Math.max(minimum, value)
  )
}

// Gradually move a value towards its target.
function approach(
  current: number,
  target: number,
  rate: number,
  dt: number
): number {
  const next =
    target + (current - target) * Math.exp(-rate * dt)

  return Math.abs(next - target) < 0.05
    ? target
    : next
}

export function createVehicle(): VehicleState {
  return {
    ignition: false,
    engineRunning: false,

    speed: 0,
    rpm: 0,
    coolant: 25,

    gear: 0,
    throttle: 0,
    brake: 0,

    fault: 'none',
  }
}

// Advance the simulation by one time step.
export function updateVehicle(
  vehicle: VehicleState,
  deltaTime: number
): VehicleState {
  const dt = clamp(deltaTime, 0, 0.25)

  const throttle = vehicle.throttle / 100
  const brake = vehicle.brake / 100

  const inGear = vehicle.gear !== 0

  const estimatedRpm =
    vehicle.speed * rpmPerSpeed[vehicle.gear]

  // Reduce acceleration near the simulated rev limit.
  const powerFactor = clamp(
    (MAX_RPM - estimatedRpm) / 1000,
    0,
    1
  )

  const acceleration =
    vehicle.engineRunning && inGear
      ? throttle *
        gearAcceleration[vehicle.gear] *
        powerFactor
      : 0

  const rollingResistance =
    vehicle.speed > 0
      ? 0.25 + vehicle.speed * 0.012
      : 0

  const engineBraking =
    vehicle.engineRunning &&
    inGear &&
    throttle === 0 &&
    vehicle.speed > 0
      ? 1
      : 0

  const brakingForce = brake * 25

  const speed = clamp(
    vehicle.speed +
      (
        acceleration -
        rollingResistance -
        brakingForce -
        engineBraking
      ) * dt,
    0,
    MAX_SPEED
  )

  // Engine speed depends on throttle and selected gear.
  let targetRpm = 0

  if (vehicle.engineRunning) {
    targetRpm = inGear
      ? Math.max(
          IDLE_RPM,
          speed * rpmPerSpeed[vehicle.gear] +
            throttle * 1000
        )
      : IDLE_RPM + throttle * 6000
  }

  const rpm = clamp(
    approach(
      vehicle.rpm,
      targetRpm,
      5,
      dt
    ),
    0,
    MAX_RPM
  )

  // Simplified engine thermal model.
  const overheating =
    vehicle.fault === 'overheating'

  const targetCoolant =
    !vehicle.engineRunning
      ? 25
      : overheating
        ? 125
        : 92 + throttle * 3

  const coolant = approach(
    vehicle.coolant,
    targetCoolant,
    overheating && vehicle.engineRunning
      ? 0.22
      : vehicle.engineRunning
        ? 0.06
        : 0.02,
    dt
  )

  return {
    ...vehicle,
    speed,
    rpm,
    coolant,
  }
}

// Calculate simulated electrical system voltage.
export function getVoltage(
  vehicle: VehicleState
): number {
  if (!vehicle.engineRunning) {
    return vehicle.ignition ? 12.2 : 12.5
  }

  return vehicle.fault === 'charging'
    ? 11.8
    : 14.4
}

// Generate diagnostic warning messages.
export function getWarnings(
  vehicle: VehicleState
): string[] {
  const warnings: string[] = []

  if (vehicle.fault === 'fuel-delivery') {
    warnings.push(
      'Fuel delivery interrupted — engine operation unavailable.'
    )
  }

  if (
    vehicle.fault === 'charging' &&
    vehicle.engineRunning
  ) {
    warnings.push(
      'Charging system fault — low simulated system voltage.'
    )
  }

  if (vehicle.coolant >= 110) {
    warnings.push(
      'High coolant temperature — engine overheating.'
    )
  }

  if (
    vehicle.fault === 'overheating' &&
    vehicle.coolant < 110
  ) {
    warnings.push(
      'Cooling system fault injected — monitor temperature.'
    )
  }

  if (
    vehicle.ignition &&
    !vehicle.engineRunning &&
    vehicle.fault !== 'fuel-delivery'
  ) {
    warnings.push(
      'Engine stopped — cycle ignition to restart.'
    )
  }

  return warnings
}

// Centralized state management.
export function vehicleReducer(
  vehicle: VehicleState,
  action: VehicleAction
): VehicleState {
  switch (action.type) {
    case 'tick':
      return updateVehicle(vehicle, action.dt)

    case 'ignition':
      if (vehicle.ignition) {
        return {
          ...vehicle,
          ignition: false,
          engineRunning: false,
          throttle: 0,
        }
      }

      return {
        ...vehicle,
        ignition: true,
        engineRunning:
          vehicle.fault !== 'fuel-delivery',
      }

    case 'gear':
      return {
        ...vehicle,
        gear: action.value,
      }

    case 'throttle':
      return {
        ...vehicle,
        throttle: clamp(action.value, 0, 100),
      }

    case 'brake':
      return {
        ...vehicle,
        brake: clamp(action.value, 0, 100),
      }

    case 'fault':
      return {
        ...vehicle,
        fault: action.value,

        engineRunning:
          action.value === 'fuel-delivery'
            ? false
            : vehicle.engineRunning,
      }

    case 'reset':
      return createVehicle()
  }
}