import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  createVehicle,
  updateVehicle,
  vehicleReducer,
  getVoltage,
  getWarnings,
} from '../.test-build/vehicleSimulator.js'

function startVehicle() {
  return vehicleReducer(
    createVehicle(),
    { type: 'ignition' }
  )
}

function advance(vehicle, seconds) {
  let state = vehicle

  for (
    let index = 0;
    index < Math.round(seconds * 10);
    index++
  ) {
    state = updateVehicle(state, 0.1)
  }

  return state
}

test('Initializes the vehicle correctly', () => {
  const vehicle = createVehicle()

  assert.equal(vehicle.ignition, false)
  assert.equal(vehicle.engineRunning, false)
  assert.equal(vehicle.speed, 0)
  assert.equal(vehicle.rpm, 0)
  assert.equal(vehicle.gear, 0)
  assert.equal(vehicle.fault, 'none')
})

test('Starts and stops the engine', () => {
  const running = startVehicle()

  assert.equal(running.ignition, true)
  assert.equal(running.engineRunning, true)

  const stopped = vehicleReducer(
    running,
    { type: 'ignition' }
  )

  assert.equal(stopped.engineRunning, false)
  assert.equal(stopped.ignition, false)
})

test('Engine approaches idle RPM', () => {
  const vehicle = advance(startVehicle(), 3)

  assert.ok(
    Math.abs(vehicle.rpm - 750) < 1
  )

  assert.equal(vehicle.speed, 0)
})

test('Throttle in neutral increases RPM without acceleration', () => {
  let vehicle = startVehicle()

  vehicle = vehicleReducer(vehicle, {
    type: 'throttle',
    value: 50,
  })

  vehicle = advance(vehicle, 3)

  assert.ok(vehicle.rpm > 750)
  assert.equal(vehicle.speed, 0)
})

test('Accelerates when throttle is applied in gear', () => {
  let vehicle = startVehicle()

  vehicle = vehicleReducer(vehicle, {
    type: 'gear',
    value: 1,
  })

  vehicle = vehicleReducer(vehicle, {
    type: 'throttle',
    value: 70,
  })

  vehicle = advance(vehicle, 5)

  assert.ok(vehicle.speed > 0)
  assert.ok(vehicle.rpm > 750)
})

test('Braking reduces vehicle speed', () => {
  let vehicle = {
    ...startVehicle(),
    speed: 50,
    gear: 2,
    throttle: 0,
    brake: 100,
  }

  vehicle = advance(vehicle, 5)

  assert.equal(vehicle.speed, 0)
})

test('Fuel delivery fault stops the engine', () => {
  const vehicle = vehicleReducer(
    startVehicle(),
    {
      type: 'fault',
      value: 'fuel-delivery',
    }
  )

  assert.equal(vehicle.engineRunning, false)
  assert.ok(getWarnings(vehicle).length > 0)
})

test('Fuel delivery fault prevents restarting', () => {
  let vehicle = vehicleReducer(
    createVehicle(),
    {
      type: 'fault',
      value: 'fuel-delivery',
    }
  )

  vehicle = vehicleReducer(vehicle, {
    type: 'ignition',
  })

  assert.equal(vehicle.engineRunning, false)
})

test('Engine can restart after clearing fuel delivery fault', () => {
  let vehicle = vehicleReducer(
    startVehicle(),
    {
      type: 'fault',
      value: 'fuel-delivery',
    }
  )

  vehicle = vehicleReducer(vehicle, {
    type: 'fault',
    value: 'none',
  })

  vehicle = vehicleReducer(vehicle, {
    type: 'ignition',
  })

  vehicle = vehicleReducer(vehicle, {
    type: 'ignition',
  })

  assert.equal(vehicle.engineRunning, true)
})

test('Charging fault reduces simulated voltage', () => {
  const normal = startVehicle()

  assert.equal(getVoltage(normal), 14.4)

  const faulty = vehicleReducer(normal, {
    type: 'fault',
    value: 'charging',
  })

  assert.equal(getVoltage(faulty), 11.8)
  assert.ok(getWarnings(faulty).length > 0)
})

test('Overheating produces a temperature warning', () => {
  let vehicle = vehicleReducer(
    startVehicle(),
    {
      type: 'fault',
      value: 'overheating',
    }
  )

  vehicle = advance(vehicle, 30)

  assert.ok(vehicle.coolant >= 110)

  assert.ok(
    getWarnings(vehicle).some(
      (warning) =>
        warning.includes('High coolant')
    )
  )
})

test('Clamps throttle and brake inputs', () => {
  let vehicle = createVehicle()

  vehicle = vehicleReducer(vehicle, {
    type: 'throttle',
    value: 150,
  })

  vehicle = vehicleReducer(vehicle, {
    type: 'brake',
    value: -20,
  })

  assert.equal(vehicle.throttle, 100)
  assert.equal(vehicle.brake, 0)
})

test('Keeps speed and RPM within simulation limits', () => {
  let vehicle = {
    ...startVehicle(),
    gear: 5,
    throttle: 100,
  }

  vehicle = advance(vehicle, 120)

  assert.ok(
    vehicle.speed >= 0 &&
    vehicle.speed <= 240
  )

  assert.ok(
    vehicle.rpm >= 0 &&
    vehicle.rpm <= 7000
  )
})

test('Resets all vehicle state', () => {
  const vehicle = vehicleReducer(
    startVehicle(),
    { type: 'reset' }
  )

  assert.deepEqual(
    vehicle,
    createVehicle()
  )
})