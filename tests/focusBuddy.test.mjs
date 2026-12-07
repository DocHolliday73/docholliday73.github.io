import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  formatTime,
  loadHistory,
  saveHistory,
  addSession,
  totalFocusMinutes,
  reminders,
} from '../.test-build/focusBuddy.js'

function createSession(id, minutes = 10) {
  return {
    id: String(id),
    task: `Example task ${id}`,
    minutes,
    completedAt: '2026-12-07T12:00:00.000Z',
  }
}

test('Formats countdown times correctly', () => {
  assert.equal(formatTime(0), '00:00')
  assert.equal(formatTime(9), '00:09')
  assert.equal(formatTime(60), '01:00')
  assert.equal(formatTime(125), '02:05')
  assert.equal(formatTime(600), '10:00')
  assert.equal(formatTime(7200), '120:00')
})

test('Adds new sessions at the beginning of history', () => {
  const first = createSession(1)
  const second = createSession(2)

  const history = addSession([first], second)

  assert.deepEqual(
    history,
    [second, first]
  )
})

test('Preserves the original session history', () => {
  const original = [createSession(1)]

  const updated = addSession(
    original,
    createSession(2)
  )

  assert.equal(original.length, 1)
  assert.equal(updated.length, 2)
})

test('Limits session history to 50 records', () => {
  const history = Array.from(
    { length: 50 },
    (_, index) => createSession(index)
  )

  const updated = addSession(
    history,
    createSession(51)
  )

  assert.equal(updated.length, 50)
  assert.equal(updated[0].id, '51')
})

test('Calculates total completed focus time', () => {
  const history = [
    createSession(1, 10),
    createSession(2, 25),
    createSession(3, 5),
  ]

  assert.equal(totalFocusMinutes(history), 40)
  assert.equal(totalFocusMinutes([]), 0)
})

test('Provides valid motivational reminders', () => {
  assert.ok(reminders.length > 0)

  assert.ok(
    reminders.every(
      (message) =>
        typeof message === 'string' &&
        message.trim().length > 0
    )
  )
})

test('Saves and restores validated session history', () => {
  const originalStorage =
    Object.getOwnPropertyDescriptor(
      globalThis,
      'localStorage'
    )

  const storage = new Map()

  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key) => storage.get(key) ?? null,

      setItem: (key, value) => {
        storage.set(key, String(value))
      },
    },
  })

  try {
    assert.deepEqual(loadHistory(), [])

    const session = createSession(1)

    saveHistory([session])

    assert.deepEqual(
      loadHistory(),
      [session]
    )

    storage.set(
      'focus-buddy-sessions-v1',
      JSON.stringify([
        session,
        { task: 'Invalid record' },
      ])
    )

    assert.deepEqual(
      loadHistory(),
      [session]
    )

    storage.set(
      'focus-buddy-sessions-v1',
      'invalid JSON'
    )

    assert.deepEqual(loadHistory(), [])

  } finally {
    if (originalStorage) {
      Object.defineProperty(
        globalThis,
        'localStorage',
        originalStorage
      )
    } else {
      delete globalThis.localStorage
    }
  }
})