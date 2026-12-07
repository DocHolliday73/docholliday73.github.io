import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  pushFront,
  pushBack,
  search,
  remove,
  toArray,
  createExample,
} from '../.test-build/linkedList.js'

test('Creates the example linked list', () => {
  assert.deepEqual(
    toArray(createExample()),
    [10, 20, 30]
  )
})

test('Inserts a node at the front', () => {
  const original = createExample()
  const updated = pushFront(original, 5)

  assert.deepEqual(
    toArray(updated),
    [5, 10, 20, 30]
  )

  assert.deepEqual(
    toArray(original),
    [10, 20, 30]
  )
})

test('Inserts a node at the back', () => {
  const updated = pushBack(createExample(), 40)

  assert.deepEqual(
    toArray(updated),
    [10, 20, 30, 40]
  )
})

test('Supports insertion into an empty list', () => {
  assert.deepEqual(
    toArray(pushFront(null, 10)),
    [10]
  )

  assert.deepEqual(
    toArray(pushBack(null, 20)),
    [20]
  )
})

test('Searches for an existing value', () => {
  const result = search(createExample(), 20)

  assert.equal(result.found, true)
  assert.equal(result.index, 1)
  assert.equal(result.inspected, 2)
})

test('Handles an unsuccessful search', () => {
  const result = search(createExample(), 99)

  assert.equal(result.found, false)
  assert.equal(result.index, -1)
  assert.equal(result.inspected, 3)
})

test('Removes the first, middle and last nodes', () => {
  const head = createExample()

  assert.deepEqual(
    toArray(remove(head, 10).head),
    [20, 30]
  )

  assert.deepEqual(
    toArray(remove(head, 20).head),
    [10, 30]
  )

  assert.deepEqual(
    toArray(remove(head, 30).head),
    [10, 20]
  )
})

test('Removes only the first duplicate value', () => {
  const head = pushBack(createExample(), 20)
  const result = remove(head, 20)

  assert.equal(result.removed, true)

  assert.deepEqual(
    toArray(result.head),
    [10, 30, 20]
  )
})

test('Preserves the list when a value is absent', () => {
  const head = createExample()
  const result = remove(head, 99)

  assert.equal(result.removed, false)
  assert.equal(result.head, head)
})

test('Handles empty-list operations', () => {
  assert.deepEqual(toArray(null), [])

  assert.equal(
    search(null, 10).found,
    false
  )

  assert.equal(
    remove(null, 10).removed,
    false
  )
})

test('Removes the only node from a list', () => {
  const head = pushFront(null, 10)
  const result = remove(head, 10)

  assert.equal(result.removed, true)
  assert.equal(result.head, null)
})