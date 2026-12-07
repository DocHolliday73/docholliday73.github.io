import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import {
  predictSentiment,
  verifyModel,
} from '../.test-build/sentiment.js'

const modelData = JSON.parse(
  readFileSync(
    new URL(
      '../public/models/sentiment-model.json',
      import.meta.url
    ),
    'utf8'
  )
)

const model = {
  ...modelData,

  vocabulary: new Map(
    modelData.features.map(
      (feature, index) => [feature, index]
    )
  ),
}

test('Contains valid exported model parameters', () => {
  assert.equal(model.version, 1)

  assert.equal(
    model.features.length,
    20000
  )

  assert.equal(
    model.features.length,
    model.idf.length
  )

  assert.equal(
    model.features.length,
    model.weights.length
  )

  assert.equal(
    model.features.length,
    model.vocabulary.size
  )

  assert.ok(
    model.idf.every(
      (value) =>
        Number.isFinite(value) && value > 0
    )
  )

  assert.ok(
    model.weights.every(Number.isFinite)
  )

  assert.ok(
    Number.isFinite(model.intercept)
  )
})

test('Matches Python reference predictions', () => {
  const verification = verifyModel(model)

  assert.equal(verification.total, 10)

  assert.equal(
    verification.passed,
    verification.total
  )

  assert.ok(
    verification.maximumError <= 0.000001
  )
})

test('Produces valid class probabilities', () => {
  const result = predictSentiment(
    'This was an interesting movie.',
    model
  )

  assert.ok(
    result.positiveProbability >= 0 &&
    result.positiveProbability <= 1
  )

  assert.ok(
    result.negativeProbability >= 0 &&
    result.negativeProbability <= 1
  )

  assert.ok(
    Math.abs(
      result.positiveProbability +
      result.negativeProbability - 1
    ) < 0.000001
  )
})

test('Produces consistent predictions regardless of capitalization', () => {
  const lower = predictSentiment(
    'this movie was excellent',
    model
  )

  const upper = predictSentiment(
    'THIS MOVIE WAS EXCELLENT',
    model
  )

  assert.equal(lower.label, upper.label)

  assert.ok(
    Math.abs(
      lower.positiveProbability -
      upper.positiveProbability
    ) < 0.000001
  )
})

test('Handles input containing no recognized features', () => {
  const result = predictSentiment(
    '!!! ??? ...',
    model
  )

  assert.equal(result.matchedFeatures, 0)
  assert.equal(result.tokenCount, 0)

  const expected =
    1 / (1 + Math.exp(-model.intercept))

  assert.ok(
    Math.abs(
      result.positiveProbability - expected
    ) < 0.000001
  )
})

test('Produces a label consistent with its probability', () => {
  for (const reference of model.referenceTests) {
    const result = predictSentiment(
      reference.text,
      model
    )

    const expectedLabel =
      result.positiveProbability > 0.5
        ? 'Positive'
        : 'Negative'

    assert.equal(
      result.label,
      expectedLabel
    )
  }
})

test('Contains valid model evaluation metrics', () => {
  for (const metric of [
    'accuracy',
    'precision',
    'recall',
    'f1',
  ]) {
    const value = model.metrics[metric]

    assert.ok(Number.isFinite(value))
    assert.ok(value >= 0 && value <= 1)
  }
})